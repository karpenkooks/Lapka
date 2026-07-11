import { forwardRef, type LabelHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const Label = forwardRef<HTMLLabelElement, LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("mb-1.5 block font-display text-sm font-semibold text-[#1E3320]", className)}
      {...props}
    />
  ),
);
Label.displayName = "Label";

export { Label };
