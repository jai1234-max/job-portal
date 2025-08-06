export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'CANDIDATE' | 'EMPLOYER' | 'ADMIN';
  profilePicture?: string;
  createdAt: string;
}

export interface Candidate extends User {
  role: 'CANDIDATE';
  resume?: string;
  skills: string[];
  experience: number;
  location: string;
  phone?: string;
}

export interface Employer extends User {
  role: 'EMPLOYER';
  companyName: string;
  companyDescription?: string;
  companyWebsite?: string;
  companySize?: string;
  industry?: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  type: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP';
  experienceLevel: 'ENTRY' | 'MID' | 'SENIOR' | 'LEAD';
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  employerId: string;
  employer: {
    companyName: string;
    companyLogo?: string;
  };
  postedAt: string;
  deadline?: string;
  isActive: boolean;
  applicationsCount: number;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  status: 'PENDING' | 'REVIEWED' | 'INTERVIEWED' | 'ACCEPTED' | 'REJECTED';
  appliedAt: string;
  coverLetter?: string;
  job: Job;
  candidate: Candidate;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface JobFilters {
  search?: string;
  location?: string;
  type?: string;
  experienceLevel?: string;
  salaryMin?: number;
}