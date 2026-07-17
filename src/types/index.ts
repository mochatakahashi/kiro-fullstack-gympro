export type UserRole = "non_member" | "basic" | "vip" | "admin";

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  is_student_verified: boolean;
  student_discount_percent: number;
  avatar_url?: string;
  created_at: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tier: "basic" | "vip";
  price_monthly: number;
  features: string[];
  description: string;
}

export interface Coach {
  id: string;
  full_name: string;
  specialty: string;
  bio: string;
  avatar_url?: string;
  available: boolean;
}

export interface CoachBooking {
  id: string;
  user_id: string;
  coach_id: string;
  scheduled_at: string;
  duration_minutes: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  coach?: Coach;
}

export interface CheckIn {
  id: string;
  user_id: string;
  zone: "main_floor" | "vip_floor" | "boxing";
  checked_in_at: string;
}

export interface StudentVerification {
  id: string;
  user_id: string;
  method: "id_upload" | "edu_email";
  document_url?: string;
  edu_email?: string;
  status: "pending" | "approved" | "rejected";
  reviewed_at?: string;
}
