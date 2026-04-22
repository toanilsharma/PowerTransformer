import { ReviewStatus } from '../../types';

export interface ContentRecord {
  id: string;
  title: string;
  status: ReviewStatus;
  lastReviewedOn: string;
  reviewer: string;
  scope: string;
}

export const statusLabel: Record<ReviewStatus, string> = {
  verified: 'Verified',
  'review-pending': 'Review Pending',
  informational: 'Informational',
};

export const statusClassName: Record<ReviewStatus, string> = {
  verified: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'review-pending': 'bg-amber-100 text-amber-800 border-amber-200',
  informational: 'bg-slate-100 text-slate-700 border-slate-200',
};
