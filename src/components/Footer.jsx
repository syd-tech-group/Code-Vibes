
import React from "react";
import {
  Code2,
  Github,
  Linkedin,
  Instagram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Code2 />

        <p>
          Building digital experiences that move businesses forward.
        </p>

        <div className="social-links">
          <a
            href="https://www.instagram.com/"
            aria-label="Instagram"
          >
            <Instagram />
          </a>

          <a
            href="https://www.linkedin.com/"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>

          <a
            href="https://github.com/"
            aria-label="GitHub"
          >
            <Github />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Code Vibes. All rights reserved.
        </span>

        <span>Build · Innovate · Grow</span>

        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
