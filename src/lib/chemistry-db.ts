import { PERIODIC_ELEMENTS, ELEMENT_CATEGORIES } from '@/data/chemistry/elements';
import { ElementData, ElementCategory, ChemistryDashboardStats } from '@/types/chemistry';

export function getAllElements(): ElementData[] {
  return PERIODIC_ELEMENTS;
}

export function getElementBySymbol(symbol: string): ElementData | null {
  if (!symbol) return null;
  const normalized = symbol.trim().toLowerCase();
  return PERIODIC_ELEMENTS.find(e => e.symbol.toLowerCase() === normalized || e.name.toLowerCase() === normalized) || null;
}

export function getElementByAtomicNumber(atomicNumber: number): ElementData | null {
  return PERIODIC_ELEMENTS.find(e => e.atomicNumber === atomicNumber) || null;
}

export function getElementsByCategory(category: ElementCategory): ElementData[] {
  return PERIODIC_ELEMENTS.filter(e => e.category === category);
}

export function getElementsByPeriod(period: number): ElementData[] {
  return PERIODIC_ELEMENTS.filter(e => e.period === period);
}

export function getElementsByGroup(group: number): ElementData[] {
  return PERIODIC_ELEMENTS.filter(e => e.group === group);
}

export function searchElements(query: string): ElementData[] {
  if (!query || !query.trim()) return PERIODIC_ELEMENTS;
  const q = query.trim().toLowerCase();
  
  return PERIODIC_ELEMENTS.filter(e => {
    return (
      e.symbol.toLowerCase().includes(q) ||
      e.name.toLowerCase().includes(q) ||
      e.atomicNumber.toString() === q ||
      e.category.toLowerCase().includes(q) ||
      e.discoveredBy.toLowerCase().includes(q) ||
      (e.uses && e.uses.some(u => u.toLowerCase().includes(q)))
    );
  });
}

export function getChemistryDashboardStats(): ChemistryDashboardStats {
  return {
    totalElements: PERIODIC_ELEMENTS.length,
    lessonsCompleted: 14,
    quizzesCompleted: 8,
    averageQuizScore: 84,
    learningStreakDays: 7,
    topicsMastered: 6,
    topicsNeedingRevision: 2,
  };
}
