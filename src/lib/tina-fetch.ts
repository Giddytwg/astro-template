/**
 * Concurrency-limited async map.
 *
 * Used in `getStaticPaths` to fetch Tina visual-editing data for many
 * items WITHOUT firing all requests at once. Firing 200+ simultaneous
 * GraphQL requests can exhaust connections / trip rate limits (observed
 * against the local Tina dev server and a real risk against Tina Cloud
 * during CI builds). This caps in-flight requests to `limit` while still
 * being far faster than a fully sequential loop.
 *
 * Results preserve input order regardless of completion order.
 */
export async function mapWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;

  async function worker(): Promise<void> {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await fn(items[index], index);
    }
  }

  const workers = Array.from(
    { length: Math.min(Math.max(1, limit), items.length || 1) },
    () => worker(),
  );
  await Promise.all(workers);
  return results;
}
