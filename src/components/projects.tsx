"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ProjectPreviewPanel } from "@/components/project-previews";
import { Reveal, spotlightHandlers } from "@/components/motion";
import { projects } from "@/lib/data";

const featured = projects.filter((p) => p.featured);
const smaller = projects.filter((p) => !p.featured);
const layout = ["is-lead", "is-lead is-flip", "is-wide", "is-wide"];
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      {tags.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  );
}

export function Projects() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const enter = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      };

  return (
    <section id="projects" className="section section-surface" aria-labelledby="projects-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="projects-title">Security projects on GitHub</h2>
          <p>
            {projects.length} open-source projects. The four larger ones are below; the smaller
            Python tools open with the button under them.
          </p>
        </Reveal>

        <div className="featured-grid">
          {featured.map((p, i) => (
            <motion.article
              key={p.name}
              className={`project-card spotlight ${layout[i] ?? "is-wide"}`}
              {...spotlightHandlers()}
              {...enter}
              whileHover={reduce ? undefined : { y: -2, transition: { duration: 0.24, ease: EASE_OUT } }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: i > 1 ? (i - 2) * 0.08 : 0 }}
            >
              <ProjectPreviewPanel kind={p.featured!} />
              <div className="project-body">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                {p.points && (
                  <ul className="project-points">
                    {p.points.map((pt) => (
                      <li key={pt}>
                        <Check size={15} aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                <Tags tags={p.tags} />
                <span className="card-cta">
                  View code on GitHub <ArrowUpRight size={16} className="card-arrow" aria-hidden="true" />
                </span>
              </div>
              <a
                className="card-link"
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} on GitHub`}
              />
            </motion.article>
          ))}
        </div>

        <div className="more-toggle">
          <button
            type="button"
            className="btn btn-secondary"
            aria-expanded={open}
            aria-controls="smaller-projects"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Hide smaller projects" : `See ${smaller.length} smaller projects`}
            <ChevronDown
              size={17}
              aria-hidden="true"
              style={{
                transform: open ? "rotate(180deg)" : undefined,
                transition: "transform 200ms var(--ease-out)",
              }}
            />
          </button>
        </div>

        <div id="smaller-projects">
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="smaller"
                initial={reduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                style={{ overflow: "hidden" }}
              >
                <motion.div
                  className="small-grid"
                  initial={reduce ? false : "hidden"}
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}
                >
                  {smaller.map((p) => (
                    <motion.article
                      key={p.name}
                      className="small-card spotlight"
                      {...spotlightHandlers()}
                      whileHover={reduce ? undefined : { y: -2, transition: { duration: 0.24, ease: EASE_OUT } }}
                      variants={{
                        hidden: { opacity: 0, y: 12 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
                      }}
                    >
                      <h3>
                        {p.name}
                        <ArrowUpRight size={18} className="card-arrow" aria-hidden="true" />
                      </h3>
                      <p>{p.description}</p>
                      <Tags tags={p.tags} />
                      <a
                        className="card-link"
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} on GitHub`}
                      />
                    </motion.article>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
