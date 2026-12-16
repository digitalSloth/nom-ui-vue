<script setup lang="ts">
import type {HTMLAttributes} from "vue"
import {cn} from '../../lib/utils'

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span data-slot="tabs-count" :class="cn('ml-1.5 font-mono text-xs text-muted-foreground tabular-nums', props.class)">
    <slot />
  </span>
</template>
