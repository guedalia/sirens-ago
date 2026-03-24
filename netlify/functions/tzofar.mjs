export default async (req) => {
  const url = new URL(req.url);
  const since = url.searchParams.get("since") || "0";
  const sinceSec = parseInt(since);

  const now = new Date();
  const sinceDate = new Date(sinceSec * 1000);
  const fromDay = sinceDate.toISOString().split("T")[0];
  const toDay = now.toISOString().split("T")[0];

  const tzofarUrl = `https://api.tzevaadom.co.il/alerts-history?fromDate=${fromDay}&toDate=${toDay}`;
  const res = await fetch(tzofarUrl);
  const records = await res.json();

  let count = 0;
  for (const r of records) {
    if (!r.alerts) continue;
    for (const a of r.alerts) {
      if (a.time >= sinceSec) count++;
    }
  }

  return new Response(JSON.stringify({ count }), {
    headers: { "Content-Type": "application/json" },
  });
};
