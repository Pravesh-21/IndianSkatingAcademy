'use client';

import { useGSAPScroll } from '@/hooks/useGSAPScroll';
import CircularGallery from '@/components/CircularGallery';

// Speed Skating gallery
const speedItems = [
  { image: '/images/gallery/speed/speed_1.jpg', text: 'Speed Training' },
  { image: '/images/gallery/speed/speed_2.jpg', text: 'Race Day' },
  { image: '/images/gallery/speed/speed_3.jpg', text: 'Track Sprint' },
  { image: '/images/gallery/speed/speed_4.jpg', text: 'Elite Squad' },
  { image: '/images/gallery/speed/speed_5.jpg', text: 'National Level' },
  { image: '/images/gallery/speed/speed_6.jpg', text: 'Championship' },
  { image: '/images/gallery/speed/speed_7.jpg', text: 'Speed Drills' },
  { image: '/images/gallery/speed/speed_8.jpg', text: 'Pro Athletes' },
];

// Artistic Freestyle gallery
const artisticItems = [
  { image: '/images/gallery/artistic/artistic_1.jpg', text: 'Artistic Form' },
  { image: '/images/gallery/artistic/artistic_2.jpg', text: 'Freestyle Flow' },
  { image: '/images/gallery/artistic/artistic_3.jpg', text: 'Graceful Lines' },
  { image: '/images/gallery/artistic/artistic_4.jpg', text: 'Performance Art' },
  { image: '/images/gallery/artistic/artistic_5.jpg', text: 'Creative Expression' },
  { image: '/images/gallery/artistic/artistic_6.jpg', text: 'Technique & Style' },
  { image: '/images/gallery/artistic/artistic_7.jpg', text: 'Elegant Moves' },
  { image: '/images/gallery/artistic/artistic_8.jpg', text: 'Artistic Mastery' },
];

// Events & Rallies gallery
const eventItems = [
  { image: '/images/gallery/events/event_1.jpg', text: 'ISA Championship' },
  { image: '/images/gallery/events/event_2.jpg', text: 'National Rally' },
  { image: '/images/gallery/events/event_3.jpg', text: 'Opening Ceremony' },
  { image: '/images/gallery/events/event_4.jpg', text: 'Awards Night' },
  { image: '/images/gallery/events/event_5.jpg', text: 'Team Spirit' },
  { image: '/images/gallery/events/event_6.jpg', text: 'Victory Lap' },
  { image: '/images/gallery/events/event_7.jpg', text: 'Community Event' },
  { image: '/images/gallery/events/event_8.jpg', text: 'Grand Rally' },
];

// Skate Gym & Mixed gallery
const gymItems = [
  { image: '/images/gallery/gym/gym_1.jpg', text: 'Skate Gym' },
  { image: '/images/gallery/gym/gym_2.jpg', text: 'Skatemill Training' },
  { image: '/images/gallery/gym/gym_3.jpg', text: 'Strength & Power' },
  { image: '/images/gallery/gym/gym_4.jpg', text: 'Conditioning' },
  { image: '/images/gallery/gym/gym_5.jpg', text: 'Pro Facility' },
  { image: '/images/gallery/rollball/rollball_1.jpg', text: 'Roll Ball' },
  { image: '/images/gallery/hockey/hockey_1.jpg', text: 'Roller Hockey' },
  { image: '/images/directors/gajendra_bansod_director.jpg', text: 'Director Gajendra Bansod' },
];

export default function GalleryPage() {
  const containerRef = useGSAPScroll();

  return (
    <main className="page-wrapper" ref={containerRef as any}>
      <section className="page-hero" id="gallery" style={{ paddingBottom: '20px' }}>
        <div className="hud-readout-pill reveal">
          <span className="hud-beacon" />
          SYS_ID: ISA-VIS-ARCHIVE ◆ 3D MULTI-AXIS ENGINE ◆ 32 CURATED MOMENTS
        </div>
        <p className="section-label reveal">Visual Archive</p>
        <h1 className="section-heading reveal">
          Academy <span className="accent">Gallery</span>
        </h1>
        <p className="page-hero-subtitle reveal">
          Explore the speed, precision, and championship discipline at Indian Skating Academy. Drag or scroll each cylinder to navigate in 3D.
        </p>
      </section>

      {/* Speed Skating Row */}
      <section className="gallery-row-wrapper reveal" style={{ marginTop: '20px' }}>
        <div className="gallery-row-label">
          <span className="gallery-row-tag" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700 }}>AXIS // 01</span>
          <span>Speed Skating</span>
        </div>
        <div style={{ height: '85vh', position: 'relative' }}>
          <CircularGallery
            items={speedItems}
            bend={1}
            textColor="#00C2FF"
            borderRadius={0.05}
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </div>
      </section>

      {/* Artistic Freestyle Row */}
      <section className="gallery-row-wrapper reveal" style={{ marginTop: '40px' }}>
        <div className="gallery-row-label">
          <span className="gallery-row-tag" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700 }}>AXIS // 02</span>
          <span>Artistic Freestyle</span>
        </div>
        <div style={{ height: '85vh', position: 'relative' }}>
          <CircularGallery
            items={artisticItems}
            bend={-1}
            textColor="#00C2FF"
            borderRadius={0.05}
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </div>
      </section>

      {/* Events & Rallies Row */}
      <section className="gallery-row-wrapper reveal" style={{ marginTop: '40px' }}>
        <div className="gallery-row-label">
          <span className="gallery-row-tag" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700 }}>AXIS // 03</span>
          <span>Events &amp; Rallies</span>
        </div>
        <div style={{ height: '85vh', position: 'relative' }}>
          <CircularGallery
            items={eventItems}
            bend={2}
            textColor="#00C2FF"
            borderRadius={0.05}
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </div>
      </section>

      {/* Training & Facilities Row */}
      <section className="gallery-row-wrapper reveal" style={{ marginTop: '40px', marginBottom: '60px' }}>
        <div className="gallery-row-label">
          <span className="gallery-row-tag" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700 }}>AXIS // 04</span>
          <span>Training &amp; Facilities</span>
        </div>
        <div style={{ height: '85vh', position: 'relative' }}>
          <CircularGallery
            items={gymItems}
            bend={-2}
            textColor="#00C2FF"
            borderRadius={0.05}
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </div>
      </section>
    </main>
  );
}
