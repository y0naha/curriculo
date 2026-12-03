export interface ProfileLinks {
  email: string;
  linkedin: string;
  github: string;
  blog: string;
}

export interface Education {
  institution: string;
  qualification: string;
  period: string;
}

export interface LanguageProficiency {
  name: string;
  level: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  summary: string;
  avatar: string;
  links: ProfileLinks;
  education: Education;
  certifications: string[];
  languages: LanguageProficiency[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  highlights: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}
