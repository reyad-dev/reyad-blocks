import type { APIRoute, GetStaticPaths } from "astro";
import { blocks } from "../../lib/registry";
import { registryItem } from "../../lib/shadcn";

export const getStaticPaths: GetStaticPaths = () => blocks.map((b) => ({ params: { name: b.slug } }));

export const GET: APIRoute = ({ params }) => {
  const block = blocks.find((b) => b.slug === params.name)!;
  return new Response(JSON.stringify(registryItem(block), null, 2), { headers: { "Content-Type": "application/json" } });
};
