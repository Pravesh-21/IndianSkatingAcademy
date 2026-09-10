// TODO (ISA owner): Replace fee, time, and days with your actual pricing and batch timings.
export const programs = [
  {
    icon: 'SP',
    name: 'Speed Skating',
    ages: 'Ages 8–25',
    coach: 'Gajendra Bansod',
    days: 'Mon – Sat',
    time: 'Contact us for batch timings',
    level: 'Beginner to Elite',
    fee: 'Enquire',          // TODO: replace with actual fee e.g. '₹X,XXX/mo'
    highlights: ['Track sprint technique', 'Endurance conditioning', 'Race strategy & drafting', 'National competition prep'],
    desc: 'The flagship discipline at ISA. Master lap technique, explosive starts, and race tactics under our national-level coaching staff.',
  },
  {
    icon: 'AF',
    name: 'Artistic Freestyle',
    ages: 'Ages 6–18',
    coach: 'Laxmikant Mate',
    days: 'Mon – Sat',
    time: 'Contact us for batch timings',
    level: 'Beginner to Advanced',
    fee: 'Enquire',          // TODO: replace with actual fee
    highlights: ['Choreography & expression', 'Jump & spin elements', 'Balance & edge control', 'Competitive programs'],
    desc: 'A blend of dance, athleticism, and creativity. Students learn to express emotion through movement on skates at the highest artistic level.',
  },
  {
    icon: 'SL',
    name: 'Slalom',
    ages: 'Ages 10–22',
    coach: 'Neer Murarkar',
    days: 'Mon – Sat',
    time: 'Contact us for batch timings',
    level: 'Intermediate to Advanced',
    fee: 'Enquire',          // TODO: replace with actual fee
    highlights: ['Cone technique & footwork', 'Speed slalom drills', 'Battle slalom tactics', 'Asia-level prep'],
    desc: 'Navigate cones with precision and speed. Our slalom program covers classic, speed, and battle slalom techniques used in international competition.',
  },
  {
    icon: 'AG',
    name: 'Aggressive / Stunt',
    ages: 'Ages 12–25',
    coach: 'Mohammad Uzair Ansari',
    days: 'Mon – Sat',
    time: 'Contact us for batch timings',
    level: 'Intermediate to Pro',
    fee: 'Enquire',          // TODO: replace with actual fee
    highlights: ['Grind & stall tricks', 'Air tricks & aerials', 'Street & park skating', 'Skate park circuits'],
    desc: 'Push the boundaries of what\'s possible on skates. Learn technical rail grinds, aerial maneuvers, and high-impact stunts in a safe, structured environment.',
  },
];

export const stats = [
  { number: 250, suffix: '+', label: 'Athletes Trained' },
  { number: 60, suffix: '+', label: 'National Medals' },
  { number: 100, suffix: '+', label: 'State Champions' },
  { number: 15, suffix: '+', label: 'Years of Excellence' },
];

export const coaches = [
  { initials: 'GB', name: 'Gajendra Bansod', image: '/images/directors/gajendra_bansod_director.jpg', objectPosition: 'center 18%', role: 'Founder & Director · Indian Skating Academy', bio: 'Founder and Director of Indian Skating Academy. A visionary in Indian inline skating with over 15 years of experience, he has trained 250+ athletes and pioneered competitive skating in the region. Former national champion who has built ISA into India\'s premier skating institution.' },
  { initials: 'LM', name: 'Laxmikant Mate', image: '/images/staff/laxmikant.jpg', objectPosition: 'center 18%', role: 'Lead · Artistic Freestyle', bio: 'International medalist and choreographer. Specializes in artistic expression and technical precision.' },
  { initials: 'NM', name: 'Neer Murarkar', image: '/images/staff/neer.jpg', objectPosition: 'center 18%', role: 'Senior Coach · Slalom', bio: 'Asia-level slalom champion. Pioneer of modern slalom techniques in Indian competitive skating.' },
  { initials: 'MUA', name: 'Mohammad Uzair Ansari', image: '/images/staff/mohammed_uzair.jpg', objectPosition: 'center 18%', role: 'Pro · Aggressive Skating', bio: 'Specialist in street and park disciplines. Known for technical rail tricks and high-impact aerials.' },
];

export const benefits = [
  { icon: '01', title: 'Balance & Core', desc: 'Develop natural balance and strengthen core muscles with every stride.' },
  { icon: '02', title: 'Heart Health', desc: 'An effective aerobic workout that builds cardiovascular endurance.' },
  { icon: '03', title: 'Agility & Reflexes', desc: 'Enhance quick decision-making and rapid physical response times.' },
  { icon: '04', title: 'Mental Focus', desc: 'Build discipline, resilience, and concentration required for competitive sports.' },
];

// TODO (ISA owner): Verify these testimonials with real students/parents before going live.
// Only keep quotes you have explicit permission to publish. Add more real ones here.
export const testimonials = [
  {
    text: "My son joined this academy 3 years ago and since then he has progressed to the advance stage under the guidance of top coaches. He has become a great skater and a fair sportsman.",
    author: "Jitendra Kumar",
    role: "ISA Parent",
    rating: 5,
  },
  {
    text: "ISA is the perfect place for your kids if they are interested in learning skating. I have seen my kid progress from not being able to balance to zipping around with confidence and speed.",
    author: "Varun Bhatt",
    role: "ISA Parent",
    rating: 5,
  },
  {
    text: "Amazing coaching, coaches are very supportive and well experienced. The infrastructure is world-class and perfect for speed skating practice. Highly recommend ISA to any aspiring skater.",
    author: "Payal Agrawal",
    role: "ISA Parent",
    rating: 5,
  },
];

export const locations = [
  { name: 'Korum Mall Arena', desc: 'Premium indoor rink with professional-grade epoxy flooring. Perfect for artistic and basic training.', type: 'Indoor' },
  { name: 'Eastern Express Track', desc: '200m banked track designed for high-speed professional training and time trials.', type: 'Outdoor Track' },
  { name: 'Ajmera Treon Hub', desc: 'Beginner-friendly community center focused on foundational skills and weekend batches.', type: 'Community' },
];

export const events = [
  {
    title: 'Summer Speed Camp 2026',
    date: 'June 15 – June 28, 2026',
    desc: 'Intensive 2-week speed skating bootcamp for intermediate and advanced skaters. Focus on lap technique, drafting, and race strategy.',
    location: 'Eastern Express Track',
    status: 'upcoming' as const,
  },
  {
    title: 'ISA Inter-Academy Championship',
    date: 'July 20, 2026',
    desc: 'Annual competitive event featuring speed, slalom, and freestyle categories. Open to all ISA-registered athletes.',
    location: 'Korum Mall Arena',
    status: 'upcoming' as const,
  },
  {
    title: 'Freestyle Masterclass with Coach Laxmikant',
    date: 'August 5, 2026',
    desc: 'One-day intensive workshop covering advanced artistic freestyle techniques, choreography, and performance scoring.',
    location: 'Korum Mall Arena',
    status: 'upcoming' as const,
  },
  {
    title: 'National Inline Skating Qualifier',
    date: 'March 12, 2026',
    desc: 'State-level qualifying rounds for the National Inline Skating Championship. 60+ athletes participated across 4 disciplines.',
    location: 'Eastern Express Track',
    status: 'past' as const,
  },
  {
    title: 'ISA Foundation Day Celebration',
    date: 'January 26, 2026',
    desc: 'Annual celebration marking ISA\'s founding with exhibition matches, alumni meetups, and a showcase of upcoming talent.',
    location: 'Ajmera Treon Hub',
    status: 'past' as const,
  },
  {
    title: 'Winter Slalom Workshop',
    date: 'December 8, 2025',
    desc: 'Hands-on slalom training workshop led by Coach Neer Murarkar. Covered cone techniques, footwork drills, and competition prep.',
    location: 'Korum Mall Arena',
    status: 'past' as const,
  },
];
