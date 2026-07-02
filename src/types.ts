/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: "web" | "mobile" | "software" | "marketing" | "branding";
  iconName: string;
  subServices: string[];
  popular?: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  iconName: string;
  description: string;
}

export interface TechItem {
  name: string;
  category: "frontend" | "mobile" | "backend_db" | "tools_design";
  iconName: string;
  rating?: number; // visual mastery indicator
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "web" | "mobile" | "software" | "marketing";
  description: string;
  clientType: string;
  image: string;
  tags: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  company: string;
  review: string;
  rating: number;
  image: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  experience: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
}
