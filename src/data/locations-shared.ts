/**
 * Shared content used across primary location pages (Pasadena, Los Angeles,
 * Orange County). Onboarding process copy is identical on all three; map
 * embed URLs differ per office.
 */

export const ONBOARDING_PHASES = [
  {
    number: 1,
    title: 'Discovery and planning',
    body: "We start with a conversation about your business, current technology, what's working. This is where we learn what you need. Not what we want to sell. Expert guidance ensures strategic IT planning from day one.",
  },
  {
    number: 2,
    title: 'Understanding your environment',
    body: 'Our team maps your IT infrastructure, documents what exists, identifies gaps, establishes baselines. By the end, we know your network as well as you do.',
  },
  {
    number: 3,
    title: 'Team integration',
    body: 'We talk to your people about how they work, what breaks, what slows them down. This is where we stop being a vendor and start being your partner providing dedicated support.',
  },
  {
    number: 4,
    title: 'Protection and monitoring',
    body: 'We deploy 24/7 network monitoring, endpoint security, tools that catch problems before you feel them. This includes backup and disaster recovery, managed firewall, email security, dark web monitoring, vulnerability scanning, and penetration testing. Your business continuity is protected.',
  },
  {
    number: 5,
    title: 'Service delivery',
    body: "Everything goes live. Your team gains access to support, meets people helping them, understands how to get help. We clean up technical debt and make sure your foundation is solid. You're live. Technology is finally working for you.",
  },
] as const;

export const MAP_EMBEDS = {
  pasadena:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13208.024893715408!2d-118.1468895!3d34.1461829!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bf205ed5fb19%3A0xe770eec7ff0a3b17!2sAllSafe%20IT!5e0!3m2!1sen!2sza!4v1705154134247!5m2!1sen!2sza',
  losAngeles:
    'https://maps.google.com/maps?q=1800+N+Vine+St+Hollywood+CA+90028&output=embed',
  orangeCounty:
    'https://maps.google.com/maps?q=4695+MacArthur+Ct+Newport+Beach+CA+92660&output=embed',
} as const;
