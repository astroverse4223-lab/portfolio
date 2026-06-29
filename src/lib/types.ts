export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  language: string | null;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
  fork: boolean;
  archived: boolean;
  default_branch: string;
  license: { name: string; spdx_id: string } | null;
  visibility: string;
  image?: string;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  public_gists: number;
  created_at: string;
  updated_at: string;
  blog: string | null;
  location: string | null;
  email: string | null;
  company: string | null;
  twitter_username: string | null;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
  years: number;
  category: "frontend" | "backend" | "database" | "tools" | "3d" | "ai";
  color: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  tags?: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
  color: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface TerminalLine {
  id: string;
  type: "input" | "output" | "error" | "success" | "info";
  content: string;
}

export interface ProjectFilter {
  label: string;
  active: boolean;
}

export type SortOption = "stars" | "updated" | "created" | "name";

export interface LanguageStat {
  name: string;
  count: number;
  color: string;
  percentage: number;
}
