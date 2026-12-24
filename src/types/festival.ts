export type AttendanceDay = 'both' | 'day_one' | 'day_two';

export type HackathonTrackId =
  | 'campus_innovation'
  | 'african_solutions'
  | 'open_innovation';

export type ParticipationMode = 'individual' | 'team';

export type InquiryRole =
  | 'partner_sponsor'
  | 'exhibitor'
  | 'volunteer'
  | 'mentor_judge'
  | 'speaker'
  | 'media';

export type ModalMode = 'register' | 'hackathon' | 'partner' | 'notify';

export interface RegistrationPayload {
  fullName: string;
  email: string;
  phone?: string;
  organization: string;
  category: 'student' | 'alumni' | 'faculty' | 'industry' | 'community' | 'guest';
  attendanceDay: AttendanceDay;
  dietaryOrAccessibility?: string;
}

export interface HackathonApplicationPayload {
  participationMode: ParticipationMode;
  teamName?: string;
  leadName: string;
  email: string;
  phone?: string;
  track: HackathonTrackId;
  primarySkill: string;
  teamSize: number;
  projectConcept: string;
  usesAi: boolean;
}

export interface PartnerInquiryPayload {
  name: string;
  email: string;
  organization: string;
  role: InquiryRole;
  message: string;
}

export interface NotifyPayload {
  email: string;
  interest: 'all' | 'hackathon' | 'day_one' | 'day_two';
}

export interface SubmissionResult {
  ok: boolean;
  referenceId: string;
  storage: 'supabase' | 'local';
  message: string;
}

export interface AgendaItem {
  id: string;
  time?: string;
  title: string;
  tag: string;
  stage: string;
  description: string;
  tone: 'bond' | 'mint' | 'gold' | 'teal' | 'coral' | 'ink';
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  tag: string;
}
