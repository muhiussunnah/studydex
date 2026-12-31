import type { GuideWidget } from "@/lib/study-guides";
import { PracticeQuiz, type PracticeQuizProps } from "./practice-quiz";
import { ComparisonTable, type ComparisonTableProps } from "./comparison-table";
import { StepFlow, type StepFlowProps } from "./step-flow";
import { Timeline, type TimelineProps } from "./timeline";
import { StatSlider, type StatSliderProps } from "./stat-slider";
import { SvgFigure, type SvgFigureProps } from "./svg-figure";
import { CuiMarkingBuilder } from "./cui-marking-builder";
import { ChecklistSorter, type ChecklistSorterProps } from "./checklist-sorter";
import { LookupFinder, type LookupFinderProps } from "./lookup-finder";
import { DecisionPath, type DecisionPathProps } from "./decision-path";
import { DatePlanner, type DatePlannerProps } from "./date-planner";
import { QuizSet, type QuizSetProps } from "./quiz-set";
import { FillBuilder, type FillBuilderProps } from "./fill-builder";
import { ScoreCalculator } from "./score-calculator";
import type { ScoreCalculatorProps } from "./score-logic";
import { FormulaCalculator } from "./formula-calculator";
import type { FormulaCalculatorProps } from "./formula-logic";
import { TimeConverter } from "./time-converter";
import type { TimeConverterProps } from "./time-logic";
import { OrderSorter } from "./order-sorter";
import type { OrderSorterProps } from "./order-logic";
import { VaRatings } from "./va-ratings";
import type { VaRatingsProps } from "./va-logic";
import { ZuluClock } from "./zulu-clock";
import type { ZuluClockProps } from "./zulu-logic";
import { PasswordCheck } from "./password-check";
import type { PasswordCheckProps } from "./password-logic";
import { SignalFlags } from "./signal-flags";
import type { SignalFlagsProps } from "./flag-data";

/**
 * Renders a guide's unique-value widget from its frontmatter spec.
 * Every study-guide page carries exactly one — this is the on-page element
 * that lets the searcher finish the task (decide, calculate, practice, compare).
 * Unknown/absent types render nothing (page still valid).
 */
export function GuideWidgetRenderer({ widget, question }: { widget?: GuideWidget; question: string }) {
  if (!widget) return null;
  const { type, props = {}, caption } = widget;

  let node: React.ReactNode = null;
  switch (type) {
    case "practice-quiz":
      node = <PracticeQuiz question={question} {...(props as unknown as PracticeQuizProps)} />;
      break;
    case "comparison-table":
      node = <ComparisonTable {...(props as unknown as ComparisonTableProps)} />;
      break;
    case "step-flow":
      node = <StepFlow {...(props as unknown as StepFlowProps)} />;
      break;
    case "timeline":
      node = <Timeline {...(props as unknown as TimelineProps)} />;
      break;
    case "stat-slider":
      node = <StatSlider {...(props as unknown as StatSliderProps)} />;
      break;
    case "svg-figure":
      node = <SvgFigure {...(props as unknown as SvgFigureProps)} />;
      break;
    case "cui-marking-builder":
      node = <CuiMarkingBuilder />;
      break;
    case "checklist-sorter":
      node = <ChecklistSorter {...(props as unknown as ChecklistSorterProps)} />;
      break;
    case "lookup-finder":
      node = <LookupFinder {...(props as unknown as LookupFinderProps)} />;
      break;
    case "decision-path":
      node = <DecisionPath {...(props as unknown as DecisionPathProps)} />;
      break;
    case "date-planner":
      node = <DatePlanner {...(props as unknown as DatePlannerProps)} />;
      break;
    case "fill-builder":
      node = <FillBuilder {...(props as unknown as FillBuilderProps)} />;
      break;
    case "quiz-set":
      node = <QuizSet {...(props as unknown as QuizSetProps)} />;
      break;
    case "score-calculator":
      node = <ScoreCalculator {...(props as unknown as ScoreCalculatorProps)} />;
      break;
    case "formula-calculator":
      node = <FormulaCalculator {...(props as unknown as FormulaCalculatorProps)} />;
      break;
    case "time-converter":
      node = <TimeConverter {...(props as unknown as TimeConverterProps)} />;
      break;
    case "order-sorter":
      node = <OrderSorter {...(props as unknown as OrderSorterProps)} />;
      break;
    case "va-ratings":
      node = <VaRatings {...(props as unknown as VaRatingsProps)} />;
      break;
    case "zulu-clock":
      node = <ZuluClock {...(props as unknown as ZuluClockProps)} />;
      break;
    case "password-check":
      node = <PasswordCheck {...(props as unknown as PasswordCheckProps)} />;
      break;
    case "signal-flags":
      node = <SignalFlags {...(props as unknown as SignalFlagsProps)} />;
      break;
    default:
      return null;
  }

  return (
    <figure className="my-8">
      {node}
      {caption && (
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  );
}

export const WIDGET_TYPES = [
  "practice-quiz",
  "comparison-table",
  "step-flow",
  "timeline",
  "stat-slider",
  "svg-figure",
  "cui-marking-builder",
  "checklist-sorter",
  "lookup-finder",
  "decision-path",
  "date-planner",
  "quiz-set",
  "fill-builder",
  "score-calculator",
  "formula-calculator",
  "time-converter",
  "order-sorter",
  "va-ratings",
  "zulu-clock",
  "password-check",
  "signal-flags",
] as const;
