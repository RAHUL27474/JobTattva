export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  status: "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED";
  appliedDate: Date;
  createdAt: Date;
  updatedAt: Date;
}