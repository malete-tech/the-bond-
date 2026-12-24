import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  HackathonApplicationPayload,
  NotifyPayload,
  PartnerInquiryPayload,
  RegistrationPayload,
  SubmissionResult,
} from '../types/festival';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-ref') &&
    !supabaseAnonKey.includes('your-anon-public-key'),
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

function generateRef(prefix: string): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${num}`;
}

function saveLocal(key: string, record: Record<string, unknown>): void {
  try {
    const existing = JSON.parse(localStorage.getItem(key) ?? '[]') as Record<string, unknown>[];
    existing.unshift({ ...record, savedAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export async function submitRegistration(
  payload: RegistrationPayload,
): Promise<SubmissionResult> {
  const referenceId = generateRef('KTF27');

  if (supabase) {
    const { error } = await supabase.from('registrations').insert({
      reference_id: referenceId,
      full_name: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone?.trim() || null,
      organization: payload.organization.trim(),
      category: payload.category,
      attendance_day: payload.attendanceDay,
      accessibility_notes: payload.dietaryOrAccessibility?.trim() || null,
    });
    if (error) {
      throw new Error(error.message || 'Could not save registration right now.');
    }
    return {
      ok: true,
      referenceId,
      storage: 'supabase',
      message: 'Your free festival pass reservation has been recorded.',
    };
  }

  saveLocal('ktf_registrations', { referenceId, ...payload });
  return {
    ok: true,
    referenceId,
    storage: 'local',
    message:
      'Reservation saved locally in preview mode. Connect Supabase env keys to persist to the live database.',
  };
}

export async function submitHackathonApplication(
  payload: HackathonApplicationPayload,
): Promise<SubmissionResult> {
  const referenceId = generateRef('BOND-HK');

  if (supabase) {
    const { error } = await supabase.from('hackathon_applications').insert({
      reference_id: referenceId,
      participation_mode: payload.participationMode,
      team_name: payload.teamName?.trim() || null,
      lead_name: payload.leadName.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone?.trim() || null,
      track: payload.track,
      primary_skill: payload.primarySkill.trim(),
      team_size: payload.teamSize,
      project_concept: payload.projectConcept.trim(),
      uses_ai: payload.usesAi,
    });
    if (error) {
      throw new Error(error.message || 'Could not submit hackathon application.');
    }
    return {
      ok: true,
      referenceId,
      storage: 'supabase',
      message: 'Your BOND Hackathon application has been received.',
    };
  }

  saveLocal('ktf_hackathon_apps', { referenceId, ...payload });
  return {
    ok: true,
    referenceId,
    storage: 'local',
    message:
      'Application saved locally in preview mode. Connect Supabase env keys to persist to the live database.',
  };
}

export async function submitPartnerInquiry(
  payload: PartnerInquiryPayload,
): Promise<SubmissionResult> {
  const referenceId = generateRef('BOND-PT');

  if (supabase) {
    const { error } = await supabase.from('partner_inquiries').insert({
      reference_id: referenceId,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      organization: payload.organization.trim(),
      role: payload.role,
      message: payload.message.trim(),
    });
    if (error) {
      throw new Error(error.message || 'Could not send inquiry right now.');
    }
    return {
      ok: true,
      referenceId,
      storage: 'supabase',
      message: 'Thank you! The Malete Tech Forum team will follow up shortly.',
    };
  }

  saveLocal('ktf_partner_inquiries', { referenceId, ...payload });
  return {
    ok: true,
    referenceId,
    storage: 'local',
    message:
      'Inquiry saved locally in preview mode. Connect Supabase env keys to persist to the live database.',
  };
}

export async function submitDateAlert(payload: NotifyPayload): Promise<SubmissionResult> {
  const referenceId = generateRef('KTF-ALERT');

  if (supabase) {
    const { error } = await supabase.from('date_alerts').insert({
      reference_id: referenceId,
      email: payload.email.trim().toLowerCase(),
      interest: payload.interest,
    });
    if (error) {
      throw new Error(error.message || 'Could not save alert subscription.');
    }
    return {
      ok: true,
      referenceId,
      storage: 'supabase',
      message: 'You are on the list! We will share venue details and festival updates with you.',
    };
  }

  saveLocal('ktf_date_alerts', { referenceId, ...payload });
  return {
    ok: true,
    referenceId,
    storage: 'local',
    message:
      'Alert saved locally in preview mode. You will be notified once official dates go live.',
  };
}
