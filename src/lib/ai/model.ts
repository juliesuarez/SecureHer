// One place for the Gemini model name. Older names (e.g. gemini-1.5-flash) have
// been retired by Google. If AI answers stop working, check the current model
// list at https://ai.google.dev/gemini-api/docs/models and set GEMINI_MODEL.
export function geminiModel(): string {
  return process.env.GEMINI_MODEL || "gemini-2.5-flash";
}
