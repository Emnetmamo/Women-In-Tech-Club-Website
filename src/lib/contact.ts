export const CLUB_EMAIL = "wit-cmu-africa@andrew.cmu.edu";

export type ContactMessage = { name: string; email: string; message: string };

/** "sent": delivered to the club. "email-app": handed to the visitor's email app to send. */
export type ContactResult = "sent" | "email-app";

const ENDPOINT = "https://api.web3forms.com/submit";

/** Sends a contact form message to the club. Throws if it could not be delivered. */
export async function sendContactMessage(
  { name, email, message }: ContactMessage,
  botcheck = false,
): Promise<ContactResult> {
  const accessKey = import.meta.env["VITE_WEB3FORMS_ACCESS_KEY"] as string | undefined;
  const subject = `Website message from ${name}`;

  if (!accessKey) {
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${CLUB_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return "email-app";
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: accessKey, subject, name, email, message, botcheck }),
  });
  const result = (await response.json()) as { success?: boolean; message?: string };
  if (!response.ok || !result.success) {
    throw new Error(result.message ?? `Contact form failed with status ${response.status}`);
  }
  return "sent";
}
