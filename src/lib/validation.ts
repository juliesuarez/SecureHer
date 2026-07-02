import { z } from "zod";
import { INCIDENT_TYPES } from "./types";

// Server-side validation for the incident report form. Never trust the client:
// this runs in the API route before anything touches the AI or the database.
export const incidentInputSchema = z.object({
  type: z.enum(INCIDENT_TYPES),
  description: z
    .string()
    .trim()
    .min(10, "Please describe what happened (at least 10 characters).")
    .max(5000, "Description is too long (max 5000 characters)."),
});

export type IncidentInput = z.infer<typeof incidentInputSchema>;
