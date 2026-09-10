'use client';

import { useState, useEffect } from 'react';
import Preloader from '@/components/Preloader';
import gsap from 'gsap';
import { useGSAPScroll } from '@/hooks/useGSAPScroll';
import { programs, coaches, testimonials } from '@/lib/data';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

const heroSlides = [
  { src: '/images/hero/hero_artistic_0060.jpg', alt: 'ISA Artistic Skating Performance', title: 'Artistic Freestyle Skating' },
  { src: '/images/hero/hero_rally_1217.jpg', alt: 'ISA Skating Rally & Event', title: 'World Record India & Global Genius Records' },
  { src: '/images/hero/hero_rally_5839.jpg', alt: 'ISA Athletes Championship Rally', title: 'Championship Rally & Flag March' },
  { src: '/images/hero/hero_staff_dsc3274.jpg', alt: 'ISA Coaching and Technical Staff Team', title: 'ISA Coaching & Technical Staff' },
  { src: '/images/hero/hero_event_0074.jpg', alt: 'ISA Skating Event Gathering', title: 'Athletes & Champions Assembly' },
  { src: '/images/hero/hero_event_0157.jpg', alt: 'ISA Skating Competition Demonstration', title: 'Speed & Agility Demonstration' },
  { src: '/images/hero/hero_staff_dsc3284.jpg', alt: 'ISA Senior Coaches and Leadership Team', title: 'ISA Senior Coaches & Leadership' },
  { src: '/images/hero/hero_event_0334.jpg', alt: 'ISA Skating Team Event', title: 'ISA Team Champions Rally' },
  { src: '/images/hero/hero_rollball_0025.jpg', alt: 'ISA Roll Ball Tournament Match', title: 'Roll Ball National Tournament' },
  { src: '/images/hero/hero_speed_bpn09396.jpg', alt: 'ISA Speed Skating Track Sprint', title: 'Speed Skating Track Sprint' },
  { src: '/images/hero/hero_speed_9968.jpg', alt: 'ISA Speed Skater at Full Velocity', title: 'Elite Speed Racing' },
];

const skaterMarqueeItems = [
  { src: '/images/skaters/marquee_artistic_0403.jpg', alt: 'ISA Artistic Freestyle Skating', objectPosition: '35% center' },
  { src: '/images/skaters/marquee_rally_0059.jpg', alt: 'ISA Athletes Lined Up with National Flag', objectPosition: 'center center' },
  { src: '/images/skaters/marquee_speed_00401.jpg', alt: 'ISA Champion Skater Trophy Presentation', objectPosition: 'center 28%' },
  { src: '/images/skaters/marquee_rally_0072.jpg', alt: 'ISA Skating Championship Flag-off', objectPosition: 'center center' },
  { src: '/images/skaters/marquee_skatemill_145442.jpg', alt: 'ISA Skatemill & Athletic Training', objectPosition: 'center 35%' },
  { src: '/images/skaters/marquee_speed_00634.jpg', alt: 'ISA Champion Receiving Gold Medal and Trophy', objectPosition: 'center 30%' },
  { src: '/images/skaters/marquee_rally_0080.jpg', alt: 'ISA Skaters Rally Flag March', objectPosition: 'center center' },
  { src: '/images/skaters/marquee_speed_00637.jpg', alt: 'ISA Girls Speed Skating Team on Podium', objectPosition: 'center 35%' },
  { src: '/images/skaters/marquee_speed_09789.jpg', alt: 'ISA Speed Skating Winners Podium Celebration', objectPosition: 'center 40%' },
];

function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(prev => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="testimonials-home-section section" id="testimonials-home" style={{ minHeight: 'auto', padding: 'var(--section-pad)' }}>
      <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p className="section-label reveal">What Champions Say</p>
          <h2 className="section-heading reveal">Trusted by <span className="accent">500+ Families</span></h2>
        </div>

        <div className="testimonials-carousel">
          <div className="testimonials-carousel-track" style={{ transform: `translateX(-${active * 100}%)` }}>
            {testimonials.map((t, i) => (
              <div key={t.author} className="testimonials-carousel-slide">
                <div className="testimonial-home-card">
                  <div className="testimonial-quote-mark">"</div>
                  <div className="testimonial-stars-row">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <span key={si} className="testimonial-star">★</span>
                    ))}
                  </div>
                  <p className="testimonial-home-text">{t.text}</p>
                  <div className="testimonial-home-author">
                    <div className="testimonial-author-avatar">
                      {t.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div className="testimonial-author-name">{t.author}</div>
                      <div className="testimonial-author-role">{(t as any).role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation dots */}
        <div className="testimonials-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials-dot${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [loaded, setLoaded] = useState(() => {
    if (typeof window !== 'undefined' && (window as any).__isaPreloaderSeen) {
      return true;
    }
    return false;
  });
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useGSAPScroll();

  // Auto slideshow swap every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  useEffect(() => {
    const showPreloader = !loaded;

    // Listen for hard refresh keyboard shortcuts to clear the seen flag
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'r') {
        if (typeof window !== 'undefined') {
          delete (window as any).__isaPreloaderSeen;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const animateTagline = () => {
      const taglineEl = document.querySelector('.hero-tagline');
      if (!taglineEl) return;

      const words = taglineEl.textContent?.split(' ') || [];
      taglineEl.innerHTML = words.map(word => `<span class="tagline-word">${word}</span>`).join(' ');

      const wordSpans = taglineEl.querySelectorAll('.tagline-word');
      gsap.set(wordSpans, { opacity: 0 });
      gsap.to(wordSpans, {
        opacity: 1,
        stagger: 0.15,
        duration: 0.6,
        delay: showPreloader ? 1.2 : 0.5,
        ease: 'power2.out'
      });
    };

    if (!showPreloader) {
      animateTagline();
    } else {
      animateTagline();
      const timer = setTimeout(() => {
        setLoaded(true);
        if (typeof window !== 'undefined') {
          (window as any).__isaPreloaderSeen = true;
        }
      }, 3200);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main ref={containerRef as any}>
      <Preloader loaded={loaded} />

      <div className="static-background">
        <div className="gradient-glow"></div>
      </div>

      <div className="scroll-content">
        <section className="hero" id="hero">

          {/* Hero Fullscreen Slideshow (Auto 5-Second Crossfade, click anywhere to advance) */}
          <div
            className="hero-slideshow"
            onClick={nextSlide}
            style={{ opacity: 1, transition: 'opacity 1.5s ease 1s', cursor: 'pointer', pointerEvents: 'all' }}
          >
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.src}
                className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  opacity: idx === currentSlide ? 1 : 0,
                  transform: idx === currentSlide ? 'scale(1)' : 'scale(1.04)',
                  transition: 'opacity 1.2s ease-in-out, transform 5s ease-out',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
            ))}
          </div>



          <div className="scroll-indicator">
            <div className="scroll-mouse">
              <div className="scroll-wheel" />
            </div>
            <span>Scroll to explore</span>
          </div>
        </section>

        {/* ── ACADEMY TITLE & WELCOME (CLEANLY BELOW HERO IMAGES) ── */}
        <section className="hero-title-section" style={{
          padding: '64px 24px 60px',
          textAlign: 'center',
          background: 'var(--bg-primary)',
          borderBottom: '1px solid var(--glass-border, rgba(0, 123, 184, 0.12))',
          position: 'relative',
        }}>
          <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
            <h1 style={{
              fontFamily: 'var(--font-display, "Space Grotesk", sans-serif)',
              fontSize: 'clamp(36px, 5.2vw, 64px)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: 'var(--text-primary, #0E1B2C)',
              lineHeight: 1.15,
              marginBottom: '16px',
            }}>
              Indian Skating <span className="accent">Academy</span>
            </h1>

            <p style={{
              fontSize: 'clamp(16px, 2vw, 20px)',
              color: 'var(--text-secondary, #4A5568)',
              fontWeight: 500,
              letterSpacing: '0.04em',
              marginBottom: '32px',
              maxWidth: '660px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
              Speed is the language &middot; The rink is the page
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <Link href="/join" className="btn-pill" data-cursor-hover style={{ padding: '14px 34px', fontSize: '15px' }}>
                Start Training
              </Link>
              <Link href="/about" className="btn-pill btn-pill--outline" data-cursor-hover style={{ padding: '14px 34px', fontSize: '15px' }}>
                Explore Legacy
              </Link>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="rink-section section" id="intro" style={{ padding: '0' }}>
          <div className="rink-content full-width" style={{ padding: '120px 20px' }}>
            <p className="section-label reveal" style={{ marginBottom: '16px' }}>The Academy</p>
            <h2 className="section-heading reveal" style={{ fontSize: 'clamp(40px, 5vw, 72px)', marginBottom: '16px' }}>
              Master the Art of <span className="accent">Velocity</span>
            </h2>
            <p className="section-subheading reveal" style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '14px',
              color: 'var(--blue)',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              marginBottom: '32px',
              fontWeight: '600'
            }}>
              Redefining Excellence in Inline Sports
            </p>
            <p className="section-body reveal" style={{ fontSize: '18px', lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '48px', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto' }}>
              We don&apos;t just teach skating; we engineer champions. Indian Skating Academy is the country&apos;s premier institution dedicated to the absolute mastery of inline sports. From the precise mechanics of speed skating to the flawless execution of artistic freestyle, we provide an elite training ecosystem designed to push you beyond your limits. Whether you are stepping onto the rink for the first time or aiming for international podiums, our world-class coaching staff is committed to your journey of speed, agility, and grace.
            </p>
            <div className="hero-cta reveal" style={{ opacity: 1, transition: 'none', display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
              <Link href="/about" className="btn-glow" data-cursor-hover>
                <span className="btn-glow-text">Discover Our Legacy</span>
                <span className="btn-glow-arrow">→</span>
              </Link>

              <Link href="/programs" className="btn-pill btn-pill--outline" data-cursor-hover>
                Explore Disciplines
              </Link>
            </div>
          </div>
        </section>

        {/* SECONDARY MARQUEE */}
        <div className="content-marquee reveal" style={{ opacity: 1, transition: 'none' }}>
          <div className="content-marquee-track">
            {[...skaterMarqueeItems, ...skaterMarqueeItems].map((item, idx) => (
              <div key={idx} className="content-marquee-item">
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{ objectPosition: item.objectPosition }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* FEATURED PROGRAMS */}
        <section className="programs-section section" id="featured-programs">
          <div className="programs-header">
            <p className="section-label reveal">Disciplines</p>
            <h2 className="section-heading reveal">
              Featured <span className="accent">Programs</span>
            </h2>
          </div>
          <div className="programs-grid">
            {programs.slice(0, 4).map((prog, i) => {
              const coach = coaches.find(c => c.name === prog.coach);
              return (
                <div
                  key={prog.name}
                  className="program-card reveal"
                  onClick={() => setSelectedProgram(prog)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="program-icon" style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--blue-dim)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--blue)', letterSpacing: '0.05em' }}>{prog.icon}</div>
                  <h3 className="program-name">{prog.name}</h3>
                  <div className="program-meta">
                    <span>{prog.ages}</span>
                    <div className="coach-preview" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px', justifyContent: 'center' }}>
                      {coach?.image && (
                        <div className="coach-thumb" style={{ width: '28px', height: '28px', borderRadius: '50%', overflow: 'hidden', border: '1px solid var(--blue-glow)' }}>
                          <img src={coach.image} alt={coach.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: (coach as any).objectPosition || 'center 18%' }} />
                        </div>
                      )}
                      <span style={{ margin: 0 }}>{prog.coach}</span>
                    </div>
                  </div>
                  <div className="program-action">Explore Discipline</div>
                </div>
              );
            })}
          </div>
          <div className="hero-cta reveal" style={{ marginTop: '60px', opacity: 1, transition: 'none' }}>
            <Link href="/programs" className="btn-pill">
              <span className="arrow">→</span> View All Programs
            </Link>
          </div>
        </section>

        {/* ── PRICING & SCHEDULES ── */}
        <section className="pricing-section section" id="pricing">
          <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <p className="section-label reveal">Transparent Pricing</p>
              <h2 className="section-heading reveal">Program <span className="accent">Fees & Schedule</span></h2>
              <p className="section-body reveal" style={{ maxWidth: '560px', margin: '16px auto 0' }}>
                All programs run Monday through Saturday. Trial sessions available — contact us to book yours.
              </p>
            </div>
            <div className="pricing-grid">
              {programs.map((prog, i) => (
                <div key={prog.name} className="pricing-card reveal">
                  <div className="pricing-card-header">
                    <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--blue-dim)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--blue)', letterSpacing: '0.05em', flexShrink: 0 }}>
                      {prog.icon}
                    </div>
                    <div>
                      <h3 className="pricing-name">{prog.name}</h3>
                      <span className="pricing-level">{(prog as any).level}</span>
                    </div>
                  </div>
                  <div className="pricing-fee">
                    <span className="pricing-amount">{(prog as any).fee}</span>
                    <span className="pricing-period">per athlete</span>
                  </div>
                  <div className="pricing-schedule">
                    <div className="pricing-schedule-row">
                      <svg className="pricing-schedule-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '16px', height: '16px', flexShrink: 0 }}><rect x="2" y="3" width="12" height="11" rx="2"/><path d="M5 1v2M11 1v2M2 7h12"/></svg>
                      <span>{prog.days}</span>
                    </div>
                    <div className="pricing-schedule-row">
                      <svg className="pricing-schedule-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '16px', height: '16px', flexShrink: 0 }}><circle cx="8" cy="8" r="6"/><path d="M8 5v3.5l2 2"/></svg>
                      <span>{(prog as any).time}</span>
                    </div>
                    <div className="pricing-schedule-row">
                      <svg className="pricing-schedule-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '16px', height: '16px', flexShrink: 0 }}><path d="M8 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 14a5 5 0 0 1 10 0"/></svg>
                      <span>{prog.ages}</span>
                    </div>
                  </div>
                  <ul className="pricing-highlights">
                    {((prog as any).highlights || []).map((h: string) => (
                      <li key={h}>
                        <span className="pricing-check">✓</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link href="/join" className="btn-pill" style={{ marginTop: '24px', width: '100%', justifyContent: 'center', fontSize: '14px', padding: '12px 24px' }}>
                    Book a Trial Session
                  </Link>
                </div>
              ))}
            </div>
            <p className="reveal" style={{ textAlign: 'center', marginTop: '40px', fontSize: '14px', color: 'var(--chrome-dark)', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
              * Fees are indicative. Final pricing depends on batch & level. Contact us for a custom quote.
            </p>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <TestimonialsSection />

        {/* CTA */}
        <section className="cta-section section" id="join-cta">
          <h2 className="cta-title reveal">Ready to Roll?</h2>
          <p className="cta-subtitle reveal">
            Don&apos;t wait for the perfect moment. Take the first step today.
          </p>
          <div className="hero-cta reveal" style={{ opacity: 1, transition: 'none' }}>
            <Link href="/join" className="btn-glow">
              <span className="btn-glow-text">Join the Academy</span>
              <span className="btn-glow-arrow">→</span>
            </Link>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            className="program-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              className="program-expanded-card"
              initial={{ scale: 0.8, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="card-close" onClick={() => setSelectedProgram(null)}>×</button>

              <div className="expanded-left">
                <img
                  src={coaches.find(c => c.name === selectedProgram.coach)?.image}
                  alt={selectedProgram.coach}
                  className="expanded-coach-img"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: (coaches.find(c => c.name === selectedProgram.coach) as any)?.objectPosition || 'center 18%' }}
                />
                <div className="coach-overlay-info">
                  <h4>{selectedProgram.coach}</h4>
                  <p>{coaches.find(c => c.name === selectedProgram.coach)?.role}</p>
                </div>
              </div>

              <div className="expanded-right">
                <div className="expanded-badge">{selectedProgram.ages}</div>
                <h2 className="expanded-title">{selectedProgram.name}</h2>
                <div className="expanded-divider" />

                <p className="expanded-bio">
                  {coaches.find(c => c.name === selectedProgram.coach)?.bio}
                </p>

                <div className="expanded-meta-grid">
                  <div className="meta-item">
                    <span className="meta-label">Target Group</span>
                    <span className="meta-value">{selectedProgram.ages}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Certification</span>
                    <span className="meta-value">ISA Gold Level</span>
                  </div>
                </div>

                <Link href="/join" className="btn-pill" style={{ marginTop: '32px', width: '100%', justifyContent: 'center' }}>
                  Register for Batch
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
