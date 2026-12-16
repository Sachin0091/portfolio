"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/lib/data";

export function Contact() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Copy didn't work here. Select the address to copy it.");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3000);
  }

  const copied = status.startsWith("Email address copied");

  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Email me about security work</h2>
        <p className="contact-lede">
          Based in Kathmandu, Nepal. Write about roles, collaborations or any of my tools.
        </p>
        <div className="email-row">
          <a className="email-link link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address">
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          </button>
        </div>
        <p className="copy-status" role="status" aria-live="polite">
          {status}
        </p>
        <div className="contact-actions">
          <a href={`mailto:${site.email}`} className="btn btn-inverse">
            Email Sachin
          </a>
          <a href="/Sachin_Gautam_Resume.pdf" className="btn btn-outline-inverse" download>
            Download résumé
          </a>
        </div>
        <div className="footer-bar">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <nav className="footer-links" aria-label="Profiles">
            <a className="link" href={site.social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="link" href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="link" href={site.social.tryhackme} target="_blank" rel="noopener noreferrer">
              TryHackMe
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
