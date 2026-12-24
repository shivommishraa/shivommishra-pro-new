/**
 * Print-only resume document.
 * Screen par kabhi nahi dikhta (CSS: .resume-doc { display: none }).
 * "Download Resume" button window.print() karta hai aur @media print me
 * sirf ye document A4 par chapta hai — user "Save as PDF" se PDF save karta hai.
 */
const contact = {
  email: "shivommishraa@gmail.com",
  phone: "895-3000-895",
  phoneDigits: "8953000895",
  website: "https://shivommishraa.vercel.app",
  websiteLabel: "shivommishraa.vercel.app",
  location: "India",
};

const skillGroups = [
  { label: "E-commerce & backend", value: "Magento 2, Laravel, PHP, CodeIgniter, Drupal, MySQL" },
  { label: "Frontend", value: "React.js, JavaScript, HTML, CSS" },
  { label: "Mobile", value: "Flutter, Android" },
  { label: "Cloud & tooling", value: "AWS, Git" },
  { label: "Programming", value: "Python" },
  { label: "Languages", value: "Hindi, English" },
];

const projects = [
  { name: "Hoya Contact Lenses", stack: "Magento", detail: "Frontend · Order & payment · Admin panel" },
  { name: "Astalift Magento Portal", stack: "Magento", detail: "Frontend · Order & payment · Admin panel" },
  { name: "TNS", stack: "E-commerce", detail: "Frontend · Order & payment · Admin panel" },
  { name: "Beauty Garage", stack: "E-commerce", detail: "Frontend · Order & payment · Admin panel" },
  { name: "Cheefatt", stack: "E-commerce", detail: "Frontend · Order & payment · Admin panel" },
  { name: "Idemco", stack: "E-commerce", detail: "Frontend · Order & payment · Admin panel" },
  { name: "SSG MART", stack: "Laravel", detail: "Frontend · Order & payment · Admin panel" },
  { name: "Career Alfa", stack: "CodeIgniter", detail: "Frontend · Order & payment · Admin panel" },
  { name: "Maa Durga Sewa Samiti", stack: "Laravel", detail: "Website · Frontend · Donation & payment · Admin management" },
  { name: "Gulfnet", stack: "Magento · Android", detail: "Magento admin panel · Android application" },
  { name: "Burney Mobile Application", stack: "Flutter", detail: "Cross-platform mobile application development" },
];

const education = [
  { qualification: "Master of Technology (M.Tech)", field: "Computer Science and Engineering" },
  { qualification: "Bachelor of Technology (B.Tech)", field: "Computer Science and Engineering" },
  { qualification: "Diploma in Information Technology", field: "Information Technology" },
];

const achievements = [
  "Best Employee of the Year — Singsys, 2026; presented by our respected CEO, Mr. Sri Narayan Shukla Ji.",
  "Leadership Development Training — IIM Lucknow, 2025.",
  "Best Developer Award — 2024.",
  "Meet Magento Ahmedabad (2024) and Mumbai (2023).",
  "Tanmay Award — 2022.",
  "Puneet Sahitya Pushp Samman — 2021.",
  "Diploma Topper — Information Technology, 2019.",
  "Creator of the Week — Sahityanama, Mumbai, 2019.",
  "Red Cross & St John Ambulance course — 2013.",
];

const responsibilities = [
  "Plan and oversee technical delivery for Magento, Laravel and PHP projects.",
  "Review requirements and agree on the implementation approach.",
  "Set coding standards and review changes before release.",
  "Support developers with technical guidance and day-to-day decisions.",
  "Coordinate priorities and release plans with stakeholders.",
];

export default function ResumeDocument() {
  return (
    <div className="resume-doc" aria-hidden="true">
      <header className="rs-head">
        <h1>Shiv Om Mishra</h1>
        <p className="rs-role">Technical Leader</p>
        <p className="rs-contact">
          <span>{contact.phone}</span>
          <span className="rs-sep">•</span>
          <span>{contact.email}</span>
          <span className="rs-sep">•</span>
          <span>{contact.websiteLabel}</span>
          <span className="rs-sep">•</span>
          <span>{contact.location}</span>
        </p>
      </header>

      <section className="rs-section">
        <h2>Profile</h2>
        <p>
          Technical Leader with hands-on experience in e-commerce and web
          applications. I began as a Trainee Web Developer and progressed through
          web development and software engineering roles. I work with Magento,
          Laravel, CodeIgniter, PHP and mobile platforms, and lead technical delivery.
        </p>
      </section>

      <section className="rs-section">
        <h2>Core skills</h2>
        <dl className="rs-skills">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rs-section">
        <h2>Experience</h2>
        <div className="rs-entry">
          <div className="rs-entry-head">
            <h3>Technical Leader</h3>
            <span>September 2026 — Present</span>
          </div>
          <ul>
            {responsibilities.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="rs-entry-sub">
            Career path: Trainee Web Developer → Web Developer → Software Engineer →
            Senior Software Engineer → Technical Leader.
          </p>
        </div>
      </section>

      <section className="rs-section">
        <h2>Selected projects</h2>
        <ul className="rs-projects">
          {projects.map((project) => (
            <li key={project.name}>
              <strong>{project.name}</strong>
              <span className="rs-project-stack">{project.stack}</span>
              <span className="rs-project-detail">{project.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rs-section">
        <h2>Education</h2>
        {education.map((item) => (
          <div className="rs-entry" key={item.qualification}>
            <div className="rs-entry-head">
              <h3>{item.qualification}</h3>
            </div>
            <p className="rs-entry-sub">{item.field}</p>
          </div>
        ))}
      </section>

      <section className="rs-section">
        <h2>Achievements &amp; recognition</h2>
        <ul>
          {achievements.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
    </div>
  );
}

export { contact as resumeContact };
