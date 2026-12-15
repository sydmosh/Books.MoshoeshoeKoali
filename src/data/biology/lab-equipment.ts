import { BiologyEquipmentItem } from '@/types/biology-lab';

// Relevant experiment slugs (kept in sync with src/data/biology/experiments.ts)
export const BIOLOGY_EQUIPMENT: BiologyEquipmentItem[] = [
  {
    id: 'microscope',
    name: 'Light Microscope',
    category: 'Optics',
    function: 'Magnifies small specimens using objective and eyepiece lenses.',
    correctUse: 'Carry with one hand on the arm and one under the base. Start at low power, focus, then increase magnification.',
    safety: 'Protect lenses; never use the coarse focus at high power. Return to low power before removing a slide.',
    relevantExperimentSlugs: ['cell-biology-microscopy', 'photosynthesis-starch', 'ecology-quadrat'],
  },
  { id: 'slides', name: 'Microscope Slides', category: 'Optics', function: 'Flat glass plates that hold specimens.', correctUse: 'Place a thin specimen in the centre of the slide.', safety: 'Edges may be sharp; handle carefully.', relevantExperimentSlugs: ['cell-biology-microscopy'] },
  { id: 'coverslips', name: 'Coverslips', category: 'Optics', function: 'Thin glass squares that flatten and protect wet mounts.', correctUse: 'Lower gently at an angle to avoid air bubbles.', safety: 'Very thin glass — avoid breakage and cuts.', relevantExperimentSlugs: ['cell-biology-microscopy'] },
  { id: 'dropper', name: 'Dropper / Pasteur Pipette', category: 'Glassware', function: 'Transfers small volumes of liquid or stain.', correctUse: 'Squeeze bulb, place tip in liquid, release slowly.', safety: 'Do not mouth-pipette.', relevantExperimentSlugs: ['cell-biology-microscopy', 'food-test-starch', 'food-test-reducing-sugar', 'food-test-protein', 'food-test-lipid'] },
  { id: 'test-tubes', name: 'Test Tubes', category: 'Glassware', function: 'Holds small volumes of liquid for reactions.', correctUse: 'Never fill more than one-third; heat with a test-tube holder.', safety: 'Glass — avoid knocking; point away from people when heating.', relevantExperimentSlugs: ['food-test-starch', 'food-test-reducing-sugar', 'food-test-protein', 'food-test-lipid', 'respiration-seeds'] },
  { id: 'test-tube-rack', name: 'Test-Tube Rack', category: 'Glassware', function: 'Holds test tubes upright.', correctUse: 'Place tubes in holes.', safety: 'Stable surface only.', relevantExperimentSlugs: ['food-test-starch', 'food-test-reducing-sugar', 'food-test-protein', 'food-test-lipid'] },
  { id: 'beaker', name: 'Beaker', category: 'Glassware', function: 'Holds and measures approximate volumes of liquids.', correctUse: 'Use for mixing and heating; read meniscus at eye level.', safety: 'Hot contents — use tongs.', relevantExperimentSlugs: ['food-test-starch', 'transpiration-rate', 'respiration-seeds'] },
  { id: 'measuring-cylinder', name: 'Measuring Cylinder', category: 'Measuring', function: 'Measures liquid volume accurately.', correctUse: 'Read the bottom of the meniscus at eye level.', safety: 'Glass — avoid dropping.', relevantExperimentSlugs: ['ecology-quadrat', 'transpiration-rate'] },
  { id: 'thermometer', name: 'Thermometer', category: 'Measuring', function: 'Measures temperature.', correctUse: 'Do not use as a stirrer.', safety: 'Glass and mercury/alcohol — handle with care, never shake aggressively.', relevantExperimentSlugs: ['enzyme-temperature', 'enzyme-ph', 'transpiration-rate', 'respiration-seeds'] },
  { id: 'balance', name: 'Top-pan Balance', category: 'Measuring', function: 'Measures mass.', correctUse: 'Tare with container first; place sample gently.', safety: 'No hazard.', relevantExperimentSlugs: ['food-test-starch'] },
  { id: 'stopwatch', name: 'Stopwatch', category: 'Measuring', function: 'Times intervals accurately.', correctUse: 'Start/stop at the exact event.', safety: 'No hazard.', relevantExperimentSlugs: ['enzyme-temperature', 'enzyme-ph', 'pulse-exercise', 'transpiration-rate', 'respiration-seeds'] },
  { id: 'ruler', name: 'Ruler / Metre Rule', category: 'Measuring', function: 'Measures length.', correctUse: 'Read at eye level; align start at zero.', safety: 'No hazard.', relevantExperimentSlugs: ['cell-biology-microscopy', 'ecology-quadrat', 'ecology-transect'] },
  { id: 'scalpel', name: 'Scalpel', category: 'Cutting', function: 'Cuts thin sections of specimens.', correctUse: 'Always cut away from the body; use a tile.', safety: 'Very sharp — store covered; report cuts.', relevantExperimentSlugs: ['cell-biology-microscopy', 'photosynthesis-starch'] },
  { id: 'forceps', name: 'Forceps', category: 'Cutting', function: 'Holds small specimens and coverslips.', correctUse: 'Grip gently to avoid crushing specimens.', safety: 'Points are sharp.', relevantExperimentSlugs: ['cell-biology-microscopy', 'photosynthesis-starch'] },
  { id: 'petri-dish', name: 'Petri Dish', category: 'Glassware', function: 'Shallow dish for specimens or cultures.', correctUse: 'Keep lid on except when placing specimen.', safety: 'Do NOT culture microorganisms; observe only.', relevantExperimentSlugs: ['ecology-quadrat'] },
  { id: 'hand-lens', name: 'Hand Lens / Magnifying Glass', category: 'Optics', function: 'Low-power magnification of specimens.', correctUse: 'Hold close to the eye and move specimen.', safety: 'No hazard.', relevantExperimentSlugs: ['ecology-quadrat', 'ecology-transect', 'flowering-plant'] },
  { id: 'quadrat', name: 'Quadrat', category: 'Sampling', function: 'A square frame for sampling organisms in an area.', correctUse: 'Place randomly or systematically; count organisms inside.', safety: 'No hazard.', relevantExperimentSlugs: ['ecology-quadrat', 'ecology-transect'] },
  { id: 'measuring-tape', name: 'Measuring Tape', category: 'Measuring', function: 'Measures longer distances for transects.', correctUse: 'Keep taut and straight.', safety: 'No hazard.', relevantExperimentSlugs: ['ecology-transect'] },
  { id: 'light-source', name: 'Lamp / Light Source', category: 'General', function: 'Provides light for microscopy or experiments.', correctUse: 'Position to illuminate specimen without glare.', safety: 'Do not look directly at bright bulbs; avoid overheating.', relevantExperimentSlugs: ['cell-biology-microscopy', 'photosynthesis-starch'] },
  { id: 'potometer', name: 'Potometer', category: 'General', function: 'Measures rate of water uptake by a shoot (transpiration).', correctUse: 'Seal shoot airtight; record bubble movement over time.', safety: 'Glass capillary — handle carefully.', relevantExperimentSlugs: ['transpiration-rate'] },
  { id: 'boiling-tube', name: 'Boiling Tube', category: 'Glassware', function: 'Larger tube for heating reactions.', correctUse: 'Heat with a holder; never seal.', safety: 'Glass — avoid thermal shock.', relevantExperimentSlugs: ['food-test-reducing-sugar', 'food-test-protein'] },
  { id: 'safety-goggles', name: 'Safety Goggles', category: 'Safety', function: 'Protects eyes from splashes and debris.', correctUse: 'Wear whenever using chemicals or heating.', safety: 'Essential PPE.', relevantExperimentSlugs: ['food-test-starch', 'food-test-reducing-sugar', 'food-test-protein', 'food-test-lipid', 'enzyme-temperature', 'enzyme-ph'] },
  { id: 'gloves', name: 'Disposable Gloves', category: 'Safety', function: 'Protects hands from chemicals and specimens.', correctUse: 'Wear for chemical tests and biological specimens; dispose after use.', safety: 'Reduces cross-contamination.', relevantExperimentSlugs: ['food-test-starch', 'food-test-reducing-sugar', 'food-test-protein', 'food-test-lipid', 'cell-biology-microscopy'] },
];

export function getBiologyEquipmentById(id: string): BiologyEquipmentItem | undefined {
  return BIOLOGY_EQUIPMENT.find((e) => e.id === id);
}
