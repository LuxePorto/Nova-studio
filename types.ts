export interface Project {
  id: number;
  title: string;
  client: string;
  description: string;
  imageUrl: string;
  tagline: string;
  challenge: string;
  solution: string;
  impact: string;
  gallery: string[];
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  content: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
}

export interface TeamMember {
  id: number;
  name: string;
  title: string;
  imageUrl: string;
  bio: string;
  linkedinUrl: string;
}
