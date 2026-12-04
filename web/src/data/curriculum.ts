import type { Chapter } from '../types/jee';

export const CHAPTERS: Chapter[] = [
  // PHYSICS
  {
    id: 'phy-modern',
    subject: 'Physics',
    name: 'Modern Physics & Dual Nature',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 468,
    pyqCountRecent: 184,
    difficultyMix: { easy: 56, moderate: 34, hard: 10 },
    predictor2027Jan: 3,
    predictor2027Apr: 3,
    recommendedMode: 'One shot',
    oneShotHours: 5.5,
    recommendedTeacher: 'Eduniti (Mohit Goenka) + PYQ Sprint',
    ncertHits: 42,
    topics: ['Photoelectric Effect', 'Bohr Model & Spectra', 'De Broglie Wavelength', 'Nuclear Binding Energy', 'Radioactive Decay & Half-Life', 'X-Rays'],
    notesSummary: [
      'Photoelectric stopping potential depends linearly on frequency (eV0 = hν − φ), never on intensity.',
      'In Bohr model: r_n ∝ n²/Z, v_n ∝ Z/n, E_n = -13.6 Z²/n² eV. Total energy = -KE = PE/2.',
      'Nuclear radius R = R0 A^(1/3) with R0 ≈ 1.2 fm; nuclear density is independent of mass number A.',
      'Binding energy per nucleon peaks near Fe-56 (~8.8 MeV); reactions releasing energy always increase total BE.'
    ],
    formulas: [
      { id: 'f-pm-1', title: 'Einstein Photoelectric Equation', expression: 'K_max = hc/λ − φ₀ = eV_s', note: 'hc ≈ 1240 eV·nm (or 1242 eV·nm)', pyqHits: 78 },
      { id: 'f-pm-2', title: 'de Broglie Wavelength (Accelerated e⁻)', expression: 'λ = h/p = 12.27 / √V  Å', note: 'Valid for non-relativistic electrons accelerated by V volts', pyqHits: 64 },
      { id: 'f-pm-3', title: 'Rydberg Spectral Lines', expression: '1/λ = R Z² (1/n₁² − 1/n₂²)', note: 'Number of distinct lines from n→1 is n(n−1)/2', pyqHits: 71 },
      { id: 'f-pm-4', title: 'Q-Value of Nuclear Reaction', expression: 'Q = (M_reactants − M_products)c² = BE_products − BE_reactants', note: '1 amu = 931.5 MeV/c²', pyqHits: 55 }
    ],
    flashcards: [
      { id: 'fc-pm-1', front: 'How does stopping potential V₀ vary if intensity doubles at fixed frequency?', back: 'V₀ remains unchanged; only saturation photocurrent doubles.', tag: 'Photoelectric' },
      { id: 'fc-pm-2', front: 'Ratio of KE : PE : Total Energy in Bohr orbit', back: 'KE : PE : E = +1 : -2 : -1', tag: 'Atomic' },
      { id: 'fc-pm-3', front: 'Minimum cutoff wavelength of continuous X-rays at accelerating voltage V', back: 'λ_min = hc / (eV) ≈ 12400 / V (in Å)', tag: 'X-Rays' }
    ],
    ncertMappings: [
      {
        id: 'nc-pm-1',
        classBook: 'NCERT Class 12 Part 2',
        section: 'Ch 11.4 · Einstein’s Photoelectric Equation',
        excerpt: 'The maximum kinetic energy of emitted photoelectrons varies linearly with frequency above threshold ν₀ and is independent of radiation intensity.',
        pyqYears: ['2026 Jan S1', '2025 Apr S2', '2024 Jan S1', '2023 Apr S1'],
        conceptNote: 'NTA frequently asks graph slope (h/e) and intercept (−φ₀/e) questions directly from this line.'
      },
      {
        id: 'nc-pm-2',
        classBook: 'NCERT Class 12 Part 2',
        section: 'Ch 13.2 · Size of the Nucleus',
        excerpt: 'Experimental scattering shows R = R₀ A^(1/3), making nuclear matter density roughly constant ~2.3 × 10¹⁷ kg/m³.',
        pyqYears: ['2026 Apr S1', '2024 Apr S2', '2022 Jul S1'],
        conceptNote: 'Direct ratio questions comparing radii or densities of two isotopes.'
      }
    ]
  },
  {
    id: 'phy-electro',
    subject: 'Physics',
    name: 'Electrostatics & Capacitance',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 412,
    pyqCountRecent: 158,
    difficultyMix: { easy: 32, moderate: 48, hard: 20 },
    predictor2027Jan: 2,
    predictor2027Apr: 3,
    recommendedMode: 'Full lectures',
    oneShotHours: 8.0,
    recommendedTeacher: 'ABJ Sir / Saleem Sir + Eduniti',
    ncertHits: 38,
    topics: ['Gauss Law & Flux', 'Electric Dipole', 'Potential & Equipotential Surfaces', 'Conductors & Earthing', 'Dielectrics in Capacitors', 'RC Circuits'],
    notesSummary: [
      'Electric flux through a closed surface depends only on enclosed charge: Φ = q_in / ε₀; external charges shift local field but net flux stays zero.',
      'Inside a conductor in electrostatic equilibrium, E = 0 and potential is constant everywhere.',
      'Inserting a dielectric slab of constant K: with battery connected, V stays constant (Q↑, C↑, U↑); with battery disconnected, Q stays constant (V↓, E↓, U↓).'
    ],
    formulas: [
      { id: 'f-el-1', title: 'Dipole Field (Axial vs Equatorial)', expression: 'E_axial = 2kp/r³,  E_eq = kp/r³', note: 'General magnitude: (kp/r³)√(1 + 3cos²θ)', pyqHits: 59 },
      { id: 'f-el-2', title: 'Spherical Shell Potential', expression: 'V_in = kQ/R,  V_out = kQ/r', note: 'Continuous at r = R; E_in = 0', pyqHits: 62 },
      { id: 'f-el-3', title: 'Parallel Plate Capacitor with Slab', expression: 'C = ε₀A / (d − t + t/K)', note: 'For conducting slab, K → ∞ so C = ε₀A/(d−t)', pyqHits: 68 }
    ],
    flashcards: [
      { id: 'fc-el-1', front: 'Work done in rotating dipole from θ₁ to θ₂ in uniform E', back: 'W = pE(cos θ₁ − cos θ₂); equilibrium at θ = 0° is stable.', tag: 'Dipole' },
      { id: 'fc-el-2', front: 'Self-energy of uniformly charged solid non-conducting sphere', back: 'U = 3kQ² / (5R) (whereas hollow shell is kQ² / 2R)', tag: 'Energy' }
    ],
    ncertMappings: [
      {
        id: 'nc-el-1',
        classBook: 'NCERT Class 12 Part 1',
        section: 'Ch 2.15 · Effect of Dielectric on Capacitance',
        excerpt: 'Polarization induces surface charge reducing internal electric field by factor K, multiplying capacitance C = K C₀.',
        pyqYears: ['2026 Jan S2', '2025 Jan S1', '2023 Jan S2'],
        conceptNote: 'Battery-connected vs isolated capacitor energy loss questions.'
      }
    ]
  },
  {
    id: 'phy-current',
    subject: 'Physics',
    name: 'Current Electricity & Instruments',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 394,
    pyqCountRecent: 149,
    difficultyMix: { easy: 44, moderate: 44, hard: 12 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'One shot',
    oneShotHours: 5.0,
    recommendedTeacher: 'Eduniti + 100 PYQs',
    ncertHits: 45,
    topics: ['Drift Velocity & Ohm Law', 'Color Code & Temp Coefficient', 'Kirchhoff Rules & Symmetry', 'Wheatstone & Meter Bridge', 'Galvanometer Conversion', 'RC Steady State'],
    notesSummary: [
      'Always check Wheatstone bridge balance (P/Q = R/S) and mirror/folding symmetry before writing KVL equations.',
      'Ammeter uses a low shunt S = I_g G / (I − I_g) in parallel; Voltmeter uses a high R = V/I_g − G in series.',
      'For maximum power transfer to load R, set R = r_internal; efficiency at max power is 50%.'
    ],
    formulas: [
      { id: 'f-ce-1', title: 'Drift Velocity & Current', expression: 'I = n e A v_d,  J = σE', note: 'v_d = (eE/m)τ', pyqHits: 54 },
      { id: 'f-ce-2', title: 'Wire Stretching Resistance', expression: 'R_new = n² R_old (length × n)', note: 'Volume conserved: R ∝ L² ∝ 1/r⁴', pyqHits: 67 },
      { id: 'f-ce-3', title: 'Parallel Cells Equivalent EMF', expression: 'E_eq = (E₁/r₁ + E₂/r₂) / (1/r₁ + 1/r₂)', note: 'Check polarity signs carefully!', pyqHits: 49 }
    ],
    flashcards: [
      { id: 'fc-ce-1', front: 'Effect of temperature on resistivity of metals vs semiconductors', back: 'Metals: ρ increases (α > 0); Semiconductors: ρ decreases exponentially (α < 0).', tag: 'Materials' },
      { id: 'fc-ce-2', front: 'Meter Bridge balancing formula', back: 'R / S = l / (100 − l)', tag: 'Instruments' }
    ],
    ncertMappings: [
      {
        id: 'nc-ce-1',
        classBook: 'NCERT Class 12 Part 1',
        section: 'Ch 3.7 · Temperature Dependence of Resistivity',
        excerpt: 'Over a limited temperature range, ρ_T = ρ₀[1 + α(T − T₀)]; for nichrome and manganin α is very small.',
        pyqYears: ['2026 Jan S1', '2024 Apr S1'],
        conceptNote: 'Conceptual MCQs on manganin/constantan standard resistors.'
      }
    ]
  },
  {
    id: 'phy-rotation',
    subject: 'Physics',
    name: 'Rotational Motion',
    classLevel: 11,
    priority: 'High',
    pyqCountAll: 348,
    pyqCountRecent: 121,
    difficultyMix: { easy: 18, moderate: 46, hard: 36 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'Full lectures',
    oneShotHours: 10.5,
    recommendedTeacher: 'ABJ Sir / Rajwant Sir',
    ncertHits: 22,
    topics: ['Moment of Inertia Theorems', 'Torque & Angular Acceleration', 'Rolling Without Slipping', 'Angular Momentum Conservation', 'Collisions with Rod/Disc', 'Instantaneous Axis of Rotation'],
    notesSummary: [
      'Parallel axis theorem I = I_cm + Md² works for any 3D body; Perpendicular axis I_z = I_x + I_y works ONLY for planar laminas.',
      'Pure rolling on incline: a = g sinθ / (1 + I/(MR²)). Disc beats sphere? No: Solid sphere (I/MR² = 2/5) reaches bottom fastest!',
      'Angular momentum L is conserved about a point whenever net external torque about that exact point is zero.'
    ],
    formulas: [
      { id: 'f-rm-1', title: 'Rolling Acceleration on Incline', expression: 'a = g sinθ / (1 + k²/R²)', note: 'Minimum μ required: μ_min = tanθ / (1 + MR²/I)', pyqHits: 63 },
      { id: 'f-rm-2', title: 'Angular Momentum of Rigid Body', expression: 'L_P = I_cm ω + M (r_cm × v_cm)', note: 'Careful with relative signs of translation and spin!', pyqHits: 58 },
      { id: 'f-rm-3', title: 'Total Rolling Kinetic Energy', expression: 'K = ½Mv² (1 + k²/R²)', note: 'Rotational fraction = (k²/R²)/(1 + k²/R²)', pyqHits: 51 }
    ],
    flashcards: [
      { id: 'fc-rm-1', front: 'Order of rolling bodies reaching bottom of incline first', back: 'Solid Sphere (2/5) > Solid Cylinder/Disc (1/2) > Hollow Sphere (2/3) > Ring (1)', tag: 'Rolling' },
      { id: 'fc-rm-2', front: 'MI of solid sphere vs hollow sphere about diameter', back: 'Solid: (2/5)MR²; Hollow: (2/3)MR²', tag: 'MOI' }
    ],
    ncertMappings: [
      {
        id: 'nc-rm-1',
        classBook: 'NCERT Class 11 Part 1',
        section: 'Ch 6.10 · Moment of Inertia Table',
        excerpt: 'Standard moments of inertia for ring, disc, thin rod, hollow cylinder, and solid sphere about symmetry axes.',
        pyqYears: ['2026 Jan S2', '2025 Apr S1', '2024 Jan S2'],
        conceptNote: 'Frequently combined with cavity-subtraction using Parallel Axis Theorem.'
      }
    ]
  },
  {
    id: 'phy-thermo',
    subject: 'Physics',
    name: 'Thermodynamics & KTG',
    classLevel: 11,
    priority: 'High',
    pyqCountAll: 365,
    pyqCountRecent: 138,
    difficultyMix: { easy: 42, moderate: 45, hard: 13 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'One shot',
    oneShotHours: 5.5,
    recommendedTeacher: 'Eduniti + NCERT KTG',
    ncertHits: 36,
    topics: ['Degrees of Freedom & Equipartition', 'RMS, Average & Most Probable Speed', 'First Law & Work Done', 'Adiabatic & Polytropic Processes', 'Carnot Engine & Refrigerator'],
    notesSummary: [
      'Internal energy U of an ideal gas depends ONLY on temperature: ΔU = n C_v ΔT for EVERY process (even irreversible/polytropic).',
      'Slope of adiabatic PV curve is γ times steeper than isothermal slope at the same point.',
      'Polytropic molar heat capacity: C = C_v + R / (1 − x) for PV^x = constant.'
    ],
    formulas: [
      { id: 'f-th-1', title: 'RMS, Avg, Most Probable Speeds', expression: 'v_rms = √(3RT/M), v_avg = √(8RT/πM), v_mp = √(2RT/M)', note: 'Ratio v_mp : v_avg : v_rms = 1 : 1.128 : 1.224', pyqHits: 60 },
      { id: 'f-th-2', title: 'Carnot Efficiency', expression: 'η = 1 − T_cold / T_hot = W / Q_in', note: 'Temperatures MUST be in Kelvin!', pyqHits: 57 }
    ],
    flashcards: [
      { id: 'fc-th-1', front: 'C_v and γ for monoatomic vs diatomic (rigid) gas', back: 'Mono: C_v = 3R/2, γ = 5/3. Diatomic: C_v = 5R/2, γ = 7/5.', tag: 'KTG' }
    ],
    ncertMappings: [
      {
        id: 'nc-th-1',
        classBook: 'NCERT Class 11 Part 2',
        section: 'Ch 12.4 · Mean Free Path',
        excerpt: 'Mean free path λ = 1 / (√2 π n d²) where n is number density and d is molecular diameter.',
        pyqYears: ['2025 Jan S2', '2024 Jan S1'],
        conceptNote: 'Direct numerical substitution from NCERT formula.'
      }
    ]
  },
  {
    id: 'phy-optics',
    subject: 'Physics',
    name: 'Ray & Wave Optics',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 382,
    pyqCountRecent: 140,
    difficultyMix: { easy: 30, moderate: 48, hard: 22 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'Full lectures',
    oneShotHours: 7.5,
    recommendedTeacher: 'ABJ Sir / Saleem Sir',
    ncertHits: 33,
    topics: ['Spherical Mirrors & Refraction', 'Prism & Total Internal Reflection', 'Lens Maker & Silvered Lenses', 'YDSE Interference & Thin Film', 'Diffraction & Polarization (Malus Law)'],
    notesSummary: [
      'Always apply sign convention strictly in the direction of incident light as positive.',
      'In YDSE, inserting a mica slab of thickness t and refractive index μ shifts central fringe by (μ − 1)t D/d toward that slit.',
      'For unpolarized light passing through polarizer, intensity halves (I₀/2); subsequent analyzers follow Malus Law I = I_max cos²θ.'
    ],
    formulas: [
      { id: 'f-op-1', title: 'Lens Maker Formula', expression: '1/f = (μ_rel − 1)(1/R₁ − 1/R₂)', note: 'If immersed in medium with μ_m > μ_lens, converging lens becomes diverging!', pyqHits: 64 },
      { id: 'f-op-2', title: 'YDSE Fringe Width', expression: 'β = λD / d', note: 'In medium of index μ, β_med = β_air / μ', pyqHits: 59 }
    ],
    flashcards: [
      { id: 'fc-op-1', front: 'Condition for minimum deviation in a prism', back: 'i = e and r₁ = r₂ = A/2; δ_min = 2i − A.', tag: 'Prism' }
    ],
    ncertMappings: [
      {
        id: 'nc-op-1',
        classBook: 'NCERT Class 12 Part 2',
        section: 'Ch 10.6 · Diffraction Single Slit',
        excerpt: 'First minimum occurs at a sinθ = λ, giving central maximum angular width 2λ/a.',
        pyqYears: ['2026 Jan S1', '2024 Apr S2'],
        conceptNote: 'Watch out: minima condition in diffraction looks like maxima condition in YDSE!'
      }
    ]
  },

  // CHEMISTRY
  {
    id: 'che-coord',
    subject: 'Chemistry',
    name: 'Coordination Compounds',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 398,
    pyqCountRecent: 164,
    difficultyMix: { easy: 52, moderate: 38, hard: 10 },
    predictor2027Jan: 3,
    predictor2027Apr: 3,
    recommendedMode: 'One shot',
    oneShotHours: 5.0,
    recommendedTeacher: 'Om Pandey Sir (PW Manzil)',
    ncertHits: 64,
    topics: ['IUPAC Nomenclature & Werner Theory', 'VBT & Hybridisation', 'Crystal Field Splitting (Δ₀ vs Δ_t)', 'Spin-Only Magnetic Moment', 'Geometrical & Optical Isomerism', 'Metal Carbonyl Synergic Bonding'],
    notesSummary: [
      'Memorize spectrochemical series: I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < edta⁴⁻ < NH₃ < en < CN⁻ < CO.',
      '4d and 5d series metals ALWAYS form low-spin (inner orbital) complexes even with weak field ligands!',
      'Co³⁺ with H₂O or C₂O₄²⁻ acts as a strong-field pairing case ([Co(H₂O)₆]³⁺ and [Co(ox)₃]³⁻ are diamagnetic!).'
    ],
    formulas: [
      { id: 'f-cc-1', title: 'Spin-Only Magnetic Moment', expression: 'μ = √(n(n + 2)) BM', note: 'n = number of unpaired electrons; n=1→1.73, 2→2.83, 3→3.87, 4→4.90, 5→5.92', pyqHits: 82 },
      { id: 'f-cc-2', title: 'CFSE (Octahedral)', expression: 'CFSE = (−0.4 t₂g + 0.6 e_g) Δ₀ + mP', note: 'Δ_t = (4/9) Δ₀ (tetrahedral complexes are almost always high-spin)', pyqHits: 61 }
    ],
    flashcards: [
      { id: 'fc-cc-1', front: 'Total stereoisomers of [M(AA)₂b₂] (e.g. [Co(en)₂Cl₂]⁺)', back: '3 stereoisomers: trans (optically inactive) + cis (d & l pair, optically active).', tag: 'Isomerism' },
      { id: 'fc-cc-2', front: 'How does π-backbonding in M−CO affect C−O bond order?', back: 'M−C bond order increases, while C−O bond order decreases (stretching frequency drops).', tag: 'Carbonyls' }
    ],
    ncertMappings: [
      {
        id: 'nc-cc-1',
        classBook: 'NCERT Class 12 Part 1',
        section: 'Ch 5.5 · Colour in Coordination Compounds',
        excerpt: '[Ti(H₂O)₆]³⁺ appears violet because d¹ electron absorbs blue-green light (~498 nm) for t₂g → e_g transition.',
        pyqYears: ['2026 Jan S1', '2025 Jan S2', '2024 Apr S1'],
        conceptNote: 'Direct NCERT table comparison of ligand strength vs absorbed wavelength.'
      }
    ]
  },
  {
    id: 'che-goc',
    subject: 'Chemistry',
    name: 'GOC & Isomerism',
    classLevel: 11,
    priority: 'High',
    pyqCountAll: 425,
    pyqCountRecent: 171,
    difficultyMix: { easy: 46, moderate: 41, hard: 13 },
    predictor2027Jan: 3,
    predictor2027Apr: 2,
    recommendedMode: 'Full lectures',
    oneShotHours: 7.5,
    recommendedTeacher: 'RA Sir (Rohit Agarwal) / SKM Sir',
    ncertHits: 41,
    topics: ['Inductive, Resonance & Hyperconjugation', 'Aromaticity & Antiaromaticity', 'Carbocation & Carbanion Stability', 'Acidic & Basic Strength Order', 'Tautomerism', 'Optical & Geometrical Isomerism'],
    notesSummary: [
      'Stability precedence: Aromaticity > Resonance > Hyperconjugation > Inductive Effect (except halogens on benzene where −I beats +M for reactivity, +M beats −I for o/p orientation).',
      'Ortho effect makes ortho-substituted benzoic acids stronger acids than meta/para (except −NH₂/OH H-bonding nuances), and weakens ortho-anilines.',
      'Aromatic requires planar, fully conjugated cyclic ring with (4n + 2) π electrons; antiaromatic has 4n π electrons.'
    ],
    formulas: [
      { id: 'f-gc-1', title: 'Degree of Unsaturation (DBE)', expression: 'DBE = C + 1 − (H + X − N)/2', note: 'Each ring or π bond contributes +1 to DBE', pyqHits: 58 },
      { id: 'f-gc-2', title: 'Basicity of Amines in Aqueous Phase', expression: 'Methyl: 2° > 1° > 3° > NH₃ | Ethyl: 2° > 3° > 1° > NH₃', note: 'Gas phase strictly follows 3° > 2° > 1° > NH₃', pyqHits: 69 }
    ],
    flashcards: [
      { id: 'fc-gc-1', front: 'Why is pyrrole far less basic than pyridine?', back: 'Pyrrole’s N lone pair is part of the 6π aromatic sextet; pyridine’s lone pair sits in an sp² orbital outside the ring.', tag: 'Basicity' },
      { id: 'fc-gc-2', front: 'Does cyclooctatetraene behave as antiaromatic?', back: 'No! It adopts a non-planar tub shape to escape antiaromaticity, becoming non-aromatic.', tag: 'Aromaticity' }
    ],
    ncertMappings: [
      {
        id: 'nc-gc-1',
        classBook: 'NCERT Class 11 Part 2',
        section: 'Ch 8.8 · Qualitative Analysis (Lassaigne Test)',
        excerpt: 'Prussian blue color confirms N (Fe₄[Fe(CN)₆]₃); violet with sodium nitroprusside confirms S; blood red with FeCl₃ confirms both N and S.',
        pyqYears: ['2026 Apr S1', '2025 Jan S1', '2024 Jan S2'],
        conceptNote: 'NCERT qualitative & quantitative analysis (Kjeldahl/Dumas/Carius) appears in almost every shift!'
      }
    ]
  },
  {
    id: 'che-bonding',
    subject: 'Chemistry',
    name: 'Chemical Bonding & MOT',
    classLevel: 11,
    priority: 'High',
    pyqCountAll: 386,
    pyqCountRecent: 152,
    difficultyMix: { easy: 51, moderate: 39, hard: 10 },
    predictor2027Jan: 2,
    predictor2027Apr: 3,
    recommendedMode: 'One shot',
    oneShotHours: 5.5,
    recommendedTeacher: 'Om Pandey Sir / PMS Sir',
    ncertHits: 58,
    topics: ['VSEPR Shapes & Lone Pairs', 'Dipole Moment & Fajan Rules', 'Molecular Orbital Theory (MOT)', 'Hydrogen Bonding & Boiling Point', 'Backbonding & Banana Bond'],
    notesSummary: [
      'For total electrons ≤ 14 (up to N₂), σ2p_z lies ABOVE π2p_x = π2p_y due to s-p mixing. For > 14 (O₂, F₂), σ2p_z lies BELOW π2p.',
      'Super-classic trap: B₂ and O₂ are paramagnetic; C₂ has TWO π bonds and zero σ bonds!',
      'Hybridization quick formula: H = ½(V + M − C + A).'
    ],
    formulas: [
      { id: 'f-cb-1', title: 'MOT Bond Order', expression: 'BO = ½ (N_b − N_a)', note: 'Bond length ∝ 1/BO; Bond energy ∝ BO', pyqHits: 74 },
      { id: 'f-cb-2', title: '% Ionic Character (Hannay-Smith / Dipole)', expression: '% Ionic = (μ_obs / μ_calc) × 100', note: 'Check symmetry cancellation (BF₃, CCl₄, XeF₄ have μ = 0)', pyqHits: 52 }
    ],
    flashcards: [
      { id: 'fc-cb-1', front: 'Bond order & magnetic nature of O₂⁺, O₂, O₂⁻, O₂²⁻', back: 'BO: 2.5, 2.0, 1.5, 1.0. Only O₂²⁻ is diamagnetic; first three are paramagnetic.', tag: 'MOT' }
    ],
    ncertMappings: [
      {
        id: 'nc-cb-1',
        classBook: 'NCERT Class 11 Part 1',
        section: 'Ch 4.7 · Molecular Orbital Theory',
        excerpt: 'C₂ molecule contains double bond consisting of two π bonds because four electrons occupy two degenerate π2p orbitals.',
        pyqYears: ['2026 Jan S2', '2024 Jan S1', '2022 Jun S2'],
        conceptNote: 'Direct assertion-reason question on C₂ bonding.'
      }
    ]
  },
  {
    id: 'che-electro',
    subject: 'Chemistry',
    name: 'Electrochemistry & Kinetics',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 374,
    pyqCountRecent: 146,
    difficultyMix: { easy: 38, moderate: 48, hard: 14 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'One shot',
    oneShotHours: 6.0,
    recommendedTeacher: 'Faisal Sir (PW Manzil)',
    ncertHits: 44,
    topics: ['Nernst Equation & ΔG°', 'Kohlrausch Law & Conductance', 'Faraday Laws of Electrolysis', 'First-Order Kinetics & Half-Life', 'Arrhenius Equation & Activation Energy'],
    notesSummary: [
      'E° is an intensive property — NEVER multiply E° by stoichiometric coefficients! Always add ΔG° = −nFE° first.',
      'For first-order reaction: t_99.9% = 10 × t_50%; time for any fixed fraction is independent of initial concentration.',
      'Kohlrausch Law gives Λ°_m of weak electrolytes like CH₃COOH by adding/subtracting strong electrolytes.'
    ],
    formulas: [
      { id: 'f-ec-1', title: 'Nernst Equation at 298 K', expression: 'E_cell = E°_cell − (0.0591 / n) log₁₀ Q', note: 'At equilibrium, E_cell = 0 so E° = (0.0591/n) log K_eq', pyqHits: 76 },
      { id: 'f-ec-2', title: 'First-Order Rate Constant', expression: 'k = (2.303 / t) log₁₀ (a / (a − x))', note: 't₁/₂ = 0.693 / k', pyqHits: 71 }
    ],
    flashcards: [
      { id: 'fc-ec-1', front: 'Effect of dilution on κ (specific conductivity) vs Λ_m (molar conductivity)', back: 'κ decreases (fewer ions per unit volume); Λ_m increases (higher mobility / α).', tag: 'Conductance' }
    ],
    ncertMappings: [
      {
        id: 'nc-ec-1',
        classBook: 'NCERT Class 12 Part 1',
        section: 'Ch 2.6 · Fuel Cells & Corrosion',
        excerpt: 'H₂-O₂ fuel cell runs with ~70% efficiency using porous carbon electrodes with Pt/Pd catalysts and aqueous NaOH.',
        pyqYears: ['2025 Apr S2', '2023 Jan S1'],
        conceptNote: 'Frequently tested as an easy theoretical statement question.'
      }
    ]
  },
  {
    id: 'che-dfblock',
    subject: 'Chemistry',
    name: 'd & f-Block Elements',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 312,
    pyqCountRecent: 135,
    difficultyMix: { easy: 58, moderate: 35, hard: 7 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'PYQs only',
    oneShotHours: 3.5,
    recommendedTeacher: 'NCERT Line-by-Line + Om Pandey Sir',
    ncertHits: 79,
    topics: ['Electronic Configurations & Exceptions', 'E°(M²⁺/M) Trends & Cu Anomaly', 'KMnO₄ & K₂Cr₂O₇ Oxidising Reactions', 'Lanthanoid Contraction & Mischmetall'],
    notesSummary: [
      'Copper is the ONLY 3d element with positive E°(M²⁺/M) = +0.34 V because high Δ_aH° + IE₁ + IE₂ is not compensated by hydration enthalpy.',
      'KMnO₄ equivalent weight: M/5 (acidic), M/3 (neutral/faintly alkaline), M/1 (strongly alkaline).',
      'Chromate (CrO₄²⁻, yellow) and Dichromate (Cr₂O₇²⁻, orange) interconvert reversibly with H⁺ / OH⁻.'
    ],
    formulas: [
      { id: 'f-df-1', title: 'Permanganate Redox Equivalents', expression: 'Acidic: MnO₄⁻ → Mn²⁺ (n=5) | Neutral: MnO₄⁻ → MnO₂ (n=3)', note: 'In acidic medium, I⁻ → I₂; in neutral/alkaline, I⁻ → IO₃⁻!', pyqHits: 66 }
    ],
    flashcards: [
      { id: 'fc-df-1', front: 'Strongest reducing & oxidising 3d dipositive/tripositive ions', back: 'Cr²⁺ is strong reducing (reaches stable half-filled t₂g³); Mn³⁺ is strong oxidising (reaches stable d⁵ Mn²⁺).', tag: 'Redox' }
    ],
    ncertMappings: [
      {
        id: 'nc-df-1',
        classBook: 'NCERT Class 12 Part 1',
        section: 'Ch 4.3.7 · Oxides and Oxoanions',
        excerpt: 'Mn₂O₇ is a covalent green oil and strongly acidic, whereas MnO is basic; V₂O₅ is amphoteric.',
        pyqYears: ['2026 Jan S1', '2025 Jan S2', '2024 Apr S1'],
        conceptNote: 'High-hit NCERT statement matching question.'
      }
    ]
  },
  {
    id: 'che-biomol',
    subject: 'Chemistry',
    name: 'Biomolecules & Carbonyls',
    classLevel: 12,
    priority: 'Medium',
    pyqCountAll: 298,
    pyqCountRecent: 128,
    difficultyMix: { easy: 48, moderate: 40, hard: 12 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'One shot',
    oneShotHours: 4.5,
    recommendedTeacher: 'RA Sir + NCERT Biomolecules',
    ncertHits: 61,
    topics: ['Aldol & Cannizzaro Reactions', 'Haloform & Tollens Tests', 'Glucose Structure & Anomers', 'Amino Acids & Zwitterion', 'Vitamins & Nucleic Acids'],
    notesSummary: [
      'All monosaccharides (glucose, fructose, galactose) and maltose/lactose are reducing sugars; ONLY sucrose is a non-reducing disaccharide.',
      'Essential amino acids (PVT TIM HALL): Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys.',
      'Aldol requires at least one α-H; Cannizzaro occurs in aldehydes with NO α-H using conc. NaOH.'
    ],
    formulas: [
      { id: 'f-bm-1', title: 'Isoelectric Point (Neutral Amino Acid)', expression: 'pI = (pKa₁ + pKa₂) / 2', note: 'At pH = pI, net charge = 0 (Zwitterion dominates)', pyqHits: 41 }
    ],
    flashcards: [
      { id: 'fc-bm-1', front: 'Why does fructose give positive Tollens test despite being a ketose?', back: 'In alkaline medium, fructose tautomerizes (Lobry de Bruyn–van Ekenstein) into glucose/mannose aldoses.', tag: 'Carbohydrates' }
    ],
    ncertMappings: [
      {
        id: 'nc-bm-1',
        classBook: 'NCERT Class 12 Part 2',
        section: 'Ch 10.3 · Vitamins Table',
        excerpt: 'Fat-soluble: A, D, E, K (stored in liver/adipose). Water-soluble: B-complex and C (cannot be stored except B₁₂).',
        pyqYears: ['2026 Jan S2', '2025 Apr S1', '2024 Jan S2'],
        conceptNote: 'Deficiency diseases (B1 Beriberi, B12 Pernicious anaemia, C Scurvy, D Rickets) are tested verbatim.'
      }
    ]
  },

  // MATHEMATICS
  {
    id: 'mat-vec3d',
    subject: 'Mathematics',
    name: 'Vectors & 3D Geometry',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 486,
    pyqCountRecent: 196,
    difficultyMix: { easy: 38, moderate: 47, hard: 15 },
    predictor2027Jan: 3,
    predictor2027Apr: 4,
    recommendedMode: 'One shot',
    oneShotHours: 6.5,
    recommendedTeacher: 'Neha Agrawal / Nishant Vora (Bounceback)',
    ncertHits: 31,
    topics: ['Dot, Cross & Box Product', 'Vector Triple Product (BAC−CAB)', 'Line–Line Shortest Distance', 'Foot of Perpendicular & Image', 'Angle Bisectors & Coplanarity'],
    notesSummary: [
      'Shortest distance between skew lines is the single highest-frequency 3D question in JEE Main 2024–2026!',
      'Vector triple product: a × (b × c) = (a·c)b − (a·b)c. Remember it is NOT associative.',
      'Note: Planes were trimmed from JEE Main 2024+ syllabus, boosting Line–Line distance, image of point in line, and tetrahedron/box product weightage!'
    ],
    formulas: [
      { id: 'f-v3-1', title: 'Shortest Distance (Skew Lines)', expression: 'd = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|', note: 'If lines are parallel (b₁ ∥ b₂), use d = |(a₂ − a₁) × b| / |b|', pyqHits: 94 },
      { id: 'f-v3-2', title: 'Lagrange Identity', expression: '|a × b|² + (a · b)² = |a|²|b|²', note: 'Instant shortcut when magnitude of dot/cross product is asked', pyqHits: 63 },
      { id: 'f-v3-3', title: 'Scalar Triple Product Volume', expression: 'V_parallelopiped = |[a b c]|,  V_tetrahedron = (1/6)|[a b c]|', note: 'Cyclically invariant: [a b c] = [b c a] = [c a b]', pyqHits: 71 }
    ],
    flashcards: [
      { id: 'fc-v3-1', front: 'Formula for reflection / image Q of point P in a line', back: 'Find foot of perpendicular M using parameter λ where PM·b = 0, then Q = 2M − P.', tag: '3D Line' },
      { id: 'fc-v3-2', front: 'Value of [a×b  b×c  c×a]', back: '[a b c]²', tag: 'Vectors' }
    ],
    ncertMappings: [
      {
        id: 'nc-v3-1',
        classBook: 'NCERT Class 12 Part 2',
        section: 'Ch 11.5 · Shortest Distance Between Two Lines',
        excerpt: 'Vector and Cartesian determinant form for shortest distance between two non-intersecting, non-parallel skew lines.',
        pyqYears: ['2026 Jan S1', '2026 Apr S2', '2025 Jan S1', '2024 Jan S2'],
        conceptNote: 'Appears in almost every second shift of JEE Main!'
      }
    ]
  },
  {
    id: 'mat-matdet',
    subject: 'Mathematics',
    name: 'Matrices & Determinants',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 368,
    pyqCountRecent: 144,
    difficultyMix: { easy: 44, moderate: 44, hard: 12 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'One shot',
    oneShotHours: 5.5,
    recommendedTeacher: 'NV Sir (Bounceback) + 2024–26 PYQs',
    ncertHits: 29,
    topics: ['Adjoint & Inverse Properties', 'Cayley–Hamilton Theorem', 'System of Linear Equations (Cramer)', 'Symmetric & Skew-Symmetric Decomposition', 'Trace & Orthogonal Matrices'],
    notesSummary: [
      'Adjoint powers are guaranteed marks: |adj A| = |A|^(n−1), |adj(adj A)| = |A|^((n−1)²), adj(kA) = k^(n−1) adj A.',
      'For 3×3 matrix system AX = B: infinite solutions require Δ = 0 AND Δ₁ = Δ₂ = Δ₃ = 0 (always double check parallel planes where Δ = Δᵢ = 0 can still give NO solution!).',
      'Cayley–Hamilton lets you convert high matrix powers A⁵⁰ into linear combinations of A², A, I.'
    ],
    formulas: [
      { id: 'f-md-1', title: 'Adjoint & Determinant Identities (n×n)', expression: 'A(adj A) = |A|I,  |adj A| = |A|^(n−1),  |kA| = k^n |A|', note: 'For skew-symmetric matrix of odd order, |A| = 0 always', pyqHits: 85 },
      { id: 'f-md-2', title: 'Double Adjoint Identity', expression: 'adj(adj A) = |A|^(n−2) · A', note: 'For n = 3, adj(adj A) = |A| · A', pyqHits: 62 }
    ],
    flashcards: [
      { id: 'fc-md-1', front: 'Condition for matrix A to be orthogonal', back: 'A · Aᵀ = I  ⇒  A⁻¹ = Aᵀ and |A| = ±1.', tag: 'Matrices' }
    ],
    ncertMappings: [
      {
        id: 'nc-md-1',
        classBook: 'NCERT Class 12 Part 1',
        section: 'Ch 4.6 · Consistency of System of Equations',
        excerpt: 'If |A| = 0 and (adj A)B ≠ O, system is inconsistent; if (adj A)B = O, system may be consistent with infinitely many solutions.',
        pyqYears: ['2026 Jan S2', '2025 Apr S1', '2024 Jan S1'],
        conceptNote: 'Check rank / row-reduction when Δ = Δᵢ = 0.'
      }
    ]
  },
  {
    id: 'mat-defint',
    subject: 'Mathematics',
    name: 'Definite Integration & Area',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 404,
    pyqCountRecent: 156,
    difficultyMix: { easy: 26, moderate: 48, hard: 26 },
    predictor2027Jan: 3,
    predictor2027Apr: 2,
    recommendedMode: 'Full lectures',
    oneShotHours: 7.0,
    recommendedTeacher: 'Ashish Aggarwal Sir / VG Sir',
    ncertHits: 25,
    topics: ['King Property & Queen Property', 'Leibniz Differentiation Under Integral', 'Limit of a Sum', 'Piecewise & Greatest Integer Integrals', 'Area Between Curves'],
    notesSummary: [
      'Always test King’s Property f(a+b−x) first on symmetric or trigonometric definite integrals!',
      'Leibniz Rule + L’Hôpital’s Rule is a staple 0/0 limit-integral combo every JEE paper loves.',
      'For Greatest Integer [x] or fractional {x} integrals, break limits cleanly at integers or use periodicity.'
    ],
    formulas: [
      { id: 'f-di-1', title: 'King’s Property', expression: '∫[a→b] f(x) dx = ∫[a→b] f(a + b − x) dx', note: 'Add I + I to cancel messy numerators', pyqHits: 88 },
      { id: 'f-di-2', title: 'Newton–Leibniz Rule', expression: 'd/dx ∫[g(x)→h(x)] f(t) dt = f(h(x))h′(x) − f(g(x))g′(x)', note: 'Crucial for limit questions as x → c', pyqHits: 67 }
    ],
    flashcards: [
      { id: 'fc-di-1', front: 'Limit of sum conversion for (1/n) Σ f(r/n) from r=1 to kn', back: '∫[0→k] f(x) dx (replace r/n → x and 1/n → dx)', tag: 'Limit of Sum' }
    ],
    ncertMappings: [
      {
        id: 'nc-di-1',
        classBook: 'NCERT Class 12 Part 2',
        section: 'Ch 7.9 · Properties of Definite Integrals',
        excerpt: 'Property P₄: ∫[0→a] f(x) dx = ∫[0→a] f(a−x) dx and P₇: even/odd symmetry on [−a, a].',
        pyqYears: ['2026 Jan S1', '2025 Jan S2', '2024 Apr S2'],
        conceptNote: 'Combine with sin/cos powers or |x|.'
      }
    ]
  },
  {
    id: 'mat-diff-eq',
    subject: 'Mathematics',
    name: 'Differential Equations & AOD',
    classLevel: 12,
    priority: 'High',
    pyqCountAll: 356,
    pyqCountRecent: 141,
    difficultyMix: { easy: 34, moderate: 50, hard: 16 },
    predictor2027Jan: 2,
    predictor2027Apr: 2,
    recommendedMode: 'One shot',
    oneShotHours: 5.5,
    recommendedTeacher: 'NV Sir / Tarun Khandelwal Sir',
    ncertHits: 27,
    topics: ['Linear DE & Integrating Factor', 'Exact / Inspection Differential Forms', 'Bernoulli & Homogeneous DE', 'Maxima, Minima & Monotonicity', 'Rolle & Lagrange Mean Value Theorems'],
    notesSummary: [
      'Memorize exact differential groupings: d(xy) = xdy + ydx, d(y/x) = (xdy − ydx)/x², d(tan⁻¹(y/x)) = (xdy − ydx)/(x² + y²).',
      'Watch whether DE is linear in y (dy/dx + Py = Q) OR linear in x (dx/dy + Px = Q) — swapping variables solves 40% of stuck JEE DEs!',
      'Always check local extrema at boundary points and points where f′(x) does not exist, not just f′(x) = 0.'
    ],
    formulas: [
      { id: 'f-de-1', title: 'Linear Differential Equation', expression: 'y · (IF) = ∫ Q · (IF) dx + C,   IF = e^(∫P dx)', note: 'Remember to convert coefficient of dy/dx to 1 first!', pyqHits: 79 }
    ],
    flashcards: [
      { id: 'fc-de-1', front: 'Exact differential for (x dy − y dx) / (x² + y²)', back: 'd(tan⁻¹(y/x))', tag: 'Exact Forms' }
    ],
    ncertMappings: [
      {
        id: 'nc-de-1',
        classBook: 'NCERT Class 12 Part 2',
        section: 'Ch 9.5 · Linear Differential Equations',
        excerpt: 'Standard integrating factor method for first-order linear equations dy/dx + Py = Q.',
        pyqYears: ['2026 Apr S1', '2025 Jan S1'],
        conceptNote: 'Frequently paired with trigonometric P(x) = tan x or cot x.'
      }
    ]
  },
  {
    id: 'mat-seq-bin',
    subject: 'Mathematics',
    name: 'Sequences, Series & Binomial',
    classLevel: 11,
    priority: 'High',
    pyqCountAll: 389,
    pyqCountRecent: 158,
    difficultyMix: { easy: 41, moderate: 45, hard: 14 },
    predictor2027Jan: 2,
    predictor2027Apr: 3,
    recommendedMode: 'One shot',
    oneShotHours: 5.0,
    recommendedTeacher: 'NV Sir (Bounceback)',
    ncertHits: 24,
    topics: ['AP, GP & AGP Sums', 'Method of Differences (Telescoping)', 'AM–GM–HM Inequality', 'General & Middle Term in Binomial', 'Multinomial Theorem & Remainders'],
    notesSummary: [
      'Telescoping series (V_n method) is virtually guaranteed in every JEE Main shift: factor denominators or rewrite r·r! = (r+1)! − r!.',
      'Binomial remainder problems: rewrite base near a multiple of divisor (e.g. 2ⁿ = (8)^k = (7+1)^k) and expand.',
      'Use AM ≥ GM carefully ONLY when all terms are strictly positive.'
    ],
    formulas: [
      { id: 'f-sb-1', title: 'Binomial General Term', expression: 'T_(r+1) = ⁿC_r · x^(n−r) · y^r', note: 'Sum of all coefficients: set all variables = 1', pyqHits: 84 },
      { id: 'f-sb-2', title: 'Sum of Squares & Cubes', expression: 'Σk² = n(n+1)(2n+1)/6,  Σk³ = [n(n+1)/2]²', note: 'Useful for telescoping preprocessing', pyqHits: 56 }
    ],
    flashcards: [
      { id: 'fc-sb-1', front: 'Coefficient of x^r in (1 − x)^(-n)', back: '^(n+r−1)C_r', tag: 'Binomial' }
    ],
    ncertMappings: [
      {
        id: 'nc-sb-1',
        classBook: 'NCERT Class 11',
        section: 'Ch 8 · Geometric Progression & AM-GM',
        excerpt: 'For positive real numbers a and b, AM = (a+b)/2 ≥ GM = √(ab), with equality iff a = b.',
        pyqYears: ['2026 Jan S2', '2025 Jan S1'],
        conceptNote: 'Minimum value optimization of reciprocal expressions.'
      }
    ]
  },
  {
    id: 'mat-conics',
    subject: 'Mathematics',
    name: 'Straight Lines, Circles & Conics',
    classLevel: 11,
    priority: 'High',
    pyqCountAll: 418,
    pyqCountRecent: 152,
    difficultyMix: { easy: 28, moderate: 48, hard: 24 },
    predictor2027Jan: 3,
    predictor2027Apr: 2,
    recommendedMode: 'Full lectures',
    oneShotHours: 8.5,
    recommendedTeacher: 'Tarun Khandelwal Sir / GB Sir',
    ncertHits: 21,
    topics: ['Circle Tangents & Chord of Contact', 'Radical Axis & Family of Circles', 'Parabola Focal Chord & Tangents', 'Ellipse & Hyperbola Eccentricity', 'Locus Problems'],
    notesSummary: [
      'Always sketch a quick coordinate diagram first — 50% of conic questions collapse via geometry (reflection property, director circle, or auxiliary circle)!',
      'For parabola y² = 4ax: focal chord with parameters t₁, t₂ satisfies t₁t₂ = −1, and tangents at ends meet on directrix x = −a at 90°.',
      'Director circle of x²/a² + y²/b² = 1 is x² + y² = a² + b²; for hyperbola it is x² + y² = a² − b².'
    ],
    formulas: [
      { id: 'f-cn-1', title: 'Length of Focal Chord (y² = 4ax)', expression: 'L = a(t + 1/t)² = 4a cosec²θ', note: 'Minimum focal chord length = latus rectum = 4a', pyqHits: 61 },
      { id: 'f-cn-2', title: 'Condition of Tangency y = mx + c', expression: 'Parabola: c = a/m | Ellipse: c² = a²m² + b² | Hyperbola: c² = a²m² − b²', note: 'Memorize all three side by side!', pyqHits: 78 }
    ],
    flashcards: [
      { id: 'fc-cn-1', front: 'Relationship between eccentricities e₁, e₂ of hyperbola and its conjugate', back: '1/e₁² + 1/e₂² = 1', tag: 'Hyperbola' }
    ],
    ncertMappings: [
      {
        id: 'nc-cn-1',
        classBook: 'NCERT Class 11',
        section: 'Ch 10 · Conic Sections Standard Equations',
        excerpt: 'Focal distance of point (x,y) on ellipse x²/a² + y²/b² = 1 is a ± ex, summing to 2a.',
        pyqYears: ['2025 Apr S2', '2024 Jan S1'],
        conceptNote: 'Frequently used in perimeter & triangle-with-foci questions.'
      }
    ]
  }
];
