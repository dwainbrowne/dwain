// Cloudflare Pages Function: POST /api/free-guide
//
// A visitor asks for one of the free starter guides on /free with a name and
// an email; the response carries the download links. All the logic (server
// validation, duplicates, the per-IP limit, honest failures) is in
// lib/free-guide.ts. Storage is the FREE_GUIDES KV binding on the Pages
// project. Without it this answers 503 and never fakes a success.
// Nothing here sends email.

import { handleFreeGuide, type FreeGuideEnv } from "../../lib/free-guide";

export async function onRequest({ request, env }: { request: Request; env: FreeGuideEnv }): Promise<Response> {
  return handleFreeGuide(request, env);
}
