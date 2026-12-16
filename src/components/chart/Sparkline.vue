<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"
import { cn } from "nom-ui-vue/lib/utils"
import { chartColor } from "./utils"

const props = withDefaults(
  defineProps<{
    values: number[]
    color?: string
    /** Fill under the line. */
    area?: boolean
    /** A dot on the last point, in the line colour. */
    dot?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  { color: () => chartColor(0), area: true, dot: false },
)

const points = computed(() => {
  const n = props.values.length
  if (n < 2) return []
  const min = Math.min(...props.values)
  const span = Math.max(...props.values) - min || 1
  return props.values.map((v, i) => ({
    x: ((i / (n - 1)) * 96).toFixed(1),
    y: (28 - 2 - ((v - min) / span) * 24).toFixed(1),
  }))
})

const line = computed(() => points.value.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(""))

const last = computed(() => points.value[points.value.length - 1])
</script>

<template>
  <!-- With a dot the SVG does not clip: the dot sits on the right edge. -->
  <svg
    data-slot="sparkline"
    aria-hidden="true"
    viewBox="0 0 96 28"
    preserveAspectRatio="none"
    :class="cn('block h-7 w-24', dot && 'overflow-visible', props.class)"
  >
    <path v-if="line && area" :d="`${line}L96 28L0 28Z`" :fill="color" fill-opacity="0.16" />
    <path
      v-if="line"
      :d="line"
      fill="none"
      :stroke="color"
      stroke-width="1.5"
      stroke-linejoin="round"
      vector-effect="non-scaling-stroke"
    />
    <!-- A zero-length round-capped stroke stays a 5px circle however the
         viewBox stretches; a <circle> would turn into an ellipse. -->
    <path
      v-if="dot && last"
      data-slot="sparkline-dot"
      :d="`M${last.x} ${last.y}h0`"
      fill="none"
      :stroke="color"
      stroke-width="5"
      stroke-linecap="round"
      vector-effect="non-scaling-stroke"
    />
  </svg>
</template>
