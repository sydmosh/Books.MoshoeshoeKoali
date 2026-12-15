'use client';

import { useState } from 'react';
import {
  MathsCoverPage,
  MathsExamToolbar,
  PaperEndNote,
} from '@/components/maths/ExamPaperShared';
import { Paper2Part1 } from './part1';
import { Paper2Part2 } from './part2';

export default function MathsPaper2Page() {
  const [showAnswers, setShowAnswers] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 pb-16 dark:bg-slate-950">
      <MathsExamToolbar
        code="0178/02"
        title="LGCSE Mathematics Paper 2 (Extended) — May/June 2026"
        subtitle="24 questions · 70 marks · Non-calculator"
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
      />

      <MathsCoverPage
        paperLabel="Paper 2 (Extended)"
        code="0178/02"
        duration="1 hour 30 minutes"
        marks={70}
        calculatorAllowed={false}
        answerOnPaperFirst={false}
        additionalMaterials={['Geometrical Instruments', 'Tracing Paper (optional)']}
        printedPagesText="This document consists of 16 printed pages."
      />

      <Paper2Part1 showAnswers={showAnswers} />
      <Paper2Part2 showAnswers={showAnswers} />

      <PaperEndNote code="0178/02" paperName="Mathematics Paper 2 (Extended)" />
    </div>
  );
}
