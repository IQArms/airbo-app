type WelcomeEmailInput = { name: string; email: string };

export async function sendWelcomeEmail({ name, email }: WelcomeEmailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const replyTo = process.env.EMAIL_REPLY_TO ?? "airbo.platform@gmail.com";
  if (!apiKey || !from) return { sent: false, skipped: true } as const;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      ...(replyTo ? { reply_to: replyTo } : {}),
      to: [email],
      subject: "Üdv az Air-Bo-ban",
      text: `Szia ${name}!\n\nElindult a személyes energiautad az Air-Bo-ban. A felmérésed, az ajánlásaid és a programjaid most már a profilodhoz kapcsolódnak.\n\nNyisd meg az Air-Bo-t: ${process.env.NEXT_PUBLIC_APP_URL ?? "https://airbo-app.vercel.app"}/app\n\nAz Air-Bo csapata`,
    }),
  });
  if (!response.ok) throw new Error(`Email delivery failed: ${response.status}`);
  return { sent: true, skipped: false } as const;
}
