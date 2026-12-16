import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { CountUp } from "@/components/motion";
import { certifications, projects, site } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div>
          <h1 id="hero-title" data-enter style={{ "--i": 0 } as React.CSSProperties}>
            SOC analyst who builds the security tools he uses
          </h1>
          <p className="hero-lede" data-enter style={{ "--i": 1 } as React.CSSProperties}>
            I&rsquo;m Sachin Gautam. I spent ten months in a{" "}
            <strong>24/7 security operations centre at Cryptogen Nepal</strong>, triaging SIEM alerts,
            investigating incidents and tuning detection rules. I&rsquo;m a final-year BScIT student and
            I write open-source security tools in Python.
          </p>
          <div className="hero-actions" data-enter style={{ "--i": 2 } as React.CSSProperties}>
            <a href="#projects" className="btn btn-primary">
              See my projects <ArrowDown size={17} className="nudge-down" aria-hidden="true" />
            </a>
            <a href="/Sachin_Gautam_Resume.pdf" className="btn btn-secondary" download>
              Download résumé
            </a>
          </div>
          <dl className="hero-facts" data-enter style={{ "--i": 3 } as React.CSSProperties}>
            <div>
              <dt>
                <CountUp to={10} />
              </dt>
              <dd>months in a 24/7 SOC</dd>
            </div>
            <div>
              <dt>
                <CountUp to={projects.length} />
              </dt>
              <dd>open-source projects</dd>
            </div>
            <div>
              <dt>
                <CountUp to={certifications.length} />
              </dt>
              <dd>certifications</dd>
            </div>
          </dl>
          <div className="hero-meta" data-enter style={{ "--i": 4 } as React.CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <MapPin size={16} aria-hidden="true" /> {site.location}
            </span>
            <a className="link" href={site.social.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon width={16} height={16} aria-hidden="true" /> GitHub
            </a>
            <a className="link" href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon width={16} height={16} aria-hidden="true" /> LinkedIn
            </a>
            <a className="link" href={site.social.tryhackme} target="_blank" rel="noopener noreferrer">
              TryHackMe
            </a>
          </div>
        </div>
        <div className="hero-photo" data-enter>
          <Image
            src="/profile.jpg"
            alt="Portrait of Sachin Gautam outdoors in front of a forested hillside"
            fill
            priority
            sizes="(min-width: 861px) 42vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
