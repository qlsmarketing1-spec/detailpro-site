/* Shared between the server wrapper (measures files) and the client stage. */
export type ClipId = 'pipeline' | 'calendar' | 'timeclock' | 'review' | 'reactivation';
/** Measured on disk by MachineSection (server): desktop size, plus the 1:1 phone cut when it exists. */
export type ClipSizes = Record<ClipId, { w: number; h: number; m: { w: number; h: number } | null }>;

export const CLIP_FILES: Record<ClipId, string> = {
  pipeline: 'service-foundry-crm-pipeline-lead-moves-no-totals',
  calendar: 'service-foundry-crm-job-lands-on-calendar',
  timeclock: 'service-foundry-crm-time-clock-job-in-progress',
  review: 'service-foundry-crm-review-request-automation',
  reactivation: 'service-foundry-crm-reactivation-follow-up',
};
