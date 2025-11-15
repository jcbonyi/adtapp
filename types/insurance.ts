export type PolicyStatus = "active" | "pending" | "expired" | "cancelled";
export type ClaimStatus = "submitted" | "under_review" | "approved" | "rejected" | "paid";
export type PolicyType = "motor" | "health" | "life" | "property" | "travel";

export interface Policy {
  id: string;
  policyNumber: string;
  type: PolicyType;
  insurer: string;
  status: PolicyStatus;
  startDate: string;
  endDate: string;
  premium: number;
  coverAmount: number;
  description: string;
}

export interface Claim {
  id: string;
  claimNumber: string;
  policyId: string;
  policyNumber: string;
  type: PolicyType;
  status: ClaimStatus;
  submittedDate: string;
  amount: number;
  description: string;
  documents: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  idNumber: string;
  kycVerified: boolean;
  avatar?: string;
}
