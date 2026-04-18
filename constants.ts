import { Project, Review } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Cinematic Brand Story",
    category: "Commercial",
    imageUrl: "https://picsum.photos/seed/edit1/1280/720",
    description: "A high-end cinematic brand story for a luxury watch maker, focusing on precision and heritage.",
    client: "Heritage Watches",
    deliverables: ["4K Cinematic Edit", "Color Grading", "Sound Design", "Social Media Cuts"],
  },
  {
    id: "2",
    title: "Influencer Lifestyle Reel",
    category: "Social Media",
    imageUrl: "https://picsum.photos/seed/edit2/1280/720",
    description: "Dynamic and fast-paced lifestyle reel for a top-tier travel influencer, optimized for Instagram engagement.",
    client: "TravelWithAlex",
    deliverables: ["Vertical Edit", "Trending Audio Sync", "Motion Graphics"],
  },
  {
    id: "3",
    title: "High-Energy Music Video",
    category: "Music",
    imageUrl: "https://picsum.photos/seed/edit3/1280/720",
    description: "Vibrant and rhythmic music video edit with advanced transitions and visual effects.",
    client: "Luna Records",
    deliverables: ["Full Music Video", "Teaser Clips", "VFX Overlays"],
  },
  {
    id: "4",
    title: "Wedding Cinematic Highlights",
    category: "Wedding",
    imageUrl: "https://picsum.photos/seed/edit4/1280/720",
    description: "Emotional and beautifully graded wedding highlights capturing the most precious moments.",
    client: "The Kapoors",
    deliverables: ["5-Min Highlights", "Full Ceremony Edit", "Raw Footage Backup"],
  },
  {
    id: "5",
    title: "Tech Product Showcase",
    category: "Commercial",
    imageUrl: "https://picsum.photos/seed/edit5/1280/720",
    description: "Sleek and modern product showcase for a new smartphone launch, emphasizing features and design.",
    client: "NexGen Mobile",
    deliverables: ["Product Promo", "Feature Deep-dives", "3D Animation Integration"],
  },
  {
    id: "6",
    title: "Travel Vlog Masterpiece",
    category: "YouTube",
    imageUrl: "https://picsum.photos/seed/edit6/1280/720",
    description: "Engaging and storytelling-focused travel vlog for a popular YouTube channel.",
    client: "Wanderlust Diaries",
    deliverables: ["20-Min Vlog", "Custom Intro/Outro", "Thumbnail Design"],
  },
];

export const REVIEWS: Review[] = [
  {
    id: "1",
    author: "Samad Khan",
    content: "Aurex Studio delivers amazing video edits with great creativity and attention to detail Highly recommended!!!",
    rating: 5,
    date: "3 months ago",
  },
  {
    id: "2",
    author: "Cutting Room",
    content: "Amazing aesthetic studio😍🔥",
    rating: 5,
    date: "3 months ago",
  },
  {
    id: "3",
    author: "Gufran Gufran",
    content: "Nice Place Awesome Edits🔥🔥",
    rating: 5,
    date: "3 months ago",
  },
  {
    id: "4",
    author: "Sahab King",
    content: "Fantastic edits🤩",
    rating: 5,
    date: "3 months ago",
  },
];
