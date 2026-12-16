<script setup lang="ts">
import type {HTMLAttributes} from "vue"
import {cn} from "../../lib/utils"

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  /** `bar` is a one-row heading over a rule: the title on the left, one control or figure on the right. */
  variant?: "default" | "bar"
}>(), {
  variant: "default",
})
</script>

<template>
  <div
    :data-variant="variant"
    :class="cn(
      variant === 'bar'
        ? 'flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3.5 [&>[data-slot=card-title]]:text-base'
        : 'flex flex-col gap-y-1.5 p-6',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
