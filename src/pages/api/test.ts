import type { APIContext } from "astro";

export async function GET({ clientAddress }: APIContext) {
  return Response.json({
    message: "Hello from API route",
    ip: clientAddress,
  });
}
