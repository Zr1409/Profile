import { ArrowDown, Download, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PortraitSlideshow } from '../components/media/PortraitSlideshow';
import { TechMarquee } from '../components/media/TechMarquee';
import { GitHubIcon } from '../components/icons/GitHubIcon';
import { LinkedInIcon } from '../components/icons/LinkedInIcon';

export const Hero = () => (
  <section id="hero" aria-label="Introduction" className="hero-section">
    <div className="site-shell hero-layout">
      <div className="hero-copy" data-heading-reveal="hero">
        <p className="hero-greeting" data-reveal-copy>Hello, I'm</p>
        <h1 className="hero-name">{PERSONAL_INFO.name}</h1>
        <p className="hero-subtitle" data-reveal-copy>
          {PERSONAL_INFO.title}
          <span className="hero-specialties">{PERSONAL_INFO.specialties.join(' · ')}</span>
        </p>
        <p className="body-copy hero-description" data-reveal-copy>{PERSONAL_INFO.shortBio}</p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            View projects <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a href={PERSONAL_INFO.cvPath} download="CV_TRAN_VAN_DU.pdf" className="text-link">
            Download CV <Download size={17} aria-hidden="true" />
          </a>
          <span className="hero-socials">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="nav-icon hero-social" aria-label="GitHub profile (opens in a new tab)"><GitHubIcon className="nav-github-mark" /></a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="nav-icon hero-social" aria-label="LinkedIn profile (opens in a new tab)"><LinkedInIcon /></a>
          </span>
        </div>
        <p className="hero-location" data-reveal-copy><MapPin size={17} aria-hidden="true" />Ho Chi Minh City, Vietnam</p>
        <p className="hero-eyebrow" data-reveal-copy>{PERSONAL_INFO.status}</p>
      </div>
      <figure className="hero-portrait-wrap">
        <PortraitSlideshow />
      </figure>
    </div>
    <TechMarquee />
  </section>
);
