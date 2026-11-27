import {
  ArrowLeft as L,
  ArrowRight as R,
  ArrowUpRight as UR,
  ChartPie,
  Check as C,
  Mail as M,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/** Íconos del sitio con un trazo y tamaño comunes. */
const make = (I: LucideIcon, size = 18) =>
  function Icon({ className = "" }: { className?: string }) {
    return <I size={size} strokeWidth={1.6} aria-hidden="true" className={className} />;
  };

export const ArrowLeft = make(L);
export const ArrowRight = make(R);
export const ArrowUpRight = make(UR, 16);
export const Check = make(C, 17);
export const Mail = make(M, 16);
export const ChartPieSlice = make(ChartPie);
export const FlowArrow = make(Workflow);
