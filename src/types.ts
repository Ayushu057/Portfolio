/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ResumeData {
  basics: {
    name: string;
    title: string;
    summary: string;
    location: string;
    email: string;
    phone: string;
    links: { name: string; url: string }[];
  };
  experience: {
    company: string;
    role: string;
    dates: string;
    location: string;
    bullets: string[];
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  education: {
    institution: string;
    degree: string;
    dates: string;
    gpa?: string;
  }[];
  certifications: string[];
  achievements: {
    item: string;
    context: string;
  }[];
  projects: {
    title: string;
    duration: string;
    description: string[];
    technologies: string[];
    link: string;
  }[];
  extra: string[];
}
