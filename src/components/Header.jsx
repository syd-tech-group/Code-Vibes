
import React, { useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Menu,
  X,
} from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <div className="nav-inner">
        <a href="#home" className="brand">
          <Code2 />
          <span>Code Vibes</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#request">
          Get a Quote <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
