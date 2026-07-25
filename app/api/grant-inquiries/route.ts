import grants from "@/data/grants.json";

export const runtime = "edge";

export function GET() {
  return Response.redirect(grants.applicationUrl, 307);
}

export function POST() {
  return Response.json(
    {
      error:
        "The previous website application is closed. Individual applications are accepted through the official form.",
      applicationUrl: grants.applicationUrl
    },
    {
      status: 410,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    }
  );
}
