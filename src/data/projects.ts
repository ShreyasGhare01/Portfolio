// ─────────────────────────────────────────────────────────────
// Projects. Each one gets its own page at /projects/<slug>/.
//
// To add a project: copy a block, give it a unique `slug`,
// and pick a `category`. Add its slug to `homeProjects` (below) to show it on
// the home page. Put images in /public/projects/ and list
// them in `images` (optional).
//
// `tags` drive the dashed threads in the project web: any two
// projects that share a tag get connected.
// ─────────────────────────────────────────────────────────────

export type Category = 'college' | 'lab' | 'personal' | 'research';

export type Project = {
  slug: string;
  title: string;
  subtitle?: string; // optional second line under the title on the project page
  short: string; // short label used in the project web
  tags: string[]; // skills/themes; projects sharing a tag are linked in the web
  category: Category;
  dates: string;
  summary: string; // one or two sentences, shown on cards
  description: string[]; // paragraphs on the project page
  facts: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  // Optional step-by-step flow drawn as a diagram on the project page
  pipeline?: { title: string; steps: { label: string; detail?: string }[] };
  acknowledgment?: string; // shown at the end of the description
  // `wide: true` spans the full gallery width. Add `video` (an .mp4 path) to show
  // a silent looping clip, or `model` (a .glb path) for an interactive 3D viewer;
  // either way `src` is the poster image shown first. `ratio` sets a viewer's shape.
  // `tall: true` lets a portrait figure span two rows so the next two stack beside it.
  images?: {
    src: string;
    alt: string;
    caption?: string;
    wide?: boolean;
    tall?: boolean;
    width?: number;
    height?: number;
    video?: string;
    model?: string;
    ratio?: string;
  }[];
};

// `webLabel` is how the category reads inside its bubble in the project web
// (keep each line short so it fits).
export const categories: Record<Category, { name: string; blurb: string; webLabel: string[] }> = {
  college: {
    name: 'College',
    blurb: 'Projects completed at Purdue University as a Biomedical Engineering student, in courses and engineering clubs.',
    webLabel: ['COLLEGE'],
  },
  lab: {
    name: 'Undergraduate Research',
    blurb: 'Research in university laboratories as an undergraduate, including summer research at the University of Louisville.',
    webLabel: ['UNDERGRAD', 'RESEARCH'],
  },
  personal: {
    name: 'Personal',
    blurb: 'Projects built on my own time, outside of coursework and lab work.',
    webLabel: ['PERSONAL'],
  },
  research: {
    name: 'Earlier Research',
    blurb: 'Independent research from middle and high school, including state and national award-winning work.',
    webLabel: ['EARLIER', 'RESEARCH'],
  },
};

// Projects shown on the home page, in this exact order (use each project's slug).
export const homeProjects: string[] = [
  'arduino-matlab-ecg',
  'asme-competition-turret',
  'surgical-instrument-grabber',
  'cavopulmonary-assist-device',
  'pip-joint-implant',
  'aldose-reductase-brain-inflammation',
];

// Order of the tabs on the Projects page and the bubbles in the project web.
export const categoryOrder: Category[] = ['college', 'lab', 'personal', 'research'];

export const projects: Project[] = [
  // ── College ───────────────────────────────────────────────
  {
    slug: 'filament-cytotoxicity',
    title: 'PLA+ Cytotoxicity Experiment',
    subtitle: 'Is 3D-Printed PLA+ Safe for Cells? — ISO Cytotoxicity Test',
    short: 'Filament Cytotoxicity',
    tags: ['Cell Biology', 'Biomedical', '3D Printing'],
    category: 'college',
    dates: 'Fall 2026',
    summary:
      'A three-week cell culture and cytotoxicity project asking whether PLA+ printer filament harms living cells. Cells grown in PLA+ extract held 88% viability against the ISO 70% cutoff, but a failed positive control made the result preliminary.',
    description: [
      'Plastic that is safe to hold is not necessarily safe inside the body. Before any 3D-printed part could be considered for an implant or a device that touches tissue, something has to rule out the possibility that it leaches anything harmful into the cells around it. The standard first test is an in vitro cytotoxicity assay, which is faster and far cheaper than an animal study. For the design project in BME 32001, Purdue\'s Biomolecules and Biomaterials Laboratory, our three-person team ran one on PLA+, the toughened polylactic acid sold as ordinary 3D-printer filament. We expected it to fail. Plain PLA is generally biocompatible, but PLA+ has no standard formula, and the additives that give it better mechanical properties are exactly the kind of thing that could leach out.',
      'The first two weeks were about keeping cells alive, which turned out to be the harder half. We maintained a T-25 flask of NIH 3T3 mouse embryonic fibroblasts, a standard adherent cell line, checking them under a microscope each day and recording morphology, confluency and the color of the medium. Those three observations decide the day\'s work: feed the cells, split them, or leave them alone. We changed the medium when the cells were under 80% confluent and split them when they were over it, rinsing with PBS, detaching with trypsin, spinning the cells into a pellet at 200 × g, counting them on a hemocytometer, and reseeding at 500,000 cells.',
      'The culture itself produced the first real surprise. NIH 3T3 fibroblasts normally double in 20 to 26 hours. Our first measured split gave a doubling time of 166 hours, almost seven days, which is not a living culture growing slowly so much as a culture barely hanging on. By the final split we were at 39 hours, much closer to normal but still slow. The likely cause was us: cells left behind on the flask during trypsinization, or lost in the pellet during centrifugation, make the count at the end look far smaller than the cells actually managed to grow. Learning to get all the cells off the plastic turned out to be the real skill of those two weeks.',
      'For the test itself we followed ISO 10993-5 and 10993-12, the standards that govern cytotoxicity testing of medical devices. Rather than putting cells directly on plastic, the extract method soaks the material in culture medium and then feeds that conditioned medium to the cells, so anything that leaches out reaches them. We cut five 1 cm lengths of 1.75 mm filament into 1 mL of medium, giving 3 cm² of surface per mL, and incubated it. Polyethylene went in as the negative control, since it is known to be inert, and latex as the positive control, since its leachables reliably kill cells. On a 96-well plate we seeded 10,000 cells per well and laid out blanks, both controls, and the PLA+ extract at 100%, 75%, 50% and 25%, with a ring of PBS-filled wells around the edge to catch evaporation effects. Three wells per group went into the analysis, with a fourth row kept as a spare.',
      'After a day of exposure, we graded every well by eye against the ISO 0-to-4 scale, two of us scoring independently and without conferring. We then ran an MTT assay, which stains living cells purple in proportion to how metabolically active they are and turns the result into a number a plate reader can measure at 570 nm.',
      'The purple told the story before the numbers did. Every PLA+ column came out as purple as the untreated blanks, while the latex column sat clear. Quantitatively, the undiluted PLA+ extract held 88.2% of the blank\'s viability, and the diluted extracts came in at 87.5%, 91.2% and 105.4%, all comfortably above the 70% line that ISO draws between cytotoxic and not. Latex collapsed to 1.8%. A one-way ANOVA found real differences among the groups, F(6, 17) = 9.09, p = 0.00015, and Tukey\'s test placed all of them on latex: no PLA+ concentration differed from the blank (p ≥ 0.987), from polyethylene, or from the others. Our hypothesis was wrong, and the filament came out looking benign.',
      'The experiment passed eight of the nine ISO checks, and the one it failed is the reason we are calling this preliminary rather than a pass. The latex positive control was supposed to grade above 2 on the visual scale and graded only 1 to 2. The cells in those wells had rounded up and started to detach but had not yet lysed when we scored them, because the extract had been on the cells for 19 hours 51 minutes instead of the required 24 ± 2. By the time the MTT step ran, which itself went about three hours instead of two, those cells had finished dying, which is why the numbers show a convincing 1.8% while the grading does not. A positive control that does not visibly behave as a positive control undercuts the whole plate: it means the assay was not demonstrably able to detect toxicity at the moment we looked. The 100% extract also fell short of statistical significance against the 70% baseline, t(2) = 1.40, p = 0.148, because its three wells scattered across 111.7%, 85.9% and 66.9%; the dilutions, prepared in the wells themselves for lack of a sterile container, were a plausible source of that spread.',
      'Repeating it would mean holding the full 24-hour exposure, mixing dilutions in sterile tubes, and running more than three wells per group. Testing TPU and other filaments alongside PLA+ would also make the result more useful, since the question a designer actually asks is not whether one plastic is safe but which of the available ones is safest.',
    ],
    facts: [
      { label: 'Course', value: 'BME 32001, Biomolecules and Biomaterials Laboratory, Purdue University' },
      { label: 'Instructor', value: 'Dr. Michael Linnes' },
      { label: 'Team', value: 'Three-person team' },
      { label: 'My role', value: 'Set up and directed the report, wrote the results, discussion and conclusions, ran the statistical analysis' },
      { label: 'Standards', value: 'ISO 10993-5 (in vitro cytotoxicity) and ISO 10993-12 (sample preparation)' },
      { label: 'Techniques', value: 'Aseptic cell culture, passaging and counting, extract preparation, 96-well plating, blinded ISO grading, MTT assay, ANOVA with Tukey HSD' },
      { label: 'Result', value: 'PLA+ extract at 88.2% viability vs the 70% ISO cutoff; latex control at 1.8%; preliminary pending a repeat at full exposure time' },
    ],
    pipeline: {
      title: 'Three weeks, from flask to verdict',
      steps: [
        { label: 'Culture', detail: 'Maintain NIH 3T3 fibroblasts in a T-25 flask' },
        { label: 'Observe daily', detail: 'Morphology, confluency, medium color' },
        { label: 'Split', detail: 'Trypsinize, count, reseed at 500,000 cells' },
        { label: 'Extract', detail: 'Soak PLA+ filament at 3 cm²/mL' },
        { label: 'Seed plate', detail: '10,000 cells per well, controls and four dilutions' },
        { label: 'Expose', detail: 'Replace medium with extract, incubate' },
        { label: 'Grade', detail: 'Two blinded scorers on the ISO 0–4 scale' },
        { label: 'MTT assay', detail: 'Read at 570 nm, compute viability' },
      ],
    },
    images: [
      {
        src: '/projects/filament-cytotoxicity/mtt-plate.webp',
        width: 1500,
        height: 1057,
        tall: true,
        alt: 'A 96-well plate after the MTT assay, with most test wells purple and one column colorless',
        caption:
          'The plate after MTT. Purple means living, metabolically active cells. Columns 2 and 3 are the blank and polyethylene controls, columns 5 to 8 the PLA+ dilutions, and all of them are purple. Column 4, the latex positive control, is clear.',
      },
      {
        src: '/projects/filament-cytotoxicity/fibroblasts.webp',
        width: 1200,
        height: 900,
        alt: 'Phase contrast micrograph of spindle-shaped fibroblasts growing as a dense monolayer',
        caption:
          'NIH 3T3 fibroblasts during the culture phase, spindle-shaped and nearly confluent. Reaching this state reliably, rather than the test itself, was the hard part of the first two weeks.',
      },
      {
        src: '/projects/filament-cytotoxicity/plate-layout.webp',
        width: 961,
        height: 556,
        alt: 'Diagram of a 96-well plate with colored wells marking blanks, controls and four extract concentrations',
        caption:
          'The plate map. Each group occupies one column across rows B to E: blanks (BL), polyethylene (PE), latex (LX), the four PLA+ dilutions, and a medium-only column. Black wells held PBS to guard the edges against evaporation.',
      },
      {
        src: '/projects/filament-cytotoxicity/cell-viability.webp',
        width: 1700,
        height: 862,
        alt: 'Bar chart of cell viability by group with a dotted line marking the 70 percent ISO cutoff',
        caption:
          'Viability by group, as a percentage of the blank. The dotted line is the ISO 70% cutoff. Every PLA+ concentration clears it; latex sits at 1.8%. The wide error bars on polyethylene and the 100% extract come from only three wells per group.',
        wide: true,
      },
      {
        src: '/projects/filament-cytotoxicity/iso-checks.webp',
        width: 1300,
        height: 1132,
        alt: 'Table of nine ISO validity checks with their requirements and outcomes, eight marked pass and one marked fail',
        caption:
          'The ISO validity checks. Eight passed. The ninth, requiring the latex control to grade above 2 by eye, failed because the exposure ran four hours short, which is what keeps this result preliminary.',
      },
    ],
  },
  {
    slug: 'emgfp-gene-swap',
    title: 'Swapping GFP for emGFP: Cloning a Brighter Fluorescent Protein',
    short: 'emGFP Cloning',
    tags: ['Cell Biology', 'Biomedical'],
    category: 'college',
    dates: 'Fall 2026',
    summary:
      'A semester-long cloning project: cut the GFP gene out of a plasmid, replace it with the brighter emGFP gene, grow the engineered bacteria, and purify the protein they make. The final protein came out at the expected 31 kDa and 272 µg/mL.',
    description: [
      'Green fluorescent protein, first isolated from the jellyfish Aequorea victoria, is the marker biologists reach for when they want to see where a gene or protein ends up in a living cell. Engineered versions improve on the original, and emerald GFP (emGFP) is brighter and more photostable than the common enhanced variant. The question driving this semester-long project in BME 32001, Purdue\'s Biomolecules and Biomaterials Laboratory, was whether our three-person team could swap the ordinary GFP gene in a pRSET plasmid for the emGFP gene, get bacteria to express it, and then pull that protein back out pure enough to measure.',
      'Each week\'s lab built on the last, so a mistake early on would have followed us to the end. We started by isolating pRSET plasmid DNA carrying the original GFP gene from DH5-alpha E. coli with a miniprep kit. The NanoDrop read 233.7 ng/µL at absorbance ratios of 1.88 (260/280) and 2.10 (260/230), both inside the accepted windows, so the sample was clean enough to cut. Restriction enzymes XbaI and HindIII then cut the plasmid at two specific sites, releasing the GFP sequence and leaving the 2.9 kb pRSET backbone we wanted to keep.',
      'Gel electrophoresis separated the two pieces by size, and the gel told us exactly what had happened. The double-digest lane showed the pRSET backbone as a dark band at 2.9 kb with the released GFP sequence as a faint band at 0.7 kb below it, which meant the cut had worked. The lane with XbaI alone, though, came out uncut, so that enzyme most likely never made it into the tube. A faint band above the backbone showed a little plasmid had escaped cutting too, probably because we had added 12 µL of DNA to the positive control instead of the called-for 10 µL. The backbone band was still clean, so we cut it out of the gel and kept going.',
      'Meanwhile PCR amplified the emGFP gene from a separate DNA sample, with a negative control containing water in place of template to catch contamination. T4 DNA ligase joined the amplified emGFP insert to the recovered pRSET backbone, and we transformed the new plasmid into BL21(DE3) E. coli with a 30-second heat shock at 42 °C and plated the cells on ampicillin agar, which only lets cells carrying the plasmid survive. The result was clean: 96 colonies on the plate that received the insert and zero on the negative control, a transformation efficiency of 2.8 × 10⁴ cfu/µg and good evidence that nothing had contaminated the negative sample.',
      'The last step was getting the protein back. The engineered emGFP carries a tag of six histidines, which sticks to nickel ions in a purification column while everything else washes past. We lysed the cells, ran the lysate through the column, and eluted the protein. SDS-PAGE put the purified sample in a single clear band between the 25 and 37 kDa markers, about 31 kDa, matching the calculated weight of emGFP plus its tag. The lanes read like a record of the purification itself: the cell lysate was a ladder of dozens of bands, the flowthrough and first wash still carried plenty, the second wash was empty, and the elution held one band.',
      'The surprise came in the final measurement. A BCA assay estimates protein concentration from a color change, and our undiluted sample came out the wrong color. The cause was not the green protein but the elution buffer: it contains 250 mM imidazole to knock the protein off the nickel, and the assay tolerates only 50 mM. A 10% dilution brought the imidazole under that ceiling, and against a nine-point albumin standard curve the diluted sample gave 27.2 µg/mL, so 272 µg/mL in the original pellet. A second, smaller lesson came from pipetting: we loaded the plate one row at a time, and duplicate wells that should have been identical sat visibly different in color because of the delay. A multichannel pipette would have started them together.',
      'An earlier version of the protocol paired EcoRI with HindIII, which turned out not to work because the two cut overlapping regions of the sequence; XbaI replaced it. If I ran this again, I would verify the insert by sequencing rather than inferring it from band sizes, and measure the purified protein\'s fluorescence directly to confirm that what came off the column still works as a marker and not just as a band on a gel.',
    ],
    facts: [
      { label: 'Course', value: 'BME 32001, Biomolecules and Biomaterials Laboratory, Purdue University' },
      { label: 'Instructor', value: 'Dr. Michael Linnes' },
      { label: 'Team', value: 'Three-person team' },
      { label: 'My role', value: 'Directed pipetting and dilution calculations in lab, built the process flowchart, organized the lab notebook and report, wrote methods and conclusions' },
      { label: 'Techniques', value: 'Plasmid miniprep, UV spectrophotometry, restriction digestion, gel electrophoresis, PCR, ligation, bacterial transformation, affinity chromatography, SDS-PAGE, BCA assay' },
      { label: 'Results', value: 'Plasmid at 233.7 ng/µL; transformation efficiency 2.8 × 10⁴ cfu/µg; emGFP at about 31 kDa and 272 µg/mL' },
    ],
    pipeline: {
      title: 'From plasmid to purified protein',
      steps: [
        { label: 'Isolate plasmid', detail: 'Miniprep from DH5-alpha E. coli' },
        { label: 'Cut out GFP', detail: 'XbaI and HindIII digest' },
        { label: 'Separate and recover', detail: 'Gel electrophoresis, excise 2.9 kb band' },
        { label: 'Amplify emGFP', detail: 'PCR, 30 cycles' },
        { label: 'Ligate', detail: 'T4 ligase joins insert and backbone' },
        { label: 'Transform', detail: 'Heat shock into BL21(DE3), plate on ampicillin' },
        { label: 'Purify', detail: 'Lyse cells, His-tag column' },
        { label: 'Measure', detail: 'SDS-PAGE for size, BCA for concentration' },
      ],
    },
    images: [
      {
        src: '/projects/emgfp-cloning/agarose-gel.webp',
        width: 890,
        height: 500,
        alt: 'Agarose gel scan showing DNA bands in five sample lanes beside a molecular weight ladder',
        caption:
          'The agarose gel after digestion. In the double-digest lane (third from left) the dark band is the 2.9 kb pRSET backbone we kept, with the released 0.7 kb GFP sequence faint below it. The ladder in the center lane gives the sizes.',
        wide: true,
      },
      {
        src: '/projects/emgfp-cloning/transformation-plates.webp',
        width: 1000,
        height: 1673,
        tall: true,
        alt: 'Two ampicillin agar plates, the upper one clear and the lower one dotted with small colonies',
        caption:
          'Transformation result after 24 hours. The negative control (top) grew nothing, while the plate given the emGFP insert (bottom) grew 96 colonies, an efficiency of 2.8 × 10⁴ cfu/µg.',
      },
      {
        src: '/projects/emgfp-cloning/sds-page.webp',
        width: 808,
        height: 532,
        alt: 'Stained SDS-PAGE gel with a protein ladder beside lanes containing many bands and one lane with a single band',
        caption:
          'SDS-PAGE of each purification stage. The ladder is at left; the single band in the elution lane sits between the 25 and 37 kDa markers, about the 31 kDa expected for emGFP with its tag. The crowded lanes are the cell lysate and early washes.',
      },
      {
        src: '/projects/emgfp-cloning/bca-standard-curve.webp',
        width: 1161,
        height: 689,
        alt: 'Scatter plot of absorbance against albumin concentration with a fitted quadratic curve',
        caption:
          'The BCA standard curve built from nine albumin standards (R² = 0.999). Reading the diluted sample against this fit gave 27.2 µg/mL, or 272 µg/mL before dilution.',
      },
    ],
  },
  {
    slug: 'arduino-matlab-ecg',
    title: 'Functioning ECG with an Arduino-MATLAB System',
    short: 'ECG System',
    tags: ['Electronics', 'Biomedical', 'Programming'],
    category: 'college',
    dates: 'Spring 2026',
    summary:
      'A three-lead ECG built from scratch: amplifiers and filters that turn millivolt heart signals into a clean waveform, plus an Arduino and MATLAB that detect heartbeats and classify heart rate.',
    description: [
      'For the final design project in Bioinstrumentation and Circuit Theory Lab, my partner and I designed and built an electrocardiogram circuit that converts the heart\'s millivolt-level electrical activity into a readable ECG. We recorded a Lead II ECG from a human subject using limb electrodes connected to the breadboard through an audio jack.',
      'The signal chain starts with an instrumentation amplifier (gain of 95, under a design limit of 100) followed by a non-inverting amplifier (gain of about 10), for a total gain near 1,000 that brings the signal close to 1 V. A second-order 60 Hz notch filter removes power-line interference. A cascaded second-order high-pass and low-pass filter forms a 0.5 to 150 Hz bandpass matched to the frequency content of cardiac signals. We selected component values from lab stock, simulated every stage in LTspice, and verified each one with the oscilloscope\'s frequency response analysis before connecting them.',
      'Testing guided the final design. The first notch filter centered too far from 60 Hz, so we raised its feedback resistor from 1.5 kΩ to 2 kΩ, which moved the notch to 60.3 Hz (0.5% error). The measured bandpass cutoffs of 0.45 Hz and 172 Hz both fell within published ranges for ECG instrumentation. The integrated circuit displayed a clear waveform with distinct P, QRS, and T features.',
      'As an extension, we added a DC offset stage (an inverting summing amplifier followed by an inverting amplifier) that shifts the signal up 0.8 V so it stays within the Arduino\'s 0 to 5 V input range. A MATLAB script sampled the Arduino at 500 Hz, detected R-peaks using a voltage threshold with a minimum spacing between beats to avoid double counting, calculated heart rate from the R-R intervals, and classified it as bradycardic, normal, or tachycardic. In one 10-second recording it found an average R-R interval of 0.627 s, a heart rate of 95.7 BPM, classified as normal.',
      'Next steps would be moving the circuit from a breadboard to a printed circuit board with an enclosure, and using tighter-tolerance components and shorter connections to reduce error further.',
    ],
    facts: [
      { label: 'Course', value: 'BME 23101, Bioinstrumentation & Circuit Theory Lab, Purdue' },
      { label: 'Team', value: 'Two-person team' },
      { label: 'Tools', value: 'LTspice, Arduino Uno R4 WiFi, MATLAB, oscilloscope frequency response analysis' },
      { label: 'Results', value: 'Notch at 60.3 Hz; passband 0.45 to 172 Hz; heart rate detected at 95.7 BPM' },
    ],
    pipeline: {
      title: 'Signal chain',
      steps: [
        { label: 'Electrodes', detail: 'Lead II, limb leads' },
        { label: 'Instrumentation amp', detail: 'Gain 95' },
        { label: 'Non-inverting amp', detail: 'Gain 10' },
        { label: 'Notch filter', detail: 'Removes 60 Hz' },
        { label: 'Bandpass filter', detail: '0.5 to 150 Hz' },
        { label: 'DC offset', detail: '+0.8 V' },
        { label: 'Arduino', detail: 'Samples at 500 Hz' },
        { label: 'MATLAB', detail: 'Beats and heart rate' },
      ],
    },
    images: [
      {
        src: '/projects/arduino-matlab-ecg/full-circuit.webp',
        width: 1800,
        height: 839,
        alt: 'Breadboard ECG circuit with op-amp stages, connected to an Arduino Uno R4 WiFi and electrode leads',
        caption: 'The fully integrated circuit. Electrode leads enter through the audio jack on the left, pass through the amplifier and filter stages, and feed the Arduino on the right.',
        wide: true,
      },
      {
        src: '/projects/arduino-matlab-ecg/ecg-trace.webp',
        width: 899,
        height: 563,
        alt: 'Oscilloscope trace of a human ECG with the P, Q, R, S, and T points labeled',
        caption: 'ECG recorded from a human subject on the oscilloscope, with the P wave, QRS complex, and T wave labeled.',
      },
      {
        src: '/projects/arduino-matlab-ecg/notch-filter-response.webp',
        width: 1170,
        height: 705,
        alt: 'Plot of gain versus frequency showing a sharp dip at 60 Hz',
        caption: 'Measured frequency response of the notch filter, cutting power-line noise at 60 Hz while passing the rest of the band.',
      },
      {
        src: '/projects/arduino-matlab-ecg/heartbeat-detection.webp',
        width: 873,
        height: 583,
        alt: 'MATLAB plot of a 10-second ECG with detected heartbeats marked above a 1.4 V threshold',
        caption: 'MATLAB heartbeat detection on the Arduino\'s samples. Each marker is a detected R-peak above the 1.4 V threshold, giving a heart rate of 95.7 BPM.',
        wide: true,
      },
    ],
  },
  {
    slug: 'asme-competition-turret',
    title: 'Foam Ball Launching Turret: ASME Small Projects',
    short: 'ASME Turret',
    tags: ['Robotics', 'Electronics', 'CAD', '3D Printing'],
    category: 'college',
    dates: 'Spring 2026',
    summary:
      'A team-built turret for an ASME competition: dual flywheels launch foam golf balls at cup-stack targets, a spiral hopper feeds ammunition, and a motor-driven geared turntable aims the whole launcher.',
    description: [
      'As part of the Small Projects subteam of Purdue\'s chapter of the American Society of Mechanical Engineers (ASME), my team designed and built a turret to launch foam golf balls at targets. The competition has three rounds. The accuracy round sets 10 cup-stack targets between 5 and 20 feet away and 3 to 8 feet high, with 20 balls to hit them. The time-attack round gives 3 minutes and unlimited balls, and the turret has to pivot between targets because hitting the same one twice in a row scores nothing. The range round is three attempts to launch a single ball as far as possible. The turret had to stay under 3 feet tall, keep launch speed under 45 m/s, and be operable with one hand.',
      'We chose a dual-flywheel launcher for stable, repeatable shots. Two spinning wheels grip each ball and fire it through a 1.75-inch PVC barrel. Balls drop from a funnel hopper into the firing chamber, and a spiral hopper above it stores ammunition for the timed round while feeding balls one at a time so they don\'t jam.',
      'To aim, the whole launcher sits on a lazy susan bearing. A motor turns it through a 3D-printed gear, giving the turret 180 degrees of rotation, and the design adds about 30 degrees of tilt for adjusting launch angle. Holding power to the motor locks the turret in place between shots. We modeled the complete turret in Fusion 360. After presenting our preliminary design review, we built and tested the rotating base: the 3D-printed tower spins on its geared turntable, driven by the motor and controlled from a handheld radio controller.',
      'My main role was the electronics: I wired the control circuit and programmed the Arduino that drives the turret\'s motor. I also helped design parts in CAD and 3D print the turret\'s components.',
    ],
    facts: [
      { label: 'Organization', value: 'ASME at Purdue, Small Projects subteam' },
      { label: 'Team', value: 'Team project' },
      { label: 'My role', value: 'Electronics and Arduino programming; helped design the CAD and 3D print components' },
      { label: 'Constraints', value: 'Under 3 ft tall, launch speed under 45 m/s, one-handed operation' },
      { label: 'Tools', value: 'Fusion 360, Arduino, 3D printing' },
      { label: 'Key parts', value: 'Dual flywheels, 1.75 in PVC barrel, spiral hopper, lazy susan bearing, 3D-printed gear and funnel' },
    ],
    pipeline: {
      title: 'How the turret works',
      steps: [
        { label: 'Spiral hopper', detail: 'Stores ammo, prevents jams' },
        { label: 'Funnel', detail: 'Drops balls into the chamber' },
        { label: 'Dual flywheels', detail: 'Grip and launch each ball' },
        { label: 'PVC barrel', detail: '1.75 in, guides the shot' },
        { label: 'Turntable', detail: 'Lazy susan bearing base' },
        { label: 'Geared motor', detail: '3D-printed drive gear' },
        { label: 'Aim', detail: '180° rotation, ~30° tilt' },
        { label: 'Lock', detail: 'Motor holds position' },
      ],
    },
    images: [
      {
        src: '/projects/asme-turret/turret-assembly-poster.webp',
        model: '/projects/asme-turret/turret-assembly.glb',
        ratio: '16 / 10',
        alt: 'Interactive 3D model of the full turret assembly in Fusion 360',
        caption: 'Interactive model of the full turret assembly. Drag to rotate and scroll to zoom. From the bottom up: the turntable base, the motor tower, the barrel holder with its flywheels, and the curved feed tube that brings balls down to the barrel. Simplified for the web from the Fusion 360 model.',
        wide: true,
      },
      {
        src: '/projects/asme-turret/turret-rotation-poster.webp',
        video: '/projects/asme-turret/turret-rotation.mp4',
        width: 480,
        height: 848,
        alt: 'Video of the 3D-printed turret rotating on its geared turntable base, controlled with a handheld radio controller',
        caption: 'Rotation test of the built turret base. The 3D-printed tower spins on its geared turntable, driven by the Arduino-controlled motor and steered from a handheld radio controller.',
      },
      {
        src: '/projects/asme-turret/turret-holder-poster.webp',
        model: '/projects/asme-turret/turret-holder.glb',
        ratio: '1 / 1',
        alt: 'Interactive 3D model of the turret holder head',
        caption: 'The turret holder head, which cradles the launcher barrel at the top of the turret. Drag to rotate.',
      },
      {
        src: '/projects/asme-turret/feed-mechanism-sketch.webp',
        width: 1800,
        height: 963,
        alt: 'Sketch of a funnel dropping a ball against a backboard onto a track lined with pairs of spinning wheels',
        caption: 'Early launcher concept. A funnel drops each ball against a backboard, then pairs of spinning wheels accelerate it down a track. The final design narrowed this to a single pair of flywheels.',
        wide: true,
      },
      {
        src: '/projects/asme-turret/spiral-hopper-sketch.webp',
        width: 654,
        height: 902,
        alt: 'Sketch of a spiral ramp wrapped around a central column, with balls rolling down to an outlet at the bottom',
        caption: 'Spiral hopper concept. Balls roll down a ramp wrapped around a central column and leave one at a time, storing ammunition for the timed round without jamming.',
      },
      {
        src: '/projects/asme-turret/turntable-base-sketch.webp',
        width: 1400,
        height: 632,
        alt: 'Sketch of a square base plate with a circular turntable and a mounting platform held by two brackets',
        caption: 'Base and aiming concept: a turntable bearing set into the base plate, with brackets holding the launcher platform so it can tilt.',
      },
    ],
  },
  {
    slug: 'pip-joint-implant',
    title: 'PIP Finger Joint Implant: CAD Proof of Concept',
    short: 'PIP Joint Implant',
    tags: ['CAD', 'Biomedical', 'Design'],
    category: 'college',
    dates: 'Fall 2025',
    summary:
      'A team-designed, 3D-printable ball-and-socket implant for the finger\'s PIP joint, sized from hand anatomy, compression tested in PLA and TPU, and checked with finite element analysis up to 50 N.',
    description: [
      'Osteoarthritis is the most common form of arthritis and frequently affects the proximal interphalangeal (PIP) joint in the middle of the finger. Once the cartilage wears away, bone grinds on bone, and severe cases need a joint replacement that costs around $22,000. Current implants, most often silicone, can loosen, crack, or wear out over time, which can mean another surgery. Working in a team for BME 21401, Purdue\'s Biomechanical Analysis Laboratory, we set out to design a proof-of-concept PIP implant that could be 3D printed and customized to a patient.',
      'I drew the anatomical sketches that grounded the design, mapping the phalanges and joints of the hand, the joint capsule and articular cartilage, and an early ball-and-socket concept. I then modeled the implant in CAD as two parts. The upper piece attaches to the middle phalanx and ends in a 5.5 mm radius ball. It stands 13 mm tall, under the average 16.1 mm length of that bone, and is 13 mm wide to match the bone\'s base. The lower piece attaches to the proximal phalanx and holds the socket, at 17 mm tall against an average bone length of 20.7 mm. Each part has a 1 mm radius hole for a surgical screw to fix it to the bone.',
      'We compared PLA, TPU, aluminum, titanium, and ABS, and chose PLA and TPU for their low cost and printability. We compression tested five printed cylinders of each on an Instron universal testing machine. PLA was far stiffer, with a Young\'s modulus of 1.31 ± 0.08 GPa against 20.4 ± 1.4 MPa for TPU, a difference confirmed by a two-sample t-test (p = 4.4 × 10⁻⁶) that I ran. Two TPU samples sheared rather than compressing evenly and were excluded as outliers. In finite element analysis of the implant geometry, typical finger loads fall between 2 and 35 N. At 50 N the design held a minimum safety factor of 1.41 with under 0.1 mm of displacement, and stress concentrated around the screw hole.',
      'The results showed that printed PLA is strong enough for prototype-level loads but much less stiff than bone (1.3 GPa against 10 to 30 GPa), so it suits a proof of concept rather than a final implant, while the more flexible TPU is a better match for cartilage-like regions. A ball-and-socket joint also allows more motion than a real PIP joint, which works like a hinge. Next steps would be a hinge-based geometry, a reinforced screw hole with larger fillets, fatigue and multi-axial load testing, medical-grade materials, and patient-specific designs built from medical imaging.',
    ],
    facts: [
      { label: 'Course', value: 'BME 21401, Biomechanical Analysis Laboratory, Purdue University' },
      { label: 'Team', value: 'Four-person team' },
      { label: 'My role', value: 'Anatomical sketches, CAD modeling and engineering drawings, statistical analysis, methods write-up' },
      { label: 'Tools', value: 'CAD and FEA, Instron universal testing machine, Excel' },
      { label: 'Results', value: 'Safety factor of 1.41 at 50 N; PLA modulus 1.31 GPa vs TPU 20.4 MPa (p < 0.001)' },
    ],
    pipeline: {
      title: 'Design process',
      steps: [
        { label: 'Clinical need', detail: 'PIP osteoarthritis, implant failure' },
        { label: 'Anatomical sketches', detail: 'Phalanx sizes, joint structure' },
        { label: 'CAD model', detail: 'Two-part ball and socket' },
        { label: 'Engineering drawings', detail: 'Dimensioned in mm' },
        { label: 'Material selection', detail: 'PLA and TPU from five candidates' },
        { label: 'Compression testing', detail: 'Five samples per material' },
        { label: 'Statistics', detail: 'Two-sample t-test' },
        { label: 'FEA', detail: 'Loads of 20, 30, and 50 N' },
      ],
    },
    images: [
      {
        src: '/projects/pip-joint/anatomical-sketches.webp',
        width: 756,
        height: 599,
        alt: 'Pencil sketches on graph paper of hand bones with labeled joints and phalanx lengths, a finger joint capsule, and a ball-and-socket concept',
        caption: 'My anatomical sketches: the bones and joints of the hand with the average phalanx lengths used to size the implant, the joint capsule and articular cartilage, and the first ball-and-socket concept.',
      },
      {
        src: '/projects/pip-joint/cad-assembly.webp',
        width: 756,
        height: 538,
        alt: 'CAD renders of the ball component, the socket component, and the assembled implant',
        caption: 'The CAD model: the ball component (left) attaches to the middle phalanx, the socket component (center) to the proximal phalanx, and together they form the assembled joint (right).',
      },
      {
        src: '/projects/pip-joint/engineering-drawing.webp',
        width: 1144,
        height: 811,
        alt: 'Dimensioned engineering drawing of the ball component with front, side, top, and isometric views',
        caption: 'Engineering drawing of the ball component, with all dimensions in millimeters.',
        wide: true,
      },
      {
        src: '/projects/pip-joint/compression-curves.webp',
        width: 1800,
        height: 528,
        alt: 'Two stress-strain charts from compression testing five PLA samples and five TPU samples',
        caption: 'Compression testing of five printed cylinders per material. PLA (left) behaved consistently. In the TPU tests (right), the two curves that rise early came from samples that sheared rather than compressing evenly, and they were excluded as outliers.',
        wide: true,
      },
      {
        src: '/projects/pip-joint/fea-50n.webp',
        width: 756,
        height: 429,
        alt: 'Three finite element analysis renders of the ball component under a downward load, colored by safety factor, stress, and displacement',
        caption: 'Finite element analysis of the ball component under 50 N, above the 2 to 35 N a finger joint typically sees. Left to right: safety factor, von Mises stress, and displacement. The minimum safety factor stayed at 1.41, with stress concentrated around the screw hole.',
        wide: true,
      },
    ],
  },
  {
    slug: 'epics-speedway-wind-tunnel',
    title: 'Purdue EPICS: SPEEDWAY Wind Tunnel',
    short: 'Wind Tunnel',
    tags: ['CAD', '3D Printing', 'Design'],
    category: 'college',
    dates: 'Fall 2024 – Spring 2025',
    summary:
      'A working wind tunnel designed and built for the Indianapolis Speed Museum to support STEM education outreach.',
    description: [
      "As part of Purdue's EPICS (Engineering Projects in Community Service) program, designed and assembled a fully functional wind tunnel for the Indianapolis Speed Museum to support STEM education outreach.",
      'Used Fusion 360 for CAD modeling, 3D printing for component fabrication, and hands-on prototyping for assembly. The project emphasized teamwork, engineering communication, and iterative design while delivering a real-world educational exhibit.',
    ],
    facts: [
      { label: 'Institution', value: 'Purdue University, EPICS Program' },
      { label: 'Partner', value: 'Indianapolis Speed Museum' },
      { label: 'Tools', value: 'Fusion 360, 3D printing, prototyping' },
    ],
  },

  {
    slug: 'python-hand-histogram',
    title: 'Histogram Hand: Finger Motion and Piano Notes in Python',
    short: 'Histogram Hand',
    tags: ['Programming', 'Biomedical'],
    category: 'college',
    dates: 'Fall 2024',
    summary:
      'A Python program that models a human hand as a live histogram, one bar per finger, and plays a piano note when a finger presses past its natural reach. Built with Tkinter, Matplotlib, and an embedded tutorial video.',
    description: [
      'The human hand coordinates dozens of muscles and tendons to make movements that feel effortless, like pressing a piano key or fretting a guitar string. That system is what draws me to prosthetics, and this individual project for ENGR 133 at Purdue was a first step toward modeling it in code. As a guitar player, I noticed that each note comes from one finger segment extending while the rest of the hand holds position. I built a program around that idea, using a piano because its one-finger-per-key layout maps cleanly onto a hand.',
      'The program represents the hand as a histogram where each bar is a finger and its height is how many segments are extended. The user types a string of letters: a, s, d, f, and g stand for the thumb through the pinky, and each repeat extends the next segment, up to two for the thumb and three for the other fingers. The letters q, w, e, and r add a gap between neighboring fingers, so the user can spread the hand apart. Pressing Generate draws the hand as a Matplotlib bar chart.',
      'Extending a finger past its real number of segments counts as pressing a key. In a five-finger piano position, the thumb plays C, the index finger D, the middle finger E, the ring finger F, and the pinky G, and the window reports which note was played. Input validation handles empty strings and invalid characters with a clear message instead of crashing.',
      'Because the input scheme takes a moment to learn, I built a Tkinter interface that opens with a 36-second tutorial video embedded using the tkvideo library, which I taught myself for this project, before moving to the input screen. The code is organized into separate functions for counting segments, laying out the bars, plotting, and mapping notes, each documented with a flowchart. It came with a user manual and test cases, including one that draws the rock-and-roll hand sign.',
    ],
    facts: [
      { label: 'Course', value: 'ENGR 133, Purdue University (individual project)' },
      { label: 'Tools', value: 'Python, Tkinter, Matplotlib, tkvideo' },
      { label: 'Features', value: 'Segment and gap input, note detection (C to G), input validation, tutorial video' },
    ],
    pipeline: {
      title: 'How the program works',
      steps: [
        { label: 'Tutorial video', detail: 'Embedded with tkvideo' },
        { label: 'Letter input', detail: 'asdfg segments, qwer gaps' },
        { label: 'Validation', detail: 'Flags invalid or empty input' },
        { label: 'Segment count', detail: 'Caps each finger at its limit' },
        { label: 'Bar layout', detail: 'Heights plus finger gaps' },
        { label: 'Histogram', detail: 'Drawn with Matplotlib' },
        { label: 'Note detection', detail: 'Overextended finger plays C to G' },
        { label: 'Feedback', detail: 'Note or error message' },
      ],
    },
    images: [
      {
        src: '/projects/hand-histogram/title-screen.webp',
        width: 1172,
        height: 520,
        alt: 'Title card reading Histogram Hand Python with an outline of a hand making a peace sign',
        caption: 'Title card from the tutorial video that plays when the program opens.',
        wide: true,
      },
      {
        src: '/projects/hand-histogram/input-key.webp',
        width: 1800,
        height: 517,
        alt: 'Two hand diagrams: one mapping letters a, s, d, f, g to finger segments, the other mapping q, w, e, r to the gaps between fingers',
        caption: 'The input key. Each of a, s, d, f, and g extends one segment of a finger; q, w, e, and r open a gap between two fingers.',
        wide: true,
      },
      {
        src: '/projects/hand-histogram/histogram-output.webp',
        width: 584,
        height: 457,
        alt: 'Bar chart with five bars of heights 2, 3, 1, 1, 1 representing the fingers of a hand',
        caption: 'Histogram output. Each bar is a finger; here the thumb and index finger are fully extended.',
      },
      {
        src: '/projects/hand-histogram/rock-sign-histogram.webp',
        width: 841,
        height: 642,
        alt: 'Bar chart with bars of heights 1, 3, 1, 1, 3 resembling the rock-and-roll hand sign',
        caption: 'One of the test cases: the input "asssdfggg" draws the rock-and-roll hand sign.',
      },
      {
        src: '/projects/hand-histogram/note-detected.webp',
        width: 894,
        height: 412,
        alt: 'Program window with the input asadafg and the message The note that is played: C',
        caption: 'Typing "a" three times overextends the two-segment thumb, so the program reports that C was played.',
        wide: true,
      },
    ],
  },
  // ── Undergraduate research ────────────────────────────────
  {
    slug: 'surgical-instrument-grabber',
    title: 'Surgical Instrument Grabber: Robotic Arm Pick-Up System',
    short: 'Instrument Grabber',
    tags: ['Robotics', 'Biomedical', 'Programming'],
    category: 'lab',
    dates: 'Summer 2026',
    summary:
      'Summer research in the HeaRT Lab at the University of Louisville on a robotic arm that picks up surgical instruments: machine learning identifies each instrument, then a custom lead screw mechanism and vacuum tool grab it and unlatch its casing.',
    description: [
      'Over the summer of 2026, I worked as an undergraduate researcher in Dr. Yash Chitalia\'s HeaRT Laboratory at the University of Louisville, which develops robotic systems for medicine.',
      'I worked on a robotic arm that picks up a variety of surgical instruments. I developed the module that identifies each instrument using a machine learning model. Once an instrument is identified, a lead screw motor mechanism I designed picks it up and unlatches its device casing. I also engineered a custom vacuum pickup tool so the arm could grab instruments of different shapes precisely and securely.',
    ],
    facts: [
      { label: 'Lab', value: 'HeaRT Laboratory, Dr. Yash Chitalia' },
      { label: 'Institution', value: 'University of Louisville, Shumaker Research Building' },
      { label: 'Focus', value: 'Robotic arm instrument pick-up: machine learning identification, lead screw mechanism, vacuum pickup tool' },
    ],
    links: [{ label: 'Visit the HeaRT Lab', href: 'https://www.heart-lab.io/' }],
  },
  {
    slug: 'cavopulmonary-assist-device',
    title: 'Cavopulmonary Assist Device for Fontan Failure',
    short: 'Fontan Assist Device',
    tags: ['Biomedical', 'Design'],
    category: 'lab',
    dates: 'Summer 2026',
    summary:
      'Summer research assisting the Biomedical Devices Lab at the University of Louisville on a blood pump for single-ventricle patients, including impeller testing and in-vitro hemolysis tests.',
    description: [
      'Summer 2026 research in Dr. Guruprasad Giridharan\'s Biomedical Devices Laboratory at the University of Louisville, shadowing and assisting the lab team on an ongoing device project.',
      'Patients born with a single functioning ventricle are treated with the Fontan procedure, which routes blood from the body directly to the lungs without a pumping chamber. Over time this circulation can fail. The lab is developing a novel, non-obstructive cavopulmonary assist device (CPAD) that adds pumping power to that pathway, aiming to reverse the "Fontan paradox."',
      'The team designed and tested multiple novel impeller configurations to optimize the device\'s performance, and ran hemolysis comparisons against clinically approved blood pumps to evaluate how gently each design treats red blood cells, a key measure of biocompatibility and safety.',
      'Hemolysis testing measures how much a blood pump damages red blood cells as it runs. We built a mock circulatory loop, primed it with saline, then filled it with blood warmed to 37 °C and ran the pump at a constant speed for four and a half hours, drawing samples every 45 minutes. For each sample, we tracked hematocrit, hemoglobin, activated clotting time, and plasma-free hemoglobin, monitored pressures across the device, and calculated the normalized and modified indices of hemolysis (NIH and MIH), the standard metrics for comparing a device with clinically approved pumps. We then presented the results to the lab.',
      'Part of the analysis was finding what could skew the numbers, and we traced two sources of error. Vibration from the motor and shaft rippled the water bath that kept the device at body temperature, and those oscillations pushed blood into the saline-filled pressure sensors. Separately, oil from the ball bearing on the motor shaft was seeping into the blood circuit, which showed up as a thin film on a centrifuged sample. Identifying both gave the team clear fixes for the test setup before the next run.',
    ],
    facts: [
      { label: 'Lab', value: 'Biomedical Devices Laboratory, Dr. Guruprasad Giridharan' },
      { label: 'My role', value: 'Undergraduate researcher shadowing and assisting the lab team' },
      { label: 'Institution', value: 'University of Louisville, Shumaker Research Building' },
      { label: 'Focus', value: 'Impeller design and testing, in-vitro hemolysis testing' },
      { label: 'Measurements', value: 'Hematocrit, hemoglobin, activated clotting time, plasma-free hemoglobin, pressures, NIH and MIH' },
    ],
    pipeline: {
      title: 'Hemolysis test protocol',
      steps: [
        { label: 'Prime the loop', detail: 'Saline' },
        { label: 'Fill with blood', detail: 'Pre-warmed to 37 °C' },
        { label: 'Run the pump', detail: 'Constant speed, 4.5 hours' },
        { label: 'Sample', detail: 'Every 45 minutes' },
        { label: 'Blood labs', detail: 'Hematocrit, hemoglobin, ACT' },
        { label: 'Plasma-free Hb', detail: 'Red cell damage released' },
        { label: 'Hemolysis indices', detail: 'NIH and MIH' },
        { label: 'Error analysis', detail: 'Leaks, sensors, setup' },
      ],
    },
    images: [
      {
        src: '/projects/cpad/mock-loop.webp',
        width: 1400,
        height: 1044,
        alt: 'A mock circulatory loop on a pegboard: a reservoir, silicone tubing, a flow sensor, and the pump connected in a closed circuit',
        caption: 'The mock circulatory loop used for hemolysis testing. Blood circulates from the reservoir through tubing and inline sensors to the pump (top right) and back.',
        wide: true,
      },
    ],
  },

  // ── Earlier research ──────────────────────────────────────
  {
    slug: 'aldose-reductase-brain-inflammation',
    title: 'Pathogenic Role of Aldose Reductase in Brain Inflammation',
    short: 'Aldose Reductase',
    tags: ['Cell Biology', 'Neuroscience', 'Biomedical'],
    category: 'research',
    dates: '2022 – 2024',
    summary:
      'Gut-brain axis research at the University of Louisville: tested whether blocking the enzyme aldose reductase with epalrestat protects brain immune cells from inflammation caused by the bacterial toxin LPS. It did, across cell survival, cytokines, and oxidative stress.',
    description: [
      'Microglia are the brain\'s resident immune cells. When they detect lipopolysaccharide (LPS), a toxin from the outer membrane of bacteria, they become activated and release inflammatory cytokines. Sustained microglia-driven inflammation is a risk factor for Alzheimer\'s, Parkinson\'s, and multiple sclerosis. Aldose reductase (AR), an enzyme in the polyol pathway, is best known for its role in diabetic complications, and growing evidence links it to inflammation, but its role in microglia activation was unclear.',
      'The project was part of the Barve Lab\'s broader research on the gut-brain axis and alcohol. Alcohol use and an imbalanced gut microbiome can release bacterial products like LPS into circulation, where they can drive inflammation that reaches the brain, and alcohol has been shown to raise AR levels in the liver. Over two years in the lab, I led this study from experimental design through the written research paper.',
      'This project tested whether epalrestat (EPAL), an AR inhibitor already used to treat diabetic neuropathy, could suppress LPS-induced inflammation when given as a pretreatment. I cultured BV2 mouse microglia and treated them with two LPS doses (10 and 100 ng/mL), EPAL alone (50 µM), and EPAL combined with each LPS dose, alongside untreated controls, with every condition run in triplicate.',
      'I measured cell survival with an MTT assay and isolated RNA for qRT-PCR to track inflammatory cytokine genes (TNF-α and IL-1β). Cytokine protein levels, NF-κB p65 activation by Western blot, and immunofluorescence imaging of oxidative stress markers rounded out the analysis. I tested significance with t-tests and ANOVA in GraphPad Prism (p < 0.05).',
      'LPS reduced cell viability to about 70% of untreated cells, and EPAL pretreatment brought it back above 80%. LPS raised inflammatory cytokines at both the gene and protein level, and EPAL lowered them. In cells given the higher LPS dose, IL-6 dropped by roughly 80%. EPAL also reduced the oxidative stress markers acrolein, NLRP3, COX-2, and iNOS, and limited phosphorylation of p65, the subunit that switches on NF-κB, the transcription factor behind TNF-α, IL-1β, and IL-6 production.',
      'Together, the results point to aldose reductase as a key mediator of LPS-induced microglia activation, and suggest AR inhibitors like epalrestat have therapeutic potential against neuroinflammation. Natural next steps are confirming the effect in other microglia models and testing other inflammatory triggers such as HNE and HMGB-1. The work earned the Outstanding Achievement Award for Ability and Creativity in In Vitro Biology from the Society for In Vitro Biology, along with membership in the SIVB.',
    ],
    facts: [
      { label: 'Institution', value: 'University of Louisville, Clinical and Translational Research Building' },
      { label: 'Lab', value: "Dr. Shirish Barve's Lab" },
      { label: 'Model', value: 'BV2 mouse microglia cell line' },
      { label: 'Techniques', value: 'Cell culture, MTT assay, RNA extraction, qRT-PCR, Western blot, immunofluorescence' },
      { label: 'Analysis', value: 'GraphPad Prism (t-tests, ANOVA)' },
      { label: 'Recognition', value: 'Outstanding Achievement Award in In Vitro Biology, SIVB (2023)' },
    ],
    acknowledgment:
      'Thank you to Dr. Shirish Barve and Dr. Craig McClain at the University of Louisville for hosting this research in their lab, and to Dr. Paula Chilton and Dr. Sreelatha Reddy for teaching me the experimental procedures.',
    pipeline: {
      title: 'Experimental workflow',
      steps: [
        { label: 'Cell culture', detail: 'BV2 mouse microglia' },
        { label: 'Pretreatment', detail: 'Epalrestat, 50 µM' },
        { label: 'Stimulation', detail: 'LPS, 10 or 100 ng/mL' },
        { label: 'Viability', detail: 'MTT assay' },
        { label: 'Gene expression', detail: 'RNA extraction, qRT-PCR' },
        { label: 'Protein levels', detail: 'Cytokines, Western blot' },
        { label: 'Imaging', detail: 'Immunofluorescence' },
        { label: 'Statistics', detail: 't-tests and ANOVA' },
      ],
    },
    images: [
      {
        src: '/projects/aldose-reductase/at-the-bench.webp',
        width: 1134,
        height: 1134,
        alt: 'Shreyas in a lab coat working at a bench beside a gel electrophoresis setup',
        caption: 'Working at the bench in the Barve Lab at the University of Louisville.',
      },
      {
        src: '/projects/aldose-reductase/microglia-microscope.webp',
        width: 604,
        height: 604,
        alt: 'BV2 microglia cells seen through a microscope eyepiece',
        caption: 'BV2 microglia in culture, viewed through the microscope eyepiece.',
      },
      {
        src: '/projects/aldose-reductase/mtt-plate.webp',
        width: 1201,
        height: 708,
        alt: '96-well plate with purple MTT assay wells, labeled by treatment group',
        caption: 'MTT assay plate. Living cells turn the dye purple, so color intensity reflects how many cells survived each treatment (labeled down the right side).',
        wide: true,
      },
      {
        src: '/projects/aldose-reductase/mtt-viability.webp',
        width: 548,
        height: 783,
        alt: 'Bar chart of cell viability by treatment group with significance markers',
        caption: 'Cell viability. LPS cut survival to about 70% of untreated cells; with EPAL pretreatment it recovered to above 80%.',
      },
      {
        src: '/projects/aldose-reductase/il6-protein.webp',
        width: 467,
        height: 514,
        alt: 'Bar chart of IL-6 protein levels by treatment group with significance markers',
        caption: 'IL-6 protein levels. EPAL lowered IL-6 by roughly 80% in cells given the higher LPS dose (p ≤ 0.001).',
      },
      {
        src: '/projects/aldose-reductase/immunofluorescence.webp',
        width: 1800,
        height: 1070,
        alt: 'Immunofluorescence images comparing microglia treated with LPS alone and with LPS plus epalrestat',
        caption: 'Immunofluorescence of microglia given 100 ng/mL LPS (left) versus LPS with EPAL pretreatment (right). Green marks acrolein and purple marks NLRP3, both oxidative stress markers; red marks CD45. The bright stress signal seen with LPS is reduced with EPAL.',
        wide: true,
      },
    ],
  },
  {
    slug: 'solar-panel-temperature-regulation',
    title: 'Improving Solar Panel Efficiency Through Temperature Change',
    short: 'Solar Temperature',
    tags: ['Energy', 'Electronics', 'Programming'],
    category: 'research',
    dates: '2022 – 2023',
    summary:
      'AP Research project: clamped a Peltier chip behind four solar panel models to heat or cool them from 21 to 29 °C. Cooler panels made more power on every model, and the sun-tracking panel with mirrors led throughout.',
    description: [
      'For AP Research in 11th grade, I went back to the solar panel models I built in 9th grade and asked a new question: how much does a panel\'s own temperature change its output? Solar cells lose efficiency as they heat up, and the sunniest places to build solar farms are often deserts, where panels run hot and cooling usually means spraying water that is scarce. I used the Peltier effect, the reverse of the Seebeck effect I studied in 10th grade, to heat or cool each panel from behind and find the temperature range with the greatest power output.',
      'The study used four models. The static model, a flat panel like most utility-scale arrays, was the control. The tracking model is a dual-axis tracker on an azimuth mount: an Arduino Nano reads four light-dependent resistors (LDRs) arranged in quadrants, compares the top and bottom and the left and right averages, and steps two servo motors toward the brighter side within set limits. The reflector module, an acrylic frame holding four lightweight mirrors angled at 120°, rests on top of either model to bounce extra sunlight onto the cells, which gave the static reflector and tracking reflector models. A Peltier chip with a heat sink was clamped to the back of every panel.',
      'Outdoor testing exposed a problem with the tracker: its four LDRs responded to the same light differently. Each was within its rated tolerance, but the mismatch would pull the tracking algorithm off target. I tested the sensors under an LED light 10 feet away, took 50 readings from each, and replaced sensors until all four averaged between 3.02 and 3.06.',
      'For testing, the Peltier chip held each panel at 21, 23, 25, 27, or 29 °C. I measured voltage and current with a multimeter every two hours from 9 a.m. to 5 p.m. over multiple days, calculated power as voltage times current, and compared each model against the flat control with Student\'s t-tests.',
      'Cooler panels produced more power on every model. The flat panel made 1.36 W at 25 °C, rose to 1.65 W at 21 °C (about 21% more from a 4 °C drop), and fell to 1.10 W at 29 °C. The tracking reflector model led at every temperature: at 25 °C it produced about 188% more power than the flat panel, and it peaked at 4.74 W at 21 °C. To put that in household terms, I calculated how long each model would take to charge a 2000 mAh rechargeable battery. The tracking reflector model needed about 4 hours at 25 °C and about 3 hours at 21 °C, while the static reflector model needed about 16 hours, enough time for the tracker to charge four batteries.',
      'The biggest surprise was that the reflector made the static panel worse, not better. The mirrors cast shadows on the cells, and because the sun crosses the sky at an angle in the Northern Hemisphere, light rarely hits a fixed reflector head-on. On the tracker, which always turns to face the sun, the same module raised output. The panels were small proof-of-concept models, and the Peltier chip needs its own power, so next steps include testing whether the panel can run its own chip and deriving an equation for output versus temperature. The results suggest Peltier cooling could be a water-free alternative to the cooling systems used on desert solar farms.',
    ],
    facts: [
      { label: 'Course', value: 'AP Research, 11th grade' },
      { label: 'Field', value: 'Environmental engineering, renewable energy' },
      { label: 'Hardware', value: 'Arduino Nano, LDRs, two servo motors, Peltier chip and heat sink, acrylic, mirrors' },
      { label: 'Measurements', value: 'Voltage and current by multimeter; power; Student\'s t-tests' },
      { label: 'Series', value: 'Third of three solar and thermoelectric projects (9th–11th grade)' },
    ],
    links: [
      { label: 'Where it started: 9th-grade solar models', href: '/projects/solar-panel-efficiency/' },
      { label: '10th-grade Peltier chip study', href: '/projects/peltier-thermoelectric-effects/' },
    ],
    pipeline: {
      title: 'Research process',
      steps: [
        { label: 'Build models', detail: 'Static and tracking, plus reflector module' },
        { label: 'Add Peltier module', detail: 'Chip and heat sink behind each panel' },
        { label: 'Calibrate sensors', detail: 'Match the four LDRs' },
        { label: 'Set temperature', detail: '21 to 29 °C in 2 °C steps' },
        { label: 'Measure output', detail: 'Voltage and current, 9 a.m. to 5 p.m.' },
        { label: 'Calculate power', detail: 'Watts = volts × amps' },
        { label: 'Compare models', detail: 'Student\'s t-tests vs. flat control' },
        { label: 'Apply', detail: 'Time to charge a 2000 mAh battery' },
      ],
    },
    images: [
      {
        src: '/projects/solar-temperature/four-models.webp',
        width: 1616,
        height: 1136,
        alt: 'Four solar panel models: a flat static panel, the static panel with a mirror reflector, the tracking panel with its light sensors, and the tracking panel with the reflector',
        caption: 'The four models. The reflector module is an add-on that sits on top of either the static or the tracking panel.',
        wide: true,
      },
      {
        src: '/projects/solar-temperature/tracker-mechanism.webp',
        width: 669,
        height: 430,
        alt: 'Underside of the tracking model showing two servo motors, an Arduino Nano on a small board, and an acrylic frame holding the panel',
        caption: 'Underneath the tracking model: two servo motors give it vertical and horizontal movement, driven by the Arduino Nano at right.',
      },
      {
        src: '/projects/solar-temperature/peltier-clamp.webp',
        width: 1154,
        height: 865,
        alt: 'A Peltier chip clipped to a metal plate on a countertop, with red and black power leads',
        caption: 'A Peltier chip clamped to a heat-spreading plate, the same mounting used on the back of each panel.',
      },
      {
        src: '/projects/solar-temperature/tracking-flowchart.webp',
        width: 1342,
        height: 811,
        alt: 'Flowchart of the tracking algorithm: read the LDRs, average top, bottom, left, and right, then step the vertical and horizontal servos within their limits',
        caption: 'The tracking algorithm. The Arduino averages the LDR readings on each side; when the difference passes a threshold, it steps the matching servo toward the brighter side, within set limits.',
        wide: true,
      },
      {
        src: '/projects/solar-temperature/charge-time-25c.webp',
        width: 1096,
        height: 689,
        alt: 'Bar chart of hours to charge a 2000 mAh battery at 25 °C: flat 11.04, flat with reflector 15.91, tracker 6.66, tracker with reflector 4.04',
        caption: 'Hours to charge a 2000 mAh battery at 25 °C. The reflector slowed the static panel but sped up the tracker.',
      },
      {
        src: '/projects/solar-temperature/charge-time-by-temp.webp',
        width: 1129,
        height: 688,
        alt: 'Bar chart of hours to charge a 2000 mAh battery by temperature for the flat panel and the tracking reflector model, rising from 21 to 29 °C',
        caption: 'Charge time by panel temperature. Both models charged faster when cooled and slower when heated.',
      },
    ],
  },
  {
    slug: 'peltier-thermoelectric-effects',
    title: 'Effectiveness of a Peltier Chip to Test Reversibility of Thermoelectric Effects',
    short: 'Peltier Chip',
    tags: ['Energy', 'Electronics', 'Physics', '3D Printing'],
    category: 'research',
    dates: '2021 – 2022',
    summary:
      'Ran a Peltier chip both ways: voltage in to make a temperature difference, and a temperature difference in to make voltage. The chip gave back about 1/20 of the voltage, so I stacked ten chips in series to see how far the Seebeck effect scales.',
    description: [
      'Thermoelectric devices turn a temperature difference directly into electricity, or electricity into a temperature difference, with no moving parts. A Peltier chip does the second job (the Peltier effect) and is sold as a small cooler. The reverse, generating voltage from heat (the Seebeck effect), traditionally uses two different metals held at different temperatures. In 10th grade I asked whether one Peltier chip could do both, and whether it is equally effective each way: if a given voltage creates a certain temperature difference, does recreating that temperature difference give the same voltage back? My hypothesis was yes. I designed and ran the experiments at home on my own.',
      'For the Peltier effect, I suspended a single chip in the air so both faces were open, powered it with a variable voltage adapter from 3 to 8 V in 0.5 V steps, and measured each side with a digital temperature sensor. The temperature difference climbed steadily with voltage: the hot side rose from an average of 80 °F to 163 °F, the cold side from 72 °F to 99 °F, and the gap between them grew from about 8 °F to 64 °F.',
      'The Seebeck setup took two tries. My first prototype attached a bent aluminum plate to each face of the chip and dipped the plates into separate containers of hot and cold water. It produced voltage, which proved the idea, but the chip itself never touched the heat or cold, so too little temperature difference reached it. I redesigned the setup so the chip sat directly on a towel over a heated pan, with ice packs pressed onto the top face. I changed the temperature difference by raising the heat or adding ice, and read the voltage with a multimeter.',
      'Output rose in a straight line with temperature difference, from about 0.20 V at 40 °F to 0.52 V at 71 °F, and Student\'s t-tests showed every step up in temperature difference raised the voltage significantly (p ≤ 0.05). So one chip can produce the Seebeck effect. But for the same temperature difference, the voltage it produced was about 20 times smaller than the voltage needed to create that difference. I also found a limit: with one side heated to 140 °F, the cold side would not drop below about 70 °F no matter how much ice I added, likely because the thin chip conducts heat from one face to the other.',
      'Because the response was linear, I tested whether the Seebeck effect stacks. I 3D printed a holder for ten chips and soldered each chip\'s negative terminal to the next chip\'s positive terminal to wire them in series. Ten chips multiplied the output roughly tenfold, up to 5.16 V, and generated enough voltage to light an LED. Even so, they still fell short of the input voltage, and the data suggest about 20 chips would be needed to break even.',
      'The hypothesis turned out to be false: the Peltier chip is much better at making a temperature difference from voltage than at making voltage from a temperature difference. Because the Seebeck output stacks, chips in series could still harvest useful power. In the paper I proposed a jacket that uses the Peltier effect to heat or cool its wearer and the Seebeck effect, driven by body heat, to charge a phone, along with uses in vehicles and superconductor cooling.',
      'The project placed 3rd in Physics and Astronomy at my regional science fair and 3rd at the Junior Science and Humanities Symposium, where I presented in consecutive years and met working researchers and other student scientists. It was also the middle step of a three-year series: my 9th-grade solar models ended with the question of how temperature affects efficiency, and in 11th grade I used a Peltier chip to cool and heat those same solar panels for AP Research.',
    ],
    facts: [
      { label: 'Grade', value: '10th grade, independent research' },
      { label: 'Field', value: 'Physics, renewable energy' },
      { label: 'Equipment', value: 'Peltier chips, variable DC voltage adapter, multimeter, temperature sensor, heat source, ice packs, 3D-printed 10-chip holder' },
      { label: 'Analysis', value: 'Means and standard deviations over repeated trials; Student\'s t-tests' },
      { label: 'Recognition', value: '3rd Place Physics & Astronomy (regional); 3rd Place, Junior Science & Humanities Symposium (two years)' },
    ],
    links: [
      { label: '9th-grade solar models', href: '/projects/solar-panel-efficiency/' },
      { label: 'Next: 11th-grade AP Research', href: '/projects/solar-panel-temperature-regulation/' },
    ],
    pipeline: {
      title: 'Research process',
      steps: [
        { label: 'Study the chip', detail: 'How Peltier junctions work' },
        { label: 'Peltier test', detail: '3 to 8 V in, temperature of each side out' },
        { label: 'Seebeck prototype', detail: 'Aluminum plates in hot and cold water' },
        { label: 'Redesign', detail: 'Chip in direct contact with heat and ice' },
        { label: 'Seebeck test', detail: 'Temperature difference in, voltage out' },
        { label: 'Stack 10 chips', detail: 'Series circuit in a 3D-printed holder' },
        { label: 'Compare', detail: 'Input vs. output voltage, t-tests' },
      ],
    },
    images: [
      {
        src: '/projects/peltier/circuit-diagrams.webp',
        width: 1120,
        height: 360,
        alt: 'Two circuit diagrams: the Peltier circuit with a variable voltage source, switch, voltmeter and temperature sensor across a heated and cooled chip; the Seebeck circuit with a voltmeter across a chip between heat and cold sources',
        caption: 'The two circuits. Left: voltage in, temperature difference measured. Right: temperature difference in, voltage measured.',
        wide: true,
      },
      {
        src: '/projects/peltier/peltier-effect.webp',
        width: 1580,
        height: 580,
        alt: 'Line chart of cold-side, hot-side and difference temperatures for one Peltier chip from 3 to 8 volts, all rising steadily',
        caption: 'Peltier effect: hot-side, cold-side and difference temperatures as input voltage rises from 3 to 8 V.',
        wide: true,
      },
      {
        src: '/projects/peltier/seebeck-effect.webp',
        width: 1133,
        height: 672,
        alt: 'Scatter plot with trend line of voltage output rising linearly from about 0.2 to 0.5 volts as temperature difference rises from 40 to 71 °F, with significance asterisks',
        caption: 'Seebeck effect with one chip: output rises linearly with temperature difference (* p ≤ 0.05, ** p ≤ 0.01).',
      },
      {
        src: '/projects/peltier/comparison.webp',
        width: 1129,
        height: 734,
        alt: 'Bar chart comparing Peltier input voltage, one-chip Seebeck output and ten-chip Seebeck output at temperature differences from 40 to 65 °F',
        caption: 'Voltage in (Peltier) vs. voltage out (Seebeck) for the same temperature difference. Ten chips in series closed part of the gap.',
      },
    ],
  },
  {
    slug: 'solar-panel-efficiency',
    title: 'Methods to Improve the Efficiency of Solar Panels',
    short: 'Solar Panels',
    tags: ['Energy', 'Design', 'Electronics', 'Programming'],
    category: 'research',
    dates: '2020 – 2021',
    summary:
      'Built a sun-tracking solar panel and an add-on mirror module, then tested four combinations for power output. Won 1st in Engineering at the Kentucky Academy of Science against undergraduates, and was published.',
    description: [
      'In 9th grade I set out to raise the output of a small solar panel without changing the panel itself, by building attachments around it. A flat static panel served as the control. I then built a dual-axis tracking model: an Arduino Nano reads four light-dependent resistors and drives two servo motors so the panel turns to face the brightest light. I also designed a reflector module, an acrylic frame with four lightweight mirrors angled at 120°, that rests on top of either model to bounce extra sunlight onto the cells.',
      'That gave four combinations to test: static, static with reflector, tracking, and tracking with reflector. I measured voltage and current with a multimeter at several points through the day and compared how long each model would take to charge a 2000 mAh rechargeable battery. The tracking model with the reflector led at every time point, averaging about 6.2 V and 600 mA, and could charge almost three batteries in 12 hours.',
      'After placing 2nd of roughly 300 at the 2021 Kentucky Junior Academy of Science, the project was invited to the Kentucky Academy of Science, where it took 1st Place in Engineering against undergraduate researchers from Kentucky universities.',
      'The Kentucky Academy of Science then published the research abstract in its scholarly journal, and the project was presented nationally at the American Junior Academy of Science and the American Association for the Advancement of Science.',
      'This project started a three-year series. Its list of future directions ended with studying how temperature affects efficiency, which led to my 10th-grade work on Peltier chips and then to my 11th-grade AP Research project, where I used a Peltier chip to cool and heat these same models.',
    ],
    facts: [
      { label: 'Field', value: 'Engineering, renewable energy' },
      { label: 'Recognition', value: '1st Place Engineering, KAS 2021; 2nd Place, KJAS 2021; AJAS & AAAS presenter' },
      { label: 'Publication', value: 'Journal of the Kentucky Academy of Science' },
    ],
    links: [
      { label: 'Read the published abstract', href: 'https://doi.org/10.3101/1098-7096-82.1.45' },
      { label: 'The follow-up: 11th-grade AP Research', href: '/projects/solar-panel-temperature-regulation/' },
    ],
    images: [
      {
        src: '/projects/solar-temperature/four-models.webp',
        width: 1616,
        height: 1136,
        alt: 'Four solar panel models: a flat static panel, the static panel with a mirror reflector, the tracking panel with its light sensors, and the tracking panel with the reflector',
        caption: 'The four configurations built for this project, photographed later during the AP Research follow-up.',
        wide: true,
      },
      {
        src: '/projects/solar-temperature/tracker-mechanism.webp',
        width: 669,
        height: 430,
        alt: 'Underside of the tracking model showing two servo motors, an Arduino Nano on a small board, and an acrylic frame holding the panel',
        caption: 'The tracking mechanism: two servo motors for vertical and horizontal movement, driven by an Arduino Nano.',
      },
    ],
  },
  {
    slug: 'pick-a-ball-robot',
    title: 'Pick-A-Ball Robot: Comparing Search Strategies',
    short: 'Pick-A-Ball Robot',
    tags: ['Robotics', 'Programming'],
    category: 'research',
    dates: '2019 – 2020',
    summary:
      'A LEGO EV3 robot that collects balls, used to compare a fixed-path strategy against a nearest-ball strategy. Placed in the Broadcom MASTERS national top 300.',
    description: [
      'Built a robot from LEGO EV3 Mindstorms components that drives around and picks up table tennis balls, as a proof of concept for an automatic tennis ball collector.',
      'Two programs were compared on time and number of balls collected: a "Pattern" program that follows a fixed path, and a "Brownian Motion" program that detects and drives to the nearest ball.',
      'The project placed 3rd of roughly 200 at the 2020 Kentucky Junior Academy of Science and advanced to the Broadcom MASTERS top 300 nationally, from roughly 15,000 entrants.',
    ],
    facts: [
      { label: 'Field', value: 'Robotics, algorithms' },
      { label: 'Tools', value: 'LEGO EV3 Mindstorms' },
      { label: 'Recognition', value: 'Broadcom MASTERS Top 300 (2020); 3rd Place, KJAS 2020' },
    ],
  },
];
