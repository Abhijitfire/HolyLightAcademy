// Centralized provisional school profile, CMS state, and admission store.
// All provisional school details are clearly marked and editable via /admin/cms.

export type EnquiryStatus =
  | "NEW"
  | "CONTACTED"
  | "FOLLOW_UP_REQUIRED"
  | "VISIT_SCHEDULED"
  | "APPLICATION_STARTED"
  | "CONVERTED"
  | "CLOSED";

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "DOCUMENTS_PENDING"
  | "CORRECTION_REQUESTED"
  | "INTERACTION_SCHEDULED"
  | "APPROVED"
  | "REJECTED"
  | "AWAITING_FEE_PAYMENT"
  | "ADMISSION_CONFIRMED";

export interface SchoolProfile {
  name: string;
  taglineEn: string;
  taglineBn: string;
  establishedYear: string; // Provisional
  category: string;
  address: string;
  district: string;
  state: string;
  country: string;
  phone: string; // Provisional placeholder
  email: string; // Provisional placeholder
  officeHours: string;
  principalMessageEn: string;
  principalMessageBn: string;
  principalName: string; // Provisional
  admissionsOpen: boolean;
  activeSession: string;
}

export interface AdmissionEnquiry {
  id: string;
  enquiryCode: string;
  parentName: string;
  mobile: string;
  email?: string;
  studentName: string;
  studentDob?: string;
  currentSchool?: string;
  applyingClass: string;
  session: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: string;
}

export interface StatusTimelineItem {
  status: ApplicationStatus;
  message: string;
  timestamp: string;
}

export interface AdmissionApplication {
  id: string;
  applicationNumber: string;
  session: string;
  applyingClass: string;
  medium: "English" | "Bengali";
  status: ApplicationStatus;
  studentName: string;
  studentDob: string;
  gender: string;
  previousSchool?: string;
  previousClass?: string;
  fatherName: string;
  motherName: string;
  guardianName?: string;
  primaryMobile: string;
  email?: string;
  occupation?: string;
  villageLocality: string;
  postOffice: string;
  policeStation: string;
  district: string;
  state: string;
  pinCode: string;
  documents: { type: string; fileName: string; status: "PENDING" | "VERIFIED" | "RESUBMIT_REQUESTED" }[];
  feeStatus: "UNPAID" | "PENDING_VERIFICATION" | "VERIFIED";
  feeAmount?: number;
  feeMethod?: string;
  receiptNumber?: string;
  admissionNumber?: string;
  timeline: StatusTimelineItem[];
  createdAt: string;
}

export const INITIAL_SCHOOL_PROFILE: SchoolProfile = {
  name: "St. Xavier's School (Kamakhyaguri)",
  taglineEn: "Building Bright Futures Through Knowledge, Values and Excellence.",
  taglineBn: "জ্ঞান, মূল্যবোধ ও উৎকর্ষের মাধ্যমে উজ্জ্বল ভবিষ্যৎ নির্মাণ।",
  establishedYear: "Subject to School Confirmation",
  category: "Private Unaided, Co-educational School",
  address: "Kamakhyaguri & Uttar Kamakhyaguri, PIN 736202",
  district: "Alipurduar",
  state: "West Bengal",
  country: "India",
  phone: "To be confirmed by School Office",
  email: "admissions@stxavierskamakhyaguri.example",
  officeHours: "Monday – Saturday, 9:00 AM – 2:30 PM (Subject to Confirmation)",
  principalName: "Principal (Name to be confirmed by School)",
  principalMessageEn:
    "At St. Xavier's School (Kamakhyaguri), we believe every child carries a unique light of curiosity and potential. Our commitment is to nurture disciplined, compassionate, and confident learners in a safe and supportive environment.",
  principalMessageBn:
    "সেন্ট জেভিয়ার্স স্কুল (কামাখ্যাগুড়ি)-তে আমরা বিশ্বাস করি প্রতিটি শিশুর মধ্যেই কৌতূহল ও সম্ভাবনার এক অনন্য আলো রয়েছে। নিরাপদ ও সহায়ক পরিবেশে সুশৃঙ্খল, সহানুভূতিশীল ও আত্মবিশ্বাসী শিক্ষার্থী গড়ে তোলাই আমাদের লক্ষ্য।",
  admissionsOpen: true, // Configurable from Admin Dashboard
  activeSession: "2026–27",
};

export const CONFIGURABLE_CLASSES = [
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
];

export const DEMO_ENQUIRIES: AdmissionEnquiry[] = [
  {
    id: "enq-1",
    enquiryCode: "ENQ-2026-0001",
    parentName: "Subrata Roy (Demo)",
    mobile: "9800000001",
    email: "subrata.demo@example.com",
    studentName: "Aarav Roy",
    applyingClass: "Class I",
    session: "2026–27",
    status: "NEW",
    createdAt: "2026-11-28T10:30:00Z",
  },
  {
    id: "enq-2",
    enquiryCode: "ENQ-2026-0002",
    parentName: "Mitali Das (Demo)",
    mobile: "9800000002",
    studentName: "Ananya Das",
    applyingClass: "Class V",
    session: "2026–27",
    status: "VISIT_SCHEDULED",
    notes: "Parent requested campus tour on Friday.",
    createdAt: "2026-11-27T14:15:00Z",
  },
];

export const DEMO_APPLICATIONS: AdmissionApplication[] = [
  {
    id: "app-1",
    applicationNumber: "HLA-2026-0001",
    session: "2026–27",
    applyingClass: "Class III",
    medium: "English",
    status: "UNDER_REVIEW",
    studentName: "Rohan Chakraborty (Demo)",
    studentDob: "2018-05-14",
    gender: "Male",
    previousSchool: "Balapara Primary School",
    previousClass: "Class II",
    fatherName: "Debashis Chakraborty",
    motherName: "Piyali Chakraborty",
    primaryMobile: "9800000003",
    villageLocality: "Balapara",
    postOffice: "New Cooch Behar",
    policeStation: "Kotwali",
    district: "Cooch Behar",
    state: "West Bengal",
    pinCode: "736101",
    documents: [
      { type: "Student Photograph", fileName: "rohan_photo.jpg", status: "VERIFIED" },
      { type: "Birth Certificate", fileName: "rohan_birth_cert.pdf", status: "PENDING" },
    ],
    feeStatus: "UNPAID",
    timeline: [
      {
        status: "SUBMITTED",
        message: "Application submitted online.",
        timestamp: "2026-11-25 11:20 AM",
      },
      {
        status: "UNDER_REVIEW",
        message: "Application is being reviewed by the Admission Office.",
        timestamp: "2026-11-26 09:45 AM",
      },
    ],
    createdAt: "2026-11-25T11:20:00Z",
  },
];

// Client-side persistence helpers so Enquiries, Applications, Tracking, and Admin stay in sync
export function loadEnquiries(): AdmissionEnquiry[] {
  if (typeof window === "undefined") return DEMO_ENQUIRIES;
  const raw = window.localStorage.getItem("hla_enquiries");
  if (!raw) return DEMO_ENQUIRIES;
  try {
    return JSON.parse(raw) as AdmissionEnquiry[];
  } catch {
    return DEMO_ENQUIRIES;
  }
}

export function saveEnquiries(items: AdmissionEnquiry[]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("hla_enquiries", JSON.stringify(items));
  }
}

export function loadApplications(): AdmissionApplication[] {
  if (typeof window === "undefined") return DEMO_APPLICATIONS;
  const raw = window.localStorage.getItem("hla_applications");
  if (!raw) return DEMO_APPLICATIONS;
  try {
    return JSON.parse(raw) as AdmissionApplication[];
  } catch {
    return DEMO_APPLICATIONS;
  }
}

export function saveApplications(items: AdmissionApplication[]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("hla_applications", JSON.stringify(items));
  }
}
