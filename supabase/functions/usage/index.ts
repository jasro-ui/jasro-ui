// Receives from "jasro-ui add" which components were added. Nothing about the sender is read or kept.
import { createClient } from "npm:@supabase/supabase-js@2";

const NAME = /^[a-z][a-z0-9-]{0,40}$/;
const VERSION = /^\d{1,3}\.\d{1,3}\.\d{1,3}$/;

const database = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
);

Deno.serve(async (request) => {
  if (request.method !== "POST") return new Response(null, { status: 405 });
  const text = await request.text();
  if (text.length > 10_000) return new Response(null, { status: 413 });

  let body: { version?: unknown; names?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  const { version, names } = body ?? {};
  const isFine =
    typeof version === "string" &&
    VERSION.test(version) &&
    Array.isArray(names) &&
    names.length > 0 &&
    names.length <= 200 &&
    names.every((name) => typeof name === "string" && NAME.test(name));
  if (!isFine) return new Response(null, { status: 400 });

  const { error } = await database.rpc("count_added", { names, jasro_version: version });
  if (error) console.error(error.message);
  return new Response(null, { status: error ? 500 : 204 });
});
