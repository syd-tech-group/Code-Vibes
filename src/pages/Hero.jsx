
import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cloud,
  Sparkles,
  Layers3,
  ShieldCheck,
  Zap,
  Users,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-bg-orb orb-one" />
      <div className="hero-bg-orb orb-two" />

      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <Sparkles size={14} />
            INNOVATIVE TECHNOLOGY SOLUTIONS
          </div>

          <h1>
            Turn Your Ideas
            <br />
            Into <span>Digital Reality.</span>
          </h1>

          <p className="hero-lead">
            We are a modern technology company, building innovative digital
            solutions with creativity, strategy and cutting-edge technology.
          </p>

          <div className="hero-actions">
            <a className="btn-primary" href="#projects">
              <Zap size={17} />
              Explore Our Work
              <ArrowRight size={17} />
            </a>

            <a className="btn-ghost" href="#request">
              Start a Project
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <i>CV</i>
              <i>UI</i>
              <i>AI</i>
            </div>

            <span>
              Ideas become products.
              <br />
              <b>Let's build yours together.</b>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-halo" />
          <div className="tech-orbit orbit-a" />
          <div className="tech-orbit orbit-b" />

          <div className="laptop-scene">
            <div className="laptop-screen">
              <div className="screen-glow">
                <Code2 size={78} />
                <b>CodeVibes</b>
                <small>Dream · Code · Grow</small>
              </div>
            </div>
            <div className="laptop-base" />
          </div>

          <div className="tech-chip chip-react">
            <Code2 />
            <span>React</span>
          </div>

          <div className="tech-chip chip-node">
            <Zap />
            <span>Node.js</span>
          </div>

          <div className="tech-chip chip-cloud">
            <Cloud />
            <span>Cloud</span>
          </div>

          <div className="visual-caption">
            Turning ideas
            <br />
            <em>into reality...</em>
          </div>
        </div>
      </div>

      <div className="hero-metrics">
        <div>
          <span className="metric-icon cyan">
            <Users />
          </span>
          <b>Client-first</b>
          <small>Every project, every time</small>
        </div>

        <div>
          <span className="metric-icon purple">
            <Layers3 />
          </span>
          <b>End-to-end</b>
          <small>From idea to launch</small>
        </div>

        <div>
          <span className="metric-icon blue">
            <ShieldCheck />
          </span>
          <b>Built to scale</b>
          <small>Quality you can rely on</small>
        </div>

        <div>
          <span className="metric-icon gold">
            <Zap />
          </span>
          <b>Future-ready</b>
          <small>Technology that moves you</small>
        </div>
      </div>
    </section>
  );
}
