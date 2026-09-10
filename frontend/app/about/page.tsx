'use client';

import { useState } from 'react';
import { useGSAPScroll } from '@/hooks/useGSAPScroll';
import { benefits, stats, testimonials } from '@/lib/data';
import AnimatedCounter from '@/components/AnimatedCounter';
import { AnimatePresence, motion } from 'framer-motion';

const importanceMap: Record<string, string> = {
  'Balance & Core': 'Skating requires constant micro-adjustments, which naturally builds stabilization muscles that are often neglected in other sports. This foundational strength improves posture and reduces injury risk in daily life.',
  'Heart Health': 'As a low-impact high-intensity aerobic exercise, skating provides the same cardiovascular benefits as running but with 50% less joint impact. It is the perfect long-term fitness solution for athletes of all ages.',
  'Agility & Reflexes': 'Navigating a rink at high speeds sharpens spatial awareness and neurological response times. These cognitive benefits translate directly to improved academic performance and professional focus.',
  'Mental Focus': 'The discipline required to master complex maneuvers builds grit and emotional resilience. Our athletes learn to view challenges as puzzles to be solved, fostering a growth mindset that lasts a lifetime.'
};

export default function AboutPage() {
  const containerRef = useGSAPScroll();
  const [selectedBenefit, setSelectedBenefit] = useState<any>(null);

  return (
    <main className="page-wrapper about-page" ref={containerRef as any}>

      {/* ── FOUNDER & DIRECTOR HERO ── */}
      <section className="director-section section" id="director" style={{ paddingTop: '100px', paddingBottom: '40px' }}>
        <div className="container" style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: 'clamp(32px, 4vw, 64px)',
            alignItems: 'center',
          }}>
            {/* Left: Director Image Frame (Enlarged 2.5x) */}
            <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
              <div style={{
                position: 'relative',
                borderRadius: '28px',
                overflow: 'hidden',
                aspectRatio: '4 / 5',
                width: '100%',
                maxHeight: '740px',
                border: '2px solid rgba(0, 194, 255, 0.3)',
                boxShadow: '0 24px 70px rgba(0, 123, 184, 0.25), 0 0 40px rgba(0, 194, 255, 0.15)',
                background: 'var(--bg-elevated, #E6EEF5)',
              }}>
                <img
                  src="/images/directors/gajendra_bansod_director.jpg"
                  alt="Gajendra Bansod — Founder & Director, Indian Skating Academy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 12%',
                    display: 'block',
                  }}
                />
              </div>
            </div>

            {/* Right: Director Information Card */}
            <div className="rink-content" style={{ padding: 'clamp(28px, 4vw, 44px)' }}>
              <div className="hud-readout-pill">
                <span className="hud-beacon" />
                SYS_ID: ISA-DIR-DOSSIER ◆ EST. 2011 ◆ NAGPUR HQ
              </div>
              <p className="section-label">Leadership &amp; Vision</p>
              <h2 className="section-heading" style={{ marginBottom: '6px' }}>
                Meet Our <span className="accent">Founder &amp; Director</span>
              </h2>
              <h3 style={{
                fontFamily: 'var(--font-display, "Space Grotesk", sans-serif)',
                fontSize: 'clamp(26px, 3.2vw, 36px)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                marginBottom: '16px',
                letterSpacing: '-0.02em',
              }}>
                Gajendra Bansod
              </h3>

              <p className="section-body">
                Gajendra Bansod is the heart and soul of Indian Skating Academy. A former national
                champion with a decorated career spanning over <strong>15 years</strong> in
                competitive inline skating, he founded ISA with one unwavering mission — to elevate
                Indian skating to world-class standards.
              </p>
              <p className="section-body" style={{ marginTop: '12px' }}>
                From training grassroots beginners to producing podium-finish national athletes, his
                hands-on approach and relentless passion have made ISA the most respected skating
                institution in the region. Every champion that carries the ISA badge carries his
                vision forward.
              </p>

              {/* Stats Row */}
              <div className="director-stats-row">
                <div className="director-stat-card">
                  <span className="director-stat-number">15+</span>
                  <span className="director-stat-label">Years of Excellence</span>
                </div>
                <div className="director-stat-card">
                  <span className="director-stat-number">250+</span>
                  <span className="director-stat-label">Athletes Trained</span>
                </div>
                <div className="director-stat-card">
                  <span className="director-stat-number">60+</span>
                  <span className="director-stat-label">National Medals</span>
                </div>
              </div>

              {/* Inspiring Quote */}
              <blockquote className="director-quote-box">
                &ldquo;Speed is not just physical — it is a state of mind. We don&apos;t just train
                skaters, we build champions.&rdquo;
                <cite className="director-quote-cite">— Gajendra Bansod</cite>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE ISA TEAM ── */}
      <section className="section" id="team" style={{ padding: '60px 0 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <p className="section-label">The People Behind the Champions</p>
          <h2 className="section-heading">
            Core <span className="accent">ISA Team</span>
          </h2>
          <p className="section-body" style={{ maxWidth: '580px', margin: '14px auto 0' }}>
            Our dedicated coaches and staff who bring world-class training to every athlete at the Indian Skating Academy.
          </p>
        </div>

        <div className="team-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '24px',
          maxWidth: '1160px',
          margin: '0 auto',
          padding: '0 24px',
        }}>
          {[
            { name: 'Laxmikant', role: 'Senior Coach', img: '/images/staff/laxmikant.jpg' },
            { name: 'Neer', role: 'Coach', img: '/images/staff/neer.jpg' },
            { name: 'Mohammed Uzair', role: 'Elite Batch Coach', img: '/images/staff/mohammed_uzair.jpg' },
            { name: 'Maya', role: 'Coach', img: '/images/staff/maya.jpg' },
            { name: 'Priyanka', role: 'Coach', img: '/images/staff/priyanka.jpg' },
            { name: 'Aalok', role: 'Coach', img: '/images/staff/aalok.jpg' },
            { name: 'Ketan', role: 'Coach', img: '/images/staff/ketan.jpg' },
            { name: 'Subhash', role: 'Coach', img: '/images/staff/subhash.jpg' },
            { name: 'Pritam', role: 'Coach', img: '/images/staff/pritam.jpg' },
            { name: 'Shubhangi', role: 'Coach', img: '/images/staff/shubhangi.jpg' },
            { name: 'Tapassu', role: 'Coach', img: '/images/staff/tapassu.jpg' },
            { name: 'Sanchit', role: 'Coach', img: '/images/staff/sanchit.jpg' },
          ].map((member) => (
            <div key={member.name} className="team-card" style={{
              background: 'var(--bg-card, #ffffff)',
              border: '1px solid var(--glass-border, rgba(0, 123, 184, 0.12))',
              borderRadius: '18px',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 40px rgba(0, 123, 184, 0.18)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
            }}
            >
              <div style={{ position: 'relative', paddingTop: '115%', overflow: 'hidden' }}>
                <img
                  src={member.img}
                  alt={member.name}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                  }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '45%',
                  background: 'linear-gradient(to top, rgba(14, 27, 44, 0.8) 0%, transparent 100%)',
                }} />
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-primary, #0E1B2C)', marginBottom: '4px' }}>{member.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--blue, #007BB8)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{member.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ISA (BELOW CORE TEAM) ── */}
      <section className="rink-section section" id="about" style={{ padding: '60px 0 90px', minHeight: 'auto' }}>
        <div className="rink-grid" style={{ maxWidth: '1320px' }}>
          <div className="rink-image-wrapper" style={{
            aspectRatio: '16 / 11',
            maxHeight: '520px',
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '2px solid rgba(0, 194, 255, 0.25)',
            boxShadow: '0 20px 60px rgba(0, 123, 184, 0.18), 0 0 30px rgba(0, 194, 255, 0.1)',
          }}>
            <img
              src="/images/about/isa_team_DSC_3274.jpg"
              alt="Indian Skating Academy Coaches & Technical Staff Team"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 35%',
                display: 'block',
              }}
            />
          </div>
          <div className="rink-content" style={{ padding: 'clamp(28px, 4vw, 44px)' }}>
            <p className="section-label">About ISA</p>
            <h2 className="section-heading">
              India&apos;s Premier<br /><span className="accent">Inline Skating</span> Academy
            </h2>
            <p className="section-body" style={{ marginTop: '16px' }}>
              Founded with a singular vision — to transform inline skating from a recreational
              activity into a competitive discipline of national pride. ISA trains athletes across
              speed, artistic, slalom, and aggressive skating with world-class coaching and
              infrastructure.
            </p>
            <p className="section-body" style={{ marginTop: '16px' }}>
              From grassroots programs for children to elite competitive training, we build champions
              who represent India on the global stage.
            </p>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="values-section section" id="values">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <p className="section-label reveal">Our DNA</p>
            <h2 className="section-heading reveal">Core <span className="accent">Values</span></h2>
          </div>
          <div className="values-grid">
            <div className="value-card reveal" data-number="01">
              <div className="value-icon">01</div>
              <h3 className="value-title">Excellence</h3>
              <p className="value-desc">We engineer champions through precision mechanics and elite training methodology, never settling for anything less than podium performance.</p>
            </div>
            <div className="value-card reveal" data-number="02">
              <div className="value-icon">02</div>
              <h3 className="value-title">Integrity</h3>
              <p className="value-desc">Character is our foundation. We cultivate sportsmanship and fair play, building athletes who are role models on and off the rink.</p>
            </div>
            <div className="value-card reveal" data-number="03">
              <div className="value-icon">03</div>
              <h3 className="value-title">Community</h3>
              <p className="value-desc">ISA is a global family. We foster a culture of mutual respect and collective growth, supporting every skater&apos;s unique journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="benefits-section section" id="benefits">
        <div className="benefits-header" style={{ textAlign: 'center' }}>
          <div className="hud-readout-pill reveal">
            <span className="hud-beacon" />
            SYS_ID: ISA-ATHLETIC-BENEFITS ◆ PHYSIOLOGICAL TELEMETRY
          </div>
          <p className="section-label reveal">Why Skate?</p>
          <h2 className="section-heading reveal">
            Beyond the <span className="accent">Rink</span>
          </h2>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.title}
              className="benefit-card reveal"
              onClick={() => setSelectedBenefit(benefit)}
            >
              <span className="benefit-number">0{i + 1}</span>
              <div className="benefit-icon" style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 700, color: 'var(--blue)', letterSpacing: '0.08em' }}>{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.desc}</p>
              <div style={{ marginTop: '20px', fontSize: '12px', color: 'var(--blue)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Learn More →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section className="achievements-section section" id="achievements">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p className="section-label reveal">Track Record</p>
          <h2 className="section-heading reveal">
            Built on <span className="accent">Excellence</span>
          </h2>
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item reveal">
              <div className="stat-number">
                <AnimatedCounter target={stat.number} suffix={stat.suffix} />
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BENEFIT MODAL ── */}
      <AnimatePresence>
        {selectedBenefit && (
          <motion.div
            className="benefit-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBenefit(null)}
          >
            <motion.div
              className="benefit-expanded-card"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="card-close" onClick={() => setSelectedBenefit(null)}>×</button>
              <span className="benefit-expanded-icon" style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 700, color: 'var(--blue)', letterSpacing: '0.1em', background: 'var(--blue-dim)', border: '1px solid var(--glass-border)', padding: '8px 14px', borderRadius: '8px' }}>{selectedBenefit.icon}</span>
              <h2 className="benefit-expanded-title">{selectedBenefit.title}</h2>
              <p className="benefit-expanded-desc">{selectedBenefit.desc}</p>
              <div className="benefit-importance">
                <h4>Why it matters</h4>
                <p>{importanceMap[selectedBenefit.title]}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── TESTIMONIALS ── */}
      <section className="testimonials-section section" id="testimonials">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <p className="section-label reveal">Success Stories</p>
            <h2 className="section-heading reveal">Hear From Our <span className="accent">Champions</span></h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.author} className="testimonial-card reveal">
                <div className="testimonial-stars">{'★'.repeat(t.rating)}</div>
                <p className="testimonial-text">&quot;{t.text}&quot;</p>
                <div className="testimonial-author">— {t.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
