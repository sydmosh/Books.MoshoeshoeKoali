import { BiologyPracticalSkill, BiologyPracticalSkillId } from '@/types/biology-lab';

export const BIOLOGY_PRACTICAL_SKILLS: BiologyPracticalSkill[] = [
  { id: 'observation', name: 'Observation', description: 'Noticing and recording features of specimens and experimental changes accurately.', category: 'Cognitive' },
  { id: 'measurement', name: 'Measurement', description: 'Using instruments to obtain quantitative data with appropriate units.', category: 'Manipulative' },
  { id: 'microscopy', name: 'Microscopy', description: 'Preparing slides, focusing and using a microscope at correct magnification.', category: 'Manipulative' },
  { id: 'biological-drawing', name: 'Biological Drawing', description: 'Producing clear, labelled scientific drawings with correct proportions.', category: 'Communication' },
  { id: 'labelling', name: 'Labelling', description: 'Adding clear labels and label lines to diagrams and apparatus.', category: 'Communication' },
  { id: 'sampling', name: 'Sampling', description: 'Selecting quadrats/transects and recording organisms systematically.', category: 'Manipulative' },
  { id: 'recording-data', name: 'Recording Data', description: 'Organising raw observations into tables and notes.', category: 'Cognitive' },
  { id: 'identifying-variables', name: 'Identifying Variables', description: 'Distinguishing independent, dependent and controlled variables.', category: 'Cognitive' },
  { id: 'controlling-variables', name: 'Controlling Variables', description: 'Keeping variables constant to ensure a fair test.', category: 'Cognitive' },
  { id: 'repetition', name: 'Repetition', description: 'Repeating measurements to improve reliability.', category: 'Manipulative' },
  { id: 'averages', name: 'Averages', description: 'Calculating means to summarise repeated data.', category: 'Cognitive' },
  { id: 'calculations', name: 'Calculations', description: 'Computing rate, percentage, magnification and other values.', category: 'Cognitive' },
  { id: 'graphing', name: 'Graphing', description: 'Plotting appropriate graphs with labelled axes and scales.', category: 'Communication' },
  { id: 'data-interpretation', name: 'Data Interpretation', description: 'Explaining patterns and trends in results.', category: 'Cognitive' },
  { id: 'experimental-design', name: 'Experimental Design', description: 'Planning a fair, safe investigation with valid method.', category: 'Cognitive' },
  { id: 'evaluation', name: 'Evaluation', description: 'Identifying errors, limitations and improvements.', category: 'Cognitive' },
  { id: 'scientific-communication', name: 'Scientific Communication', description: 'Writing conclusions and explanations clearly.', category: 'Communication' },
  { id: 'laboratory-safety', name: 'Laboratory Safety', description: 'Following biological and chemical safety procedures.', category: 'Safety' },
];

export function getBiologySkill(id: BiologyPracticalSkillId): BiologyPracticalSkill | undefined {
  return BIOLOGY_PRACTICAL_SKILLS.find((s) => s.id === id);
}
