import { PracticalSkill } from '@/types/physics-lab';

// Practical skills framework tracked independently for each learner.
export const PRACTICAL_SKILLS: PracticalSkill[] = [
  { id: 'measurement', name: 'Measurement', description: 'Selecting and using appropriate instruments to obtain measurements.' },
  { id: 'reading-scales', name: 'Reading Scales', description: 'Reading analogue and digital scales accurately, including parallax avoidance.' },
  { id: 'instruments', name: 'Using Measuring Instruments', description: 'Correct setup and operation of laboratory instruments.' },
  { id: 'recording', name: 'Recording Observations', description: 'Recording data clearly in tables with units and headings.' },
  { id: 'controlling-variables', name: 'Controlling Variables', description: 'Keeping controlled variables constant during an experiment.' },
  { id: 'identifying-variables', name: 'Identifying Variables', description: 'Stating independent, dependent and controlled variables.' },
  { id: 'accuracy', name: 'Accuracy', description: 'Obtaining results close to the true value.' },
  { id: 'precision', name: 'Precision', description: 'Obtaining repeatable, consistent readings.' },
  { id: 'repetition', name: 'Repetition', description: 'Taking repeat readings to reduce random error.' },
  { id: 'averaging', name: 'Averaging', description: 'Calculating mean values from repeated readings.' },
  { id: 'estimation', name: 'Estimation', description: 'Making sensible estimates of quantities.' },
  { id: 'data-processing', name: 'Data Processing', description: 'Organising and transforming raw data.' },
  { id: 'calculations', name: 'Calculations', description: 'Applying formulae with correct substitution and units.' },
  { id: 'graph-plotting', name: 'Graph Plotting', description: 'Plotting points and drawing axes with suitable scales.' },
  { id: 'gradient', name: 'Gradient Determination', description: 'Calculating the gradient of a best-fit line.' },
  { id: 'interpreting-graphs', name: 'Interpreting Graphs', description: 'Explaining what the gradient and intercept represent.' },
  { id: 'conclusions', name: 'Drawing Conclusions', description: 'Writing conclusions that match the aim and data.' },
  { id: 'evaluating', name: 'Evaluating Experiments', description: 'Assessing the quality and reliability of results.' },
  { id: 'errors', name: 'Identifying Errors', description: 'Identifying sources of experimental error.' },
  { id: 'improvements', name: 'Suggesting Improvements', description: 'Proposing changes to improve the experiment.' },
  { id: 'safety', name: 'Laboratory Safety', description: 'Following safety procedures and using protective measures.' },
];
