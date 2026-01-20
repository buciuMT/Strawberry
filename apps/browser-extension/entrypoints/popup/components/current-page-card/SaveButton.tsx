import { useApi } from "@/utils/api-context";
import { Button } from "@strawberry/ui";
import { Bookmark, Loader2, ArrowRight } from "lucide-react";

interface SaveButtonProps {
  onSave: () => void;
  isSaving: boolean;
}

export function SaveButton({ onSave, isSaving }: SaveButtonProps) {
  return (
    <div className="pt-1">
      <Button
        onClick={onSave}
        disabled={isSaving}
        className={`relative h-9 w-full gap-2 overflow-hidden font-semibold text-xs shadow-sm transition-all duration-300 ${isSaving ? "bg-primary/90" : "hover:shadow-md hover:ring-2 hover:ring-primary/20"}
        `}
      >
        {!isSaving && <div className="absolute inset-0 animate-shimmer" />}

        {isSaving ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Saving to Archive...
          </>
        ) : (
          <>
            <Bookmark className="h-3.5 w-3.5 fill-current opacity-80" />
            Save to Strawberry
            <ArrowRight className="ml-0.5 h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </Button>
    </div>
  );
}
