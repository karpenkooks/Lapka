import { forwardRef, type InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, checked, ...props }, ref) => (
    <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        className={cn(
          "peer h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-[4px] border-2 border-deep-green bg-white checked:bg-deep-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-green",
          className,
        )}
        {...props}
      />
      <Check className="pointer-events-none absolute h-3.5 w-3.5 text-cream opacity-0 peer-checked:opacity-100" />
    </span>
  ),
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
