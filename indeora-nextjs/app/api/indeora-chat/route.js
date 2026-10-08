// The existing site uses prepared replies until live AI is authorized and activated.
export async function POST() {
  return Response.json(
    { mode: "prepared" },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}
