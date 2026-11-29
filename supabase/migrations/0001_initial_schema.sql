-- ============================================================================
-- The Holy Light Academy — PostgreSQL / Supabase Initial Schema
-- ============================================================================
-- Covers: School Profile, Academic Sessions, Classes, Users & RBAC,
-- Enquiries, Applications, Documents, Status History, Reviews, Interactions,
-- Fees & Receipts, Students, CMS Pages, Faculty, Facilities, Gallery,
-- Announcements, Notifications, and Audit Logs.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. SCHOOLS & CONFIGURATION
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'The Holy Light Academy',
  tagline TEXT,
  established_year INTEGER,
  category TEXT DEFAULT 'Private Unaided, Co-educational',
  address_line TEXT NOT NULL DEFAULT 'Balapara, New Cooch Behar',
  district TEXT NOT NULL DEFAULT 'Cooch Behar',
  state TEXT NOT NULL DEFAULT 'West Bengal',
  pin_code TEXT,
  country TEXT NOT NULL DEFAULT 'India',
  phone TEXT,
  email TEXT,
  office_hours TEXT,
  affiliation_info TEXT, -- Provisional: editable by admin
  registration_number TEXT, -- Provisional: editable by admin
  logo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. ACADEMIC SESSIONS
CREATE TABLE academic_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- e.g. '2026-27'
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  admissions_open BOOLEAN NOT NULL DEFAULT FALSE, -- Closed by default
  admission_start_date DATE,
  admission_end_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, name)
);

-- 3. CLASSES & SECTIONS
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- e.g. 'Class I', 'Class II' ... 'Class VIII'
  display_order INTEGER NOT NULL,
  medium_options TEXT[] NOT NULL DEFAULT ARRAY['English', 'Bengali'],
  is_admission_open BOOLEAN NOT NULL DEFAULT FALSE,
  seat_capacity INTEGER,
  min_age_years INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, name)
);

CREATE TABLE sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- e.g. 'A', 'B'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (class_id, name)
);

-- 4. USERS & ROLE-BASED ACCESS CONTROL
CREATE TYPE app_role AS ENUM (
  'SUPER_ADMIN',
  'PRINCIPAL',
  'ADMISSION_ADMIN',
  'ACCOUNTS_ADMIN',
  'CONTENT_ADMIN'
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE, -- Maps to Supabase auth.users.id
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, role)
);

-- 5. ADMISSION ENQUIRIES
CREATE TYPE enquiry_status AS ENUM (
  'NEW',
  'CONTACTED',
  'FOLLOW_UP_REQUIRED',
  'VISIT_SCHEDULED',
  'APPLICATION_STARTED',
  'CONVERTED',
  'CLOSED'
);

CREATE TABLE admission_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_code TEXT UNIQUE NOT NULL, -- e.g. ENQ-2026-0001
  session_id UUID NOT NULL REFERENCES academic_sessions(id),
  applying_class_id UUID NOT NULL REFERENCES classes(id),
  parent_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  student_name TEXT NOT NULL,
  student_dob DATE,
  current_school TEXT,
  status enquiry_status NOT NULL DEFAULT 'NEW',
  follow_up_notes TEXT,
  assigned_to UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_enquiries_mobile_student ON admission_enquiries(mobile, student_name, session_id);
CREATE INDEX idx_enquiries_status ON admission_enquiries(status);

-- 6. ADMISSION APPLICATIONS
CREATE TYPE application_status AS ENUM (
  'DRAFT',
  'SUBMITTED',
  'UNDER_REVIEW',
  'DOCUMENTS_PENDING',
  'CORRECTION_REQUESTED',
  'INTERACTION_SCHEDULED',
  'APPROVED',
  'REJECTED',
  'AWAITING_FEE_PAYMENT',
  'ADMISSION_CONFIRMED'
);

CREATE SEQUENCE IF NOT EXISTS application_ref_seq START 1;

CREATE TABLE admission_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_number TEXT UNIQUE NOT NULL, -- Server-generated: HLA-YYYY-XXXX
  recovery_token UUID UNIQUE NOT NULL DEFAULT gen_random_uuid(),
  enquiry_id UUID REFERENCES admission_enquiries(id),
  session_id UUID NOT NULL REFERENCES academic_sessions(id),
  applying_class_id UUID NOT NULL REFERENCES classes(id),
  medium TEXT NOT NULL DEFAULT 'English',
  status application_status NOT NULL DEFAULT 'DRAFT',

  -- Step 1: Student Info
  student_name TEXT NOT NULL,
  student_dob DATE NOT NULL,
  gender TEXT NOT NULL,
  previous_school TEXT,
  previous_class TEXT,

  -- Step 2: Parent / Guardian Info
  father_name TEXT NOT NULL,
  mother_name TEXT NOT NULL,
  guardian_name TEXT,
  primary_mobile TEXT NOT NULL,
  secondary_mobile TEXT,
  email TEXT,
  occupation TEXT,

  -- Step 3: Address Info
  house_number TEXT,
  village_locality TEXT NOT NULL,
  post_office TEXT NOT NULL,
  police_station TEXT NOT NULL,
  district TEXT NOT NULL DEFAULT 'Cooch Behar',
  state TEXT NOT NULL DEFAULT 'West Bengal',
  pin_code TEXT NOT NULL,

  -- Step 5: Declaration
  declaration_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  privacy_consent BOOLEAN NOT NULL DEFAULT FALSE,
  submitted_at TIMESTAMPTZ,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_applications_number ON admission_applications(application_number);
CREATE INDEX idx_applications_status ON admission_applications(status);

-- 7. APPLICATION DOCUMENTS (Private Storage Only)
CREATE TYPE document_verification_status AS ENUM (
  'PENDING',
  'VERIFIED',
  'REJECTED',
  'RESUBMIT_REQUESTED'
);

CREATE TABLE application_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES admission_applications(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL, -- 'STUDENT_PHOTO', 'BIRTH_CERTIFICATE', 'TRANSFER_CERTIFICATE', 'ACADEMIC_RECORD'
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL, -- Private bucket path; never public URL
  mime_type TEXT NOT NULL,
  file_size_bytes INTEGER NOT NULL,
  verification_status document_verification_status NOT NULL DEFAULT 'PENDING',
  reviewer_note TEXT,
  verified_by UUID REFERENCES users(id),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. APPLICATION STATUS HISTORY (Parent-visible timeline + Internal notes separated)
CREATE TABLE application_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES admission_applications(id) ON DELETE CASCADE,
  status application_status NOT NULL,
  parent_visible_message TEXT,
  internal_note TEXT, -- Never exposed to parent tracking API
  changed_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. ADMISSION REVIEWS & INTERACTIONS
CREATE TABLE admission_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES admission_applications(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES users(id),
  decision TEXT NOT NULL, -- 'FORWARDED_TO_PRINCIPAL', 'APPROVED', 'REJECTED', 'CORRECTION_REQUESTED'
  remarks TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE admission_interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES admission_applications(id) ON DELETE CASCADE,
  scheduled_at TIMESTAMPTZ NOT NULL,
  mode TEXT NOT NULL DEFAULT 'IN_PERSON',
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. FEE STRUCTURES, PAYMENTS & RECEIPTS
CREATE TABLE fee_structures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES academic_sessions(id),
  class_id UUID NOT NULL REFERENCES classes(id),
  admission_fee NUMERIC(10, 2) NOT NULL DEFAULT 0,
  tuition_fee NUMERIC(10, 2) NOT NULL DEFAULT 0,
  other_charges NUMERIC(10, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (session_id, class_id)
);

CREATE TYPE payment_method AS ENUM ('CASH', 'UPI', 'BANK_TRANSFER', 'CHEQUE', 'ONLINE_GATEWAY');
CREATE TYPE payment_verification_status AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

CREATE TABLE fee_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES admission_applications(id) ON DELETE CASCADE,
  amount NUMERIC(10, 2) NOT NULL,
  method payment_method NOT NULL,
  transaction_reference TEXT,
  payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
  verification_status payment_verification_status NOT NULL DEFAULT 'PENDING',
  verified_by UUID REFERENCES users(id),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE payment_receipts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_id UUID UNIQUE NOT NULL REFERENCES fee_payments(id) ON DELETE CASCADE,
  receipt_number TEXT UNIQUE NOT NULL,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. CONFIRMED STUDENTS
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admission_number TEXT UNIQUE NOT NULL,
  application_id UUID UNIQUE NOT NULL REFERENCES admission_applications(id),
  session_id UUID NOT NULL REFERENCES academic_sessions(id),
  class_id UUID NOT NULL REFERENCES classes(id),
  section_id UUID REFERENCES sections(id),
  full_name TEXT NOT NULL,
  dob DATE NOT NULL,
  gender TEXT NOT NULL,
  father_name TEXT NOT NULL,
  mother_name TEXT NOT NULL,
  primary_mobile TEXT NOT NULL,
  admitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. CMS, FACULTY, FACILITIES, GALLERY, ANNOUNCEMENTS
CREATE TABLE website_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_bn TEXT,
  content_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  updated_by UUID REFERENCES users(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE faculty (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  subject TEXT,
  qualification TEXT,
  experience_years INTEGER,
  bio TEXT,
  photo_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bn TEXT,
  description_en TEXT NOT NULL,
  description_bn TEXT,
  icon_name TEXT,
  image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE gallery_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en TEXT NOT NULL,
  name_bn TEXT,
  slug TEXT UNIQUE NOT NULL
);

CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES gallery_categories(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  parent_consent_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bn TEXT,
  body_en TEXT NOT NULL,
  body_bn TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. NOTIFICATIONS & AUDIT LOGS
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_type TEXT NOT NULL, -- 'PARENT', 'ADMIN'
  recipient_contact TEXT NOT NULL,
  channel TEXT NOT NULL, -- 'EMAIL', 'WHATSAPP', 'IN_APP'
  subject TEXT,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'QUEUED',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. ROW LEVEL SECURITY (RLS)
ALTER TABLE admission_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE admission_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Example RLS: Only authenticated staff can read/write enquiries & applications in admin
CREATE POLICY "Staff can manage enquiries" ON admission_enquiries
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Staff can manage applications" ON admission_applications
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Staff can manage documents" ON application_documents
  FOR ALL USING (auth.role() = 'authenticated');
