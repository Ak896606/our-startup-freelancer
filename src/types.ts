export interface Track {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide icons
  tags: string[];
  techStack: string[];
}

export interface StatsItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  subtext: string;
  iconName: string;
}

export interface WhyJoinItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string; // 'purple' | 'cyan' | 'blue' | 'magenta'
}

export interface TimelineItem {
  id: string;
  phase: string;
  title: string;
  date: string;
  timeLine: string;
  description: string;
  status: 'completed' | 'active' | 'upcoming';
}

export interface PrizeCard {
  id: string;
  rank: '1st' | '2nd' | '3rd' | 'special';
  title: string;
  amount: string;
  description: string;
  perks: string[];
  glow: string; // tailwind glow color
  iconName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: 'title' | 'platinum' | 'gold' | 'silver' | 'partner';
  logoType: string; // SVG element key or text
}
