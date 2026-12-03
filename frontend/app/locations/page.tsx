'use client';

import Link from 'next/link';
import { useGSAPScroll } from '@/hooks/useGSAPScroll';
import { locations } from '@/lib/data';

const locationTelemetry = [
  {
    sysId: 'SYS_LOC // NGP-01',
    surface: 'High-Traction Pro Epoxy',
    spec: '800 sq.m Olympic Format',
    disciplines: 'Artistic, Slalom & Beginner Speed',
    schedule: 'Mon – Sat · 06:00 – 20:00',
    capacity: '30 Athletes / Batch',
  },
  {
    sysId: 'SYS_LOC // NGP-02',
    surface: 'Banked High-Speed Polymer',
    spec: '200m Banked Oval Track',
    disciplines: 'Competitive Speed & Sprint Trials',
    schedule: 'Mon – Sat · 05:30 – 19:30',
    capacity: '40 Athletes / Batch',
  },
  {
    sysId: 'SYS_LOC // NGP-03',
    surface: 'Smooth Multi-Discipline Composite',
    spec: '600 sq.m Open Skate Floor',
    disciplines: 'Grassroots, Foundation & Agility',
    schedule: 'Mon – Sat · 06:30 – 19:00',
    capacity: '25 Athletes / Batch',
  },
];

export default function LocationsPage() {
  const containerRef = useGSAPScroll();

  return (
    <main className="page-wrapper" ref={containerRef as any}>
      {/* Page Hero with Telemetry */}
      <section className="page-hero">
        <div className="hud-readout-pill reveal">
          <span className="hud-beacon" />
          SYS_ID: ISA-LOC-NETWORK ◆ 3 ACTIVE CIRCUITS ◆ NAGPUR HQ
        </div>
        <p className="section-label reveal">Where We Skate</p>
        <h1 className="section-heading reveal">
          World-Class <span className="accent">Facilities</span>
        </h1>
        <p className="page-hero-subtitle reveal">
          Engineered training grounds designed for precision, velocity, and champion development across Nagpur.
        </p>
      </section>

      {/* Locations Grid */}
      <section className="section" id="locations" style={{ paddingTop: 0 }}>
        <div className="locations-grid">
          {locations.map((loc, idx) => {
            const telem = locationTelemetry[idx] || locationTelemetry[0];
            return (
              <div key={loc.name} className="location-card-upgraded reveal">
                <div>
                  <div className="location-top-bar">
                    <span className="location-sys-id">{telem.sysId}</span>
                    <span className="location-type">{loc.type}</span>
                  </div>
                  <h3 className="location-name">{loc.name}</h3>
                  <p className="location-desc">{loc.desc}</p>

                  <div className="location-specs-grid">
                    <div className="location-spec-item">
                      <span className="location-spec-label">Track Surface</span>
                      <span className="location-spec-val">{telem.surface}</span>
                    </div>
                    <div className="location-spec-item">
                      <span className="location-spec-label">Dimensions</span>
                      <span className="location-spec-val">{telem.spec}</span>
                    </div>
                    <div className="location-spec-item">
                      <span className="location-spec-label">Disciplines</span>
                      <span className="location-spec-val">{telem.disciplines}</span>
                    </div>
                    <div className="location-spec-item">
                      <span className="location-spec-label">Batch Size</span>
                      <span className="location-spec-val">{telem.capacity}</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '16px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    {telem.schedule}
                  </div>
                  <Link href="/join" className="btn-pill" style={{ padding: '8px 18px', fontSize: '12px' }}>
                    Book Trial at Venue →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
