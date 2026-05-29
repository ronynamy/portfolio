import { TypeAnimation } from 'react-type-animation';
import { meta } from '../data/portfolio';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-inner">
        <div className="hero-text-block">
          <div className="hero-greeting">
            {"hi, my name is "}
            <span className="hero-name">
              <TypeAnimation
                sequence={['sharon']}
                wrapper="span"
                cursor={false}
                repeat={0}
              />
            </span>
            <span className="hero-cursor">|</span>
          </div>
<p className="hero-desc">{meta.tagline}</p>
          <div className="hero-links">
            <a href={`mailto:${meta.email}`} className="hero-cta">
              <span>✉</span> Say hi!
            </a>
            <a href={meta.github} target="_blank" rel="noreferrer" className="hero-cta hero-cta--outline">
              GitHub
            </a>
            <a href="#projects" className="hero-cta hero-cta--outline">
              Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
