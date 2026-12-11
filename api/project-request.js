const nodemailer = require("nodemailer");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, service, budget, details } = req.body || {};
  if (![name, email, phone, service, budget, details].every((value) => typeof value === "string" && value.trim())) {
    return res.status(400).json({ error: "Please complete all required fields." });
  }
  if (name.length > 120 || email.length > 254 || phone.length > 40 || service.length > 120 || budget.length > 120 || details.length > 5000) {
    return res.status(400).json({ error: "One or more fields are too long." });
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, EMAIL_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !EMAIL_TO) {
    return res.status(500).json({ error: "Email is not configured on the server yet." });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER.trim(), pass: GMAIL_APP_PASSWORD.replace(/\s/g, "") },
    });

    await transporter.sendMail({
      from: `Code Vibes Website <${GMAIL_USER}>`,
      to: EMAIL_TO,
      replyTo: email,
      subject: `New project request from ${name.trim()}`,
      text: [
        "New Code Vibes project request",
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Phone: ${phone.trim()}`,
        `Service: ${service.trim()}`,
        `Budget: ${budget.trim()}`,
        "Project details:",
        details.trim(),
      ].join("\n"),
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Project request email failed:", { code: error.code, responseCode: error.responseCode, message: error.message });
    return res.status(502).json({ error: "Email could not be sent. Check the Gmail settings and try again." });
  }
};
