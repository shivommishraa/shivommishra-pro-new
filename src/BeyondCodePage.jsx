import { motion, useReducedMotion } from "framer-motion";

const icons = {
  leadership: (
    <>
      <path d="m12 3 2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8L12 3Z" />
      <path d="M7.5 19.5 6 22l6-2 6 2-1.5-2.5" />
    </>
  ),
  event: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h3M8 17h6" />
    </>
  ),
  award: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5v2a4 4 0 0 0 4 4M16 6h3v2a4 4 0 0 1-4 4M12 13v5M9 21h6M10 18h4" />
    </>
  ),
  academic: (
    <>
      <path d="m3 9 9-5 9 5-9 5-9-5Z" />
      <path d="M7 11.2v5.1c2.8 2.3 7.2 2.3 10 0v-5.1M21 9v6" />
    </>
  ),
  medical: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M7 12h10" />
    </>
  ),
  cycle: (
    <>
      <circle cx="6" cy="17" r="3.5" />
      <circle cx="18" cy="17" r="3.5" />
      <path d="m6 17 4-7h4l4 7m-8-7 4 7H6m7-10h3" />
    </>
  ),
  book: (
    <>
      <path d="M12 7c-2.2-2-5.3-2.7-8.5-2v14c3.2-.7 6.3 0 8.5 2 2.2-2 5.3-2.7 8.5-2V5c-3.2-.7-6.3 0-8.5 2Z" />
      <path d="M12 7v14M7 8.5c1.4 0 2.7.3 3.8 1M17 8.5c-1.4 0-2.7.3-3.8 1" />
    </>
  ),
  pen: (
    <>
      <path d="m4 20 4.2-1 10.9-10.9a2.1 2.1 0 0 0-3-3L5.2 16 4 20Z" />
      <path d="m14.8 6.2 3 3M4 20l5.2-1.2" />
    </>
  ),
  feather: (
    <>
      <path d="M20.5 3.5c-6.8-.8-12 1.7-14.4 6.1-1.8 3.2-.8 6.2 1.4 7.3 2.6 1.3 5.9-.5 7.9-3.4 2.2-3.1 3.1-6.7 5.1-10Z" />
      <path d="M3.5 21c3-5.3 7.1-8.9 12.4-11.2M8 16l-.4-4M12 13l3.7.1" />
    </>
  ),
};

const journeyGroups = [
  {
    name: "Professional",
    items: [
      {
        icon: "award",
        title: "Tanmay Award",
        description: "Received the Tanmay Award for my work and contribution.",
        date: "2022",
      },
      {
        icon: "event",
        title: "Meet Magento Mumbai",
        description: "Attended the Magento community event in Mumbai.",
        date: "2023",
      },
      {
        icon: "event",
        title: "Meet Magento Ahmedabad",
        description: "Attended the Magento community event in Ahmedabad, Gujarat.",
        date: "2024",
      },
      {
        icon: "award",
        title: "Best Developer Award",
        description: "Recognized for my work as a developer.",
        date: "2024",
      },
      {
        icon: "leadership",
        title: "Leadership Development Training",
        description: "Completed leadership development training at IIM Lucknow.",
        date: "2025",
      },
      {
        icon: "award",
        title: "Best Employee of the Year",
        description: "Humbled to be recognized as Singsys’ Employee of the Year, with the award graciously presented by our respected CEO, Mr. Sri Narayan Shukla Ji.",
        date: "2026",
      },
    ],
  },
  {
    name: "Academic & college",
    items: [
      {
        icon: "medical",
        title: "Red Cross & St John Ambulance Course",
        description: "Completed a course with Red Cross and St John Ambulance.",
        date: "2013",
      },
      {
        icon: "academic",
        title: "Diploma Topper — Information Technology",
        description: "Received the Diploma Topper award in Information Technology.",
        date: "2019",
      },
      {
        icon: "cycle",
        title: "First Position — Cycle Race",
        description: "Placed first in a college cycle race.",
      },
      {
        icon: "feather",
        title: "Second Position — Poetry Competition",
        description: "Placed second in a college poetry competition.",
      },
    ],
  },
  {
    name: "Literary",
    items: [
      {
        icon: "feather",
        title: "Creator of the Week",
        description: "Named Creator of the Week by Sahityanama, Mumbai.",
        date: "2019",
      },
      {
        icon: "award",
        title: "Puneet Sahitya Pushp Samman",
        description: "Received the Puneet Sahitya Pushp Samman for my literary work.",
        date: "2021",
      },
      {
        icon: "book",
        title: "Poetry publications",
        description: "Poems published in Sahityanama Magazine and several reputed magazines across India.",
      },
    ],
  },
];

const journeyItems = journeyGroups
  .flatMap((group) => group.items.map((item) => ({ ...item, category: group.name })))
  .sort((first, second) => {
    const firstYear = Number(first.date) || Number.MAX_SAFE_INTEGER;
    const secondYear = Number(second.date) || Number.MAX_SAFE_INTEGER;
    return firstYear - secondYear || first.title.localeCompare(second.title);
  });
const otherMilestonesKey = "Other milestones";

function Icon({ name, className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function RevealCard({ children, className = "", index = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.07 }}
    >
      {children}
    </motion.article>
  );
}

function SectionTitle({ kicker, title, highlight, description, headingId }) {
  return (
    <div className="beyond-section-title">
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2 id={headingId}>{title} <span className="gradient-text">{highlight}</span></h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

function JourneyItem({ item, showDate = true, showCategory = false, isPathStep = false }) {
  return (
    <li className={`journey-entry${item.icon === "award" ? " journey-entry-award" : ""}${isPathStep ? " journey-entry-path" : ""}`}>
      {isPathStep ? (
        <span className="journey-path-icon" aria-hidden="true">
          <Icon name={item.icon} />
        </span>
      ) : (
        <span className="journey-entry-icon"><Icon name={item.icon} /></span>
      )}
      <div>
        {showDate && item.date && <span className="journey-date">{item.date}</span>}
        {showCategory && <span className="journey-category">{item.category}</span>}
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
      {item.icon === "award" && <span className="journey-award-label">Recognition</span>}
    </li>
  );
}

export default function BeyondCodePage() {
  const reduceMotion = useReducedMotion();
  const journeyYears = [...new Set(journeyItems.map((item) => item.date || otherMilestonesKey))];

  return (
    <div className="inner-page section-wrap beyond-page">
      <motion.header
        className="page-intro beyond-intro"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
      >
        <p className="eyebrow"><span className="status-dot" /> PERSONAL &amp; PROFESSIONAL JOURNEY</p>
        <h1>Work, recognition &amp;<br /><span className="gradient-text">life beyond code.</span></h1>
        <p className="beyond-intro-copy">
          Work milestones, college achievements and writing from outside my software career.
        </p>
      </motion.header>

      <section className="beyond-section journey-section" aria-labelledby="journey-heading">
        <SectionTitle
          kicker="MILESTONES & TIMELINE"
          title="My Journey"
          highlight="in moments"
          description="Awards, events and milestones in chronological order."
          headingId="journey-heading"
        />
        <div className="journey-years">
          {journeyYears.map((year, yearIndex) => {
            const items = journeyItems.filter((item) => (item.date || otherMilestonesKey) === year);
            const featuredAward = year === "2026"
              ? items.find((item) => item.title === "Best Employee of the Year")
              : null;

            return (
              <RevealCard className={`journey-year-card${featuredAward ? " journey-year-featured" : ""}`} index={yearIndex} key={year}>
                <div className="journey-year-heading">
                  <span>{year === otherMilestonesKey ? "ALSO PART OF MY JOURNEY" : "MILESTONE YEAR"}</span>
                  <h3>{year === otherMilestonesKey ? "Highlights" : year}</h3>
                </div>
                {featuredAward && (
                  <article className="employee-award-card">
                    <div className="employee-award-photo">
                      <img
                        src="/images/best-employee-award-2026.png"
                        alt="Best Employee of the Year 2026 award trophy presented by Singsys"
                      />
                      <span className="award-photo-label">Singsys · 2026</span>
                      <div className="award-presentation-badge">
                        <img
                          src="/images/best-employee-presentation-2026.png"
                          alt="Singsys award presentation ceremony"
                        />
                      </div>
                    </div>
                    <div className="employee-award-copy">
                      <p className="beyond-card-kicker">SINGSYS · BEST EMPLOYEE OF THE YEAR 2026</p>
                      <h4>A Milestone of Gratitude, Dedication &amp; Growth</h4>
                      <p>
                        Every achievement is a result of blessings, guidance, dedication, and the support of those who believe in us.
                        By the grace of God and the blessings of my parents, I am truly humbled and honoured to receive the
                        <strong> Best Employee of the Year 2026</strong> award at Singsys, presented by our respected CEO,
                        <strong> Mr. Sri Narayan Shukla Ji</strong>.
                      </p>
                      <p>
                        This recognition is not just a personal milestone but a reminder to stay grounded, keep learning, work with
                        sincerity, and continue contributing positively. My heartfelt gratitude to my parents, my mentors, the
                        leadership, and the entire Singsys team for being part of this journey.
                      </p>
                      <div className="award-meta">
                        <span><small>Presented By</small><strong>Respected Mr. Sri Narayan Shukla Ji</strong></span>
                        <span><small>Date</small><strong>15 December 2026</strong></span>
                      </div>
                    </div>
                  </article>
                )}
                <ul className="journey-year-items">
                  {items
                    .filter((item) => item !== featuredAward)
                    .map((item) => <JourneyItem item={item} showDate={false} showCategory key={item.title} />)}
                </ul>
              </RevealCard>
            );
          })}
        </div>
      </section>

      <section className="beyond-section literary-section" aria-labelledby="literary-heading">
        <div className="literary-panel">
          <div className="literary-heading-row">
            <span className="literary-emblem"><Icon name="feather" /></span>
            <div>
              <p className="literary-kicker">A PERSONAL WORLD OF WORDS</p>
              <h2 id="literary-heading">A Soul Connected with Words –<br />My Literary Journey</h2>
            </div>
          </div>
          <blockquote className="devanagari-quote" lang="hi">
            ईश्वर ने मुझे एक विशेष उपहार दिया है—शब्दों के माध्यम से अपनी भावनाओं को व्यक्त करने की कला। तकनीक मेरी आजीविका और पहचान का हिस्सा है, लेकिन कविता मेरे हृदय की अभिव्यक्ति है। जब भी अवसर मिलता है, मैं अपनी कविताओं के माध्यम से भावनाओं, विचारों और जीवन के अनुभवों को शब्दों में पिरोने का प्रयास करता हूँ।
          </blockquote>
        </div>
      </section>

      <section className="beyond-section journey-section" aria-labelledby="journey-category-heading">
        <SectionTitle
          kicker="THREE AREAS OF MY JOURNEY"
          title="My Journey"
          highlight="by category."
          description="Professional work, academic milestones and literary achievements, listed in year order."
          headingId="journey-category-heading"
        />
        <div className="journey-groups">
          {journeyGroups.map((group, groupIndex) => (
            <RevealCard className="journey-group" index={groupIndex} key={group.name}>
              <h3>{group.name}</h3>
              <ol className="journey-group-items">
                {group.items.map((item) => (
                  <JourneyItem item={item} isPathStep key={item.title} />
                ))}
              </ol>
            </RevealCard>
          ))}
        </div>
      </section>
    </div>
  );
}
