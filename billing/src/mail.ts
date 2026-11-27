export async function sendEmail(accountId: number, template: string, data: Record<string, unknown>): Promise<void> {
  const resp = await fetch(`${process.env.MAILER_URL}/send`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ accountId, template, data }),
  });
  if (!resp.ok) throw new Error(`mailer: ${resp.status}`);
}
