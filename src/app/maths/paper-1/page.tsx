'use client';

import { useState } from 'react';
import {
  MathsCoverPage,
  MathsExamToolbar,
  PaperEndNote,
} from '@/components/maths/ExamPaperShared';
import { Paper1Part1 } from './part1';
import { Paper1Part2 } from './part2';

export default function MathsPaper1Page() {
  const [showAnswers, setShowAnswers] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 pb-16 dark:bg-slate-950">
      <MathsExamToolbar
        code="0178/01"
        title="LGCSE Mathematics Paper 1 (Core) — May/June 2026"
        subtitle="22 questions · 60 marks · Non-calculator"
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
      />

      <MathsCoverPage
        paperLabel="Paper 1 (Core)"
        code="0178/01"
        duration="1 hour"
        marks={60}
        calculatorAllowed={false}
        answerOnPaperFirst
        additionalMaterials={['Geometrical Instruments', 'Tracing paper (optional)']}
        printedPagesText="This document consists of 12 printed pages."
      />

      <Paper1Part1 showAnswers={showAnswers} />
      <Paper1Part2 showAnswers={showAnswers} />

      <PaperEndNote code="0178/01" paperName="Mathematics Paper 1 (Core)" />
    </div>
  );
}
