export interface User {
  id: number;
  email: string;
  full_name: string;
  role: 'admin' | 'hr' | 'hiring_manager' | 'employee' | 'inventory_manager';
  department?: string;
  is_active: boolean;
  created_at: string;
}

export interface JobPosting {
  id: number;
  job_title: string;
  department: string;
  experience_range?: string;
  status: 'open' | 'closed' | 'on_hold';
  fte_flex?: string;
  is_budgeted: boolean;
  job_description_url?: string;
  job_description_text?: string;
  required_skills?: string;
  created_by: number;
  created_at: string;
  updated_at: string;
}

export interface Referral {
  id: number;
  job_id: number;
  candidate_name: string;
  candidate_email: string;
  candidate_phone?: string;
  department?: string;
  experience?: string;
  skills?: string;
  referred_by: number;
  about_candidate?: string;
  resume_url?: string;
  candidate_photo_url?: string;
  status: 'submitted' | 'under_review' | 'shortlisted' | 'interview_scheduled' | 'selected' | 'rejected';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Asset {
  id: number;
  laptop_serial_number: string;
  charger_number?: string;
  mac_id?: string;
  category: 'laptop' | 'desktop' | 'monitor' | 'mouse' | 'keyboard' | 'headphones' | 'charger' | 'other';
  external_mouse?: string;
  headphones?: string;
  mouse_pad?: string;
  current_assignee_name?: string;
  current_assignee_user_id?: string;
  current_assignee_email?: string;
  assigned_date?: string;
  previous_assignee_name?: string;
  previous_assignee_user_id?: string;
  previous_assignee_date?: string;
  status: 'available' | 'assigned' | 'under_repair' | 'retired';
  notes?: string;
  procurement_date?: string;
  warranty_expiry?: string;
  created_at: string;
  updated_at: string;
}

export interface AssetHistory {
  id: number;
  assignee_name?: string;
  assignee_user_id?: string;
  assignee_email?: string;
  assigned_date?: string;
  returned_date?: string;
  notes?: string;
  created_at: string;
}