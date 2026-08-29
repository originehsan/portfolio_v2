// NOTE: ehsan_resume_sde_3x.pdf must be added to /public — it was not attached
// to this change, so the file does not exist on disk yet. Add it before deploy.
export const resumeUrl = "/ehsan_resume_sde_3x.pdf";

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
