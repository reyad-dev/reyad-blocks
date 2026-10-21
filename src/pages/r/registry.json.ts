import type { APIRoute } from "astro";
import { blocks } from "../../lib/registry";
import { registryIndex } from "../../lib/shadcn";

export const GET: APIRoute = ({ site }) => {
  const home = new URL(import.meta.env.BASE_URL, site).href;
  return new Response(JSON.stringify(registryIndex(blocks, home), null, 2), { headers: { "Content-Type": "application/json" } });
};
