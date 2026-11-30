const skills = [
  "Design Strategy",
  "Stakeholder Management",
  "Design Systems Governance",
  "Product Discovery",
  "User Research",
  "Information Architecture",
  "Data-Informed Design",
  "A/B Testing & Experimentation",
  "Usability Testing",
  "Wireframing",
  "User Interface Design",
  "Interaction Design",
  "Visual Design",
  "Accessibility (WCAG 2.1/AA)",
  "Developer Handoff",
  "AI Prototyping",
  "Agentic & Human-in-the-Loop AI Workflows",
  "Prompt Engineering",
  "Figma",
  "Adobe After Effects",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Blender",
  "Spline",
  "Claude Design",
  "Claude Code",
  "HTML",
  "CSS",
  "JavaScript",
  "Mentorship & Coaching",
  "Hiring & Interviewing",
];

export default function About() {
  return (
    <section id="about" className="flex min-h-[calc(100vh-var(--header-height))] w-full flex-col justify-center bg-light">
      <div className="mx-auto flex w-full max-w-360 flex-col items-start gap-16 px-20 py-30">
        <h2 className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-h2 text-transparent">
          ABOUT
        </h2>
        <div className="flex w-full items-start gap-20">
          <div className="flex w-155 flex-col items-start gap-10">
            <div className="flex flex-col items-start gap-4">
              <p className="text-label text-muted">SENIOR PRODUCT DESIGNER</p>
              <p className="text-display-lg text-dark">11+</p>
              <p className="text-body-lg text-dark">
                Years experience building system design solutions.
              </p>
            </div>
            <p className="text-body-lg text-dark">
              Senior Product Designer with 11+ years across SaaS, B2B, B2C, Healthcare, and
              Blockchain, now leading end-to-end UX/UI for AI-powered enterprise products. Grew
              annual contract value to €9.8M and generated ~€827K in new recurring revenue by
              migrating 3,200 users and acquiring 168 new customers on a construction-industry
              SaaS platform. Partners with Product and Engineering to turn complex AI-driven
              data into clear, decision-ready interfaces — while mentoring designers and
              contributing to team hiring.
            </p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
            <p className="text-label text-muted">EXPERT CAPABILITIES</p>
            <div className="flex flex-wrap items-start gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-black/5 bg-[#e8eaf0] px-4 py-2 text-caption text-dark"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
