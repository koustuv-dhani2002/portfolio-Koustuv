import { CareerOverview } from "@/components/career-overview";
import { PortfolioWebMCP } from "@/components/portfolio-webmcp";
import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { PagePeel } from "@/components/page-peel";
import { InterestsMarquee } from "@/components/interests-marquee";
import { Icon } from "@/components/icon";
import Image from "next/image";
import { Discoveries } from "@/components/discoveries";
import { TerminalHatch } from "@/components/terminal-hatch";
import { Header } from "@/components/header";
import { ProjectsCarousel } from "@/components/projects-carousel";
import { WritingCarousel } from "@/components/writing-carousel";
import { VisitorGuestbook } from "@/components/visitor-guestbook";
import { profile } from "@/content/profile";
import { getWriting } from "@/lib/content";
import { getRankedProjects, paginateProjects } from "@/lib/projects";
export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [writing, initialProjects] = await Promise.all([
    getWriting(),
    getRankedProjects()
      .then((projects) => paginateProjects(projects, 0, 3))
      .catch((error: unknown) => {
        unstable_rethrow(error);
        console.warn(
          "Initial projects unavailable:",
          error instanceof Error ? error.message : "Unknown error",
        );
        return null;
      }),
  ]);
  return (
    <>
      <PortfolioWebMCP />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="home" />
      <Header />
      <main id="main">
        <section className="intro-hero wrap" aria-labelledby="hero-title">
          <div className="intro-grid">
            <figure className="portrait-panel">
              <div className="portrait-stage">
                <span className="portrait-star" aria-hidden="true">
                  <Icon name="starburst" />
                </span>
                <Image
                  className="intro-portrait"
                  src="/face.png"
                  alt={`Illustrated portrait of ${profile.name} wearing glasses and a dark jacket`}
                  width={1200}
                  height={896}
                  sizes="(max-width: 700px) 115vw, (max-width: 1200px) 60vw, 700px"
                  preload
                />
              </div>
            </figure>
            <div className="intro-copy">
              <p className="intro-greeting">Hey, I’m</p>
              <h1 id="hero-title">
                {profile.name.toUpperCase()}<span className="glitch-dot">.</span>
              </h1>
              <p className="intro-statement">
                {profile.statement.line1}
                <br />
                {profile.statement.line2}
              </p>
              <p className="intro-description">
                {profile.bio}
              </p>
              <div className="intro-actions">
                <a className="intro-primary" href="#portfolio">
                  EXPLORE MY WORK{" "}
                  <span aria-hidden="true">
                    <Icon name="arrow-up-right" />
                  </span>
                </a>
                <a className="intro-secondary" href="#about">
                  A LITTLE ABOUT ME{" "}
                  <span aria-hidden="true">
                    <Icon name="arrow-down" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <InterestsMarquee />
        <section id="about" className="about section">
          <div className="wrap">
            <div className="about-grid">
              <div className="about-title">
                <h2>
                  A LITTLE
                  <br />
                  CONTEXT<span className="accent glitch-dot">.</span>
                </h2>
              </div>
              <div>
                <p className="editorial">
                  {profile.editorialAbout[0]}
                  <br />
                  {profile.editorialAbout[1]}
                  <br />
                  <em>{profile.editorialAbout[2]}</em>
                </p>
                {profile.aboutParagraphs.map((para, i) => (
                  <p key={i} className="body-copy">
                    {para}
                  </p>
                ))}
                <a
                  className="text-link"
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  THE FULL STORY / RESUME <Icon name="arrow-up-right" />
                </a>
              </div>
            </div>
            <CareerOverview />
          </div>
          <PagePeel />
        </section>
        <section id="portfolio" className="portfolio section">
          <div className="wrap">
            <div className="section-heading">
              <h2>
                My Projects<span className="glitch-dot">.</span>
              </h2>
            </div>
            <ProjectsCarousel initialData={initialProjects} />
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              MORE EXPERIMENTS ON GITHUB <Icon name="arrow-up-right" />
            </a>
          </div>
        </section>
        <section
          id="writing"
          className="writing wrap section"
          aria-labelledby="writing-title"
        >
          <div className="writing-grid">
            <h2 id="writing-title">
              THINKING
              <br />
              OUT LOUD<span className="comic-exclamation">!</span>
            </h2>
            <div>
              {writing.articles.length ? (
                <div className="writing-intro">
                  <p className="editorial">
                    Questions, experiments,
                    <br />
                    and the occasional
                    <br />
                    <em>“oh, that’s interesting”.</em>
                  </p>
                  {writing.url && (
                    <a
                      className="text-link"
                      href={writing.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ALL STORIES ON MEDIUM <Icon name="arrow-up-right" />
                    </a>
                  )}
                </div>
              ) : (
                <div className="coming-soon">
                  <p className="editorial">
                    A place for the questions,
                    <br />
                    the experiments, and the
                    <br />
                    <em>“oh, that’s interesting”s.</em>
                  </p>
                  <p>
                    {writing.url
                      ? "Read my latest stories on Medium."
                      : "My writing corner is coming soon. Good things take a little tinkering."}
                  </p>
                  {writing.url && (
                    <a
                      className="text-link"
                      href={writing.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      READ ON MEDIUM <Icon name="arrow-up-right" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
          {writing.articles.length > 0 && (
            <WritingCarousel articles={writing.articles} />
          )}
        </section>
        <VisitorGuestbook />
        <section id="contact" className="contact section">
          <div className="wrap">
            <h2>
              LET’S MAKE
              <br />
              SOMETHING{" "}
              <em>
                CLICK<span className="glitch-dot">.</span>
              </em>
            </h2>
            <div className="contact-bottom">
              <p>
                Have an interesting problem?
                <br />
                An idea? A really good question?
                <br />
                My inbox is open.
              </p>
              <a className="contact-link" href={`mailto:${profile.email}`}>
                SAY HELLO{" "}
                <span>
                  <Icon name="arrow-up-right" />
                </span>
              </a>
            </div>
            <footer>
              <a className="wordmark" href="#home">
                {profile.wordmark}
                <span>
                  <Icon name="starburst" />
                </span>
              </a>
              <nav aria-label="Social and resume links">
                <a href="/photography">
                  Photography <Icon name="arrow-up-right" />
                </a>
                <a href="/music">
                  Music <Icon name="arrow-up-right" />
                </a>
                <a href="#guestbook">
                  Guestbook <Icon name="arrow-up-right" />
                </a>
                <a href={`mailto:${profile.email}`}>
                  Email <Icon name="arrow-up-right" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <Icon name="arrow-up-right" />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub <Icon name="arrow-up-right" />
                </a>
                {profile.medium && (
                  <a href={profile.medium} target="_blank" rel="noreferrer">
                    Medium <Icon name="arrow-up-right" />
                  </a>
                )}
                <a href={profile.resume} target="_blank" rel="noreferrer">
                  Resume <Icon name="arrow-up-right" />
                </a>
              </nav>
            </footer>
            <Discoveries />
            <div
              hidden
              dangerouslySetInnerHTML={{
                __html: `<!--
  H   H  IIIII  N   N  TTTTT
  H   H    I    NN  N    T
  HHHHH    I    N N N    T
  H   H    I    N  NN    T
  H   H  IIIII  N   N    T

  🕵️ Discovery passport: one last stamp? 🧩
  🧭 Try getting lost. Invent a path in the address bar;
  sometimes a page that isn't here has something to find. ✨
-->`,
              }}
            />
          </div>
        </section>
      </main>
      <TerminalHatch />
    </>
  );
}
