import type { CommunityPost, CounsellingCutoff, FreeResourceDoc } from '../types/jee';

export const FREE_RESOURCES: FreeResourceDoc[] = [
  {
    id: 'res-phy-formulas',
    title: 'Complete JEE Physics Formula Handbook (2027 Edition)',
    category: 'Notes',
    subject: 'Physics',
    pages: 48,
    summary: 'Every high-yield formula from Units & Dimensions to Modern Physics, including sign conventions and trap alerts.',
    contentMarkdown: `# Complete JEE Physics Formula Handbook\n\n## 1. Modern Physics\n- Photon Energy: E = hc / λ ≈ 1240 / λ(nm) eV\n- Stopping Potential: eV_s = hc/λ − φ₀\n- Bohr Energy: E_n = −13.6 Z² / n² eV\n- Nuclear Radius: R = R₀ A^(1/3), R₀ ≈ 1.2 fm\n\n## 2. Electrostatics & Capacitors\n- Dipole Axial: 2kp/r³, Equatorial: kp/r³\n- Parallel Plate with Slab: C = ε₀A / (d − t + t/K)\n\n## 3. Current Electricity\n- Wire Stretching: R_new = n² R_old\n- Ammeter Shunt: S = I_g G / (I − I_g)\n\n## 4. Rotational Motion\n- Rolling on Incline: a = g sinθ / (1 + k²/R²)`
  },
  {
    id: 'res-che-ncert',
    title: 'NCERT Inorganic & Biomolecules Line-by-Line Cheat Sheet',
    category: 'Analysis',
    subject: 'Chemistry',
    pages: 32,
    summary: 'All 79 high-hit NCERT exceptions: d/f-block redox trends, Lassaigne colors, Vitamins & Coordination exceptions.',
    contentMarkdown: `# NCERT Line-by-Line High-Hit Summary\n\n## Coordination Exceptions\n- [Co(H₂O)₆]³⁺ and [Co(C₂O₄)₃]³⁻ are DIAMAGNETIC (low spin).\n- 4d/5d metals ALWAYS pair regardless of ligand.\n\n## d & f-Block\n- Cu is the only 3d metal with positive E°(M²⁺/M) = +0.34 V.\n- KMnO₄ + I⁻: Acidic → I₂ | Neutral/Faintly Alkaline → IO₃⁻.\n\n## Organic Qualitative Tests\n- Lassaigne N alone: Prussian Blue Fe₄[Fe(CN)₆]₃\n- Lassaigne S alone: Violet Na₂[Fe(CN)₅NOS]\n- Lassaigne N + S together: Blood-red [Fe(SCN)]²⁺`
  },
  {
    id: 'res-mat-cheat',
    title: 'JEE Main Maths 60+ Marks High-ROI Formula Sheet',
    category: '2026 Papers',
    subject: 'Mathematics',
    pages: 28,
    summary: 'Vectors & 3D skew distance, Adjoint powers, King’s property, Linear DE, Binomial remainders & Conic tangency.',
    contentMarkdown: `# Maths High-ROI Formula Sheet\n\n## Vectors & 3D\n- Skew Line Shortest Distance: d = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|\n- Lagrange Identity: |a×b|² + (a·b)² = |a|²|b|²\n\n## Matrices & Determinants\n- |adj A| = |A|^(n−1)\n- adj(adj A) = |A|^(n−2) · A\n\n## Calculus\n- King’s Property: ∫[a→b] f(x)dx = ∫[a→b] f(a+b−x)dx\n- Linear DE: y·IF = ∫ Q·IF dx + C, IF = e^(∫P dx)`
  },
  {
    id: 'res-2026-trend',
    title: '2019–2026 PYQ Trend & 2027 Attempt Strategy Playbook',
    category: 'Strategy',
    subject: 'All',
    pages: 19,
    summary: 'Data-backed 2024–2026 post-syllabus-reduction shift breakdown, time allocation (Chem 35m / Phy 55m / Math 90m), and accuracy targets.',
    contentMarkdown: `# 2027 Attempt Strategy Playbook\n\n## Recommended Time Split (180 min)\n1. Chemistry (35–40 min): Clear NCERT inorganic & direct physical numericals first.\n2. Physics (55–60 min): Target 75+ marks using formula-first scanning.\n3. Mathematics (80–85 min): Prioritize Vectors/3D, Matrices, Sequences, Definite Integration.\n\n## Retrieval Practice Rule\nRoediger & Karpicke (2006) showed testing yields 61% 1-week retention vs 40% for re-reading.`
  },
  {
    id: 'res-syllabus-2027',
    title: 'Official Rationalized JEE Main 2027 Syllabus & Topic Checklist',
    category: 'Syllabus',
    subject: 'All',
    pages: 14,
    summary: 'Clean chapter-by-chapter syllabus aligned with NTA post-2024 deletions (Planes, S-block, States of Matter excluded for Main).',
    contentMarkdown: `# Rationalized JEE Main 2027 Syllabus Checklist\n\n## Key Deleted Topics (Main only — keep for Advanced!)\n- Physics: Potentiometer, Transistor/Logic details (check Semiconductor diodes kept!), Earth Magnetism.\n- Chemistry: States of Matter, Surface Chemistry, s-Block, Metallurgy, Polymers, Chemistry in Everyday Life.\n- Maths: Mathematical Induction, Mathematical Reasoning, Tangents & Normals (explicit), Planes in 3D.`
  }
];

export const COUNSELLING_CUTOFFS: CounsellingCutoff[] = [
  { institute: 'IIT Bombay', type: 'IIT', city: 'Mumbai', branch: 'Computer Science & Engineering', exam: 'JEE Advanced', openRank: 1, closeRank: 68, obcCloseRank: 46, scCloseRank: 28 },
  { institute: 'IIT Delhi', type: 'IIT', city: 'New Delhi', branch: 'Computer Science & Engineering', exam: 'JEE Advanced', openRank: 22, closeRank: 116, obcCloseRank: 89, scCloseRank: 44 },
  { institute: 'IIT Madras', type: 'IIT', city: 'Chennai', branch: 'Data Science & AI', exam: 'JEE Advanced', openRank: 95, closeRank: 412, obcCloseRank: 230, scCloseRank: 110 },
  { institute: 'IIT Kanpur', type: 'IIT', city: 'Kanpur', branch: 'Electrical Engineering', exam: 'JEE Advanced', openRank: 480, closeRank: 1290, obcCloseRank: 640, scCloseRank: 340 },
  { institute: 'IIT Guwahati', type: 'IIT', city: 'Guwahati', branch: 'Mathematics & Computing', exam: 'JEE Advanced', openRank: 550, closeRank: 1020, obcCloseRank: 510, scCloseRank: 290 },
  { institute: 'IIT BHU (Varanasi)', type: 'IIT', city: 'Varanasi', branch: 'Electronics & Communication', exam: 'JEE Advanced', openRank: 1650, closeRank: 2950, obcCloseRank: 1320, scCloseRank: 680 },
  { institute: 'IIT Roorkee', type: 'IIT', city: 'Roorkee', branch: 'Mechanical Engineering', exam: 'JEE Advanced', openRank: 2400, closeRank: 4150, obcCloseRank: 1850, scCloseRank: 920 },
  { institute: 'IIT Hyderabad', type: 'IIT', city: 'Hyderabad', branch: 'Artificial Intelligence', exam: 'JEE Advanced', openRank: 420, closeRank: 860, obcCloseRank: 410, scCloseRank: 210 },
  { institute: 'NIT Trichy', type: 'NIT', city: 'Tiruchirappalli', branch: 'Computer Science & Engineering', exam: 'JEE Main', openRank: 310, closeRank: 1220, obcCloseRank: 480, scCloseRank: 210 },
  { institute: 'NIT Surathkal', type: 'NIT', city: 'Mangalore', branch: 'Information Technology', exam: 'JEE Main', openRank: 1150, closeRank: 2450, obcCloseRank: 980, scCloseRank: 460 },
  { institute: 'NIT Warangal', type: 'NIT', city: 'Warangal', branch: 'Electronics & Communication', exam: 'JEE Main', openRank: 2100, closeRank: 4300, obcCloseRank: 1650, scCloseRank: 780 },
  { institute: 'IIIT Hyderabad', type: 'IIIT', city: 'Hyderabad', branch: 'Computer Science (JEE Main Mode)', exam: 'JEE Main', openRank: 140, closeRank: 1580, obcCloseRank: 1580, scCloseRank: 1580 },
  { institute: 'IIIT Allahabad', type: 'IIIT', city: 'Prayagraj', branch: 'Information Technology', exam: 'JEE Main', openRank: 2800, closeRank: 5120, obcCloseRank: 2150, scCloseRank: 1090 },
  { institute: 'MNNIT Allahabad', type: 'NIT', city: 'Prayagraj', branch: 'Electrical Engineering', exam: 'JEE Main', openRank: 7400, closeRank: 12800, obcCloseRank: 4600, scCloseRank: 2200 }
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'Aarav_2027 (99.1%ile target)',
    tag: 'Strategy',
    subject: 'General',
    title: 'How I jumped from 112 to 176 in mocks using Unique PYQs + Mistakes Journal',
    body: 'Stop solving 150 identical photoelectric/capacitor PYQs. Do Unique PYQs per concept cluster first, log every calculation slip in Mistakes Journal, and re-test weak chapters on Sunday.',
    upvotes: 42,
    replies: [
      { id: 'rep-1', author: 'Meera_IITB_Aspirant', text: '100% agree — cutting repeat PYQs saved me 3 hours/week for Maths integration practice.', createdAt: '2h ago' }
    ],
    createdAt: '5h ago'
  },
  {
    id: 'post-2',
    author: 'Rohan_Kota',
    tag: 'Doubt',
    subject: 'Chemistry',
    title: 'Why is [Co(H2O)6]3+ diamagnetic when H2O is usually weak field?',
    body: 'For Fe2+ or Ni2+, H2O behaves weak field. Why does Co3+ pair up with H2O and oxalate?',
    upvotes: 19,
    replies: [
      { id: 'rep-2', author: 'ChemMentor_Free', text: 'High +3 charge density on small Co³⁺ increases Δ₀ dramatically above pairing energy P, making H₂O and C₂O₄²⁻ strong enough to pair t₂g⁶.', createdAt: '1h ago' }
    ],
    createdAt: '3h ago'
  },
  {
    id: 'post-3',
    author: 'Ishita_Hyd',
    tag: 'Notes PDF',
    subject: 'Mathematics',
    title: '3D Geometry Skew-Line + Image of Point 1-page summary',
    body: 'Check the Free Resources tab -> Maths High-ROI Formula Sheet. Added the exact foot-of-perpendicular λ trick so you never miss 4 marks in Shift 1/2.',
    upvotes: 28,
    replies: [],
    createdAt: '1d ago'
  }
];
