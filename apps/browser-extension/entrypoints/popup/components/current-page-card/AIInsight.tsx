import { Sparkles } from "lucide-react";

interface AIInsightProps {
  content: string;
}

export function AIInsight({ content }: AIInsightProps) {
  return (
    <div className="group/summary relative overflow-hidden rounded-lg border border-border/40 bg-linear-to-br from-muted/40 to-muted/10 p-2.5 backdrop-blur-md transition-colors hover:border-primary/20">
      <div className="absolute top-0 right-0 p-1 opacity-0 transition-opacity group-hover/summary:opacity-100">
        <Sparkles className="h-3 w-3 text-primary/40" />
      </div>

      <div className="mb-1.5 flex items-center gap-1.5 font-bold text-[10px] text-primary/90 uppercase tracking-wider">
        <Sparkles className="h-2.5 w-2.5" />
        AI Insight
      </div>
      <p className="text-[11px] text-muted-foreground leading-relaxed">
        {content}
      </p>
    </div>
  );
}
