import { CalculatorConfig } from '@/types/calculator';

export const constructionCalculators: CalculatorConfig[] = [
  {
    slug: 'area-calculator',
    title: 'Area Calculator',
    description: 'Calculate the area of common shapes: rectangle, circle, triangle, and square in sq ft, sq m, etc.',
    category: 'construction',
    icon: 'Square',
    keywords: ['area calculator', 'square feet calculator', 'area of rectangle'],
    fields: [
      { name: 'shape', label: 'Shape', type: 'select', defaultValue: 'rectangle', options: [{ label: 'Rectangle', value: 'rectangle' }, { label: 'Circle', value: 'circle' }, { label: 'Triangle', value: 'triangle' }, { label: 'Square', value: 'square' }] },
      { name: 'length', label: 'Length / Radius / Side (ft)', type: 'number', defaultValue: 20, min: 0 },
      { name: 'width', label: 'Width / Height (ft)', type: 'number', defaultValue: 15, min: 0 },
    ],
    calculate: (v) => {
      let area: number;
      if (v.shape === 'rectangle') area = v.length * v.width;
      else if (v.shape === 'circle') area = Math.PI * v.length * v.length;
      else if (v.shape === 'triangle') area = 0.5 * v.length * v.width;
      else area = v.length * v.length;
      return [
        { label: 'Area (sq ft)', value: area.toFixed(2), suffix: ' sq ft', highlight: true },
        { label: 'Area (sq m)', value: (area * 0.0929).toFixed(2), suffix: ' sq m' },
        { label: 'Area (sq yards)', value: (area / 9).toFixed(2), suffix: ' sq yd' },
      ];
    },
    formula: 'Rectangle: L×W | Circle: πr² | Triangle: ½×b×h | Square: s²',
    formulaExplanation: 'Different formulas apply based on shape type.',
    example: { input: 'Rectangle: 20ft × 15ft', output: 'Area: 300 sq ft = 27.87 sq m' },
    faqs: [
      { question: 'How to convert sq ft to sq m?', answer: 'Multiply sq ft by 0.0929 to get sq m. 1 sq m = 10.764 sq ft.' },
    ],
    relatedSlugs: ['concrete-calculator', 'paint-calculator', 'tile-calculator'],
  },
  {
    slug: 'concrete-calculator',
    title: 'Concrete Calculator',
    description: 'Calculate the amount of concrete (cement, sand, aggregate) needed for your construction project.',
    category: 'construction',
    icon: 'Box',
    keywords: ['concrete calculator', 'cement calculator', 'concrete mix calculator India'],
    fields: [
      { name: 'length', label: 'Length (ft)', type: 'number', defaultValue: 10, min: 0 },
      { name: 'width', label: 'Width (ft)', type: 'number', defaultValue: 10, min: 0 },
      { name: 'depth', label: 'Depth/Thickness (inches)', type: 'number', defaultValue: 6, min: 0 },
    ],
    calculate: (v) => {
      const volumeCuFt = v.length * v.width * (v.depth / 12);
      const volumeCuM = volumeCuFt * 0.0283168;
      const bags50kg = volumeCuM * 6.25; // approx for M20 mix
      return [
        { label: 'Volume', value: volumeCuFt.toFixed(2), suffix: ' cu ft' },
        { label: 'Volume', value: volumeCuM.toFixed(2), suffix: ' cu m', highlight: true },
        { label: 'Cement Bags (50kg, M20)', value: Math.ceil(bags50kg), suffix: ' bags' },
        { label: 'Sand (cu ft)', value: (volumeCuFt * 0.44).toFixed(1), suffix: ' cu ft' },
        { label: 'Aggregate (cu ft)', value: (volumeCuFt * 0.88).toFixed(1), suffix: ' cu ft' },
      ];
    },
    formula: 'Volume = L × W × D (in consistent units)',
    formulaExplanation: 'Calculate volume in cubic feet/meters, then estimate cement, sand, and aggregate based on M20 mix ratio (1:1.5:3).',
    example: { input: '10ft × 10ft × 6 inches', output: 'Volume: 50 cu ft | ~9 bags cement' },
    faqs: [
      { question: 'How many bags of cement per cubic meter?', answer: 'For M20 grade concrete (1:1.5:3 mix), approximately 8 bags of 50kg cement are needed per cubic meter.' },
    ],
    relatedSlugs: ['area-calculator', 'brick-calculator', 'paint-calculator'],
  },
  {
    slug: 'paint-calculator',
    title: 'Paint Calculator',
    description: 'Calculate how much paint you need for your room or wall based on area and coverage.',
    category: 'construction',
    icon: 'Paintbrush',
    keywords: ['paint calculator', 'wall paint calculator India', 'how much paint do I need'],
    fields: [
      { name: 'length', label: 'Room Length (ft)', type: 'number', defaultValue: 15, min: 0 },
      { name: 'width', label: 'Room Width (ft)', type: 'number', defaultValue: 12, min: 0 },
      { name: 'height', label: 'Wall Height (ft)', type: 'number', defaultValue: 10, min: 0 },
      { name: 'coats', label: 'Number of Coats', type: 'number', defaultValue: 2, min: 1, max: 5 },
      { name: 'coverage', label: 'Coverage per Litre (sq ft)', type: 'number', defaultValue: 120, min: 10 },
    ],
    calculate: (v) => {
      const wallArea = 2 * (v.length + v.width) * v.height;
      const doorWindowArea = wallArea * 0.15; // 15% deduction
      const paintableArea = (wallArea - doorWindowArea) * v.coats;
      const litresNeeded = paintableArea / v.coverage;
      return [
        { label: 'Total Wall Area', value: wallArea.toFixed(0), suffix: ' sq ft' },
        { label: 'Paintable Area (after 15% deduction)', value: (wallArea - doorWindowArea).toFixed(0), suffix: ' sq ft' },
        { label: 'Paint Needed', value: litresNeeded.toFixed(1), suffix: ' litres', highlight: true },
        { label: 'Approximate Cost (₹300/L)', value: Math.round(litresNeeded * 300).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'Wall Area = 2 × (L + W) × H | Paint = Area × Coats / Coverage',
    formulaExplanation: 'Calculate total wall area, subtract 15% for doors/windows, multiply by coats, divide by coverage per litre.',
    example: { input: 'Room: 15×12ft, Height: 10ft, 2 coats', output: 'Paint Needed: ~7.7 litres' },
    faqs: [
      { question: 'How much area does 1 litre of paint cover?', answer: 'Most interior paints cover 100-130 sq ft per litre per coat. Premium paints may cover up to 150 sq ft.' },
    ],
    relatedSlugs: ['area-calculator', 'tile-calculator', 'concrete-calculator'],
  },
  {
    slug: 'tile-calculator',
    title: 'Tile Calculator',
    description: 'Calculate the number of tiles needed for your floor or wall with wastage allowance.',
    category: 'construction',
    icon: 'Grid3x3',
    keywords: ['tile calculator', 'floor tile calculator', 'how many tiles do I need'],
    fields: [
      { name: 'areaLength', label: 'Room Length (ft)', type: 'number', defaultValue: 15, min: 0 },
      { name: 'areaWidth', label: 'Room Width (ft)', type: 'number', defaultValue: 12, min: 0 },
      { name: 'tileSize', label: 'Tile Size', type: 'select', defaultValue: '2', options: [{ label: '1×1 ft', value: '1' }, { label: '2×2 ft', value: '2' }, { label: '1.5×1.5 ft', value: '1.5' }, { label: '1×2 ft (60×120cm)', value: '1x2' }] },
      { name: 'wastage', label: 'Wastage (%)', type: 'number', defaultValue: 10, min: 0, max: 30 },
    ],
    calculate: (v) => {
      const roomArea = v.areaLength * v.areaWidth;
      let tileArea: number;
      if (v.tileSize === '1x2') tileArea = 2;
      else tileArea = Number(v.tileSize) * Number(v.tileSize);
      const tilesExact = roomArea / tileArea;
      const tilesWithWastage = Math.ceil(tilesExact * (1 + v.wastage / 100));
      return [
        { label: 'Room Area', value: roomArea.toFixed(0), suffix: ' sq ft' },
        { label: 'Tiles Needed (exact)', value: Math.ceil(tilesExact) },
        { label: `Tiles with ${v.wastage}% Wastage`, value: tilesWithWastage, highlight: true },
        { label: 'Boxes (4 tiles/box)', value: Math.ceil(tilesWithWastage / 4), suffix: ' boxes' },
      ];
    },
    formula: 'Tiles = (Room Area / Tile Area) × (1 + Wastage%)',
    formulaExplanation: 'Divide room area by individual tile area, then add wastage percentage for cuts and breakage.',
    example: { input: 'Room: 15×12ft | Tile: 2×2ft | Wastage: 10%', output: 'Tiles Needed: 50 tiles' },
    faqs: [
      { question: 'How much wastage should I allow for tiles?', answer: 'Allow 10% wastage for simple layouts and 15% for diagonal or complex patterns. Odd-shaped rooms may need more.' },
    ],
    relatedSlugs: ['area-calculator', 'paint-calculator', 'brick-calculator'],
  },
  {
    slug: 'brick-calculator',
    title: 'Brick Calculator',
    description: 'Calculate the number of bricks needed for a wall based on wall dimensions and brick size.',
    category: 'construction',
    icon: 'Layers',
    keywords: ['brick calculator', 'brick wall calculator India', 'how many bricks for wall'],
    fields: [
      { name: 'length', label: 'Wall Length (ft)', type: 'number', defaultValue: 20, min: 0 },
      { name: 'height', label: 'Wall Height (ft)', type: 'number', defaultValue: 10, min: 0 },
      { name: 'thickness', label: 'Wall Thickness', type: 'select', defaultValue: '9', options: [{ label: '4.5 inch (half brick)', value: '4.5' }, { label: '9 inch (full brick)', value: '9' }] },
      { name: 'wastage', label: 'Wastage (%)', type: 'number', defaultValue: 10, min: 0, max: 30 },
    ],
    calculate: (v) => {
      const wallArea = v.length * v.height; // sq ft
      const bricksPerSqFt = Number(v.thickness) === 9 ? 13.5 : 6.75; // standard Indian bricks
      const bricksExact = wallArea * bricksPerSqFt;
      const bricksWithWastage = Math.ceil(bricksExact * (1 + v.wastage / 100));
      const cementBags = Math.ceil(bricksWithWastage * 0.002); // approx
      return [
        { label: 'Wall Area', value: wallArea.toFixed(0), suffix: ' sq ft' },
        { label: 'Bricks Needed', value: bricksWithWastage.toLocaleString('en-IN'), highlight: true },
        { label: 'Cement Bags (approx.)', value: cementBags, suffix: ' bags (50kg)' },
        { label: 'Sand (cu ft)', value: Math.ceil(bricksWithWastage * 0.001).toLocaleString('en-IN'), suffix: ' cu ft' },
      ];
    },
    formula: 'Bricks = Wall Area × Bricks per sq ft × (1 + Wastage%)',
    formulaExplanation: 'Standard Indian brick (9"×4.5"×3"): ~13.5 bricks per sq ft for 9" wall, ~6.75 for 4.5" wall.',
    example: { input: 'Wall: 20×10ft | 9 inch thick | 10% wastage', output: 'Bricks: ~2,970' },
    faqs: [
      { question: 'How many bricks in a square foot?', answer: 'For a 9-inch wall (single brick thickness), approximately 13.5 standard Indian bricks per square foot. For a 4.5-inch wall, about 6.75.' },
    ],
    relatedSlugs: ['concrete-calculator', 'area-calculator', 'tile-calculator'],
  },
];
