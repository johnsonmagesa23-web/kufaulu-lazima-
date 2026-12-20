import { TopicNote } from '../types/app';

export const SAMPLE_NOTES: TopicNote[] = [
  {
    id: 'phy-f2-current',
    subjectId: 'physics',
    subjectName: 'Physics',
    formLevel: 'Form 2',
    topicNumber: 4,
    title: 'Current Electricity & Ohm’s Law',
    subtopics: ['Electric Current', 'Potential Difference (Voltage)', 'Resistance', 'Ohm’s Law & Simple Circuits'],
    estimatedMinutes: 18,
    difficulty: 'Exam Focus',
    contentStatus: 'sample_demo',
    objectives: [
      'Explain electric current, voltage, and resistance in simple words.',
      'State Ohm’s Law and use the formula V = I × R to solve simple problems.',
      'Identify the correct way to connect an ammeter and a voltmeter in a circuit.',
      'Describe how changing resistance affects the brightness of a light bulb.',
    ],
    definitions: [
      { term: 'Electric Current (I)', simpleMeaning: 'The flow of tiny electric charges (electrons) through a wire. Measured in Amperes (A).' },
      { term: 'Voltage / Potential Difference (V)', simpleMeaning: 'The electrical push from a battery that moves charges around a circuit. Measured in Volts (V).' },
      { term: 'Resistance (R)', simpleMeaning: 'How strongly a wire or part slows down the flow of electric current. Measured in Ohms (Ω).' },
      { term: 'Ammeter', simpleMeaning: 'An instrument that measures electric current. Always connected in series (in the same line).' },
      { term: 'Voltmeter', simpleMeaning: 'An instrument that measures voltage across a component. Always connected in parallel (across it).' },
    ],
    explanations: [
      {
        heading: 'How Electricity Flows in a Loop',
        body: 'Electric current can only flow when there is a complete closed path called a circuit. When a switch is open, there is a gap in the wire, so electrons stop moving and the bulb stays off. Think of a battery like a water pump: it does not run out of wire, it gives the energy push that keeps charges moving.',
      },
      {
        heading: 'Understanding Ohm’s Law',
        body: 'At constant temperature, the current (I) flowing through a metallic wire is directly proportional to the voltage (V) across it. If you double the battery voltage while keeping the same wire, the current also doubles. We write this relationship as V = I × R. To find current, divide voltage by resistance: I = V ÷ R.',
      },
      {
        heading: 'Series Connections vs Parallel Connections',
        body: 'In a series circuit, components are joined one after another in a single loop, so the same current passes through every part. In a parallel circuit (like lights in a Tanzanian home), each bulb has its own branch connected to the source, so if one bulb blows out, the others stay on.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Simple Torch Circuit',
        scenario: 'A student in Arusha connects a 6 V battery to a torch bulb with a resistance of 3 Ω. Find the current flowing through the bulb.',
        solution: 'Step 1: Write the formula → I = V ÷ R\nStep 2: Put in the values → I = 6 V ÷ 3 Ω\nStep 3: Answer → I = 2 A (Amperes).',
      },
      {
        title: 'Example 2: Finding Resistance of a Radio Resistor',
        scenario: 'A current of 0.5 A flows through a resistor when connected across a 12 V battery. Calculate its resistance.',
        solution: 'Step 1: Rearrange Ohm’s Law → R = V ÷ I\nStep 2: Substitute → R = 12 V ÷ 0.5 A\nStep 3: Answer → R = 24 Ω (Ohms).',
      },
    ],
    diagramImage: '/src/assets/images/diagram_electric_circuit_1797709998510.jpg',
    diagramCaption: 'A simple series electric circuit showing a 1.5 V cell, ammeter, open switch, and light bulb connected in one loop.',
    interactiveLabId: 'physics_circuit',
    importantPoints: [
      'Always convert milliamperes (mA) to Amperes (A) before using V = I × R (divide by 1,000).',
      'Ohm’s Law only holds when temperature stays constant.',
      'An ammeter has very low resistance and is connected in series; a voltmeter has very high resistance and is connected in parallel.',
      'A thicker wire usually has lower resistance than a very thin wire of the same metal.',
    ],
    summary: 'Electric current (I) is the flow of charge pushed by voltage (V) and slowed by resistance (R). Using Ohm’s Law (V = I × R), we can calculate any one quantity when the other two are known. Complete loops allow bulbs and appliances to work safely.',
    revisionQuestions: [
      {
        question: '1. What happens to the current if voltage stays 12 V and resistance doubles from 4 Ω to 8 Ω?',
        answer: 'The current is cut in half, dropping from 3 A (12 ÷ 4) to 1.5 A (12 ÷ 8).',
      },
      {
        question: '2. Why are home lights usually wired in parallel instead of series?',
        answer: 'So that each light gets full voltage and if one bulb fails, the remaining lights continue working.',
      },
      {
        question: '3. Name the SI units for current, voltage, and resistance.',
        answer: 'Current: Ampere (A). Voltage: Volt (V). Resistance: Ohm (Ω).',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to Form 2 Physics syllabus topic.',
        explanation: 'At constant temperature, the potential difference across a metallic conductor is directly proportional to the electric current passing through it. The constant of proportionality is the electrical resistance R, giving V = IR.',
        keyTakeaway: 'Focus on the exact phrase "at constant temperature" and proper SI units (V, A, Ω) for exam definitions.',
      },
      {
        sourceLabel: 'Approved Secondary Textbook Style',
        sourceType: 'Approved Secondary Reference Style',
        verificationNote: 'Comparative explanation style — verify exact wording in your school textbook.',
        explanation: 'When you plot voltage (y-axis) against current (x-axis) for an ohmic wire, you obtain a straight line passing through the origin (0,0). The gradient (slope) of that straight line equals the resistance of the conductor.',
        keyTakeaway: 'A steeper V–I graph line means greater resistance and less current for the same battery push.',
      },
      {
        sourceLabel: 'Everyday Water-Pipe Analogy',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Learning aid created for easy understanding.',
        explanation: 'Imagine water flowing from a roof tank to a tap in Dar es Salaam. Water pressure is like Voltage, the amount of water flowing per second is Current, and a narrow/bent pipe slowing the water down is Resistance.',
        keyTakeaway: 'Higher pressure (V) pushes more water (I), while a narrower pipe (R) reduces the flow.',
      },
    ],
    references: [
      {
        title: 'Physics for Secondary Schools, Student’s Book (Form Two)',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
      {
        title: 'Secondary School Physics — Current Electricity Unit',
        publisherOrBody: 'Approved Secondary Reference Textbook Series',
        sourceCategory: 'Approved Secondary Textbook',
        verificationStatus: 'Syllabus topic aligned',
        note: 'No page numbers or direct quotations are invented. Consult your school library copy for exact edition details.',
      },
    ],
    updatedAt: '2026-12-10',
  },
  {
    id: 'bio-f1-cell',
    subjectId: 'biology',
    subjectName: 'Biology',
    formLevel: 'Form 1',
    topicNumber: 3,
    title: 'Cell Structure & Organisation',
    subtopics: ['Plant Cell Parts', 'Animal Cell Parts', 'Differences Between Plant & Animal Cells', 'Levels of Organisation'],
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    contentStatus: 'sample_demo',
    objectives: [
      'Define a cell as the basic unit of life.',
      'Name the main parts of a plant cell and state each part’s job.',
      'Compare a plant cell and an animal cell clearly in a table.',
      'Arrange cells, tissues, organs, and systems in the correct order.',
    ],
    definitions: [
      { term: 'Cell', simpleMeaning: 'The smallest living building block of all plants and animals.' },
      { term: 'Organelle', simpleMeaning: 'A tiny working part inside a cell, like the nucleus or chloroplast.' },
      { term: 'Photosynthesis', simpleMeaning: 'The process where green plants make their own food using sunlight, water, and carbon dioxide.' },
      { term: 'Semi-permeable', simpleMeaning: 'Allows some small things (like water) to pass through while blocking larger things.' },
    ],
    explanations: [
      {
        heading: 'The Basic Parts Inside Every Living Cell',
        body: 'Both plant and animal cells contain a nucleus (the control centre), cytoplasm (a jelly-like fluid where reactions happen), a cell membrane (the thin outer gate controlling what enters and leaves), and mitochondria (which release energy from food).',
      },
      {
        heading: 'Three Extra Parts Found in Plant Cells',
        body: 'A plant cell has three main features not found in animal cells: (1) a firm cell wall made of cellulose for shape and support, (2) chloroplasts containing green chlorophyll for photosynthesis, and (3) one large central vacuole storing cell sap and keeping the plant upright.',
      },
      {
        heading: 'From One Cell to a Whole Organism',
        body: 'Similar cells work together to form a tissue (like muscle tissue). Different tissues form an organ (like the heart or a mango leaf). Organs work together in an organ system (like the digestive system), which builds a complete organism.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Why Maize Leaves Stand Firm',
        scenario: 'After rain in Morogoro, maize leaves look firm and upright. During a dry afternoon, they droop (wilt). Why?',
        solution: 'When watered, the large central vacuole inside each plant cell fills with water and pushes gently against the cell wall, keeping the leaf firm. During drought, water leaves the vacuole and the plant wilts.',
      },
      {
        title: 'Example 2: Comparing a Cell to a School',
        scenario: 'How can you remember the jobs of cell organelles easily?',
        solution: 'Nucleus = Headteacher’s office (directs activities).\nCell Membrane = School gate (controls who enters and exits).\nMitochondria = Generator/kitchen (provides energy).\nCell Wall = Strong perimeter fence (gives support and protection).',
      },
    ],
    diagramImage: '/src/assets/images/diagram_plant_cell_1797709996989.jpg',
    diagramCaption: 'Cross-section illustration of a typical plant cell showing the outer cell wall, chloroplasts, large vacuole, nucleus, and mitochondria.',
    interactiveLabId: 'biology_cell',
    importantPoints: [
      'Chloroplasts make plants green and help them make food — animal cells do NOT have chloroplasts.',
      'Animal cells are usually irregular in shape; plant cells look box-like because of the firm cell wall.',
      'Mitochondria are found in BOTH plant and animal cells for releasing energy.',
    ],
    summary: 'All living things are made of cells. While plant and animal cells share the nucleus, cytoplasm, cell membrane, and mitochondria, plant cells also contain a cell wall, chloroplasts, and a large central vacuole.',
    revisionQuestions: [
      {
        question: '1. Which organelle controls all activities of the cell?',
        answer: 'The nucleus.',
      },
      {
        question: '2. List two structures present in a banana leaf cell but absent in a human cheek cell.',
        answer: 'Cell wall and chloroplasts (also a large permanent central vacuole).',
      },
      {
        question: '3. Put in order from smallest to largest: Organ, Cell, System, Tissue.',
        answer: 'Cell → Tissue → Organ → System.',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to Form 1 Biology syllabus.',
        explanation: 'A cell is the fundamental structural and functional unit of life. Cells differentiate into specialised forms, grouping into tissues, organs, and organ systems to perform life processes efficiently.',
        keyTakeaway: 'Exam questions often ask you to draw a neatly labeled plant or animal cell with straight horizontal label lines.',
      },
      {
        sourceLabel: 'Approved Secondary Textbook Style',
        sourceType: 'Approved Secondary Reference Style',
        verificationNote: 'Comparative approach — consult your school Biology textbook for edition details.',
        explanation: 'Plant and animal cells are both eukaryotic because their genetic material is enclosed inside a membrane-bound nucleus. However, plant cells maintain turgor pressure via a rigid cellulose wall surrounding a central sap vacuole.',
        keyTakeaway: 'Cell wall gives strength; cell membrane controls movement of substances.',
      },
      {
        sourceLabel: 'School Compound Analogy',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Easy-English memory aid for quick revision.',
        explanation: 'Think of a cell as a tiny busy village. The fence keeps order (wall), the gate checks visitors (membrane), the village leader plans work (nucleus), the solar farm makes food (chloroplasts), and the water tank keeps everyone fresh (vacuole).',
        keyTakeaway: 'Remember: only plants have the solar kitchen (chloroplast) and concrete fence (cell wall).',
      },
    ],
    references: [
      {
        title: 'Biology for Secondary Schools, Student’s Book (Form One)',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
      {
        title: 'O-Level Biology Practical & Theory Guide',
        publisherOrBody: 'Educational Resource Publication',
        sourceCategory: 'Educational Publication',
        verificationStatus: 'Syllabus topic aligned',
      },
    ],
    updatedAt: '2026-12-08',
  },
  {
    id: 'math-f3-quadratic',
    subjectId: 'math',
    subjectName: 'Basic Mathematics',
    formLevel: 'Form 3',
    topicNumber: 2,
    title: 'Linear & Quadratic Graphs',
    subtopics: ['Gradient & y-Intercept', 'Plotting Parabolas', 'Finding Roots & Turning Point', 'Real-Life Applications'],
    estimatedMinutes: 20,
    difficulty: 'Exam Focus',
    contentStatus: 'sample_demo',
    objectives: [
      'Identify the gradient (m) and y-intercept (c) in y = mx + c.',
      'Explain the shape of a quadratic curve y = ax² + bx + c when a is positive or negative.',
      'Read the roots (x-intercepts) and turning point from a graph.',
      'Apply simple graph skills to cost and profit word problems.',
    ],
    definitions: [
      { term: 'Gradient (Slope)', simpleMeaning: 'How steep a straight line is. Found by dividing vertical rise by horizontal run.' },
      { term: 'y-intercept', simpleMeaning: 'The point where a line or curve crosses the vertical y-axis (where x = 0).' },
      { term: 'Parabola', simpleMeaning: 'The smooth U-shaped (or upside-down U) curve drawn by a quadratic equation.' },
      { term: 'Roots (Solutions)', simpleMeaning: 'The x-values where the curve crosses the horizontal x-axis (where y = 0).' },
    ],
    explanations: [
      {
        heading: 'Straight Lines: y = mx + c',
        body: 'In y = mx + c, the letter m tells you how steep the line climbs or falls. If m is positive, the line goes up from left to right. The letter c tells you exactly where the line crosses the y-axis.',
      },
      {
        heading: 'Quadratic Curves: y = ax² + bx + c',
        body: 'When x is squared (x²), the graph bends into a parabola. If a > 0 (positive), the curve opens upward like a smile (∪) and has a minimum point. If a < 0 (negative), it opens downward like an arch (∩) and has a maximum point.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Daladala Fare Equation',
        scenario: 'A boda-boda charges a fixed booking fee of 1,000 TSh plus 500 TSh per kilometre (x). Write the cost equation and find the cost for 4 km.',
        solution: 'Equation: y = 500x + 1000 (here m = 500, c = 1000).\nFor x = 4 km: y = 500(4) + 1000 = 2000 + 1000 = 3,000 TSh.',
      },
      {
        title: 'Example 2: Finding Roots of y = x² − 4',
        scenario: 'Where does the curve y = x² − 4 cross the x-axis?',
        solution: 'Set y = 0 → x² − 4 = 0 → x² = 4 → x = +2 or x = −2.\nSo the curve crosses at (−2, 0) and (2, 0).',
      },
    ],
    interactiveLabId: 'maths_graph',
    importantPoints: [
      'Always use a smooth freehand curve (NOT a ruler) when joining points of a parabola.',
      'Check the sign of a first: positive opens UP, negative opens DOWN.',
      'The turning point (vertex) lies directly halfway between the two x-intercepts.',
    ],
    summary: 'Straight lines follow y = mx + c with constant slope. Quadratic functions follow y = ax² + bx + c and draw symmetric parabolas whose roots appear where the curve crosses the x-axis.',
    revisionQuestions: [
      {
        question: '1. What is the gradient and y-intercept of y = 3x − 5?',
        answer: 'Gradient m = 3, y-intercept c = −5 (point (0, −5)).',
      },
      {
        question: '2. Does y = −2x² + 4x + 1 have a maximum or minimum point?',
        answer: 'A maximum point, because a = −2 is negative (the curve opens downward).',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to Form 3 Basic Mathematics syllabus.',
        explanation: 'A quadratic function f(x) = ax² + bx + c (a ≠ 0) has a line of symmetry at x = −b / (2a). Its turning point occurs at this x-value, and real roots exist where the graph meets y = 0.',
        keyTakeaway: 'Memorise x = −b / (2a) to find the exact turning point without guessing.',
      },
      {
        sourceLabel: 'Approved Secondary Textbook Style',
        sourceType: 'Approved Secondary Reference Style',
        verificationNote: 'Verify exact worked examples in your school Maths textbook.',
        explanation: 'Before plotting on graph paper, construct a clear table of values covering both negative and positive x-values. Choose a uniform scale on each axis so the curve fills most of the grid neatly.',
        keyTakeaway: 'Consistent scales and neat tables earn full method marks in NECTA examinations.',
      },
      {
        sourceLabel: 'Football Kick Analogy',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Visual intuition guide.',
        explanation: 'When a striker kicks a football across the pitch, the ball rises, reaches its highest height (maximum point), and drops back down to the grass. The places where it leaves and hits the ground are the roots.',
        keyTakeaway: 'A negative x² curve behaves like a thrown ball going up and coming down.',
      },
    ],
    references: [
      {
        title: 'Basic Mathematics for Secondary Schools, Student’s Book (Form Three)',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
    ],
    updatedAt: '2026-12-11',
  },
  {
    id: 'geo-f2-tanzania',
    subjectId: 'geography',
    subjectName: 'Geography',
    formLevel: 'Form 2',
    topicNumber: 5,
    title: 'Landforms, Climate & Economic Regions of Tanzania',
    subtopics: ['Highlands & Rift Valley', 'Great Lakes', 'Climate Zones', 'Agriculture & Tourism'],
    estimatedMinutes: 16,
    difficulty: 'Intermediate',
    contentStatus: 'sample_demo',
    objectives: [
      'Locate major Tanzanian landforms including Mount Kilimanjaro, Lake Victoria, and the Rift Valley.',
      'Explain how altitude influences temperature and rainfall.',
      'Connect geography features to farming, fishing, and tourism in Tanzania.',
    ],
    definitions: [
      { term: 'Altitude', simpleMeaning: 'The height of land above sea level, measured in metres.' },
      { term: 'Orographic (Relief) Rainfall', simpleMeaning: 'Rain formed when moist air is forced upward by a mountain, cools down, and condenses.' },
      { term: 'Rift Valley', simpleMeaning: 'A long deep valley formed when pieces of the Earth’s crust pull apart and sink.' },
    ],
    explanations: [
      {
        heading: 'How Height Affects Temperature',
        body: 'Even though Tanzania lies near the equator, Mount Kilimanjaro has snow at its peak (5,895 m). As you climb higher, air becomes thinner and cooler — roughly 0.65 °C cooler for every 100 m rise.',
      },
      {
        heading: 'Three Main Climate Patterns',
        body: 'Coastal areas like Dar es Salaam and Zanzibar are warm and humid year-round. Central regions such as Dodoma have a drier semi-arid savanna climate. Highland areas like Arusha, Mbeya, and Moshi are cooler and receive higher rainfall suitable for coffee, tea, and bananas.',
      },
    ],
    examples: [
      {
        title: 'Example: Coffee Farming on Kilimanjaro & Mbeya',
        scenario: 'Why do farmers grow Arabica coffee on the slopes of Mount Kilimanjaro and Mount Rungwe rather than on the dry central plateau?',
        solution: 'Volcanic soils on mountain slopes are rich in minerals, and relief rainfall provides steady moisture alongside cool temperatures ideal for coffee plants.',
      },
    ],
    diagramImage: '/src/assets/images/geography_tanzania_landscape_1797710000025.jpg',
    diagramCaption: 'Mount Kilimanjaro rising above forested green highlands and savanna plains in northern Tanzania.',
    interactiveLabId: 'geography_map',
    importantPoints: [
      'Mount Kilimanjaro is the highest mountain in Africa (5,895 m above sea level).',
      'Lake Victoria is Africa’s largest lake by surface area; Lake Tanganyika is the deepest in Africa.',
      'Tanzania’s central plateau around Dodoma experiences lower annual rainfall than the coast and highlands.',
    ],
    summary: 'Tanzania’s diverse landforms — coastal plains, central plateau, Rift Valley, Great Lakes, and volcanic highlands — create varied climates that support agriculture, fishing, hydropower, and wildlife tourism.',
    revisionQuestions: [
      {
        question: '1. Why is Moshi generally cooler than Dar es Salaam?',
        answer: 'Because Moshi is located at a much higher altitude near Mount Kilimanjaro, and temperature drops with increasing height.',
      },
      {
        question: '2. Name two economic activities supported by Lake Victoria.',
        answer: 'Fishing (e.g., Nile perch and tilapia) and water transport / trade between Tanzania, Kenya, and Uganda.',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to Form 2 Geography syllabus.',
        explanation: 'Relief, latitude, and distance from the Indian Ocean are the primary factors controlling Tanzania’s climate and natural vegetation belts, shaping human settlement and land use.',
        keyTakeaway: 'Always link physical features (soil, rain, altitude) directly to human economic activities in structured questions.',
      },
      {
        sourceLabel: 'Approved Secondary Textbook Style',
        sourceType: 'Approved Secondary Reference Style',
        verificationNote: 'Verify exact maps and data tables in your school Geography atlas.',
        explanation: 'The East African Rift Valley divides Tanzania into eastern and western branches, creating deep tectonic lakes such as Lake Tanganyika and Lake Nyasa alongside fertile escarpment soils.',
        keyTakeaway: 'Know the difference between tectonic rift lakes (long and deep) and down-warped lakes like Lake Victoria.',
      },
      {
        sourceLabel: 'Journey from Coast to Peak',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Easy mental picture for revision.',
        explanation: 'Imagine travelling from hot sandy Dar es Salaam beaches, past dry sunny Dodoma plains, up green misty Moshi coffee slopes, to the freezing snow of Uhuru Peak — all inside one country!',
        keyTakeaway: 'Higher land = cooler air + more relief rain on the windward side.',
      },
    ],
    references: [
      {
        title: 'Geography for Secondary Schools, Student’s Book (Form Two)',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
      {
        title: 'Secondary School Atlas for Tanzania / East Africa',
        publisherOrBody: 'Approved Educational Atlas Publisher',
        sourceCategory: 'Educational Publication',
        verificationStatus: 'Syllabus topic aligned',
      },
    ],
    updatedAt: '2026-12-12',
  },
  {
    id: 'chem-f2-acids',
    subjectId: 'chemistry',
    subjectName: 'Chemistry',
    formLevel: 'Form 2',
    topicNumber: 6,
    title: 'Acids, Bases & the pH Scale',
    subtopics: ['Properties of Acids', 'Properties of Bases', 'Indicators & Litmus', 'Neutralisation'],
    estimatedMinutes: 14,
    difficulty: 'Intermediate',
    contentStatus: 'sample_demo',
    objectives: [
      'List simple properties of common acids and bases found at home and in the lab.',
      'Use litmus paper and pH numbers (0–14) to classify substances.',
      'Explain neutralisation with one everyday example.',
    ],
    definitions: [
      { term: 'Acid', simpleMeaning: 'A substance with pH below 7 that turns blue litmus paper red and tastes sour (never taste lab acids!).' },
      { term: 'Base / Alkali', simpleMeaning: 'A substance with pH above 7 that turns red litmus paper blue and feels soapy.' },
      { term: 'pH Scale', simpleMeaning: 'A number scale from 0 to 14 showing how acidic or alkaline a solution is. 7 is neutral.' },
      { term: 'Neutralisation', simpleMeaning: 'A chemical reaction where an acid and a base cancel each other out to form salt and water.' },
    ],
    explanations: [
      {
        heading: 'Reading the pH Scale',
        body: 'Pure water has a pH of 7 (neutral). Values from 0 to 6 are acidic (0 is very strong acid, like battery acid; 5–6 is weak acid, like rainwater). Values from 8 to 14 are basic/alkaline (soap is around 9–10; strong sodium hydroxide is 13–14).',
      },
    ],
    examples: [
      {
        title: 'Example: Treating Stomach Acidity',
        scenario: 'When someone has excess acid in the stomach, they may take an antacid tablet containing magnesium hydroxide (a weak base). Why?',
        solution: 'The weak base reacts with the excess stomach acid in a neutralisation reaction, producing harmless salt and water and giving relief.',
      },
    ],
    interactiveLabId: 'chemistry_ph',
    importantPoints: [
      'Safety rule: NEVER taste or touch unknown laboratory chemicals.',
      'Remember: Acid → Blue litmus turns Red. Base → Red litmus turns Blue (Base = Blue!).',
      'Neutralisation equation: Acid + Base → Salt + Water.',
    ],
    summary: 'The pH scale measures acidity (0–6), neutrality (7), and alkalinity (8–14). Indicators like litmus paper help identify substances safely.',
    revisionQuestions: [
      {
        question: '1. Lemon juice has a pH of 2. Is it acidic, neutral, or basic?',
        answer: 'Acidic (stronger than rainwater, weaker than concentrated lab HCl).',
      },
      {
        question: '2. What colour does red litmus paper turn in soap water?',
        answer: 'Blue, because soap water is basic (alkaline).',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to Form 2/3 Chemistry concepts.',
        explanation: 'Acids produce hydrogen ions (H⁺) in aqueous solution, whereas soluble bases (alkalis) produce hydroxide ions (OH⁻). When mixed in exact proportions, they neutralise to yield salt and water.',
        keyTakeaway: 'Write word and symbol equations clearly: HCl + NaOH → NaCl + H₂O.',
      },
      {
        sourceLabel: 'Approved Secondary Textbook Style',
        sourceType: 'Approved Secondary Reference Style',
        verificationNote: 'Verify exact colour charts with your laboratory universal indicator.',
        explanation: 'Universal indicator gives a full colour spectrum across the pH scale, making it more informative than litmus paper because it shows whether an acid or base is weak or strong.',
        keyTakeaway: 'Litmus tells acid vs base; universal indicator tells HOW strong.',
      },
      {
        sourceLabel: 'Kitchen Safety Tip',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Memory shortcut for learners.',
        explanation: 'Use the letter B to remember: Base turns litmus Blue and feels soapy like Bath soap. Acid has a sour bite like A ndimu (lime) or vinegar.',
        keyTakeaway: 'B = Base = Blue litmus.',
      },
    ],
    references: [
      {
        title: 'Chemistry for Secondary Schools, Student’s Book',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
    ],
    updatedAt: '2026-12-09',
  },
  {
    id: 'hist-f3-majimaji',
    subjectId: 'history',
    subjectName: 'History',
    formLevel: 'Form 3',
    topicNumber: 3,
    title: 'African Resistance & Rise of Nationalism in Tanzania',
    subtopics: ['Maji Maji War (1905–1907)', 'Formation of TANU (1954)', 'Independence (1961)', 'Union (1964)'],
    estimatedMinutes: 15,
    difficulty: 'Exam Focus',
    contentStatus: 'sample_demo',
    objectives: [
      'State the main causes of the Maji Maji War (1905–1907).',
      'Trace the key milestones from TANU’s founding to Tanganyika’s independence.',
      'Appreciate how unity helped overcome colonial rule.',
    ],
    definitions: [
      { term: 'Forced Labour', simpleMeaning: 'Making people work against their will, often with little or no pay.' },
      { term: 'Nationalism', simpleMeaning: 'A strong desire by people to unite, end foreign rule, and govern their own country.' },
      { term: 'Mandate / Trust Territory', simpleMeaning: 'A territory placed under another nation’s administration by the League of Nations or UN to prepare it for self-rule.' },
    ],
    explanations: [
      {
        heading: 'Why Unity Grew Across Tanganyika',
        body: 'During the Maji Maji War (1905–1907), southern communities resisted harsh German colonial cotton schemes, forced labour, and taxation. Decades later, peaceful political organising led by Mwalimu Julius Kambarage Nyerere and TANU (formed on 7 July 1954) united people across ethnic and religious lines to achieve independence on 9 December 1961.',
      },
    ],
    examples: [
      {
        title: 'Example: Comparing Early Armed Resistance and Later Political Unity',
        scenario: 'How did the strategy of TANU in the 1950s differ from the Maji Maji War of 1905?',
        solution: 'Maji Maji was a regional armed uprising against German economic oppression. TANU used nationwide peaceful political mobilisation, mass membership, and UN diplomacy to negotiate independence.',
      },
    ],
    interactiveLabId: 'history_timeline',
    importantPoints: [
      'Maji Maji War took place from 1905 to 1907 in southern Tanzania.',
      'TANU was founded on 7 July 1954 (Saba Saba).',
      'Tanganyika gained independence on 9 December 1961; Zanzibar Revolution occurred on 12 January 1964; the Union forming Tanzania took place on 26 April 1964.',
    ],
    summary: 'Tanzanian history shows a clear progression from early anti-colonial resistance to united national politics, independence, and the 1964 Union of Tanganyika and Zanzibar.',
    revisionQuestions: [
      {
        question: '1. On what date was TANU founded?',
        answer: '7 July 1954.',
      },
      {
        question: '2. Mention two major causes of the Maji Maji War.',
        answer: 'Forced cotton cultivation (cash crop scheme), heavy taxation, and harsh forced labour under German rule.',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to O-Level History topics.',
        explanation: 'Early resistance movements demonstrated Africans’ rejection of colonial exploitation and laid the moral foundation for later nationalist movements led by educated leaders and mass parties.',
        keyTakeaway: 'When writing history essays, organise answers into Introduction → Points with dates/examples → Short Conclusion.',
      },
      {
        sourceLabel: 'Approved Secondary Textbook Style',
        sourceType: 'Approved Secondary Reference Style',
        verificationNote: 'Verify primary dates in your approved school History book.',
        explanation: 'After World War II, global anti-colonial pressure, the growth of Kiswahili as a uniting national language, and the Trusteeship Council status accelerated Tanganyika’s peaceful path to independence.',
        keyTakeaway: 'Kiswahili played a key role in uniting citizens across diverse regions.',
      },
      {
        sourceLabel: 'Timeline Memory Anchor',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Quick date anchor for exams.',
        explanation: 'Remember the four milestone years: 1905 (Maji Maji) → 1954 (TANU born) → 1961 (Uhuru) → 1964 (Muungano / Union).',
        keyTakeaway: 'Linking events on a timeline prevents mixing up dates during exams.',
      },
    ],
    references: [
      {
        title: 'History for Secondary Schools, Student’s Book',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
    ],
    updatedAt: '2026-12-13',
  },
  {
    id: 'eng-f2-tenses',
    subjectId: 'english',
    subjectName: 'English Language',
    formLevel: 'Form 2',
    topicNumber: 2,
    title: 'Active Speaking, Tenses & Clear Writing',
    subtopics: ['Simple Present vs Past', 'Listening & Pronunciation', 'Writing Clear Paragraphs'],
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    contentStatus: 'sample_demo',
    objectives: [
      'Use simple present, past, and future tenses accurately.',
      'Pronounce common academic English words clearly using listening practice.',
      'Write a short, well-structured paragraph with a topic sentence.',
    ],
    definitions: [
      { term: 'Topic Sentence', simpleMeaning: 'The first main sentence of a paragraph that tells the reader what the paragraph is about.' },
      { term: 'Tense', simpleMeaning: 'The verb form that shows WHEN an action happens (past, present, or future).' },
    ],
    explanations: [
      {
        heading: 'Choosing the Right Tense',
        body: 'Use Simple Present for habits and facts ("The sun rises in the east. Amina studies every evening."). Use Simple Past for finished actions ("Yesterday we visited the school library."). Use Simple Future for plans ("Tomorrow I will revise Biology.").',
      },
    ],
    examples: [
      {
        title: 'Example: Upgrading a Weak Sentence',
        scenario: 'Weak: "School is good for students."\nStronger: "Secondary education prepares young Tanzanians with problem-solving skills for future careers."',
        solution: 'Notice how the stronger sentence uses specific nouns and a clear action verb.',
      },
    ],
    interactiveLabId: 'language_studio',
    importantPoints: [
      'Add -s or -es to verbs for he, she, and it in the simple present (e.g., "He reads", not "He read").',
      'Read your written paragraph aloud to catch missing words or punctuation.',
    ],
    summary: 'Clear English communication combines correct verb tenses, careful pronunciation, and well-ordered paragraphs built around one main idea.',
    revisionQuestions: [
      {
        question: '1. Choose the correct verb: "Baraka (walk / walks) to school every morning."',
        answer: 'walks — because Baraka is singular third-person (he) and it is a daily habit.',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to O-Level English communication skills.',
        explanation: 'Competence-based language learning emphasises four balanced skills: listening, speaking, reading, and writing applied to real-life situations.',
        keyTakeaway: 'Practise speaking complete sentences aloud daily.',
      },
      {
        sourceLabel: 'Approved Secondary Textbook Style',
        sourceType: 'Approved Secondary Reference Style',
        verificationNote: 'Consult your school grammar book for full verb tables.',
        explanation: 'Consistent tense control keeps narratives logical. Avoid switching randomly between past and present within the same paragraph unless clearly changing time frame.',
        keyTakeaway: 'Check tense agreement in every sentence before submitting.',
      },
      {
        sourceLabel: 'Listening & Shadowing Tip',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Speaking practice strategy.',
        explanation: 'Open the interactive Language Studio, listen to each sentence slowly, then repeat it aloud twice copying the rhythm and stress.',
        keyTakeaway: 'Hearing and repeating strengthens both pronunciation and spelling.',
      },
    ],
    references: [
      {
        title: 'English for Secondary Schools, Student’s Book',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
    ],
    updatedAt: '2026-12-10',
  },
  {
    id: 'civ-f1-citizenship',
    subjectId: 'civics',
    subjectName: 'Civics',
    formLevel: 'Form 1',
    topicNumber: 4,
    title: 'Responsible Citizenship & Life Skills',
    subtopics: ['Who is a Citizen?', 'Rights & Duties', 'Decision-Making Skills'],
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    contentStatus: 'sample_demo',
    objectives: [
      'Define citizenship and distinguish between rights and responsibilities.',
      'Give examples of how students show responsibility at school and in the community.',
    ],
    definitions: [
      { term: 'Citizen', simpleMeaning: 'A person who legally belongs to a country and enjoys its protection and rights.' },
      { term: 'Civic Duty', simpleMeaning: 'Something every citizen should do to help the country, like obeying laws and protecting the environment.' },
    ],
    explanations: [
      {
        heading: 'Rights Go Together with Responsibilities',
        body: 'Every right comes with a duty. If you have the right to education, your duty is to attend classes, study honestly, and respect teachers and classmates. If you have the right to a clean environment, your duty is to keep your school compound clean.',
      },
    ],
    examples: [
      {
        title: 'Example: Protecting School Property',
        scenario: 'A student notices a broken desk and leaking tap at school.',
        solution: 'A responsible citizen reports the leak immediately to prevent water waste instead of ignoring it.',
      },
    ],
    interactiveLabId: 'video_walkthrough',
    importantPoints: [
      'Rights and duties balance each other in a peaceful society.',
      'Respect, honesty, and teamwork are core life skills.',
    ],
    summary: 'Good citizenship means knowing your rights, obeying fair laws, caring for shared property, and contributing positively to your community.',
    revisionQuestions: [
      {
        question: '1. Give two responsibilities of a student at school.',
        answer: 'Attending lessons on time, studying diligently, respecting teachers and peers, and protecting school property.',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to Form 1 Civics topics.',
        explanation: 'Citizenship involves legal membership in a nation paired with active, ethical participation in social, economic, and political life.',
        keyTakeaway: 'Exam answers should clearly separate "rights" from "responsibilities".',
      },
      {
        sourceLabel: 'Everyday Community View',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Simple reflection guide.',
        explanation: 'Think of a family home: everyone enjoys food and shelter (rights), and everyone helps keep the home clean and respectful (duties). A nation works the same way.',
        keyTakeaway: 'A strong nation is built by active, caring young citizens.',
      },
    ],
    references: [
      {
        title: 'Civics for Secondary Schools, Student’s Book (Form One)',
        publisherOrBody: 'Tanzania Institute of Education (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
    ],
    updatedAt: '2026-12-06',
  },
  {
    id: 'kis-f2-ufahamu',
    subjectId: 'kiswahili',
    subjectName: 'Kiswahili',
    formLevel: 'Form 2',
    topicNumber: 3,
    title: 'Ufahamu na Uandishi wa Insha (Comprehension & Essay Writing)',
    subtopics: ['Kusoma kwa Makini', 'Muundo wa Insha', 'Matumizi ya Alama za Uandishi'],
    estimatedMinutes: 14,
    difficulty: 'Intermediate',
    contentStatus: 'sample_demo',
    objectives: [
      'Kutambua mawazo makuu katika kifungu cha habari (ufahamu).',
      'Kupanga insha katika sehemu tatu kuu: utangulizi, kiini, na hitimisho.',
    ],
    definitions: [
      { term: 'Ufahamu', simpleMeaning: 'Understanding what you read or hear so well that you can answer questions in your own words.' },
      { term: 'Insha', simpleMeaning: 'A structured essay written on a specific topic with clear paragraphs.' },
      { term: 'Hitimisho', simpleMeaning: 'The closing paragraph that summarises the main point of an essay.' },
    ],
    explanations: [
      {
        heading: 'Simple Structure of a Good Insha',
        body: 'Start with a short title (Kichwa cha Habari) in capital letters. Write an Introduction (Utangulizi) explaining the topic, a Body (Kiini) with 3–4 focused paragraphs each presenting one idea, and a Conclusion (Hitimisho) wrapping up your message clearly.',
      },
    ],
    examples: [
      {
        title: 'Mfano wa Kichwa cha Insha',
        scenario: 'Mada: Umuhimu wa kutunza mazingira shuleni.',
        solution: 'Kichwa: UMUHIMU WA KUTUNZA MAZINGIRA SHULENI.\nUtangulizi: Eleza maana ya mazingira safi na kwa nini ni muhimu kwa afya na masomo.',
      },
    ],
    interactiveLabId: 'language_studio',
    importantPoints: [
      'Read the passage twice before answering comprehension questions.',
      'Keep each paragraph focused on one main idea.',
    ],
    summary: 'Ufahamu mzuri na uandishi bora wa insha huhitaji kusoma kwa makini, kupanga mawazo kimantiki, na kutumia lugha fasaha.',
    revisionQuestions: [
      {
        question: '1. Taja sehemu tatu kuu za insha ya kawaida.',
        answer: 'Utangulizi, Kiini (Maudhui), na Hitimisho (pamoja na kichwa cha habari juu).',
      },
    ],
    compareExplanations: [
      {
        sourceLabel: 'TIE-Aligned Summary',
        sourceType: 'TIE-Aligned Summary',
        verificationNote: 'Sample demonstration aligned to Form 2 Kiswahili.',
        explanation: 'Uandishi wa insha za kiuamilifu na kiubunifu huzingatia usahihi wa sarufi, mtiririko mzuri wa aya, na matumizi sahihi ya alama za uandishi.',
        keyTakeaway: 'Write clear topic sentences in every paragraph.',
      },
      {
        sourceLabel: 'Quick Revision Tip',
        sourceType: 'Simple Analogy & Exam Focus',
        verificationNote: 'Memory guide for students.',
        explanation: 'Think of an essay like a journey: Utangulizi shows where you are going, Kiini takes the reader along the road, and Hitimisho arrives safely at the destination.',
        keyTakeaway: 'Plan 3 quick bullet points before you start writing.',
      },
    ],
    references: [
      {
        title: 'Kiswahili kwa Shule za Sekondari, Kitabu cha Mwanafunzi',
        publisherOrBody: 'Taasisi ya Elimu Tanzania (TIE)',
        sourceCategory: 'TIE Curriculum / Textbook',
        verificationStatus: 'General reference — verify edition/year in your school copy',
      },
    ],
    updatedAt: '2026-12-07',
  },
];
