// Shared between the contact Server Action and the form ("use server" files may only export async functions).

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: Record<string, string>;
};

export const INQUIRY_TYPES = [
  "Full-time role",
  "Contract / freelance project",
  "Design consulting",
  "Something else",
] as const;
