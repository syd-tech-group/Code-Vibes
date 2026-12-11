import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import nodemailer from "nodemailer";

function localProjectRequest() {
  return {
    name: "local-project-request-email",
    configureServer(server) {
      server.middlewares.use("/api/project-request", async (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Allow", "POST");
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify({ error: "Method not allowed" }));
        }
        try {
          let raw = "";
          for await (const chunk of req) raw += chunk;
          const data = JSON.parse(raw || "{}");
          const fields = ["name", "email", "phone", "service", "budget", "details"];
          if (!fields.every((key) => typeof data[key] === "string" && data[key].trim())) {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            return res.end(JSON.stringify({ error: "Please complete all required fields." }));
          }
          const env = loadEnv(server.config.mode, process.cwd(), "");
          const { GMAIL_USER, GMAIL_APP_PASSWORD, EMAIL_TO } = env;
          if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !EMAIL_TO) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            return res.end(JSON.stringify({ error: "Email is not configured. Add GMAIL_USER, GMAIL_APP_PASSWORD and EMAIL_TO to .env.local, then restart the dev server." }));
          }
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user: GMAIL_USER.trim(), pass: GMAIL_APP_PASSWORD.replace(/\s/g, "") },
          });
          await transporter.sendMail({
            from: `Code Vibes Website <${GMAIL_USER.trim()}>`,
            to: EMAIL_TO.trim(),
            replyTo: data.email.trim(),
            subject: `New project request from ${data.name.trim()}`,
            text: ["New Code Vibes project request", ...fields.slice(0, 5).map((key) => `${key}: ${data[key].trim()}`), "Project details:", data.details.trim()].join("\n"),
          });
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: true }));
        } catch (error) {
          console.error("Local project request email failed:", error.code || error.message);
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Email could not be sent. Check Gmail settings and internet connection." }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localProjectRequest()],
  server: { host: "0.0.0.0", port: 5173 },
  build: { outDir: "dist" },
}));
