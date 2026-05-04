create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company_name text,
  role text default 'admin',
  created_at timestamptz default now()
);

create table if not exists assessment_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  trade text not null default 'HVAC',
  role_type text not null default 'Service Technician',
  version integer not null default 1,
  is_active boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  assessment_template_id uuid references assessment_templates(id) on delete cascade,
  section text not null,
  question_order integer not null,
  question_type text not null check (question_type in ('short_answer','multiple_choice','long_answer')),
  prompt text not null,
  choices jsonb,
  max_points integer not null default 5,
  expected_answer text,
  red_flags text,
  created_at timestamptz default now()
);

create table if not exists invites (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid references auth.users(id) on delete cascade,
  assessment_template_id uuid references assessment_templates(id),
  invite_token text unique not null,
  candidate_name text,
  candidate_email text,
  target_role text,
  expected_level text check (expected_level in ('entry','junior','mid','senior')),
  employer_notes text,
  status text not null default 'pending' check (status in ('pending','submitted','expired')),
  expires_at timestamptz,
  created_at timestamptz default now()
);
create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  invite_id uuid references invites(id) on delete cascade,
  assessment_template_id uuid references assessment_templates(id),
  candidate_name text not null,
  candidate_email text not null,
  submitted_at timestamptz default now(),
  auto_score numeric,
  manual_score numeric,
  review_status text not null default 'needs_review' check (review_status in ('needs_review','reviewed','report_ready')),
  admin_summary text,
  created_at timestamptz default now()
);
create table if not exists answers (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid references submissions(id) on delete cascade,
  question_id uuid references questions(id) on delete cascade,
  answer_text text,
  selected_choice text,
  auto_points numeric,
  manual_points numeric,
  admin_notes text,
  created_at timestamptz default now()
);
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid references submissions(id) on delete cascade,
  overall_score numeric not null,
  diagnostic_score numeric,
  safety_score numeric,
  technical_score numeric,
  communication_score numeric,
  documentation_score numeric,
  recommended_role_fit text,
  strengths text[],
  concerns text[],
  follow_up_questions text[],
  training_plan text[],
  final_recommendation text,
  created_at timestamptz default now()
);
