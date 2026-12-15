import { PhysicalConstant, PhysicsFormula } from '@/types/physics';

export const PHYSICAL_CONSTANTS: PhysicalConstant[] = [
  {
    id: 'c',
    name: 'Speed of Light in Vacuum',
    symbol: 'c',
    value: 299792458,
    unit: 'm/s',
    category: 'Universal',
    description: 'The maximum speed at which all conventional matter and information in the universe can travel.'
  },
  {
    id: 'G',
    name: 'Newtonian Constant of Gravitation',
    symbol: 'G',
    value: 6.67430e-11,
    unit: 'N·m²/kg²',
    category: 'Universal',
    description: 'Empirical physical constant involved in the calculation of gravitational effects in Newton law and general relativity.'
  },
  {
    id: 'h',
    name: 'Planck Constant',
    symbol: 'h',
    value: 6.62607015e-34,
    unit: 'J·s',
    category: 'Universal',
    description: 'Fundamental physical constant that relates the energy of a photon to its frequency.'
  },
  {
    id: 'e',
    name: 'Elementary Charge',
    symbol: 'e',
    value: 1.602176634e-19,
    unit: 'C',
    category: 'Electromagnetic',
    description: 'Electric charge carried by a single proton or the magnitude of charge carried by an electron.'
  },
  {
    id: 'e0',
    name: 'Vacuum Permittivity',
    symbol: 'ε₀',
    value: 8.8541878128e-12,
    unit: 'F/m',
    category: 'Electromagnetic',
    description: 'Capability of a vacuum to permit electric field lines.'
  },
  {
    id: 'kB',
    name: 'Boltzmann Constant',
    symbol: 'k_B',
    value: 1.380649e-23,
    unit: 'J/K',
    category: 'Physico-Chemical',
    description: 'Physical constant that relates the average relative kinetic energy of particles in a gas with thermodynamic temperature.'
  },
  {
    id: 'NA',
    name: 'Avogadro Constant',
    symbol: 'N_A',
    value: 6.02214076e23,
    unit: 'mol⁻¹',
    category: 'Physico-Chemical',
    description: 'Number of constituent particles (usually atoms or molecules) per mole of substance.'
  },
  {
    id: 'g',
    name: 'Standard Acceleration of Gravity',
    symbol: 'g',
    value: 9.80665,
    unit: 'm/s²',
    category: 'Universal',
    description: 'Nominal gravitational acceleration of an object in a vacuum near the surface of the Earth.'
  }
];

export const PHYSICS_FORMULAS: PhysicsFormula[] = [
  {
    id: 'kinematics-1',
    title: 'Velocity-Time Relation (First Equation of Motion)',
    symbolicEq: 'v = u + a * t',
    domain: 'Mechanics',
    description: 'Calculates final velocity under uniform linear acceleration.',
    variables: [
      { symbol: 'u', name: 'Initial Velocity', unit: 'm/s', defaultValue: 0 },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s²', defaultValue: 9.81 },
      { symbol: 't', name: 'Time', unit: 's', defaultValue: 5 }
    ]
  },
  {
    id: 'kinematics-2',
    title: 'Displacement-Time Relation (Second Equation of Motion)',
    symbolicEq: 's = u * t + 0.5 * a * t²',
    domain: 'Mechanics',
    description: 'Calculates total distance traveled under constant acceleration.',
    variables: [
      { symbol: 'u', name: 'Initial Velocity', unit: 'm/s', defaultValue: 0 },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s²', defaultValue: 9.81 },
      { symbol: 't', name: 'Time', unit: 's', defaultValue: 3 }
    ]
  },
  {
    id: 'newton-2',
    title: "Newton's Second Law of Motion",
    symbolicEq: 'F = m * a',
    domain: 'Mechanics',
    description: 'Relates net force applied on a body to its mass and resultant acceleration.',
    variables: [
      { symbol: 'm', name: 'Mass', unit: 'kg', defaultValue: 10 },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s²', defaultValue: 2.5 }
    ]
  },
  {
    id: 'gravitation',
    title: "Newton's Law of Universal Gravitation",
    symbolicEq: 'F = G * (m1 * m2) / r²',
    domain: 'Mechanics',
    description: 'Calculates gravitational attractive force between two point masses.',
    variables: [
      { symbol: 'm1', name: 'Mass 1', unit: 'kg', defaultValue: 5.972e24 },
      { symbol: 'm2', name: 'Mass 2', unit: 'kg', defaultValue: 70 },
      { symbol: 'r', name: 'Distance', unit: 'm', defaultValue: 6371000 }
    ]
  },
  {
    id: 'ohms-law',
    title: "Ohm's Law",
    symbolicEq: 'V = I * R',
    domain: 'Electricity & Magnetism',
    description: 'Relates electrical voltage across a conductor to current and resistance.',
    variables: [
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 2 },
      { symbol: 'R', name: 'Resistance', unit: 'Ω', defaultValue: 10 }
    ]
  },
  {
    id: 'electric-power',
    title: 'Joule Electrical Power Law',
    symbolicEq: 'P = V * I',
    domain: 'Electricity & Magnetism',
    description: 'Calculates rate of electrical energy consumption in watts.',
    variables: [
      { symbol: 'V', name: 'Voltage', unit: 'V', defaultValue: 230 },
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 5 }
    ]
  },
  {
    id: 'wave-speed',
    title: 'Wave Equation',
    symbolicEq: 'v = f * λ',
    domain: 'Waves & Optics',
    description: 'Relates wave propagation velocity to frequency and wavelength.',
    variables: [
      { symbol: 'f', name: 'Frequency', unit: 'Hz', defaultValue: 440 },
      { symbol: 'λ', name: 'Wavelength', unit: 'm', defaultValue: 0.78 }
    ]
  },
  {
    id: 'thin-lens',
    title: 'Thin Lens Equation',
    symbolicEq: '1/f = 1/v - 1/u',
    domain: 'Waves & Optics',
    description: 'Relates lens focal length to object distance and image distance.',
    variables: [
      { symbol: 'f', name: 'Focal Length', unit: 'cm', defaultValue: 10 },
      { symbol: 'u', name: 'Object Distance', unit: 'cm', defaultValue: -20 }
    ]
  },
  {
    id: 'mass-energy',
    title: 'Mass-Energy Equivalence',
    symbolicEq: 'E = m * c²',
    domain: 'Modern & Quantum Physics',
    description: 'Einstein famous principle stating mass and energy are proportional and transmutable.',
    variables: [
      { symbol: 'm', name: 'Mass Defect', unit: 'kg', defaultValue: 0.001 }
    ]
  }
];
