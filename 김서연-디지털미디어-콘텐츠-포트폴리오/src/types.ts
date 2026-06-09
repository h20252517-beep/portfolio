export interface ProjectDetail {
  title: string;
  period?: string;
  goals?: string;
  genre?: string;
  roles: string[];
  outputs?: {
    image?: string;
    docs?: string;
    slides?: string;
  };
  details?: string[];
  lessons: string[];
}

export interface SkillItem {
  name: string;
  stars: number;
  color: string;
  description: string;
}

export interface ActivityGroup {
  category: string;
  items: string[];
}
