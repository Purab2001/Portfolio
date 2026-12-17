export type Box = { name: string; tech: string; pending?: boolean };

export type Decision = { title: string; context: string; decision: string; why: string };

export type CaseStudy = {
  id: string;
  sheet: string;
  name: string;
  kind: string;
  url: string;
  img: ImageMetadata;
  imgAlt: string;
  role: string;
  team: string;
  year: string;
  summary: string;
  system: { apps: Box[]; services: Box[]; data: Box[] };
  notes: string[];
  stack: string[];

  // Case study page
  description: string; // meta description, ~150 characters
  platforms: string;
  status: string;
  tldr: string[];
  brief: string[];
  owned: string[];
  notOwned?: string[];
  decisions: Decision[];
  systemNote: string;
  stackGroups: { label: string; items: string[] }[];
  outcome: string[];
  // Caption for each screenshot in src/assets/work/<id>/, keyed by file name without extension.
  captions: Record<string, string>;
};
