import { CORE_COMPETENCIES, DEVELOPMENT_PRINCIPLES, PERSONAL_INFO } from '../data/portfolioData';

export const About = () => (
  <section id="about" aria-labelledby="about-heading" className="section about-section">
    <div className="site-shell">
      <div className="about-layout" data-scroll-reveal="split">
        <figure className="about-photo" data-reveal-item data-reveal-from="left">
          <img
            src="/images/portraits/standing-560.webp"
            srcSet="/images/portraits/standing-560.webp 560w, /images/portraits/standing-840.webp 840w"
            sizes="(max-width:760px) min(360px, calc(100vw - 40px)), 400px"
            alt="Tran Van Du outdoors at night"
            width={1086}
            height={1448}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="about-body" data-reveal-item data-reveal-from="right">
          <div>
            <h2 id="about-heading" data-reveal-title>About me</h2>
            <p className="about-lead" data-reveal-copy>{PERSONAL_INFO.manifesto}</p>
          </div>
          <p className="body-copy">I'm a Fullstack Developer working mainly with Java, Spring Boot and React. I moved into software after a degree in aeronautical engineering, and I'm currently studying Software Development at HCMUTE.</p>
          <p className="body-copy">In two internships I built Spring REST APIs, secured them with Spring Security, persisted data with JPA/Hibernate and integrated them with Angular frontends, testing with JUnit, Mockito and Postman. On TalentHub and BookNest I led two-person teams and owned the database and interface design as well as fullstack features.</p>
          <div className="about-objective">
            <h3>Career objective</h3>
            <p>{PERSONAL_INFO.careerObjective}</p>
          </div>
        </div>
      </div>

      <div className="about-subsection" data-heading-reveal>
        <h3 className="about-subheading">Core competencies</h3>
      </div>
      <div className="about-focus about-competencies" aria-label="Core competencies">
        {CORE_COMPETENCIES.map(({ title, description }, index) => (
          <div key={title} className="content-frame" data-scroll-reveal>
            <article data-reveal-item>
              <span className="about-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h4>{title}</h4>
              <p>{description}</p>
            </article>
          </div>
        ))}
      </div>

      <div className="about-subsection" data-heading-reveal>
        <h3 className="about-subheading">How I work</h3>
      </div>
      <ol className="about-principles" aria-label="Development philosophy">
        {DEVELOPMENT_PRINCIPLES.map(({ title, description }) => (
          <li key={title}><strong>{title}</strong><span>{description}</span></li>
        ))}
      </ol>
    </div>
  </section>
);
