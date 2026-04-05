const { ADMIN_NOTIFY_EMAIL, RESEND_API_KEY } = require("../config");

async function sendMail({ subject, html, text }) {
  if (!ADMIN_NOTIFY_EMAIL || !RESEND_API_KEY) {
    return { delivered: false, skipped: true };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "VBDF 2047 <onboarding@resend.dev>",
      to: [ADMIN_NOTIFY_EMAIL],
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const payload = await response.text();
    throw new Error(payload || "Failed to send email notification.");
  }

  return { delivered: true };
}

module.exports = {
  async sendContactNotification(contact) {
    const message = [
      `Name: ${contact.name}`,
      `Email: ${contact.email}`,
      `Phone: ${contact.phone}`,
      `Organization: ${contact.organization || "-"}`,
      `Subject: ${contact.subject || "-"}`,
      `Message: ${contact.message}`,
    ].join("\n");

    return sendMail({
      subject: `New VBDF contact request from ${contact.name}`,
      text: message,
      html: `<pre>${message.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</pre>`,
    });
  },
  async sendMembershipNotification(inquiry) {
    const message = [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone}`,
      `Organization: ${inquiry.organization || "-"}`,
      `Role: ${inquiry.role}`,
      `Area of Interest: ${inquiry.interest}`,
    ].join("\n");

    return sendMail({
      subject: `New VBDF membership inquiry from ${inquiry.name}`,
      text: message,
      html: `<pre>${message.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</pre>`,
    });
  },
};
