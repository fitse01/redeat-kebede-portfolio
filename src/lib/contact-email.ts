/**
 * Contact form delivery through EmailJS (https://www.emailjs.com), free plan.
 * EmailJS sends the message from Redeat's connected Gmail account using the
 * template saved in her EmailJS dashboard (HTML in docs/email-templates/).
 *
 * These IDs are public by design: they ship in the browser bundle and only allow
 * sending with her saved templates. Never put the EmailJS *private* key here.
 */
export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_lt3nbg5",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_hodbp4p",
  /** Optional second template that thanks the sender. Leave empty to skip. */
  autoReplyTemplateId: process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID || "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "W0xIJQAKzECKPwtoX",
};

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

async function send(templateId: string, params: Record<string, string>) {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: emailjsConfig.serviceId,
      template_id: templateId,
      user_id: emailjsConfig.publicKey,
      template_params: params,
    }),
  });
  if (!response.ok) throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
}

export async function sendContactMessage(msg: ContactMessage) {
  const sentAt = new Date().toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "medium",
    timeStyle: "short",
  });
  // Several names per value so both our template and EmailJS's default
  // "Contact Us" template ({{name}}, {{email}}, {{title}}, {{time}}) work.
  const params = {
    name: msg.name,
    from_name: msg.name,
    email: msg.email,
    from_email: msg.email,
    reply_to: msg.email,
    subject: msg.subject,
    title: msg.subject,
    message: msg.message,
    time: `${sentAt} ET`,
    sent_at: `${sentAt} ET`,
    page_url: typeof window === "undefined" ? "" : window.location.origin,
  };
  await send(emailjsConfig.templateId, params);
  if (emailjsConfig.autoReplyTemplateId) {
    // The thank-you email is nice to have; never fail the form because of it.
    await send(emailjsConfig.autoReplyTemplateId, params).catch(() => {});
  }
}
