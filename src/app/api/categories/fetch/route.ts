export async function GET(request: Request) {
  try {
    const res = await fetch("http://localhost:54764/api/categories", {
      method: "GET",
    });

    if (!res || res.status !== 200) {
      return Response.json({ error: "Fetch was unsuccessful" }, { status: 500 });;
    }
    const json = await res.json();

    return Response.json({data: json});
  } catch (error) {
    return Response.json({ error }, { status: 500 });;
  }
}
