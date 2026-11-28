import {
  certifications,
  chapters,
  education,
  experience,
  profile,
  technicalSkills,
} from "@/content/profile";
import { Icon } from "./icon";
import "./career-overview.css";

export function CareerOverview() {
  return (
    <div className="career-overview">
      <div className="career-heading">
        <h3>
          A few chapters<span className="glitch-dot">.</span>
        </h3>
      </div>
      <div className="career-list">
        {chapters.map(({ company, focus, period }) => {
          const roles = experience.filter((role) => role.company === company);
          return (
            <details
              className="career-chapter"
              name="career-chapters"
              key={company}
            >
              <summary>
                <span className="career-company">{company}</span>
                <span className="career-focus">{focus}</span>
                <span className="career-period">{period}</span>
                <span className="career-expand" aria-hidden="true">
                  <span />
                  <span />
                </span>
                <span className="sr-only"> — view roles and dates</span>
              </summary>
              <div className="career-roles">
                {roles.map((role) => (
                  <article
                    className="career-role"
                    key={`${role.role}-${role.dates}`}
                  >
                    <p className="career-date">
                      {role.dates}
                      {role.current && (
                        <span className="career-current">Current</span>
                      )}
                    </p>
                    <div>
                      <h4>{role.role}</h4>
                      <p>{role.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </details>
          );
        })}

        <details className="career-chapter" name="career-chapters">
          <summary>
            <span className="career-company">Technical Skills</span>
            <span className="career-focus">Liferay Stack, Java, Cloud & Infra</span>
            <span className="career-period">Core Stack</span>
            <span className="career-expand" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="sr-only"> — view technical skills</span>
          </summary>
          <div className="career-roles">
            {technicalSkills.map((group) => (
              <article className="career-role" key={group.category}>
                <p className="career-date">{group.category}</p>
                <div>
                  <h4>{group.category}</h4>
                  <p>{group.items}</p>
                </div>
              </article>
            ))}
          </div>
        </details>

        <details className="career-chapter" name="career-chapters">
          <summary>
            <span className="career-company">Education & Certifications</span>
            <span className="career-focus">B.Tech CSE (ITER) & Liferay Certs</span>
            <span className="career-period">2017 — 2023</span>
            <span className="career-expand" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="sr-only"> — view education and certifications</span>
          </summary>
          <div className="career-roles">
            {education.map((edu) => (
              <article className="career-role" key={edu.institution}>
                <p className="career-date">
                  {edu.dates} ({edu.activities[0]})
                </p>
                <div>
                  <h4>{edu.qualification}</h4>
                  <p>
                    {edu.institution} — {edu.description}
                  </p>
                </div>
              </article>
            ))}
            <article className="career-role">
              <p className="career-date">Certifications</p>
              <div>
                <h4>Verified Credentials</h4>
                <p>{certifications.join(" · ")}</p>
              </div>
            </article>
          </div>
        </details>
      </div>
      <div className="career-footer">
        <div className="career-meta">
          <span>{profile.location}</span>
          <span aria-hidden="true">·</span>
          <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
            {profile.phone}
          </a>
        </div>
        <a
          className="career-linkedin"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          Full history on LinkedIn <Icon name="arrow-up-right" />
        </a>
      </div>
    </div>
  );
}
