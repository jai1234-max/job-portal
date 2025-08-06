import { Job, Application, Candidate, Employer } from '../types';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Full Stack Developer',
    description: 'We are looking for an experienced Full Stack Developer to join our growing team. You will work on cutting-edge web applications using React, Node.js, and cloud technologies.',
    requirements: ['React.js', 'Node.js', 'TypeScript', 'AWS', '5+ years experience'],
    location: 'San Francisco, CA',
    type: 'FULL_TIME',
    experienceLevel: 'SENIOR',
    salary: {
      min: 120000,
      max: 180000,
      currency: 'USD'
    },
    employerId: '2',
    employer: {
      companyName: 'TechCorp Inc.',
      companyLogo: 'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop'
    },
    postedAt: '2024-01-20T10:00:00Z',
    deadline: '2024-02-20T23:59:59Z',
    isActive: true,
    applicationsCount: 23
  },
  {
    id: '2',
    title: 'Product Manager',
    description: 'Join our product team to drive the strategy and execution of our mobile applications. Work closely with engineering, design, and business teams.',
    requirements: ['Product Management', 'Agile', 'Analytics', '3+ years experience'],
    location: 'New York, NY',
    type: 'FULL_TIME',
    experienceLevel: 'MID',
    salary: {
      min: 100000,
      max: 140000,
      currency: 'USD'
    },
    employerId: '2',
    employer: {
      companyName: 'InnovateLabs',
      companyLogo: 'https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop'
    },
    postedAt: '2024-01-18T14:30:00Z',
    deadline: '2024-02-15T23:59:59Z',
    isActive: true,
    applicationsCount: 45
  },
  {
    id: '3',
    title: 'UX/UI Designer',
    description: 'Create beautiful and intuitive user experiences for our digital products. Work with cross-functional teams to deliver exceptional design solutions.',
    requirements: ['Figma', 'Adobe Creative Suite', 'User Research', '2+ years experience'],
    location: 'Remote',
    type: 'FULL_TIME',
    experienceLevel: 'MID',
    salary: {
      min: 80000,
      max: 120000,
      currency: 'USD'
    },
    employerId: '2',
    employer: {
      companyName: 'DesignStudio',
      companyLogo: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop'
    },
    postedAt: '2024-01-22T09:15:00Z',
    deadline: '2024-02-25T23:59:59Z',
    isActive: true,
    applicationsCount: 67
  },
  {
    id: '4',
    title: 'Data Scientist',
    description: 'Analyze complex datasets to drive business insights and build predictive models. Work with machine learning technologies and big data platforms.',
    requirements: ['Python', 'Machine Learning', 'SQL', 'Statistics', '3+ years experience'],
    location: 'Austin, TX',
    type: 'FULL_TIME',
    experienceLevel: 'SENIOR',
    salary: {
      min: 110000,
      max: 160000,
      currency: 'USD'
    },
    employerId: '2',
    employer: {
      companyName: 'DataTech Solutions',
      companyLogo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop'
    },
    postedAt: '2024-01-19T16:45:00Z',
    deadline: '2024-02-18T23:59:59Z',
    isActive: true,
    applicationsCount: 34
  },
  {
    id: '5',
    title: 'Frontend Developer Intern',
    description: 'Great opportunity for students or recent graduates to learn and grow in a supportive environment. Work on real projects with modern technologies.',
    requirements: ['HTML/CSS', 'JavaScript', 'React basics', 'Portfolio projects'],
    location: 'Los Angeles, CA',
    type: 'INTERNSHIP',
    experienceLevel: 'ENTRY',
    salary: {
      min: 20,
      max: 25,
      currency: 'USD'
    },
    employerId: '2',
    employer: {
      companyName: 'StartupHub',
      companyLogo: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop'
    },
    postedAt: '2024-01-21T11:20:00Z',
    deadline: '2024-02-21T23:59:59Z',
    isActive: true,
    applicationsCount: 156
  }
];

export const mockCandidates: Candidate[] = [
  {
    id: '1',
    email: 'candidate@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'CANDIDATE',
    createdAt: '2024-01-15T10:00:00Z',
    skills: ['React.js', 'TypeScript', 'Node.js', 'Python'],
    experience: 3,
    location: 'San Francisco, CA',
    phone: '+1-555-0123'
  }
];

export const mockEmployers: Employer[] = [
  {
    id: '2',
    email: 'employer@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'EMPLOYER',
    createdAt: '2024-01-10T10:00:00Z',
    companyName: 'TechCorp Inc.',
    companyDescription: 'Leading technology company focused on innovative solutions.',
    companyWebsite: 'https://techcorp.example.com',
    companySize: '100-500',
    industry: 'Technology'
  }
];

export const mockApplications: Application[] = [
  {
    id: '1',
    jobId: '1',
    candidateId: '1',
    status: 'PENDING',
    appliedAt: '2024-01-21T14:30:00Z',
    coverLetter: 'I am very interested in this position...',
    job: mockJobs[0],
    candidate: mockCandidates[0]
  }
];