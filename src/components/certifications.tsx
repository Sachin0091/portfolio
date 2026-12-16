import { Reveal } from "@/components/motion";
import { achievements, certifications, education } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="section" aria-labelledby="certs-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="certs-title">Certifications and education</h2>
          <p>
            {certifications.length} certifications from Fortinet, Cisco, AWS and others, alongside a BScIT
            degree in progress.
          </p>
        </Reveal>
        <Reveal className="creds">
          <ul className="cred-list">
            {certifications.map((c) => (
              <li key={c.name}>
                <span className="cred-name">{c.name}</span>
                <span className="cred-date mono">{c.date}</span>
                <span className="cred-issuer">{c.issuer}</span>
              </li>
            ))}
          </ul>
          <div>
            <div className="side-block">
              <h3>Education</h3>
              <ul className="edu">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p>{e.degree}</p>
                    <p>
                      {e.school}, {e.location} · {e.start}–{e.end}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="side-block">
              <h3>Recognition</h3>
              <ul className="recognition">
                {achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
