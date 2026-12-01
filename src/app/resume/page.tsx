"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, ExternalLink, Mail, Phone, MapPin, Printer } from "lucide-react";
import { EXPERIENCE, HEADLINE, RESUME_HREF, SITE_URL } from "@/lib/site";

/*
 * Everything below mirrors the résumé PDF in /public (RESUME_HREF), word for word where it can be.
 * Recruiters read the two side by side: change the PDF and this page together, and add no figure
 * that isn't in the PDF.
 */
const SUMMARY = `Design leader with ${EXPERIENCE} in UX, UI and product design for consumer, B2B SaaS and AI products across web and native mobile apps, used by over a million users. At Moving Walls, I lead design strategy across a 7-product programmatic DOOH AdTech portfolio, mentor 9+ designers, scaled the portfolio from 3 to 7 products and lifted usability and customer satisfaction by 25%.`;
const SUMMARY_2 =
  "Domain depth across high-trust categories (finance, identity, real estate, marketplaces), AdTech, Construction Cloud, Healthcare (EHR), AIOps, IIoT, Big Data and No-Code/Low-Code. I design and build AI agents and agentic AI products end to end, from user research to shipped React.js front ends, design and ship bidirectional (LTR/RTL) interfaces for multilingual users, and contribute to shared, coded design systems (Tailwind CSS, Storybook).";

const jobs = [
  {
    role: "Senior Lead UX Designer, Product Designer",
    company: "Moving Walls",
    period: "Mar 2025 – Present",
    highlights: [
      "Head UI, UX and product design across a 7-product DOOH AdTech portfolio, owning design strategy, end-to-end UX and the shared design system that keeps all 7 products consistent.",
      "Scaled the portfolio from 3 to 7 shipped products; lead and mentor 9+ designers, lifting usability and customer satisfaction by 25%.",
      "MW Activate (programmatic DSP): led UX across 8 workflow areas in 4 waves; built 13 personas, journey maps and 6 core workflow architectures against OpenRTB 2.6, IAB taxonomies and SSP integrations (Broadsign Reach, VIOOH, Place Exchange, LMX).",
      "Designed MW Planner, MW Measure, MW Cinema and MW PosterOps: map-based campaign planning, real-time audience analytics, cinema inventory onboarding, and closed-loop OOH execution with no-login Magic Link portals.",
      "Designed bilingual English and Japanese experiences for the Japan market, adapting layouts, typography, date and number formats and content length for Japanese users.",
      "Authored the platform-wide Hybrid UI and Agentic UI design strategy and roadmap through 2027 for product leadership, engineering and clients.",
      "Run an AI-augmented design practice with Claude, Claude Code, Figma Make, UX Pilot and Cursor.",
    ],
  },
  {
    role: "Lead UI UX Designer",
    company: "ConstructivIQ",
    period: "May 2023 – Nov 2024",
    highlights: [
      "Designed a Construction Cloud SaaS platform (Submittals and Materials) from the ground up and established its scalable design system.",
      "Partnered with front-end engineers on a library-based architecture for a lightweight, efficient application.",
      "Developed AI-based concepts to streamline workflows; worked with customers during onboarding alongside Sales and Marketing.",
    ],
  },
  {
    role: "Sr. Lead UI UX Designer",
    company: "Onx Software Systems (Slate Technologies)",
    period: "Nov 2021 – Mar 2023",
    highlights: [
      "Led a team of four designers and front-end developers to design Slate.ai, a construction cloud SaaS for the US market.",
      "Owned user research, wireframes, mockups, prototypes and design implementation with engineering.",
    ],
  },
  {
    role: "Team Lead, Global UI UX",
    company: "Quinnox",
    period: "Mar 2020 – Oct 2021",
    highlights: [
      "Led design and research for an AIOps automation SaaS platform for DevOps teams.",
      "Ran sprint planning, managed the design team and coordinated global teams in an Agile setup.",
    ],
  },
  {
    role: "Senior UI UX Designer",
    company: "Microland",
    period: "Sep 2018 – Jan 2020",
    highlights: [
      "Designed IIoT Smart Factory and Industry 4.0 applications: real-time monitoring dashboards, device management, alerts and analytics.",
    ],
  },
  {
    role: "Sr. UI UX Designer, Big Data and IoT",
    company: "Knowledge Lens",
    period: "Jun 2016 – Nov 2017",
    highlights: [
      "Designed Big Data and IoT monitoring and analytics interfaces, turning high-volume sensor data into clear visualizations.",
      "Designed and shipped bidirectional (LTR/RTL) versions of these products, mirroring layouts, navigation, forms and data tables and handling bidi text so RTL-language users had the same experience as English users.",
    ],
  },
];

const keyProjects: { name: string; desc: string; href: string }[] = [
  { name: "Bloom Our Earth", desc: "Head of Design. Live AI web platform: its assistant runs on Claude, and every figure comes from Bloom's own Carbon Engine. Led product strategy, UX and design system, built the React.js front end and shipped on Google Cloud Run, Neon Postgres and Cloudflare.", href: "/work/bloom-our-earth" },
  { name: "OOHworks", desc: "Head of Design. OOH and DOOH listings marketplace, in design and not yet public; defined positioning, information architecture, brand identity and coded design system, built with AI agents; high-trust buyer and seller flows for a public marketplace.", href: "/work/ohworks" },
  { name: "Flexbuild.io", desc: "Low-code/no-code platform that helped designers and developers ship 80% faster from concept to delivery.", href: "/work/nocode-platform" },
  { name: "FlexEHR", desc: "Multi-specialty healthcare EHR SaaS; end-to-end research, UX, design system and delivery for high-stakes, privacy-sensitive patient data flows.", href: "/work/ehr-platform" },
  { name: "Lokul.club", desc: "Experimental SaaS marketplace and hyperlocal consumer commerce products across web and native mobile, owned end to end with AI coding tools.", href: "/research/lokul" },
];

const skills = [
  { category: "Design Leadership", items: "Head of Design, team building and mentoring, design critiques, design vision and strategy, roadmaps, DesignOps, design process setup, hiring and career growth, stakeholder management, presenting and defending design decisions, cross-functional collaboration" },
  { category: "UX Research", items: "User research, user interviews, surveys, contextual inquiry, competitive analysis, stakeholder workshops, personas, empathy maps, journey maps, card sorting, tree testing, A/B testing, heuristic evaluation, usability testing, UX audits" },
  { category: "UX Design & Architecture", items: "Information architecture, user workflows and task flows, user flows, sitemaps, interaction design, wireframing, low- and high-fidelity prototyping, design thinking, service blueprints, UX writing and microcopy, end-to-end product flows for web and mobile" },
  { category: "Usability & Accessibility", items: "Usability standards, accessibility (WCAG 2.1 / 2.2), inclusive design, internationalization (i18n) and multilingual UX, error-state and edge-case design, HFI human-factors principles" },
  { category: "UI Design", items: "Visual design, shared multi-product design systems and component libraries, design tokens, typography and colour systems, native iOS and Android app UI alongside responsive web, bidirectional LTR/RTL layouts, dashboards and data visualization, micro-interactions and motion, brand identity, white-label theming" },
  { category: "UI Development", items: "HTML5, CSS3, SCSS, Tailwind CSS, JavaScript, React.js, Vue.js, Storybook, responsive and mobile-first front end, design-to-code handoff, coded design systems (Tailwind tokens, Storybook), Git and GitHub, deployment (Google Cloud Run, Cloudflare)" },
  { category: "AI Product Design", items: "AI agents, agentic AI and Hybrid UI patterns, generative AI experiences, conversational UI, prompt engineering, AI-augmented design workflows" },
  { category: "Product & Domain", items: "Product strategy, Agile and Scrum, consumer (B2C) and B2B SaaS, high-trust products (finance, identity, real estate, marketplaces), AdTech and programmatic DOOH, Construction Cloud, Healthcare EHR, AIOps, IIoT and Big Data" },
];

const tools = [
  { category: "Design", items: "Figma (Auto Layout, Variables, shared libraries), Figma Make, Figma AI agents, Sketch, Adobe XD, Adobe Creative Suite, Miro" },
  { category: "AI & Build", items: "Claude, Claude Code, Claude Design, Cursor, GitHub Copilot, ChatGPT, UX Pilot, Replit" },
  { category: "Delivery", items: "Storybook, Figma Dev Mode, JIRA, Apple HIG and Material Design guidelines" },
];

// Movement only, never a fade: a résumé must read at once, in print and in any capture.
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { y: 16 },
  visible: { y: 0, transition: { duration: 0.5 } },
};

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="resume-doc page-top container-premium space-y-16 pb-20 md:pb-24 print:space-y-5 print:pb-0"
      >
        {/* Hero Section */}
        <motion.section variants={itemVariants} className="space-y-6 print:space-y-2">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="mb-2 print:mb-1 print:text-[26px]">
                Vivekanand Choudhari
              </h1>
              <p className="text-xl text-accent font-medium print:text-base">
                {HEADLINE} · Senior Lead UX Designer
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <a
                href={RESUME_HREF}
                download="Vivekanand-Choudhari-Resume.pdf"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-accent"
              >
                <Download size={16} aria-hidden="true" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium ring-1 ring-border-strong ring-inset transition-colors hover:bg-surface"
              >
                <Printer size={16} aria-hidden="true" />
                Print or save as PDF
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-muted print:gap-x-5 print:gap-y-0">
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-accent" />
              <a href="mailto:vivekanand.design@gmail.com" className="py-2.5 hover:text-foreground transition-colors print:py-0">
                vivekanand.design@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-accent" />
              <span>+91 90719 33517</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              <span>Bengaluru, India</span>
            </div>
            {[
              { href: SITE_URL, label: SITE_URL.replace(/^https?:\/\//, "") },
              { href: "https://www.linkedin.com/in/vivekanand-choudhari-817829118/", label: "LinkedIn" },
              { href: "https://dribbble.com/VivekanandChoudhari", label: "Dribbble" },
            ].map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2.5 hover:text-foreground transition-colors print:py-0">
                <ExternalLink size={16} className="text-accent" aria-hidden="true" />
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>

          <p className="text-lg text-muted leading-relaxed max-w-3xl print:max-w-none print:text-sm">{SUMMARY}</p>
          <p className="text-base text-muted leading-relaxed print:max-w-none print:text-sm">{SUMMARY_2}</p>
        </motion.section>

        {/* Work Experience */}
        <motion.section variants={itemVariants} className="space-y-8 print:space-y-4">
          <div>
            <h2 className="text-2xl mb-1 print:text-lg">Professional Experience</h2>
            <p className="text-sm text-muted print:hidden">{EXPERIENCE} in UX, UI and product design</p>
          </div>

          {jobs.map((job) => (
            <div key={job.company} className="space-y-3 pb-8 border-b border-border last:border-b-0 last:pb-0 print:space-y-1 print:pb-3 print:break-inside-avoid">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 break-after-avoid">
                <div className="print:flex print:flex-wrap print:items-baseline print:gap-x-2">
                  <h3 className="text-lg print:text-base">{job.role}</h3>
                  <p className="text-accent font-medium print:text-sm">{job.company}</p>
                </div>
                <div className="text-sm text-muted whitespace-nowrap">
                  <div>{job.period}</div>
                  <div className="print:hidden">Bengaluru</div>
                </div>
              </div>
              <ul className="space-y-2 print:space-y-0.5">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="text-sm text-muted flex gap-3">
                    <span className="text-accent mt-1.5 flex-shrink-0 print:mt-0">▪</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.section>

        {/* Key Projects */}
        <motion.section variants={itemVariants} className="space-y-6 print:space-y-2">
          <h2 className="text-2xl print:text-lg">Key Projects</h2>
          <div className="grid gap-4 print:gap-1">
            {keyProjects.map((p) => (
              <Link
                key={p.name}
                href={p.href}
                className="group p-6 rounded-xl border border-border hover:border-accent/50 bg-surface hover:bg-surface-hover transition-all print:transition-none print:block print:p-0 print:border-0 print:bg-transparent print:text-sm print:leading-[1.45]"
              >
                <div className="flex items-start justify-between mb-2 print:mb-0 print:inline">
                  <h3 className="text-lg group-hover:text-accent transition-colors flex-1 print:inline print:text-sm print:font-medium print:text-foreground print:after:content-[':_']">{p.name}</h3>
                  <ExternalLink size={16} className="text-muted group-hover:text-accent transition-colors flex-shrink-0 ml-3 mt-1 print:hidden" aria-hidden="true" />
                </div>
                <p className="text-sm text-muted print:inline">{p.desc}</p>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section variants={itemVariants} className="space-y-6 print:space-y-2">
          <h2 className="text-2xl print:text-lg">Core Skills</h2>
          <dl className="grid gap-5 print:gap-1.5">
            {skills.map((section) => (
              <div key={section.category} className="print:block print:text-sm print:leading-[1.45]">
                <dt className="mb-1 text-accent print:mb-0 print:inline print:text-sm print:font-medium print:after:content-[':_']">{section.category}</dt>
                <dd className="text-sm text-muted leading-relaxed print:inline">{section.items}</dd>
              </div>
            ))}
          </dl>
        </motion.section>

        {/* Tools and certification */}
        <motion.section variants={itemVariants} className="space-y-6 pb-16 print:space-y-2 print:pb-0">
          <h2 className="text-2xl print:text-lg">Tools</h2>
          <dl className="grid gap-5 print:gap-1.5">
            {tools.map((section) => (
              <div key={section.category} className="print:block print:text-sm print:leading-[1.45]">
                <dt className="mb-1 text-accent print:mb-0 print:inline print:text-sm print:font-medium print:after:content-[':_']">{section.category}</dt>
                <dd className="text-sm text-muted leading-relaxed print:inline">{section.items}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h2 className="text-2xl mb-2 print:mb-1 print:mt-3 print:text-lg">Certifications</h2>
            <p className="text-sm text-muted">Human Factors International (HFI): Human Factors / Usability Certification</p>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 py-8 border-t border-border print:hidden"
        >
          <div>
            <p className="text-sm text-muted mb-4">
              Ready to discuss strategic design, AI products, or design systems at scale?
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:vivekanand.design@gmail.com"
                className="btn-primary"
              >
                Get in touch
              </a>
              <a
                href="https://linkedin.com/in/vivekanand-choudhari-817829118"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg border border-accent text-accent hover:bg-accent/10 transition-colors font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.section>
      </motion.div>

      {/* Print Styles */}
      {/* Paper: a slightly smaller type scale so the résumé fits two A4 pages, like the original. */}
      <style jsx global>{`
        @media print {
          html {
            font-size: 13px;
          }
          /* Paper has its own measure: use the full A4 column, with tighter leading. */
          .resume-doc p,
          .resume-doc li,
          .resume-doc dd {
            max-width: none !important;
            line-height: 1.45 !important;
          }
        }
      `}</style>
      <style jsx>{`
        @media print {
          body {
            background: white;
            color: black;
          }

          button {
            display: none;
          }

          .print\\:hidden {
            display: none;
          }

          * {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}
