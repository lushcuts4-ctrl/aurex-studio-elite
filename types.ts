export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  videoUrl?: string;
  description: string;
  client: string;
  deliverables: string[];
}

export interface Review {
  id: string;
  author: string;
  content: string;
  rating: number;
  date: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
