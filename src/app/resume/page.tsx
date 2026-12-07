"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, ExternalLink, Mail, Phone, MapPin, Printer } from "lucide-react";
import { EXPERIENCE, HEADLINE, RESUME_HREF, SITE_URL } from "@/lib/site";

/*
 * Everything below mirrors the résumé PDF in /public (RESUME_HREF), word for word where it can be (source: the
 * 4 Dec 2026 résumé). Recruiters read the two side by side: change the PDF and this page together, and add no figure
 * that isn't in the PDF. Two deliberate differences: Bloom's assistant runs on Claude (as its case study shows), so
 * the Bloom line doesn't say "its own trained AI model"; and the site never says he is open to relocation (his request).
 */
const SUMMARY = `Head of Design and Lead Product Designer with ${EXPERIENCE} of experience in UI/UX, product design and design leadership across B2B SaaS, AdTech, construction cloud, healthcare (EHR), AIOps and IIoT products used by 1M+ users. At Moving Walls, leads end-to-end design for a 7-product programmatic DOOH platform and a team of 9+ designers and 12+ front-end developers, having grown the portfolio from 3 to 7 shipped products while improving usability and customer satisfaction by 25%. Strong in user research, information architecture, interaction design and design systems, with hands-on React.js and AI agent design. Experienced in pre-sales, client presentations, DesignOps and stakeholder management.`;

const achievements: { lead: string; text: string; href?: string }[] = [
  { lead: "Practice building", text: "set up the design practice at Moving Walls (design process, DesignOps, critiques and a multi-product design system) and built design systems from scratch at ConstructivIQ, Bloom Our Earth and OOHworks.", href: "/work/design-systems-scale" },
  { lead: "Portfolio scale", text: "grew Moving Walls’ DOOH AdTech portfolio from 3 to 7 shipped products on one shared design system, improving usability and customer satisfaction by 25%." },
  { lead: "AI agents", text: "designed and built the MW-Inventory AI agent prototype end to end: 18 agent tools that take a DOOH campaign from search to debrief in one conversation, replacing six separate tools.", href: "/work/agentic-inventory" },
  { lead: "Measurable UX", text: "cut the FlexEHR daycare-surgery procedure flow from 7 clicks to 2 across 588 procedures, saving over 2 hours per shift.", href: "/work/ehr-platform" },
  { lead: "Pre-sales", text: "delivered proposals, quotations, solution plans and capability presentations, including the architecture proposal and quotation for the VO2 Digital Platform." },
  { lead: "Strategy", text: "authored the Hybrid UI and Agentic UI design strategy and roadmap through 2027 for product leadership, engineering and clients.", href: "/work/ai-strategy" },
];

const jobs = [
  {
    role: "Senior Lead UX Designer, Product Designer",
    company: "Moving Walls",
    period: "Mar 2025 – Present",
    highlights: [
      "Lead UI, UX and product design for a programmatic DOOH AdTech platform that grew from 3 to 7 products, owning design strategy, end-to-end delivery and the shared design system.",
      "MW Activate (programmatic DSP): led UX across 8 workflow areas in 4 release waves; created 13 personas, journey maps and 6 core workflow architectures aligned with OpenRTB 2.6, IAB taxonomies and SSP integrations (Broadsign Reach, VIOOH, Place Exchange, LMX).",
      "Designed MW Planner (map-based campaign planning), MW Measure (real-time audience analytics), MW Cinema (cinema inventory onboarding) and MW PosterOps (closed-loop OOH execution).",
      "Designed and built the MW-Inventory AI agent prototype, with 18 tools covering 6 campaign stages in one conversation.",
      "Own the Hybrid UI and Agentic UI design strategy and roadmap through 2027, and run an AI-augmented design workflow with Claude, Claude Code, Figma Make, UX Pilot and Cursor.",
      "Lead and mentor 9+ designers and 12+ front-end developers; set up the design process, DesignOps and design critiques.",
      "Designed bilingual English and Japanese experiences for the Japan market.",
      "Present design decisions to leadership, engineering, sales and clients, and support pre-sales with proposals, quotations and capability presentations.",
    ],
  },
  {
    role: "Lead UI/UX Designer",
    company: "ConstructivIQ",
    period: "May 2023 – Nov 2024",
    highlights: [
      "Designed a construction cloud SaaS platform (Submittals and Materials modules) from the ground up and set up its scalable design system.",
      "Partnered with front-end engineers on a library-based component architecture for a lightweight, efficient application.",
      "Supported customer onboarding with Sales and Marketing, and developed AI-based concepts to streamline construction workflows.",
    ],
  },
  {
    role: "Senior Lead UI/UX Designer",
    company: "Onx Software Systems (Slate Technologies)",
    period: "Apr 2021 – Mar 2023",
    highlights: [
      "Designed and delivered Slate.ai, a construction cloud SaaS platform for the US market.",
      "Led a team of four designers and front-end developers; owned user research, wireframes, prototypes and design implementation with engineering.",
    ],
  },
  {
    role: "Team Lead, Global UI/UX",
    company: "Quinnox",
    period: "Mar 2020 – Oct 2021",
    highlights: [
      "Led design and research for an AIOps automation SaaS platform for DevOps teams.",
      "Ran sprint planning, managed the design team and coordinated global teams in an Agile setup.",
    ],
  },
  {
    role: "Senior UI/UX Designer",
    company: "Microland",
    period: "Sep 2018 – Jan 2020",
    highlights: ["Designed IIoT smart factory and Industry 4.0 apps for real-time monitoring, device management, alerts and analytics."],
  },
  {
    role: "Senior UI/UX Designer, Big Data and IoT",
    company: "Knowledge Lens",
    period: "Jun 2016 – Nov 2017",
    highlights: [
      "Designed big data and IoT analytics UIs that turn high-volume sensor data into clear visuals.",
      "Shipped bidirectional (LTR/RTL) versions, giving RTL-language users the same experience as English users.",
    ],
  },
];

const keyProjects: { name: string; desc: string; href: string }[] = [
  { name: "Bloom Our Earth", desc: "Head of Design. Live wellbeing and climate platform for employers (bloomourearth.com), whose assistant runs on Claude. Led product strategy, UX and the design system, built the React.js front end and shipped it on Google Cloud Run.", href: "/work/bloom-our-earth" },
  { name: "FlexEHR", desc: "Multi-specialty EHR SaaS, ABDM-ready from day one. Owned research, UX, the design system and delivery for privacy-sensitive patient data flows.", href: "/work/ehr-platform" },
  { name: "Flexbuild.io", desc: "Low-code/no-code platform that helped teams go from concept to delivery 80% faster.", href: "/work/nocode-platform" },
];

const skills = [
  { category: "Design Leadership", items: "UX strategy, design vision and roadmaps, team building, hiring and mentoring, DesignOps, design critiques, stakeholder management, pre-sales, client presentations, Agile/Scrum" },
  { category: "UX Research and Design", items: "user research and interviews, usability testing, heuristic evaluation, UX audits, personas, journey mapping, information architecture, user flows, wireframing, prototyping, interaction design, service blueprints" },
  { category: "UI and Design Systems", items: "design systems, component libraries, design tokens, responsive web, iOS and Android apps, dashboards, data visualization, localization, LTR/RTL layouts, white-label theming" },
  { category: "AI and Front-End", items: "AI agents, agentic UX, hybrid UI patterns, generative AI, React.js, Vue.js, JavaScript, HTML5, CSS3, SCSS, Tailwind CSS, Storybook, Git" },
  { category: "Tools", items: "Figma (Dev Mode, Make), Sketch, Adobe XD, Adobe Creative Cloud, Miro, Jira, Claude, Claude Code, Cursor, GitHub Copilot, ChatGPT, UX Pilot" },
  { category: "Domains", items: "AdTech, programmatic DOOH, B2B SaaS, B2C consumer apps, marketplaces, construction cloud, healthcare (EHR), AIOps, IIoT, big data, identity, real estate" },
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
                {HEADLINE} · UI/UX Design Leader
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
              { href: SITE_URL, label: SITE_URL.replace(/^https?:\/\//, ""), print: SITE_URL.replace(/^https?:\/\//, "") },
              { href: "https://www.linkedin.com/in/vivekanand-choudhari-817829118/", label: "LinkedIn", print: "linkedin.com/in/vivekanand-choudhari-817829118" },
              { href: "https://dribbble.com/VivekanandChoudhari", label: "Dribbble", print: "dribbble.com/VivekanandChoudhari" },
            ].map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2.5 hover:text-foreground transition-colors print:py-0">
                <ExternalLink size={16} className="text-accent" aria-hidden="true" />
                {/* Paper can't be clicked, so the printed résumé spells each address out, as the PDF does. */}
                <span className="print:hidden">{l.label}</span>
                <span className="hidden print:inline">{l.print}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>

          <p className="text-lg text-muted leading-relaxed max-w-3xl print:max-w-none print:text-sm">{SUMMARY}</p>
        </motion.section>

        {/* Key achievements */}
        <motion.section variants={itemVariants} className="space-y-6 print:space-y-2">
          <h2 className="text-2xl print:text-lg">Key Achievements</h2>
          <ul className="grid gap-3 print:gap-0.5">
            {achievements.map((a) => (
              <li key={a.lead} className="flex gap-3 text-sm text-muted leading-relaxed print:leading-[1.45]">
                <span className="text-accent mt-1.5 flex-shrink-0 print:mt-0" aria-hidden="true">▪</span>
                <span>
                  <strong className="font-medium text-foreground">{a.lead}:</strong> {a.text}
                  {a.href && (
                    <>
                      {" "}
                      <Link href={a.href} className="whitespace-nowrap text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent print:hidden">
                        See the case study
                      </Link>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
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
          <h2 className="text-2xl print:text-lg">Skills</h2>
          <dl className="grid gap-5 print:gap-1.5">
            {skills.map((section) => (
              <div key={section.category} className="print:block print:text-sm print:leading-[1.45]">
                <dt className="mb-1 text-accent print:mb-0 print:inline print:text-sm print:font-medium print:after:content-[':_']">{section.category}</dt>
                <dd className="text-sm text-muted leading-relaxed print:inline">{section.items}</dd>
              </div>
            ))}
          </dl>
        </motion.section>

        {/* Certification */}
        <motion.section variants={itemVariants} className="space-y-2 pb-16 print:space-y-1 print:pb-0">
          <h2 className="text-2xl print:text-lg">Certifications</h2>
          <p className="text-sm text-muted">Human Factors International (HFI): Human Factors / Usability Certification</p>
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
