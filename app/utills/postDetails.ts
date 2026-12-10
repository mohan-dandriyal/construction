import { blogData as data } from "@/app/utills/templateData";

export interface PostSection {
  title: string;
  accent: string;
  image?: string;
  paragraphs: string[];
  quote?: string;
}

export interface Post {
  id: string;
  slug?: string;
  day: string;
  monthYear: string;
  category: string;
  title: string;
  accent: string;
  lead: string;
  intro: string;
  image: string;
  imageAlt: string;
  sections: PostSection[];
}

export const posts: Post[] = data.posts;
