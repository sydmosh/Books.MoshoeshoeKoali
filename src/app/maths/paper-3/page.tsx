'use client';

import { useState } from 'react';
import {
  MathsCoverPage,
  MathsExamToolbar,
  PaperEndNote,
} from '@/components/maths/ExamPaperShared';
import { Paper3Part1 } from './part1';
import { Paper3Part2 } from './part2';

export default function MathsPaper3Page() {
  const [showAnswers, setShowAnswers] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 pb-16 dark:bg-slate-950">
      <MathsExamToolbar
        code="0178/03"
        title="LGCSE Mathematics Paper 3 (Core) — May/June 2026"
        subtitle="11 questions · 100 marks · Calculator"
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
      />

      <MathsCoverPage
        paperLabel="Paper 3 (Core)"
        code="0178/03"
        duration="2 hours"
        marks={100}
        calculatorAllowed
        answerOnPaperFirst
        additionalMaterials={[
          'Electronic calculator',
          'Geometrical instruments',
          'Tracing paper (optional)',
        ]}
        printedPagesText="This document consists of 14 printed pages and 2 blank pages."
      />

      <Paper3Part1 showAnswers={showAnswers} />
      <Paper3Part2 showAnswers={showAnswers} />

      <PaperEndNote code="0178/03" paperName="Mathematics Paper 3 (Core)" />
    </div>
  );
}
