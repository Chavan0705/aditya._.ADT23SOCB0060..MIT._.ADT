// Portfolio data types and schema
export interface BasicDetails {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus: string;
  nationality: string;
}

export interface ContactDetails {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  city: string;
  state: string;
  country: string;
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
  description: string;
}

export interface Attachment {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  uploadedAt: string;
}

export interface FamilyDetails {
  fatherName: string;
  motherName: string;
  siblings: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export interface ExperienceEntry {
  id: string;
  companyName: string;
  position: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
  location: string;
}

export interface InternshipEntry {
  id: string;
  companyName: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  location: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  link: string;
  technologies: string;
  startDate: string;
  endDate: string;
}

export interface PublicationEntry {
  id: string;
  title: string;
  publisher: string;
  link: string;
  publicationDate: string;
  description: string;
}

export interface SeminarEntry {
  id: string;
  title: string;
  organizer: string;
  location: string;
  date: string;
  certificateLink: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  certificateLink: string;
  credentialId: string;
}

export interface PositionEntry {
  id: string;
  title: string;
  organization: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ReferenceEntry {
  id: string;
  name: string;
  position: string;
  company: string;
  email: string;
  phone: string;
  relationship: string;
}

export interface Portfolio {
  id: string;
  lastUpdated: string;
  resumeProfile: string;
  profilePictureUrl: string;
  basicDetails: BasicDetails;
  contactDetails: ContactDetails;
  education: EducationEntry[];
  attachments: Attachment[];
  familyDetails: FamilyDetails;
  professionalExperience: ExperienceEntry[];
  internship: InternshipEntry[];
  projects: ProjectEntry[];
  publications: PublicationEntry[];
  seminars: SeminarEntry[];
  certifications: CertificationEntry[];
  positionsOfResponsibility: PositionEntry[];
  otherDetails: string;
  references: ReferenceEntry[];
}

export const defaultPortfolio: Portfolio = {
  id: '',
  lastUpdated: new Date().toISOString(),
  resumeProfile: '',
  profilePictureUrl: '/placeholder-user.jpg',
  basicDetails: {
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    nationality: '',
  },
  contactDetails: {
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    portfolio: '',
    city: '',
    state: '',
    country: '',
  },
  education: [],
  attachments: [],
  familyDetails: {
    fatherName: '',
    motherName: '',
    siblings: '',
    emergencyContact: '',
    emergencyPhone: '',
  },
  professionalExperience: [],
  internship: [],
  projects: [],
  publications: [],
  seminars: [],
  certifications: [],
  positionsOfResponsibility: [],
  otherDetails: '',
  references: [],
};
