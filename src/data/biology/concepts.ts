import { CellOrganelle, DNABase, BodySystem, EcosystemComponent, BiologyConcept } from '@/types/biology';

export const CELL_ORGANELLES: CellOrganelle[] = [
  { id: 'nucleus', name: 'Nucleus', function: 'Contains genetic material (DNA) and controls cell activities including growth and reproduction.', foundIn: ['Both'], size: '5–10 μm', color: '#6366f1' },
  { id: 'mitochondria', name: 'Mitochondria', function: 'Powerhouse of the cell — carries out aerobic respiration to produce ATP energy.', foundIn: ['Both'], size: '1–10 μm', color: '#ef4444' },
  { id: 'ribosome', name: 'Ribosome', function: 'Site of protein synthesis — translates mRNA into polypeptide chains.', foundIn: ['Both'], size: '20–30 nm', color: '#f59e0b' },
  { id: 'endoplasmic-reticulum', name: 'Endoplasmic Reticulum', function: 'Rough ER synthesises proteins; smooth ER synthesises lipids and detoxifies.', foundIn: ['Both'], size: 'Network', color: '#10b981' },
  { id: 'golgi-apparatus', name: 'Golgi Apparatus', function: 'Modifies, packages, and dispatches proteins and lipids to their destinations.', foundIn: ['Both'], size: '1–3 μm', color: '#8b5cf6' },
  { id: 'cell-membrane', name: 'Cell Membrane', function: 'Semi-permeable phospholipid bilayer controlling substance entry and exit.', foundIn: ['Both'], size: '7–8 nm thick', color: '#06b6d4' },
  { id: 'cell-wall', name: 'Cell Wall', function: 'Rigid cellulose layer providing structural support and protection.', foundIn: ['Plant'], size: '0.1–10 μm', color: '#84cc16' },
  { id: 'chloroplast', name: 'Chloroplast', function: 'Site of photosynthesis — converts light energy into glucose using chlorophyll.', foundIn: ['Plant'], size: '5–10 μm', color: '#22c55e' },
  { id: 'vacuole', name: 'Large Central Vacuole', function: 'Maintains turgor pressure, stores water, ions, nutrients, and waste products.', foundIn: ['Plant'], size: 'Up to 90% of cell', color: '#3b82f6' },
  { id: 'lysosome', name: 'Lysosome', function: 'Contains digestive enzymes for breaking down waste material and cellular debris.', foundIn: ['Animal'], size: '0.1–1.2 μm', color: '#f97316' },
  { id: 'centriole', name: 'Centrioles', function: 'Organise spindle fibres during cell division (mitosis and meiosis).', foundIn: ['Animal'], size: '0.2 μm', color: '#ec4899' },
];

export const DNA_BASES: DNABase[] = [
  { letter: 'A', name: 'Adenine', type: 'Purine', complement: 'T', color: '#ef4444' },
  { letter: 'T', name: 'Thymine', type: 'Pyrimidine', complement: 'A', color: '#3b82f6' },
  { letter: 'G', name: 'Guanine', type: 'Purine', complement: 'C', color: '#22c55e' },
  { letter: 'C', name: 'Cytosine', type: 'Pyrimidine', complement: 'G', color: '#f59e0b' },
];

export const BODY_SYSTEMS: BodySystem[] = [
  { id: 'circulatory', name: 'Circulatory System', organs: ['Heart', 'Arteries', 'Veins', 'Capillaries', 'Blood'], functions: ['Transports oxygen, nutrients, and hormones', 'Removes CO₂ and metabolic waste', 'Maintains body temperature'], color: '#ef4444' },
  { id: 'respiratory', name: 'Respiratory System', organs: ['Trachea', 'Bronchi', 'Lungs', 'Alveoli', 'Diaphragm'], functions: ['Gas exchange (O₂ in, CO₂ out)', 'Ventilation of lungs', 'pH regulation of blood'], color: '#3b82f6' },
  { id: 'digestive', name: 'Digestive System', organs: ['Mouth', 'Oesophagus', 'Stomach', 'Small Intestine', 'Large Intestine', 'Liver', 'Pancreas'], functions: ['Mechanical and chemical digestion', 'Nutrient absorption', 'Egestion of waste'], color: '#f59e0b' },
  { id: 'nervous', name: 'Nervous System', organs: ['Brain', 'Spinal Cord', 'Peripheral Nerves', 'Sensory Receptors'], functions: ['Electrical impulse transmission', 'Reflex arcs', 'Voluntary and involuntary responses'], color: '#8b5cf6' },
  { id: 'skeletal', name: 'Skeletal & Muscular System', organs: ['Bones', 'Cartilage', 'Ligaments', 'Tendons', 'Skeletal Muscle'], functions: ['Support and protection', 'Movement via antagonistic muscle pairs', 'Red blood cell production in bone marrow'], color: '#64748b' },
  { id: 'excretory', name: 'Excretory System', organs: ['Kidneys', 'Ureters', 'Bladder', 'Urethra', 'Skin'], functions: ['Filtration and osmoregulation', 'Urea removal', 'Water and salt balance'], color: '#06b6d4' },
  { id: 'reproductive', name: 'Reproductive System', organs: ['Ovaries / Testes', 'Uterus / Vas Deferens', 'Placenta (during pregnancy)'], functions: ['Gamete production (ova and sperm)', 'Fertilisation and embryo development', 'Hormone secretion (oestrogen, testosterone)'], color: '#ec4899' },
  { id: 'endocrine', name: 'Endocrine System', organs: ['Pituitary Gland', 'Thyroid', 'Adrenal Glands', 'Pancreas (Islets of Langerhans)', 'Gonads'], functions: ['Hormone secretion into bloodstream', 'Growth and metabolism regulation', 'Blood glucose homeostasis (insulin/glucagon)'], color: '#a855f7' },
];

export const ECOSYSTEM_FOOD_CHAIN: EcosystemComponent[] = [
  { id: 'grass', name: 'Grass (Producer)', type: 'Producer', trophicLevel: 1, energyPercentage: 100 },
  { id: 'grasshopper', name: 'Grasshopper', type: 'Primary Consumer', trophicLevel: 2, energyPercentage: 10 },
  { id: 'frog', name: 'Frog', type: 'Secondary Consumer', trophicLevel: 3, energyPercentage: 1 },
  { id: 'snake', name: 'Snake', type: 'Tertiary Consumer', trophicLevel: 4, energyPercentage: 0.1 },
  { id: 'fungi', name: 'Decomposers (Fungi & Bacteria)', type: 'Decomposer', trophicLevel: 0, energyPercentage: 0 },
];

export const BIOLOGY_CONCEPTS: BiologyConcept[] = [
  { id: 'photosynthesis', title: 'Photosynthesis', domain: 'Plant Biology', description: 'The process by which green plants convert light energy into chemical energy (glucose), using CO₂ and H₂O, releasing O₂.', keyTerms: ['Chlorophyll', 'Light-dependent reactions', 'Calvin cycle', 'Glucose', 'Stroma', 'Thylakoid'] },
  { id: 'respiration', title: 'Cellular Respiration', domain: 'Cell Biology', description: 'Metabolic process that breaks down glucose to release ATP energy. Aerobic respiration uses O₂; anaerobic does not.', keyTerms: ['Glycolysis', 'Krebs cycle', 'Electron transport chain', 'ATP', 'Anaerobic', 'Lactic acid'] },
  { id: 'mitosis', title: 'Mitosis & Cell Division', domain: 'Cell Biology', description: 'Nuclear division producing two genetically identical daughter cells, essential for growth and repair.', keyTerms: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase', 'Cytokinesis', 'Chromatids'] },
  { id: 'meiosis', title: 'Meiosis', domain: 'Genetics & Heredity', description: 'Reduction division producing four genetically unique haploid gametes, introducing variation through crossing over.', keyTerms: ['Haploid', 'Diploid', 'Crossing over', 'Independent assortment', 'Gametes'] },
  { id: 'dna-structure', title: 'DNA Structure & Replication', domain: 'Genetics & Heredity', description: 'Double helix of complementary base pairs (A-T, G-C) joined by hydrogen bonds. Semi-conservative replication.', keyTerms: ['Nucleotide', 'Double helix', 'Base pairing', 'Helicase', 'DNA polymerase', 'Semi-conservative'] },
  { id: 'natural-selection', title: 'Natural Selection & Evolution', domain: 'Evolution & Classification', description: 'Organisms with favourable heritable traits survive and reproduce more, driving evolutionary change over generations.', keyTerms: ['Variation', 'Selection pressure', 'Survival of the fittest', 'Adaptation', 'Speciation'] },
  { id: 'ecology-energy', title: 'Energy Flow in Ecosystems', domain: 'Ecology & Environment', description: 'Energy enters ecosystems via photosynthesis and flows through trophic levels. Only ~10% transfers between levels.', keyTerms: ['Trophic level', 'Food chain', 'Food web', 'Biomass', 'Energy pyramid', '10% rule'] },
  { id: 'homeostasis', title: 'Homeostasis', domain: 'Human Anatomy & Physiology', description: 'Maintenance of stable internal conditions (temperature, blood glucose, water balance) through negative feedback loops.', keyTerms: ['Negative feedback', 'Thermoregulation', 'Insulin', 'Glucagon', 'Osmoregulation', 'ADH'] },
];
