<script setup lang="ts">
import type {HTMLAttributes} from "vue"
import {cn} from "../../lib/utils"

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  /** The heading element, for the page's heading order. */
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
}>(), {
  as: "h3",
})
</script>

<template>
  <component
    :is="as"
    data-slot="card-title"
    :class="
      cn('font-semibold leading-none tracking-tight', props.class)
    "
  >
    <slot />
  </component>
</template>
