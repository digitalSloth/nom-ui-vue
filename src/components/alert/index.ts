import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Alert } from "./Alert.vue"
export { default as AlertDescription } from "./AlertDescription.vue"
export { default as AlertTitle } from "./AlertTitle.vue"

export const alertVariants = cva(
  "relative w-full border text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:text-foreground [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive:
          "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
        info:
          "bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400 [&>svg]:text-blue-600 dark:[&>svg]:text-blue-400",
        warning: "border-warning/40 bg-warning/10 text-foreground [&>svg]:text-warning",
      },
      // The icon sits at the padding's left edge and 4px below its top,
      // so the text keeps a 12px gap after it at either size.
      size: {
        default: "rounded-lg px-4 py-3 [&>svg]:left-4 [&>svg]:top-4",
        sm: "rounded-md px-3 py-2.5 [&>svg]:left-3 [&>svg]:top-3.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export type AlertVariants = VariantProps<typeof alertVariants>
