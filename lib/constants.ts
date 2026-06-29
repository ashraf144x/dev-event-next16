export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "Next.js Conf 2026",
    image: "/images/event1.png",
    slug: "nextjs-conf-2026",
    location: "San Francisco, CA",
    date: "June 10-12, 2026",
    time: "9:00 AM PDT",
  },
  {
    title: "React Summit",
    image: "/images/event2.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "July 22-24, 2026",
    time: "10:00 AM CEST",
  },
  {
    title: "Google Cloud Next",
    image: "/images/event3.png",
    slug: "google-cloud-next-2026",
    location: "Las Vegas, NV",
    date: "August 18-20, 2026",
    time: "8:30 AM PDT",
  },
  {
    title: "ETHGlobal Hackathon",
    image: "/images/event4.png",
    slug: "ethglobal-hackathon-2026",
    location: "Berlin, Germany",
    date: "September 5-7, 2026",
    time: "11:00 AM CEST",
  },
  {
    title: "AI & Web3 Meetup",
    image: "/images/event5.png",
    slug: "ai-web3-meetup-2026",
    location: "New York, NY",
    date: "October 14, 2026",
    time: "6:00 PM EDT",
  },
  {
    title: "Jamstack Conf",
    image: "/images/event6.png",
    slug: "jamstack-conf-2026",
    location: "Online",
    date: "November 9, 2026",
    time: "1:00 PM UTC",
  },
];
