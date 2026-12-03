'use client';

import { useState } from 'react';
import { useGSAPScroll } from '@/hooks/useGSAPScroll';
import { programs, coaches } from '@/lib/data';
import { AnimatePresence, motion } from 'framer-motion';

export default function ProgramsPage() {
  const containerRef = useGSAPScroll();
  const [selectedProgram, setSelectedProgram] = useState<any>(null);

  return (
    <main className="page-wrapper" ref={containerRef as any}>
      {/* PROGRAMS */}
      <section className="programs-section section" id="programs">
        <div className="programs-header" style={{ textAlign: 'center' }}>
          <div className="hud-readout-pill reveal">
            <span className="hud-beacon" />
            SYS_ID: ISA-TRN-MATRIX ◆ 4 DISCIPLINES ◆ MON–SAT BATCHES
          </div>
          <p className="section-label reveal">Disciplines</p>
          <h1 className="section-heading reveal">
            Choose Your <span className="accent">Path</span>
          </h1>
        </div>
        <div className="programs-grid">
          {programs.map((prog, i) => {
            const coach = coaches.find(c => c.name === prog.coach);
            return (
              <div 
                key={prog.name} 
                className="program-card reveal" 
                onClick={() => setSelectedProgram({ ...prog, coach })}
                data-cursor-hover
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em', color: 'var(--blue)' }}>
                  <span>SYS_PRG // 0{i + 1}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{prog.level}</span>
                </div>
                <h3 className="program-name">{prog.name}</h3>
                <div className="program-meta">
                  <span>{prog.ages}</span>
                  <div className="coach-preview" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                    {coach?.image && (
                      <div className="coach-thumb" style={{ width: '24px', height: '24px', borderRadius: '50%', overflow: 'hidden', border: '1px solid var(--blue-glow)' }}>
                        <img src={coach.image} alt={coach.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: (coach as any).objectPosition || 'center 18%' }} />
                      </div>
                    )}
                    <span style={{ margin: 0 }}>{prog.coach}</span>
                  </div>
                  <span>{prog.days}</span>
                </div>
                <div className="program-action">View Schedule</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* COACHES */}
      <section className="coaches-section section" id="coaches">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="hud-readout-pill reveal">
            <span className="hud-beacon" />
            SYS_ID: ISA-COACH-DOSSIER ◆ 4 LEAD SPECIALISTS
          </div>
          <p className="section-label reveal">The Team</p>
          <h2 className="section-heading reveal">
            Meet the <span className="accent">Coaches</span>
          </h2>
        </div>
        <div className="coaches-grid coaches-scroll">
          {coaches.map((coach, i) => (
            <div key={coach.name} className="coach-card reveal">
              <div className="coach-image">
                {coach.image ? (
                  <img src={coach.image} alt={coach.name} className="coach-portrait" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: (coach as any).objectPosition || 'center 18%' }} />
                ) : (
                  <div className="coach-avatar">{coach.initials}</div>
                )}
              </div>
              <div className="coach-info">
                <h3 className="coach-name">{coach.name}</h3>
                <p className="coach-role">{coach.role}</p>
                <p className="coach-bio">{coach.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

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
                  src={selectedProgram.coach?.image} 
                  alt={selectedProgram.coach?.name} 
                  className="expanded-coach-img"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: (selectedProgram.coach as any)?.objectPosition || 'center 18%' }}
                />
                <div className="coach-overlay-info">
                  <h4>{selectedProgram.coach?.name}</h4>
                  <p>{selectedProgram.coach?.role}</p>
                </div>
              </div>
              
              <div className="expanded-right">
                <div className="expanded-badge">{selectedProgram.ages}</div>
                <h2 className="expanded-title">{selectedProgram.name}</h2>
                <div className="expanded-divider" />
                
                <p className="expanded-bio">
                  {selectedProgram.coach?.bio}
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
                
                <button className="btn-pill" style={{ marginTop: '32px', width: '100%', justifyContent: 'center' }}>
                  Register for Batch <span className="arrow">→</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
