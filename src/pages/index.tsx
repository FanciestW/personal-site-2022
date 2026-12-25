import * as React from "react";
import type { HeadFC } from "gatsby";
import profileImage from "../images/profile_pic.jpg";

const experience = [
  {
    company: "Capital One",
    role: "Full Stack Software Engineer",
    period: "2022 — Present",
    summary:
      "Design and build features for Capital One’s credit card customers, from user interfaces to the backend services that power them, with an emphasis on maintainability and scalability.",
    tools: ["JavaScript", "Go", "Python", "AWS Lambda", "Java"],
  },
  {
    company: "Capital One",
    role: "Site Reliability Engineer",
    period: "2020 — 2021",
    summary:
      "Engineered and maintained an enterprise wide container hosting platform with reliability, automation, and compliance at its core.",
    tools: ["Go", "Python", "Terraform", "Nomad", "Consul", "Vault"],
  },
  {
    company: "SoluTech Inc.",
    role: "Co-founder · Lead Software Engineer",
    period: "2017 — 2019",
    summary:
      "Led engineering for SlideDrive, a collaborative desktop product built with Angular, Electron, WebRTC, MongoDB, and OAuth.",
    tools: ["Angular", "Electron", "WebRTC", "MongoDB"],
  },
  {
    company: "University of New Haven",
    role: "Graduate Teaching Assistant",
    period: "2019 — 2020",
    summary:
      "Led recitations and helped students build strong foundations in C, C++, Android development, and systems programming.",
    tools: ["C", "C++", "Android", "UNIX"],
  },
];

const capabilities = [
  [
    "Platform engineering",
    "Reliable infrastructure, deployment systems, and developer tooling designed for teams at scale.",
  ],
  [
    "Automation",
    "Reducing operational friction through pragmatic tooling, repeatable workflows, and clear guardrails.",
  ],
  [
    "Technical leadership",
    "Turning ambiguous problems into focused plans and helping teams deliver maintainable solutions.",
  ],
];

const section = "mx-auto max-w-site px-5 py-[70px] tablet:px-6 tablet:py-[88px] desktop:py-[132px]";
const sectionIntro = "mb-[70px] grid items-start gap-4 desktop:gap-[50px]";
const eyebrow = "mb-7 text-xs font-bold uppercase tracking-[.16em] text-mint";
const sectionHeading = "text-[43px] leading-[1.05] tracking-[-.045em] tablet:text-[clamp(42px,5vw,68px)]";
const button = "inline-flex h-[52px] items-center justify-center border px-[22px] text-sm font-semibold motion-safe:transition-transform motion-safe:hover:-translate-y-0.5";
const arrow = "ml-2 text-mint";

const Portrait = () => (
  <div className="relative flex w-[156px] max-w-[44vw] flex-col items-center after:absolute after:top-[2%] after:-z-10 after:aspect-square after:w-full after:rounded-full after:bg-accent/[.16] after:blur-[42px] tablet:w-full tablet:max-w-[430px] tablet:after:w-[88%] tablet:after:blur-[58px]">
    <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[linear-gradient(145deg,rgba(128,108,255,.75),rgba(92,242,183,.3)_55%,rgba(41,45,60,.8))] p-[5px] shadow-[0_18px_50px_rgba(0,0,0,.38)] after:pointer-events-none after:absolute after:inset-[5px] after:rounded-full after:border-2 after:border-canvas tablet:p-[7px] tablet:shadow-[0_28px_80px_rgba(0,0,0,.42)] tablet:after:inset-[7px] tablet:after:border-[3px]">
      <img className="h-full w-full rounded-full object-cover object-[center_38%] saturate-[.92] contrast-[1.03]" src={profileImage} alt="William Lin" />
    </div>
    <div className="mt-6 hidden items-center gap-2.5 rounded-full border border-line bg-surface/[.72] px-4 py-[11px] backdrop-blur-[12px] tablet:inline-flex">
      <span className="inline-flex items-center text-[9px] font-bold uppercase tracking-[.13em] text-mint">
        <i className="mr-[7px] size-1.5 rounded-full bg-mint shadow-[0_0_0_4px_rgba(92,242,183,.1)]" aria-hidden="true" /> Currently
      </span>
      <strong className="border-l border-line pl-2.5 text-xs font-medium">Building reliable platforms</strong>
    </div>
  </div>
);

const IndexPage = () => (
  <main>
    <nav className="relative z-20 mx-auto flex h-[72px] max-w-site items-center justify-between border-b border-line px-6 tablet:h-[88px]" aria-label="Primary navigation">
      <a className="inline-flex items-center" href="#top" aria-label="William Lin home">
        <img className="w-[74px] tablet:w-[84px]" src="/assets/brand/logo-compact.svg" alt="" />
      </a>
      <div className="hidden gap-9 text-sm text-muted desktop:flex [&>a:hover]:text-mint motion-safe:[&>a]:transition-colors">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
      </div>
      <a className="text-[13px] font-semibold tablet:text-sm" href="mailto:wlin26@yahoo.com">
        Let’s talk <span className={arrow}>↗</span>
      </a>
    </nav>

    <section className="relative isolate mx-auto max-w-site px-5 pb-[62px] pt-[50px] before:pointer-events-none before:absolute before:right-0 before:top-[70px] before:-z-10 before:aspect-square before:w-full before:max-w-[540px] before:rounded-full before:bg-accent/[.12] before:blur-[100px] tablet:grid tablet:gap-11 tablet:px-6 tablet:pb-[88px] tablet:pt-[72px] desktop:min-h-[760px] desktop:grid-cols-[1.15fr_.85fr] desktop:items-center desktop:gap-20 desktop:py-[132px]" id="top">
      <div className="motion-safe:animate-rise">
        <p className={`${eyebrow} max-tablet:mb-[18px] max-tablet:text-[10px] max-tablet:leading-normal`}>
          <span className="mr-[9px] inline-block size-[7px] rounded-full bg-mint shadow-[0_0_0_5px_rgba(92,242,183,.12)]" aria-hidden="true" /> Software engineer · New York
        </p>
        <div className="mb-[26px] mt-1 flex tablet:hidden" aria-hidden="true">
          <Portrait />
        </div>
        <h1 className="mb-[22px] max-w-[780px] text-[clamp(42px,13vw,50px)] leading-none tracking-[-.055em] tablet:mb-[34px] tablet:text-[clamp(58px,6.2vw,92px)] tablet:leading-[.98]">
          I build reliable systems for <em className="not-italic text-accent">ambitious teams.</em>
        </h1>
        <p className="max-w-screen-sm text-base leading-[1.6] text-muted tablet:text-xl tablet:leading-[1.65]">
          I’m William Lin, a platform-focused software engineer who turns
          complex infrastructure problems into dependable tools and calm
          developer experiences.
        </p>
        <div className="mt-7 flex flex-col gap-3.5 tablet:mt-[42px] tablet:flex-row">
          <a className={`${button} border-ink bg-ink text-canvas`} href="#work">
            Explore my work <span className="ml-2 text-canvas">↓</span>
          </a>
          <a className={`${button} border-line bg-white/[.02]`} href="mailto:wlin26@yahoo.com">
            Email me <span className={arrow}>↗</span>
          </a>
        </div>
      </div>

      <div className="hidden items-center justify-center tablet:flex motion-safe:animate-rise motion-safe:[animation-delay:150ms]">
        <Portrait />
      </div>
    </section>

    <section className="mx-auto grid max-w-site grid-cols-2 border-y border-line desktop:grid-cols-4 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:border-r [&>div]:border-line [&>div]:px-5 [&>div]:py-7 tablet:[&>div]:px-6 tablet:[&>div]:py-[38px] [&>div:last-child]:border-r-0 max-desktop:[&>div:nth-child(2)]:border-r-0 max-desktop:[&>div:nth-child(-n+2)]:border-b [&_strong]:text-lg tablet:[&_strong]:text-[22px] [&_span]:text-[13px] [&_span]:text-muted" aria-label="Career highlights">
      <div>
        <strong>10+ yrs</strong>
        <span>Building software</span>
      </div>
      <div>
        <strong>Platform</strong>
        <span>Infrastructure focus</span>
      </div>
      <div>
        <strong>Full stack</strong>
        <span>Systems to interfaces</span>
      </div>
      <div>
        <strong>Mentor</strong>
        <span>Teacher and teammate</span>
      </div>
    </section>

    <section className={section} id="work">
      <div className={`${sectionIntro} desktop:grid-cols-[1fr_2fr_1.2fr]`}>
        <p className={eyebrow}>Selected expertise</p>
        <h2 className={sectionHeading}>Engineering that makes the difficult feel routine.</h2>
        <p className="pt-1.5 leading-[1.7] text-muted">
          I work across systems, tooling, and people to make technology more
          reliable and teams more effective.
        </p>
      </div>
      <div className="grid border border-line desktop:grid-cols-3">
        {capabilities.map(([title, body], index) => (
          <article className="flex min-h-[300px] flex-col border-b border-line p-[30px] last:border-0 hover:bg-surface motion-safe:transition-colors desktop:min-h-[390px] desktop:border-b-0 desktop:border-r" key={title}>
            <span className="text-[11px] tracking-widest text-muted">0{index + 1}</span>
            <div className="mb-[30px] mt-10 text-[34px] text-mint desktop:mb-11 desktop:mt-[70px]" aria-hidden="true">
              {index === 0 ? "⌁" : index === 1 ? "✦" : "↗"}
            </div>
            <h3 className="text-[25px] tracking-[-.025em]">{title}</h3>
            <p className="mt-auto leading-[1.65] text-muted">{body}</p>
          </article>
        ))}
      </div>
    </section>

    <section className={`${section} desktop:pt-[100px]`} id="experience">
      <div className={`${sectionIntro} desktop:grid-cols-[1fr_3.2fr]`}>
        <p className={eyebrow}>Experience</p>
        <h2 className={sectionHeading}>A career built across layers.</h2>
      </div>
      <div className="border-t border-line">
        {experience.map((item, index) => (
          <article
            className="grid grid-cols-[40px_minmax(0,1fr)] items-start gap-3.5 border-b border-line py-[38px] tablet:gap-8 desktop:grid-cols-[.35fr_1.3fr_2fr_1.25fr]"
            key={`${item.company}-${item.role}`}
          >
            <span className="text-xs text-accent">0{index + 1}</span>
            <div>
              <h3 className="mb-2 text-xl">{item.company}</h3>
              <p className="text-sm leading-[1.65] text-muted">{item.role}</p>
            </div>
            <p className="col-start-2 mt-2 text-sm leading-[1.65] text-muted tablet:mt-0 desktop:col-start-auto">{item.summary}</p>
            <div className="col-start-2 text-sm leading-[1.65] desktop:col-start-auto">
              <span className="mb-3.5 block">{item.period}</span>
              <div className="flex flex-wrap gap-1.5">
                {item.tools.map((tool) => (
                  <small className="border border-line px-2 py-1 text-muted" key={tool}>{tool}</small>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="ml-auto mt-[30px] max-w-[700px] text-[13px] leading-relaxed text-muted">
        Earlier experience includes engineering roles and internships at MITRE,
        Conferdense, Abbott Jewelry Systems, and Capital One.
      </p>
    </section>

    <section className={`${section} grid gap-[60px] border-t border-line desktop:grid-cols-[.85fr_1.5fr] desktop:gap-[120px]`} id="about">
      <div className="relative grid aspect-square w-full max-w-[300px] place-items-center overflow-hidden bg-accent text-[140px] font-bold tracking-[-.12em] text-canvas after:absolute after:h-px after:w-[120%] after:-rotate-[35deg] after:bg-canvas tablet:text-[180px] desktop:max-w-[380px]" aria-hidden="true">
        W
      </div>
      <div>
        <p className={eyebrow}>Beyond the résumé</p>
        <h2 className={`${sectionHeading} mb-[34px]`}>
          Curious by default.
          <br />
          Practical by design.
        </h2>
        <p className="max-w-[650px] text-[17px] leading-[1.75] text-muted">
          I enjoy the point where deep technical work meets real human needs. My
          best work comes from asking clear questions, making complexity
          visible, and building solutions people trust.
        </p>
        <p className="max-w-[650px] text-[17px] leading-[1.75] text-muted">
          Along the way, I’ve co-founded a product company, taught computer
          science, supported small businesses, and worked across the stack—from
          user interfaces to enterprise infrastructure.
        </p>
        <div className="mt-9 flex gap-7 text-sm font-semibold [&>a:hover]:text-mint motion-safe:[&>a]:transition-colors">
          <a
            href="https://github.com/FanciestW"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/FanciestW"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>

    <footer className={`${section} border-t border-line !pb-[42px]`}>
      <p className={eyebrow}>Have an interesting problem?</p>
      <h2 className="mb-[58px] text-[56px] leading-[1.05] tracking-[-.045em] tablet:text-[clamp(58px,8vw,110px)]">
        Let’s build something
        <br />
        <em className="not-italic text-accent">dependable.</em>
      </h2>
      <a className="flex items-center justify-between border-b border-line pb-6 text-[clamp(22px,3vw,38px)]" href="mailto:wlin26@yahoo.com">
        wlin26@yahoo.com <span className={arrow}>↗</span>
      </a>
      <div className="flex flex-col justify-between gap-3 pt-[30px] text-xs text-muted tablet:flex-row">
        <span>William Lin © {new Date().getFullYear()}</span>
        <span>Software engineer · New York</span>
      </div>
    </footer>
  </main>
);

export default IndexPage;

export const Head: HeadFC = () => (
  <>
    <title>William Lin — Software Engineer</title>
    <meta
      name="description"
      content="William Lin is a software engineer focused on reliable platforms, infrastructure, and developer tooling."
    />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="shortcut icon" href="/favicon.svg" />
  </>
);
