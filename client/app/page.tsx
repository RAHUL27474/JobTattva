export default async function HomePage() {
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

  let message = "";
  try {
    const res = await fetch(`${apiBase}/api/health`, { cache: "no-store" });
    const data = await res.json();
    message = data?.message ?? "";
  } catch {
    message = "API not reachable";
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>JobTattva</h1>
      <p>Server health: {message}</p>
    </main>
  );
}

