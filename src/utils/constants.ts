// API Base URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  HR: 'hr',
  HIRING_MANAGER: 'hiring_manager',
  EMPLOYEE: 'employee',
  INVENTORY_MANAGER: 'inventory_manager',
} as const;

// Job Status
export const JOB_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
  ON_HOLD: 'on_hold',
} as const;

// Referral Status
export const REFERRAL_STATUS = {
  SUBMITTED: 'submitted',
  UNDER_REVIEW: 'under_review',
  SHORTLISTED: 'shortlisted',
  INTERVIEW_SCHEDULED: 'interview_scheduled',
  SELECTED: 'selected',
  REJECTED: 'rejected',
} as const;

// Asset Status
export const ASSET_STATUS = {
  AVAILABLE: 'available',
  ASSIGNED: 'assigned',
  UNDER_REPAIR: 'under_repair',
  RETIRED: 'retired',
} as const;

// Status Colors for Badges
export const STATUS_COLORS = {
  // Job Status
  open: 'success',
  closed: 'gray',
  on_hold: 'warning',
  
  // Referral Status
  submitted: 'info',
  under_review: 'warning',
  shortlisted: 'info',
  interview_scheduled: 'warning',
  selected: 'success',
  rejected: 'error',
  
  // Asset Status
  available: 'success',
  assigned: 'info',
  under_repair: 'warning',
  retired: 'gray',
} as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// Date Formats
export const DATE_FORMAT = 'MMM dd, yyyy';
export const DATETIME_FORMAT = 'MMM dd, yyyy HH:mm';

// Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
} as const;

// Navigation Menu Items
export const MENU_ITEMS = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: 'LayoutDashboard',
    roles: ['admin', 'hr', 'hiring_manager', 'employee', 'inventory_manager'],
  },
  {
    name: 'Job Postings',
    path: '/jobs',
    icon: 'Briefcase',
    roles: ['admin', 'hr', 'hiring_manager', 'employee'],
  },
  {
    name: 'Referrals',
    path: '/referrals',
    icon: 'Users',
    roles: ['admin', 'hr', 'hiring_manager', 'employee'],
  },
  {
    name: 'Inventory',
    path: '/inventory',
    icon: 'Package',
    roles: ['admin', 'inventory_manager'],
  },
];