// wasteTaxonomy.ts — Deterministic waste classification database
// Recyclability scores, hazard levels, severity, and sustainability points are
// fixed here — NOT determined by AI. Gemini handles reasoning narrative only.

export type WasteKey =
  | 'tissue' | 'plastic_bottle' | 'plastic_bag' | 'cardboard'
  | 'office_paper' | 'battery' | 'aluminum_can' | 'food_waste'
  | 'glass_bottle' | 'smartphone' | 'laptop' | 'small_electronics'
  | 'charger_cable' | 'styrofoam' | 'metal_tin' | 'clothing'
  | 'light_bulb' | 'coffee_cup' | 'cooking_oil' | 'wet_wipes'
  | 'paint_chemical' | 'medicine' | 'rubber' | 'wood' | 'unknown';

export type HazardLevel = 'None' | 'Low' | 'Medium' | 'High' | 'Critical';
export type IconType = 'refresh' | 'zap' | 'leaf' | 'alert' | 'box';

export interface TaxonomyEntry {
  category: string;
  recyclable: number;
  hazard: HazardLevel;
  disposal: string;
  co2Label: string;
  co2Kg: number;
  iconType: IconType;
  color: string;
  keywords: string[];
  detectionTraits: string[];
  severityScore: number;
  sustainabilityPoints: number;
}

export type WasteTaxonomy = Record<WasteKey, TaxonomyEntry>;

export const wasteTaxonomy: WasteTaxonomy = {
  tissue: {
    category: 'Contaminated Paper Waste', recyclable: 3, hazard: 'Low',
    disposal: 'General Waste Bin', co2Label: '0.1 kg', co2Kg: 0.1,
    iconType: 'box', color: 'zinc',
    keywords: ['tissue', 'napkin', 'paper towel', 'facial tissue', 'kleenex'],
    detectionTraits: ['fibrous paper texture', 'absorbent cellulose', 'single-use item'],
    severityScore: 8, sustainabilityPoints: 0.1,
  },
  plastic_bottle: {
    category: 'PET Plastic', recyclable: 38, hazard: 'Low',
    disposal: 'Plastic Recycling Stream', co2Label: '1.8 kg', co2Kg: 1.8,
    iconType: 'refresh', color: 'green',
    keywords: ['plastic bottle','water bottle','pet bottle','drink bottle','beverage bottle','soda bottle','juice bottle','plastic container','hdpe bottle','mineral water','detergent bottle','shampoo bottle'],
    detectionTraits: ['transparent cylindrical shape', 'PET plastic texture', 'beverage container structure'],
    severityScore: 46, sustainabilityPoints: 0.9,
  },
  plastic_bag: {
    category: 'Soft Plastic Film', recyclable: 22, hazard: 'Low',
    disposal: 'Soft Plastic Drop-off Point', co2Label: '0.3 kg', co2Kg: 0.3,
    iconType: 'alert', color: 'yellow',
    keywords: ['plastic bag','grocery bag','shopping bag','carrier bag','bread bag','cling wrap','plastic film','poly bag'],
    detectionTraits: ['thin flexible film', 'lightweight polymer sheet', 'single-use packaging'],
    severityScore: 55, sustainabilityPoints: 0.3,
  },
  cardboard: {
    category: 'Cardboard / Paper', recyclable: 88, hazard: 'None',
    disposal: 'Paper Recycling Bin', co2Label: '2.1 kg', co2Kg: 2.1,
    iconType: 'refresh', color: 'amber',
    keywords: ['cardboard','paper box','carton','corrugated','shipping box','cereal box','pizza box','packing box','brown box'],
    detectionTraits: ['corrugated cellulose layers', 'kraft fiber structure', 'rigid sheet form'],
    severityScore: 12, sustainabilityPoints: 2.8,
  },
  office_paper: {
    category: 'Clean Office Paper', recyclable: 90, hazard: 'None',
    disposal: 'Paper Recycling Bin', co2Label: '1.5 kg', co2Kg: 1.5,
    iconType: 'refresh', color: 'amber',
    keywords: ['office paper','newspaper','magazine','paper','document','book','notebook','envelope','flyer','brochure','leaflet'],
    detectionTraits: ['flat cellulose sheet', 'processed white fiber', 'printed surface'],
    severityScore: 10, sustainabilityPoints: 2.0,
  },
  battery: {
    category: 'Electronic Hazardous Waste', recyclable: 55, hazard: 'High',
    disposal: 'Certified E-Waste Facility', co2Label: '4.2 kg', co2Kg: 4.2,
    iconType: 'alert', color: 'red',
    keywords: ['battery','aa battery','aaa battery','lithium battery','car battery','rechargeable battery','alkaline battery','button cell','coin battery','power cell'],
    detectionTraits: ['cylindrical metal casing', 'chemical storage cell', 'electrochemical unit'],
    severityScore: 78, sustainabilityPoints: 1.5,
  },
  aluminum_can: {
    category: 'Aluminum Metal Waste', recyclable: 97, hazard: 'None',
    disposal: 'Metal Recycling Facility', co2Label: '3.4 kg', co2Kg: 3.4,
    iconType: 'refresh', color: 'cyan',
    keywords: ['aluminum can','aluminium can','soda can','drink can','beer can','energy drink can','beverage can','pop can'],
    detectionTraits: ['metallic cylindrical form', 'lightweight alloy shell', 'printed beverage label'],
    severityScore: 8, sustainabilityPoints: 4.5,
  },
  food_waste: {
    category: 'Organic Waste', recyclable: 75, hazard: 'Low',
    disposal: 'Composting Facility / Green Bin', co2Label: '0.9 kg', co2Kg: 0.9,
    iconType: 'leaf', color: 'orange',
    keywords: ['food waste','food','banana peel','fruit peel','vegetable','coffee grounds','eggshell','organic','leftovers','rotten food','food scrap','compost','peel','core','produce'],
    detectionTraits: ['organic decomposable matter', 'biological substrate', 'moisture-rich material'],
    severityScore: 22, sustainabilityPoints: 1.2,
  },
  glass_bottle: {
    category: 'Glass Waste', recyclable: 90, hazard: 'None',
    disposal: 'Glass Recycling Bin', co2Label: '2.7 kg', co2Kg: 2.7,
    iconType: 'refresh', color: 'blue',
    keywords: ['glass bottle','glass jar','wine bottle','beer bottle','glass container','jar','mason jar','pickle jar','sauce bottle'],
    detectionTraits: ['transparent silicate structure', 'rigid inert glass form', 'sealed container'],
    severityScore: 10, sustainabilityPoints: 3.6,
  },
  smartphone: {
    category: 'Consumer Electronics Waste', recyclable: 45, hazard: 'High',
    disposal: 'Manufacturer Take-Back Program', co2Label: '5.1 kg', co2Kg: 5.1,
    iconType: 'zap', color: 'red',
    keywords: ['smartphone','mobile phone','cell phone','iphone','android','phone','tablet','ipad'],
    detectionTraits: ['multi-layer PCB assembly', 'lithium battery integration', 'rare earth components'],
    severityScore: 82, sustainabilityPoints: 2.1,
  },
  laptop: {
    category: 'Large Electronics Waste', recyclable: 35, hazard: 'High',
    disposal: 'Certified E-Waste Recycler', co2Label: '6.8 kg', co2Kg: 6.8,
    iconType: 'zap', color: 'red',
    keywords: ['laptop','notebook computer','macbook','computer','desktop','monitor','keyboard','mouse','printer','circuit board','pcb'],
    detectionTraits: ['complex electronics chassis', 'multiple hazardous materials', 'circuit board array'],
    severityScore: 88, sustainabilityPoints: 1.8,
  },
  small_electronics: {
    category: 'Small Electronic Waste', recyclable: 40, hazard: 'Medium',
    disposal: 'E-Waste Drop-off Point', co2Label: '3.5 kg', co2Kg: 3.5,
    iconType: 'zap', color: 'orange',
    keywords: ['headphones','earphones','speaker','calculator','remote control','camera','radio','electric shaver','hair dryer','small appliance','electronic device','gadget'],
    detectionTraits: ['mixed electronic components', 'polymer and metal assembly', 'circuit elements'],
    severityScore: 65, sustainabilityPoints: 1.4,
  },
  charger_cable: {
    category: 'Electronic Accessories Waste', recyclable: 38, hazard: 'Low',
    disposal: 'E-Waste Collection Bin', co2Label: '1.2 kg', co2Kg: 1.2,
    iconType: 'zap', color: 'orange',
    keywords: ['charger','usb cable','charging cable','power adapter','cable','power cord','extension cord','wire','usb'],
    detectionTraits: ['copper wire conductors', 'polymer insulation coat', 'electronic connector ends'],
    severityScore: 42, sustainabilityPoints: 0.8,
  },
  styrofoam: {
    category: 'Non-Recyclable Plastic Foam', recyclable: 18, hazard: 'Medium',
    disposal: 'Specialist EPS Drop-off or General Waste', co2Label: '1.0 kg', co2Kg: 1.0,
    iconType: 'alert', color: 'yellow',
    keywords: ['styrofoam','polystyrene','foam','eps foam','packing foam','foam cup','foam container','foam box'],
    detectionTraits: ['expanded polymer bead matrix', 'non-biodegradable foam cell', 'petroleum derivative'],
    severityScore: 62, sustainabilityPoints: 0.2,
  },
  metal_tin: {
    category: 'Steel / Tin Metal Waste', recyclable: 85, hazard: 'None',
    disposal: 'Metal Recycling Bin', co2Label: '2.8 kg', co2Kg: 2.8,
    iconType: 'refresh', color: 'zinc',
    keywords: ['tin can','food can','steel can','metal can','canned food','soup can','paint can','aerosol can','spray can'],
    detectionTraits: ['steel sheet construction', 'coated inner lining', 'crimped seam edges'],
    severityScore: 15, sustainabilityPoints: 3.2,
  },
  clothing: {
    category: 'Textile Waste', recyclable: 60, hazard: 'None',
    disposal: 'Textile Donation Center or Recycling', co2Label: '1.8 kg', co2Kg: 1.8,
    iconType: 'refresh', color: 'purple',
    keywords: ['clothing','clothes','shirt','pants','fabric','textile','garment','shoe','sneaker','cloth'],
    detectionTraits: ['woven textile fiber', 'natural or synthetic blend', 'garment construction'],
    severityScore: 28, sustainabilityPoints: 1.8,
  },
  light_bulb: {
    category: 'Lighting Waste', recyclable: 50, hazard: 'Medium',
    disposal: 'Household Hazardous Waste Facility', co2Label: '1.1 kg', co2Kg: 1.1,
    iconType: 'alert', color: 'yellow',
    keywords: ['light bulb','fluorescent','cfl bulb','led bulb','light globe','tube light','neon tube','mercury lamp'],
    detectionTraits: ['glass envelope shell', 'phosphor or filament element', 'metal base connector'],
    severityScore: 52, sustainabilityPoints: 0.9,
  },
  coffee_cup: {
    category: 'Composite Paper Waste', recyclable: 15, hazard: 'None',
    disposal: 'General Waste (not recyclable due to plastic lining)', co2Label: '0.2 kg', co2Kg: 0.2,
    iconType: 'alert', color: 'amber',
    keywords: ['coffee cup','paper cup','takeaway cup','disposable cup','hot cup','paper coffee cup'],
    detectionTraits: ['paper-plastic composite', 'PE inner lining', 'single-use disposable form'],
    severityScore: 38, sustainabilityPoints: 0.2,
  },
  cooking_oil: {
    category: 'Liquid Organic Waste', recyclable: 70, hazard: 'Medium',
    disposal: 'Cooking Oil Drop-off or Biodiesel Collection', co2Label: '1.3 kg', co2Kg: 1.3,
    iconType: 'leaf', color: 'orange',
    keywords: ['cooking oil','vegetable oil','frying oil','used oil','palm oil','olive oil bottle'],
    detectionTraits: ['viscous organic liquid', 'hydrophobic compound', 'used cooking medium'],
    severityScore: 35, sustainabilityPoints: 1.1,
  },
  wet_wipes: {
    category: 'Non-Recyclable Composite Waste', recyclable: 5, hazard: 'Low',
    disposal: 'General Waste Bin (never flush)', co2Label: '0.1 kg', co2Kg: 0.1,
    iconType: 'alert', color: 'zinc',
    keywords: ['wet wipes','baby wipes','disinfectant wipe','cleaning wipe','moist towelette','flushable wipe'],
    detectionTraits: ['polyester fiber blend', 'moisture-saturated composite', 'non-flushable material'],
    severityScore: 42, sustainabilityPoints: 0.1,
  },
  paint_chemical: {
    category: 'Hazardous Chemical Waste', recyclable: 20, hazard: 'Critical',
    disposal: 'Hazardous Waste Collection Event', co2Label: '2.5 kg', co2Kg: 2.5,
    iconType: 'alert', color: 'red',
    keywords: ['paint','solvent','chemical','cleaning product','bleach','acid','pesticide','herbicide','toxic','hazardous liquid'],
    detectionTraits: ['liquid hazardous compound', 'volatile organic content', 'reactive chemical agent'],
    severityScore: 92, sustainabilityPoints: 0.5,
  },
  medicine: {
    category: 'Pharmaceutical Waste', recyclable: 10, hazard: 'High',
    disposal: 'Pharmacy Take-Back Program', co2Label: '0.5 kg', co2Kg: 0.5,
    iconType: 'alert', color: 'red',
    keywords: ['medicine','medication','pill','tablet','capsule','prescription','drug','pharmaceutical','syringe','medical'],
    detectionTraits: ['pharmaceutical active compound', 'controlled chemical agent', 'sealed medical packaging'],
    severityScore: 75, sustainabilityPoints: 0.2,
  },
  rubber: {
    category: 'Rubber / Tire Waste', recyclable: 65, hazard: 'Low',
    disposal: 'Tire Retailer Take-Back or Rubber Recycler', co2Label: '2.0 kg', co2Kg: 2.0,
    iconType: 'box', color: 'zinc',
    keywords: ['rubber','tire','tyre','rubber glove','rubber band','hose','rubber mat'],
    detectionTraits: ['vulcanized polymer matrix', 'elastic hydrocarbon chain', 'durable molded form'],
    severityScore: 32, sustainabilityPoints: 1.5,
  },
  wood: {
    category: 'Wood Waste', recyclable: 70, hazard: 'None',
    disposal: 'Wood Recycling Facility or Composting', co2Label: '1.5 kg', co2Kg: 1.5,
    iconType: 'leaf', color: 'amber',
    keywords: ['wood','plank','wooden','timber','furniture','pallet','chopstick','wooden board','lumber'],
    detectionTraits: ['cellulose fiber matrix', 'natural lignin structure', 'biodegradable organic material'],
    severityScore: 18, sustainabilityPoints: 1.5,
  },
  unknown: {
    category: 'Unclassified Waste', recyclable: 30, hazard: 'Low',
    disposal: 'Manual Inspection Required — Contact local waste authority', co2Label: '0.5 kg', co2Kg: 0.5,
    iconType: 'box', color: 'zinc',
    keywords: [],
    detectionTraits: ['unidentified material composition', 'mixed or unclear substrate', 'requires manual inspection'],
    severityScore: 40, sustainabilityPoints: 0.0,
  },
};
