export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  department?: string;
  year?: number;
  onboarding_completed: boolean;
  created_at?: string;
}

export interface OnboardingAnswers {
  id: string;
  student_id: string;
  undergraduate_school: string;
  hospital_from: string;
  financial_challenge: boolean;
  financial_challenge_text?: string;
  language_barrier: boolean;
  working_environment: boolean;
  learning_process_appropriate: boolean;
  prior_information_problem: boolean;
  prior_information_explanation?: string;
  housing_issue: boolean;
  housing_preference?: 'look_by_myself' | 'need_assistance';
  suggestions: string;
  created_at: string;
  student_id_populated?: User;
}

export interface Message {
  id: string;
  sender_id: User;
  receiver_id: User;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  _id: string;
  user: {
    id: string;
    name: string;
    email: string;
    department?: string;
    year?: number;
    role?: string;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  department: string;
  year: number;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface OnboardingData {
  undergraduate_school: string;
  hospital_from: string;
  financial_challenge: boolean;
  financial_challenge_text?: string;
  language_barrier: boolean;
  working_environment: boolean;
  learning_process_appropriate: boolean;
  prior_information_problem: boolean;
  prior_information_explanation?: string;
  housing_issue: boolean;
  housing_preference?: 'look_by_myself' | 'need_assistance';
  suggestions: string;
}

export interface SendMessageData {
  receiver_id: string;
  message: string;
}
