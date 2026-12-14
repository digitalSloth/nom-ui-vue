<script setup lang="ts">
import type {HTMLAttributes} from "vue"
import {computed} from "vue"
import {CheckIcon, ClockIcon, XIcon} from "@lucide/vue"
import {cn} from "nom-ui-vue/lib/utils"
import type {BadgeVariants} from "../badge"
import {Badge} from "../badge"
import {Spinner} from "../spinner"

type Status = "pending" | "confirming" | "success" | "failed"

const props = withDefaults(defineProps<{
  status: Status
  /** Override the default label. */
  label?: string
  /** False shows a clock on pending and confirming, for a state that waits on someone rather than runs. */
  spin?: boolean
  class?: HTMLAttributes["class"]
}>(), {spin: true})

const config = {
  pending: {variant: "pending", label: "Pending", inFlight: true, extra: ""},
  confirming: {variant: "warning", label: "Confirming", inFlight: true, extra: ""},
  success: {variant: "success", label: "Confirmed", inFlight: false, extra: ""},
  // Soft-tint the destructive variant so all four read as one status family.
  failed: {
    variant: "destructive",
    label: "Failed",
    inFlight: false,
    extra: "border-transparent bg-destructive/10 text-destructive dark:bg-destructive/15",
  },
} satisfies Record<Status, {variant: BadgeVariants["variant"]; label: string; inFlight: boolean; extra: string}>

const current = computed(() => config[props.status])
</script>

<template>
  <Badge :variant="current.variant" :class="cn(current.extra, props.class)">
    <template v-if="current.inFlight">
      <Spinner v-if="spin" class="size-3" />
      <ClockIcon v-else />
    </template>
    <CheckIcon v-else-if="status === 'success'" />
    <XIcon v-else-if="status === 'failed'" />
    {{ label ?? current.label }}
  </Badge>
</template>
