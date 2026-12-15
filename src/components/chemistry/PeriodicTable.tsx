'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Sparkles, Info, X, ExternalLink, ArrowRight } from 'lucide-react';
import { PERIODIC_ELEMENTS, ELEMENT_CATEGORIES } from '@/data/chemistry/elements';
import { ElementData, ElementCategory } from '@/types/chemistry';
import { Button } from '@/components/ui/button';

interface PeriodicTableProps {
  onSelectElement?: (element: ElementData) => void;
  compact?: boolean;
}

export default function PeriodicTable({ onSelectElement, compact = false }: PeriodicTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'all'>('all');
  const [hoveredElement, setHoveredElement] = useState<ElementData | null>(null);
  const [activeModalElement, setActiveModalElement] = useState<ElementData | null>(null);

  // Filter elements
  const filteredElements = useMemo(() => {
    return PERIODIC_ELEMENTS.filter(element => {
      const matchesCategory = selectedCategory === 'all' || element.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        element.name.toLowerCase().includes(q) ||
        element.symbol.toLowerCase().includes(q) ||
        element.atomicNumber.toString() === q ||
        element.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const filteredSymbolSet = useMemo(() => {
    return new Set(filteredElements.map(e => e.symbol));
  }, [filteredElements]);

  // Render grid cell for a given period & group or lanthanide/actinide offset
  const getElementAt = (period: number, group: number): ElementData | undefined => {
    return PERIODIC_ELEMENTS.find(e => e.period === period && e.group === group);
  };

  const handleElementClick = (element: ElementData) => {
    if (onSelectElement) {
      onSelectElement(element);
    } else {
      setActiveModalElement(element);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Search & Category Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search element, symbol, or number (e.g. 79, Au, Gold)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 max-w-full overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All Elements (118)
          </button>
          {(Object.keys(ELEMENT_CATEGORIES) as ElementCategory[]).map(catKey => {
            const cat = ELEMENT_CATEGORIES[catKey];
            const isSelected = selectedCategory === catKey;
            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(isSelected ? 'all' : catKey)}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-all ${
                  isSelected
                    ? `${cat.color} font-semibold ring-2 ring-blue-500 shadow-sm`
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Table Grid */}
      <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
        <div className="min-w-[1000px] p-2 bg-slate-950/5 dark:bg-slate-950/40 rounded-2xl border border-slate-200/80 dark:border-slate-800/80">
          
          {/* Main 18 Groups Grid (Periods 1-7) */}
          <div className="grid grid-cols-18 gap-1 mb-3">
            {/* Period 1 */}
            <ElementCell element={getElementAt(1, 1)} isFiltered={filteredSymbolSet.has('H')} onHover={setHoveredElement} onClick={handleElementClick} />
            <div className="col-span-16"></div>
            <ElementCell element={getElementAt(1, 18)} isFiltered={filteredSymbolSet.has('He')} onHover={setHoveredElement} onClick={handleElementClick} />

            {/* Period 2 */}
            <ElementCell element={getElementAt(2, 1)} isFiltered={filteredSymbolSet.has('Li')} onHover={setHoveredElement} onClick={handleElementClick} />
            <ElementCell element={getElementAt(2, 2)} isFiltered={filteredSymbolSet.has('Be')} onHover={setHoveredElement} onClick={handleElementClick} />
            <div className="col-span-10"></div>
            {[13, 14, 15, 16, 17, 18].map(g => {
              const el = getElementAt(2, g);
              return <ElementCell key={g} element={el} isFiltered={el ? filteredSymbolSet.has(el.symbol) : false} onHover={setHoveredElement} onClick={handleElementClick} />;
            })}

            {/* Period 3 */}
            <ElementCell element={getElementAt(3, 1)} isFiltered={filteredSymbolSet.has('Na')} onHover={setHoveredElement} onClick={handleElementClick} />
            <ElementCell element={getElementAt(3, 2)} isFiltered={filteredSymbolSet.has('Mg')} onHover={setHoveredElement} onClick={handleElementClick} />
            <div className="col-span-10"></div>
            {[13, 14, 15, 16, 17, 18].map(g => {
              const el = getElementAt(3, g);
              return <ElementCell key={g} element={el} isFiltered={el ? filteredSymbolSet.has(el.symbol) : false} onHover={setHoveredElement} onClick={handleElementClick} />;
            })}

            {/* Period 4 */}
            {Array.from({ length: 18 }, (_, i) => i + 1).map(g => {
              const el = getElementAt(4, g);
              return <ElementCell key={g} element={el} isFiltered={el ? filteredSymbolSet.has(el.symbol) : false} onHover={setHoveredElement} onClick={handleElementClick} />;
            })}

            {/* Period 5 */}
            {Array.from({ length: 18 }, (_, i) => i + 1).map(g => {
              const el = getElementAt(5, g);
              return <ElementCell key={g} element={el} isFiltered={el ? filteredSymbolSet.has(el.symbol) : false} onHover={setHoveredElement} onClick={handleElementClick} />;
            })}

            {/* Period 6 */}
            <ElementCell element={getElementAt(6, 1)} isFiltered={filteredSymbolSet.has('Cs')} onHover={setHoveredElement} onClick={handleElementClick} />
            <ElementCell element={getElementAt(6, 2)} isFiltered={filteredSymbolSet.has('Ba')} onHover={setHoveredElement} onClick={handleElementClick} />
            <div className="flex items-center justify-center border border-dashed border-cyan-500/40 bg-cyan-500/10 rounded-lg text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
              57-71
            </div>
            {Array.from({ length: 15 }, (_, i) => i + 4).map(g => {
              const el = getElementAt(6, g);
              return <ElementCell key={g} element={el} isFiltered={el ? filteredSymbolSet.has(el.symbol) : false} onHover={setHoveredElement} onClick={handleElementClick} />;
            })}

            {/* Period 7 */}
            <ElementCell element={getElementAt(7, 1)} isFiltered={filteredSymbolSet.has('Fr')} onHover={setHoveredElement} onClick={handleElementClick} />
            <ElementCell element={getElementAt(7, 2)} isFiltered={filteredSymbolSet.has('Ra')} onHover={setHoveredElement} onClick={handleElementClick} />
            <div className="flex items-center justify-center border border-dashed border-pink-500/40 bg-pink-500/10 rounded-lg text-[10px] font-bold text-pink-600 dark:text-pink-400">
              89-103
            </div>
            {Array.from({ length: 15 }, (_, i) => i + 4).map(g => {
              const el = getElementAt(7, g);
              return <ElementCell key={g} element={el} isFiltered={el ? filteredSymbolSet.has(el.symbol) : false} onHover={setHoveredElement} onClick={handleElementClick} />;
            })}
          </div>

          {/* Lanthanides & Actinides Separate Rows */}
          <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
            {/* Lanthanides (57-71) */}
            <div className="flex items-center gap-1">
              <span className="w-24 text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 tracking-wider uppercase pl-1">
                Lanthanides
              </span>
              <div className="grid grid-cols-15 gap-1 flex-1">
                {PERIODIC_ELEMENTS.filter(e => e.atomicNumber >= 57 && e.atomicNumber <= 71).map(el => (
                  <ElementCell key={el.atomicNumber} element={el} isFiltered={filteredSymbolSet.has(el.symbol)} onHover={setHoveredElement} onClick={handleElementClick} />
                ))}
              </div>
            </div>

            {/* Actinides (89-103) */}
            <div className="flex items-center gap-1">
              <span className="w-24 text-[11px] font-semibold text-pink-600 dark:text-pink-400 tracking-wider uppercase pl-1">
                Actinides
              </span>
              <div className="grid grid-cols-15 gap-1 flex-1">
                {PERIODIC_ELEMENTS.filter(e => e.atomicNumber >= 89 && e.atomicNumber <= 103).map(el => (
                  <ElementCell key={el.atomicNumber} element={el} isFiltered={filteredSymbolSet.has(el.symbol)} onHover={setHoveredElement} onClick={handleElementClick} />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Hover Information Banner / Quick Inspection Card */}
      {hoveredElement && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className={`h-14 w-14 rounded-xl flex flex-col items-center justify-center border font-mono ${ELEMENT_CATEGORIES[hoveredElement.category].color}`}>
              <span className="text-[10px] font-semibold self-start pl-1.5 opacity-80">{hoveredElement.atomicNumber}</span>
              <span className="text-xl font-bold leading-none">{hoveredElement.symbol}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{hoveredElement.name}</h3>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${ELEMENT_CATEGORIES[hoveredElement.category].color}`}>
                  {ELEMENT_CATEGORIES[hoveredElement.category].name}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 max-w-xl">
                {hoveredElement.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-600 dark:text-slate-300">
            <div>
              <span className="text-slate-400 block text-[10px]">Atomic Mass</span>
              <span className="font-semibold">{hoveredElement.atomicMass} u</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Electron Config</span>
              <span className="font-semibold font-mono">{hoveredElement.electronConfiguration}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">State @ 20°C</span>
              <span className="font-semibold capitalize">{hoveredElement.stateAtRoomTemp}</span>
            </div>
            <Link href={`/education/chemistry/elements/${hoveredElement.symbol}`}>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                Inspect <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      )}

      {/* Quick Modal Preview for Element */}
      <AnimatePresence>
        {activeModalElement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6 overflow-hidden"
            >
              <button
                onClick={() => setActiveModalElement(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-start gap-5">
                <div className={`h-24 w-24 rounded-2xl flex flex-col items-center justify-center border font-mono shadow-inner ${ELEMENT_CATEGORIES[activeModalElement.category].color}`}>
                  <span className="text-xs font-semibold self-start pl-2 pt-1 opacity-80">{activeModalElement.atomicNumber}</span>
                  <span className="text-3xl font-extrabold">{activeModalElement.symbol}</span>
                  <span className="text-[10px] opacity-90">{activeModalElement.atomicMass}</span>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">{activeModalElement.name}</h2>
                    <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      Block {activeModalElement.block.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Category: <span className="font-semibold text-slate-700 dark:text-slate-300">{ELEMENT_CATEGORIES[activeModalElement.category].name}</span>
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                    {activeModalElement.description}
                  </p>
                </div>
              </div>

              {/* Grid Properties */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Electron Config</span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{activeModalElement.electronConfiguration}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Electronegativity</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{activeModalElement.electronegativity ?? 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Melting Point</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{activeModalElement.meltingPoint ? `${activeModalElement.meltingPoint} K` : 'Unknown'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">State @ 20°C</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 capitalize">{activeModalElement.stateAtRoomTemp}</span>
                </div>
              </div>

              {/* Uses */}
              {activeModalElement.uses && activeModalElement.uses.length > 0 && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Primary Practical Uses</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {activeModalElement.uses.slice(0, 4).map((use, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                        <span>{use}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setActiveModalElement(null)} className="rounded-xl">
                  Close
                </Button>
                <Link href={`/education/chemistry/elements/${activeModalElement.symbol}`}>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                    Full Element Explorer <ExternalLink className="ml-1.5 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Single Element Cell Component
function ElementCell({
  element,
  isFiltered,
  onHover,
  onClick,
}: {
  element?: ElementData;
  isFiltered: boolean;
  onHover: (el: ElementData | null) => void;
  onClick: (el: ElementData) => void;
}) {
  if (!element) return <div className="h-12 w-full rounded-lg bg-transparent" />;

  const catInfo = ELEMENT_CATEGORIES[element.category];

  return (
    <button
      onClick={() => onClick(element)}
      onMouseEnter={() => onHover(element)}
      onMouseLeave={() => onHover(null)}
      className={`group relative h-12 w-full rounded-lg p-1 text-left flex flex-col justify-between border transition-all duration-200 ${
        isFiltered
          ? `${catInfo.color} hover:scale-105 hover:z-20 hover:shadow-lg hover:border-blue-500 cursor-pointer`
          : 'bg-slate-100/40 dark:bg-slate-900/40 border-slate-200/40 dark:border-slate-800/40 opacity-30 grayscale'
      }`}
    >
      <div className="flex justify-between items-center w-full leading-none">
        <span className="text-[9px] font-mono font-semibold opacity-70">{element.atomicNumber}</span>
        <span className="text-[8px] font-mono opacity-50 hidden sm:inline">{element.atomicMass}</span>
      </div>
      <div className="text-center font-mono font-black text-xs leading-none tracking-tight">
        {element.symbol}
      </div>
      <div className="text-[8px] truncate font-medium opacity-80 text-center leading-none">
        {element.name}
      </div>
    </button>
  );
}
