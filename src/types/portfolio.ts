export interface Project {
  id: string;
  num: string;
  title: string;
  category: string;
  type: string;
  stack: string;
  year: string;
  image: string;
  link: string;
}

export interface Capability {
  id: string;
  num: string;
  name: string;
  detail: string;
}

export interface Stat {
  target: number;
  unit: string;
  label: string;
}

export interface MomentItem {
  id: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
}
