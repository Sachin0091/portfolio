import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="section section-surface" aria-labelledby="skills-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="skills-title">Tools and skills</h2>
          <p>What I use day to day for monitoring, investigation and building tools.</p>
        </Reveal>
        <RevealGroup as="dl" className="skill-table">
          {skills.map((g) => (
            <RevealItem key={g.category} className="skill-row">
              <dt>{g.category}</dt>
              <dd>
                {g.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
