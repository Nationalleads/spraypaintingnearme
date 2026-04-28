import * as React from "react"
import { cn } from "@/lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-md border border-primary bg-[#121212] px-3 py-1 text-base text-[#F0F0F0] shadow-sm transition-all duration-300 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#F0F0F0] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-accent focus-visible:shadow-[0_0_5px_hsl(var(--accent))] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      ref={ref}
      {...props} />
  );
})
Input.displayName = "Input"

export { Input }