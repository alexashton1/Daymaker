import { SUPABASE_URL } from "@/lib/env";

export const PHOTO_BUCKET = "job-photos";

export function photoUrl(path: string): string {
  return `${SUPABASE_URL}/storage/v1/object/public/${PHOTO_BUCKET}/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}
