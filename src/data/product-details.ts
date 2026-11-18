export interface ProductSpecification {
  label: string;
  value: string;
  note?: string;
  // Source-review notes on flagged rows are kept internally, outside the page copy.
  confirm?: boolean;
}

export interface ProductDetails {
  purpose: string;
  provisional?: boolean;
  quickFacts: Array<{ label: string; value: string; note: string }>;
  substrates: string[];
  suitabilityNote?: string;
  benefits?: Array<{ feature: string; advantage: string; benefit: string }>;
  benefitNote?: string;
  specifications: Array<{ title: string; rows: ProductSpecification[] }>;
  guidance: Array<{ id: string; title: string; steps: string[]; ordered?: boolean; note?: string }>;
  technicalNotes: string[];
  reviewNotes?: string[];
  packaging: { size: string; shelfLife: string; storage: string[] };
}

// Adapted for the UltraFix client preview from t1.jpeg, t2.jpeg, plater.jpeg
// and joiner.jpeg (Skylark reference sheets). These are reference values,
// not independently verified UltraFix specifications or certification claims.
// Source-review flags and notes remain internal; client-facing pages omit the
// review badges and approval notices. The supplied T-03 DOCX contains proposed
// targets. See T03-TECHNICAL-REVIEW.md for the external plausibility comparison.

const tilePreparation = [
  'Clean the substrate and remove dust, oil and grease.',
  'Ensure the substrate is level, flat, well adhered and has regular absorption properties.',
  'Allow the substrate to cure sufficiently to avoid shrinkage cracks.',
];

const tileApplication = [
  'Spread adhesive approximately 3–6 mm thick. Comb with a notched trowel for full bedding. Apply only the amount that can be tiled within 10–15 minutes.',
  'Place each tile and press firmly for initial bonding. Tap to obtain complete coverage of the tile back and eliminate air voids.',
  'Maintain joints between tiles with tile spacers where required.',
  'Do not disturb or move the tiles. Allow 24 hours to dry, then begin filling joints or grouting the next day.',
  'Back butter tiles larger than 12 × 12 inches to provide bedding and firm support.',
  'Remove adhesive that has skinned over or is no longer sticky and replace it with fresh adhesive.',
];

const tilePrecautions = [
  'Provide movement joints for internal wall and floor installations. Confirm perimeter and expansion joint detailing with the technical team before installation.',
  'Not recommended for cladding heavy stone and tiles.',
  'In hot weather, dampen the substrate. Confirm the permitted substrate temperature with the technical team; the reference sheet’s 35°C condition needs clarification.',
  'Keep the installation area level, well cured and free from dust, grease and oil.',
];

const tileMixing = (code: string) => [
  `Add 3–3.5 parts ${code} Tile Adhesive powder to 1 part water and mix to a smooth, workable paste.`,
  'Use a low speed mixer to obtain a trowelable consistency.',
  'Do not extend pot life by adding more water. Mix only the quantity required.',
  'Let the paste stand for 2 minutes to mature before application.',
];

const tilePackaging = {
  size: '20 kg',
  shelfLife: '12 months',
  storage: ['Shelf life is measured from the date of manufacture.', 'Store in cool, dry conditions, away from direct sunlight.'],
};

const appearance = { label: 'Appearance and form', value: 'Grey, free flowing powder' };
const tileCoverage = { label: 'Coverage', value: '45–55 sq ft at 3–4 mm thickness; 25–30 sq ft at 6–7 mm thickness' };
const tileTrowel = { label: 'Notched trowel', value: '6 mm / 12 mm thin bed trowel', note: 'Select for the surface level and flatness.' };

export const productDetails: Record<string, ProductDetails> = {
  't-01-tile-adhesive': {
    purpose: 'New construction tile adhesive',
    quickFacts: [
      { label: 'Pack size', value: '20 kg', note: 'Per bag' },
      { label: 'Pot life', value: '3 hours', note: 'At 25°C' },
      { label: 'Coverage', value: '45–55 sq ft', note: 'At 3–4 mm thickness' },
      { label: 'Shelf life', value: '12 months', note: 'From manufacture' },
    ],
    substrates: ['Screeds', 'Plasters', 'Existing floors', 'Cement terrazzo'],
    suitabilityNote: 'For wall cladding and external applications, confirm suitability with the technical team.',
    specifications: [{ title: 'Technical specifications', rows: [
      appearance,
      { label: 'Pot life', value: '3 hours at 25°C' },
      { label: 'Setting time', value: '24 hours at 30°C' },
      { label: 'Tensile adhesion', value: '>1 MPa at 28 days in dry conditions' },
      { label: 'Shear adhesion', value: '10 kN at 28 days in dry conditions' },
      tileCoverage,
      { label: 'Water ratio', value: '18–20%' },
      tileTrowel,
      { label: 'Open time', value: '15–20 minutes at 25°C' },
      { label: 'Slip resistance', value: '0.3–0.4 mm' },
      { label: 'Reference standard', value: 'IS 15477-2019' },
      { label: 'Class', value: 'TYPE', note: 'Designation as printed; confirm the complete class.', confirm: true },
    ] }],
    guidance: [
      { id: 'preparation', title: 'Surface preparation', steps: tilePreparation },
      { id: 'mixing', title: 'Mixing', steps: tileMixing('T-01'), ordered: true },
      { id: 'installation', title: 'Laying and grouting', steps: [...tileApplication, 'Select tile grout according to the application.'], ordered: true },
      { id: 'precautions', title: 'Precautions', steps: tilePrecautions },
    ],
    technicalNotes: [
      'Coverage and suitability depend on surface level, flatness and application thickness.',
    ],
    reviewNotes: [
      'Specifications may vary with continuous product development. Confirm current values and joint detailing before application.',
    ],
    packaging: tilePackaging,
  },
  't-02-tile-adhesive': {
    purpose: 'Non-skid tile adhesive',
    quickFacts: [
      { label: 'Pack size', value: '20 kg', note: 'Per bag' },
      { label: 'Pot life', value: '3–4 hours', note: 'At 25°C' },
      { label: 'Open time', value: '>25 min', note: 'At 25°C' },
      { label: 'Shelf life', value: '12 months', note: 'From manufacture' },
    ],
    substrates: ['Plaster', 'Screed', 'RCC', 'Brick masonry', 'Cement mortar beds'],
    suitabilityNote: 'Consult the technical advisor for interior, exterior, horizontal or vertical cladding. The interior wall note specifies smaller tiles or stone “up to 10 ft”; confirm the intended limit before use.',
    specifications: [{ title: 'Technical specifications', rows: [
      appearance,
      { label: 'Pot life', value: '3–4 hours at 25°C' },
      { label: 'Setting time', value: '24 hours for heavy foot traffic at 30°C' },
      { label: 'Tensile adhesion', value: '>1 MPa or 2.5 kN at 28 days in dry conditions', note: 'Values as printed; confirm the test basis and units.', confirm: true },
      { label: 'Shear adhesion', value: '12.5 kN at 28 days in dry conditions' },
      tileCoverage,
      { label: 'Shelf time', value: '12 months in packed condition' },
      { label: 'Water ratio', value: '20–23%' },
      tileTrowel,
      { label: 'Open time', value: '>25 minutes at 25°C' },
      { label: 'Slip resistance', value: '0.3–0.4 mm' },
      { label: 'Reference standards', value: 'EN 12004 · IS 15477-2019 · ISO 13007' },
      { label: 'Class', value: 'TYPE 2' },
    ] }],
    guidance: [
      { id: 'preparation', title: 'Surface preparation', steps: tilePreparation },
      { id: 'mixing', title: 'Mixing', steps: tileMixing('T-02'), ordered: true },
      { id: 'installation', title: 'Laying and grouting', steps: tileApplication, ordered: true },
      { id: 'precautions', title: 'Precautions', steps: tilePrecautions },
    ],
    technicalNotes: [
      'Coverage and suitability depend on surface level, flatness and application thickness.',
    ],
    reviewNotes: [
      'Specifications may vary with continuous product development. Confirm current values and joint detailing before application.',
    ],
    packaging: tilePackaging,
  },
  't-03-stone-tile-adhesive': {
    purpose: 'Polymer modified stone and tile adhesive',
    provisional: true,
    quickFacts: [
      { label: 'Pack size', value: '20 kg', note: 'Per bag' },
      { label: 'Pot life', value: '2–3 hours', note: 'Approximate, at 25°C' },
      { label: 'Coverage', value: '45–55 sq ft', note: 'Per 20 kg at 3 mm bed' },
      { label: 'Bed thickness', value: '3–12 mm', note: 'Application layer' },
    ],
    substrates: ['Plaster', 'Screed', 'RCC', 'Brick masonry', 'Cement mortar beds', 'Prepared cement-based tile surfaces'],
    suitabilityNote: 'Wet areas require appropriate waterproofing. Tile-on-tile work and exterior vertical cladding require suitable substrates, tile sizes and installation systems.',
    specifications: [
      { title: 'Working properties', rows: [
        appearance,
        { label: 'Pot life', value: 'Approximately 2–3 hours at 25°C' },
        { label: 'Setting / light traffic', value: 'Approximately 24 hours', note: 'Allow sufficient setting time before light traffic or grouting under actual site conditions.' },
        { label: 'Coverage', value: 'Approximately 45–55 sq ft per 20 kg at 3 mm bed thickness', note: 'Varies with tile size, trowel, substrate flatness and technique.' },
        { label: 'Water ratio', value: 'Approximately 24–27% by weight', note: '4.8–5.4 litres per 20 kg.' },
        { label: 'Notched trowel', value: '6 mm / 10 mm / 12 mm', note: 'Select according to tile size and installation method.' },
        { label: 'Recommended bed', value: '3–12 mm' },
        { label: 'Open time', value: 'Approximately 25–30 minutes at 25°C' },
        { label: 'Maturing period', value: 'Approximately 2–3 minutes before remixing', note: 'Confirm the standing time against the approved mixing procedure.', confirm: true },
        { label: 'Shelf life', value: '12 months', note: 'From manufacture, in unopened and correctly stored packs.' },
      ] },
      { title: 'Performance targets', rows: [
        { label: 'Tensile adhesion — dry', value: '≥1.5 N/mm² at 28 days' },
        { label: 'Tensile adhesion — wet', value: '≥1.0 N/mm²' },
        { label: 'Shear adhesion — dry', value: '≥1.5 N/mm² at 28 days' },
        { label: 'Shear adhesion — wet', value: '≥1.0 N/mm²' },
        { label: 'Shear adhesion — heat ageing', value: '≥1.0 N/mm²' },
        { label: 'Slip resistance', value: '≤0.5 mm — conditional target', note: 'Only if Type 3T classification is validated. This is not a tested slip-resistance claim.', confirm: true },
        { label: 'Target classification', value: 'IS 15477:2019 — Type 3 target', note: 'Product-specific testing and manufacturer approval are required. Compliance is not confirmed.', confirm: true },
      ] },
    ],
    guidance: [
      { id: 'preparation', title: 'Surface preparation', steps: [
        'Keep substrates clean, sound and free from dust, oil, grease, paint and loose particles.',
        'Ensure surfaces are level, structurally stable and sufficiently cured before installation.',
        'Remove laitance and weak plaster, and fill cracks or defective areas before installation.',
        'Predampen highly absorbent substrates without leaving standing water.',
        'Existing tile surfaces must be firmly bonded, cleaned and prepared for tile-on-tile installation.',
      ] },
      { id: 'mixing', title: 'Mixing', ordered: true, steps: [
        'Use approximately 4.8–5.4 litres of clean water per 20 kg bag.',
        'Gradually add powder to water and mix with a low speed mechanical mixer until smooth and lump free.',
        'Let the mixture stand for approximately 2–3 minutes, then remix before use.',
        'Do not add more water after the paste begins to stiffen. Mix only the quantity that can be used within the pot life.',
      ] },
      { id: 'installation', title: 'Application and finishing', ordered: true, steps: [
        'Spread adhesive on the prepared surface with the flat side of a trowel, then comb with a suitable notched trowel to a 3–12 mm bed.',
        'Apply only the quantity that can be tiled within the open time.',
        'Place tiles into fresh adhesive and press firmly with a slight twisting or sliding movement for good contact.',
        'Back butter large-format tiles and compatible natural stones where required to improve contact and reduce voids.',
        'Use appropriate tile spacers and keep movement joints free from adhesive blockage.',
        'Do not disturb tiles once setting begins. Allow at least 24 hours before light traffic or grouting under normal conditions.',
        'If adhesive has skinned over and is no longer tacky, remove it and apply fresh adhesive.',
      ] },
      { id: 'precautions', title: 'Precautions and site conditions', steps: [
        'Provide movement and expansion joints to the installation design. Do not bridge structural movement joints with adhesive or tiles.',
        'Avoid unstable or contaminated substrates. Large or heavy tiles and elevated exterior cladding may require additional installation measures or mechanical support.',
        'Protect fresh work from strong sunlight, wind, rain and extreme temperatures.',
        'Confirm exterior use, wet-area and tile-on-tile suitability for the full installation system. Tile adhesive is not a waterproofing system.',
        'Pot life, open time, setting and curing vary with ambient temperature and humidity.',
        'Wear gloves, eye protection and appropriate respiratory protection when handling or mixing.',
      ] },
    ],
    technicalNotes: [
      'Coverage, working time and application requirements depend on the substrate, tile and site conditions.',
    ],
    reviewNotes: [
      'All numerical values are proposed drafting targets, not laboratory-certified product performance. Obtain manufacturer-approved specifications and product-specific IS 15477 test results before relying on these values.',
      'Type 3 is a target classification. Type 3T slip resistance, exterior cladding, tile-on-tile work, pack size and shelf life remain subject to validation.',
      'Coverage, working time and application requirements depend on the formulation, substrate, tile and site conditions. Other brands’ data do not verify this product.',
    ],
    packaging: {
      size: '20 kg', shelfLife: '12 months',
      storage: [
        'Shelf life runs from the date of manufacture for unopened, correctly stored packs.',
        'Store in a cool, dry, covered location away from direct sunlight and moisture.',
        'Keep bags raised from the floor and protected from damp conditions.',
      ],
    },
  },
  'ready-mix-plaster': {
    purpose: 'Fibre reinforced premixed plaster',
    quickFacts: [
      { label: 'Pack size', value: '40 kg', note: 'Per bag' },
      { label: 'Coverage', value: '16–18 sq ft', note: 'At 10–12 mm thickness' },
      { label: 'Coat thickness', value: 'Up to 12 mm', note: 'Per coat' },
      { label: 'Shelf life', value: '6 months', note: 'From manufacture' },
    ],
    substrates: ['Prepared plastering surfaces', 'RCC ceilings with a polymeric bonding solution'],
    benefits: [
      { feature: 'Consistent quality', advantage: 'Minimized cracks', benefit: 'Uniform smooth finish' },
      { feature: 'Dry graded sand', advantage: 'Higher coverage', benefit: 'Cost effective application' },
      { feature: 'Compressive strength', advantage: 'Better wall strength', benefit: 'Long term durability' },
      { feature: 'Better adhesion', advantage: 'Less rebound loss', benefit: 'Saves cost, time and effort' },
      { feature: 'Premixed', advantage: 'Easy to mix at site', benefit: 'No site sand cement proportioning' },
    ],
    specifications: [
      { title: 'Product characteristics', rows: [
        appearance,
        { label: 'Aggregate', value: 'Natural graded sand' },
        { label: 'Binder', value: 'Ordinary Portland cement' },
        { label: 'Additive', value: 'Water soluble polymer to enhance efficiency' },
        { label: 'Water demand', value: '17–20% by weight' },
        { label: 'Pot life', value: '1 hour, depending on climate conditions', note: 'Mixing guidance separately states use within 60–90 minutes; confirm the working time.', confirm: true },
        { label: 'Coverage', value: '16–18 sq ft per 40 kg bag at 10–12 mm thickness' },
      ] },
      { title: 'Technical specifications', rows: [
        { label: 'Maximum aggregate size', value: '3 mm' },
        { label: 'Compressive strength', value: 'Minimum 10 MPs in 28 days', note: 'Unit “MPs” as printed; confirm the strength unit.', confirm: true },
        { label: 'Bulk density', value: '1.7–1.8 kg/L' },
        { label: '“Sit content in sand”', value: '<1.0%', note: 'Parameter name as printed; confirm the intended test.', confirm: true },
      ] },
    ],
    guidance: [
      { id: 'preparation', title: 'Surface preparation', steps: [
        'Remove loose particles and foreign material from the application surface before work begins.',
        'Keep the surface free from dust and grease, which can affect bonding.',
        'Prewet or dampen with good quality fresh water where necessary. Wet a dry surface with clean water.',
      ] },
      { id: 'mixing', title: 'Mixing', ordered: true, steps: [
        'Pour one bag of plaster into 7–8 litres of water in a clean bucket. Add powder to water, rather than water to powder.',
        'Mix by hand or with an electric stirrer for 4–5 minutes until the paste is homogeneous and free from lumps.',
        'Let the mix stand for 2–3 minutes, then remix before use.',
        'The mixing guidance states use within 60–90 minutes of preparation. Confirm working time against the 1 hour pot life in the characteristics table.',
      ] },
      { id: 'installation', title: 'Application', ordered: true, steps: [
        'Apply with a steel trowel or wooden float to obtain optimum bonding.',
        'Keep each coat to a maximum thickness of 12 mm.',
        'For RCC ceilings, apply a polymeric bonding solution before plastering to improve adhesion and durability.',
      ] },
      { id: 'curing', title: 'Curing', steps: ['Water cure 2–3 times a day for a minimum of 7 days.'] },
    ],
    technicalNotes: [],
    reviewNotes: ['Confirm the marked values and working time with the technical team before application.'],
    packaging: {
      size: '40 kg', shelfLife: '6 months',
      storage: ['Shelf life is measured from the date of manufacture.', 'Store in a cool, dry place, free from moisture and water.', 'Keep bags slightly above ground level and well covered.'],
    },
  },
  'block-jointer': {
    purpose: 'Thin layer block jointing mortar',
    quickFacts: [
      { label: 'Pack size', value: '40 kg', note: 'Per bag' },
      { label: 'Joint thickness', value: '2–3 mm', note: 'Application layer' },
      { label: 'Pot life', value: '1–2 hours', note: 'Varies with climate' },
      { label: 'Shelf life', value: '6 months', note: 'From manufacture' },
    ],
    substrates: ['AAC blocks', 'Fly ash bricks'],
    benefits: [
      { feature: 'Uniform thin layer', advantage: 'Less material at site', benefit: 'Saves time, cost and handling' },
      { feature: 'Self curing', advantage: 'Water curing not required*', benefit: 'Saves labour, time and water' },
      { feature: 'Slow setting', advantage: 'Low initial heat of hydration', benefit: 'Minimizes cracks' },
      { feature: 'Better adhesion', advantage: 'Less waste and better joints', benefit: 'Higher construction efficiency' },
      { feature: 'Compressive strength', advantage: 'Better wall strength', benefit: 'Long term durability' },
    ],
    benefitNote: '* Confirm the curing method: the features state self curing, while the precaution instructions also describe spraying water and covering the wall to retain moisture.',
    specifications: [
      { title: 'Product characteristics', rows: [
        appearance,
        { label: 'Aggregate', value: 'Natural graded sand' },
        { label: 'Additives', value: 'Water soluble performance additives' },
        { label: 'Water demand', value: '25–30% by weight' },
        { label: 'Pot life', value: '1–2 hours, depending on climate conditions' },
        { label: 'Workability', value: 'Excellent' },
        { label: 'Hard dry', value: 'Approximately 24 hours' },
      ] },
      { title: 'Technical specifications', rows: [
        { label: 'Compressive strength at 28 days', value: '>5.0 N/mm', note: 'Unit as printed; confirm the strength unit.', confirm: true },
        { label: 'Maximum particle size', value: '1 mm' },
        { label: 'Workability', value: '170–180 mm with 28% water at 27°C' },
        { label: '“Slit content in sand”', value: '<1.0%', note: 'Parameter name as printed; confirm the intended test.', confirm: true },
        { label: 'Splitting tensile strength', value: '>0.32 N/mm square', note: 'ASTM method stated; confirm the exact test method and unit.', confirm: true },
      ] },
    ],
    guidance: [
      { id: 'preparation', title: 'Surface preparation', steps: [
        'Remove dirt and dust from the blocks with a wire brush, mopping or water jets.',
        'Wet the bricks or concrete blocks before application.',
        'On existing masonry, chisel away loose or old joint material. A hammer or grinder may be used to obtain a clean, smooth surface. Confirm the required removal depth with the technical team.',
      ] },
      { id: 'mixing', title: 'Mixing', steps: [
        'Water demand is stated as 25–30% by weight.',
        'Confirm the mixing sequence for the 40 kg bag with the technical team before preparing the material.',
      ] },
      { id: 'installation', title: 'Application', ordered: true, steps: [
        'Apply a 2–3 mm layer on the brick or block with a masonry trowel.',
        'Spread smoothly and avoid air bubbles in the mixture, which can lead to cracks.',
        'Wait approximately 30 minutes, or until the jointer begins to stiffen, before removing excess material from the sides or drips.',
      ] },
      { id: 'precautions', title: 'Precautions and curing', steps: [
        'The product contains eco friendly filler and additives.',
        'Confirm curing with the technical team: the precaution text describes spraying water on the wall and covering it with a plastic sheet, while the features state that water curing is not required.',
        'If the product enters the eyes, wash with clean water for 15 minutes and seek medical help if required.',
      ] },
    ],
    technicalNotes: [
      'The stated 3 mm joint is compared with conventional sand cement joints of 10–12 mm.',
    ],
    reviewNotes: [
      'Confirm the marked units, existing joint removal depth, mixing sequence and curing method with the technical team.',
    ],
    packaging: {
      size: '40 kg', shelfLife: '6 months',
      storage: ['Shelf life is measured from the date of manufacture.', 'Store in a cool, dry place, free from moisture and water.'],
    },
  },
};
