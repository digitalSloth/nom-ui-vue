<script setup lang="ts">
import type { TooltipContentEmits, TooltipContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { TooltipArrow, TooltipContent, TooltipPortal, useForwardPropsEmits } from "reka-ui"
import { cn } from 'nom-ui-vue/lib/utils'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<TooltipContentProps & {
  class?: HTMLAttributes["class"]
  /** Point at the trigger. */
  arrow?: boolean
  /** `popover` draws a bordered popover surface in place of the inverted chip. */
  variant?: "default" | "popover"
}>(), {
  sideOffset: 4,
  arrow: true,
  variant: "default",
})

const emits = defineEmits<TooltipContentEmits>()

const delegatedProps = reactiveOmit(props, "class", "arrow", "variant")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TooltipPortal>
    <TooltipContent
      data-slot="tooltip-content"
      :data-variant="variant"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="cn(
        variant === 'popover'
          ? 'border bg-popover text-popover-foreground shadow-md px-2.5 py-2'
          : 'bg-foreground text-background px-3 py-1.5',
        'animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md text-xs text-balance',
        props.class,
      )"
    >
      <slot />

      <TooltipArrow
        v-if="arrow"
        :class="cn(
          variant === 'popover' ? 'bg-popover fill-popover' : 'bg-foreground fill-foreground',
          'z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-xs',
        )"
      />
    </TooltipContent>
  </TooltipPortal>
</template>
