import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="experience-title">Experience in security operations</h2>
          <p>Three roles since April 2025, from lab penetration testing to client monitoring in a 24/7 SOC.</p>
        </Reveal>
        <RevealGroup>
          {experience.map((job) => (
            <RevealItem as="article" key={job.title} className="role">
              <p className="role-dates mono">
                {job.start} – {job.end}
              </p>
              <div>
                <h3>{job.title}</h3>
                <p className="role-org">
                  {job.company} · {job.location}
                </p>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
