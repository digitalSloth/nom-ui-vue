<script setup lang="ts">
import { ref } from 'vue'
import {
  Address,
  Amount,
  CopyButton,
  TxStatus,
  TxDirection,
  TokenIcon,
  Avatar,
  AvatarImage,
  AvatarFallback,
  Progress,
  Switch,
  Label,
  Skeleton,
  Spinner,
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
  Button,
  Stepper,
  HexView,
  DescriptionItem,
  type StepItem,
} from 'nom-ui-vue'
import Section from '../components/Section.vue'
import Example from '../components/Example.vue'

const addr = '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
const autoLock = ref(true)
const charts = [
  'bg-chart-1',
  'bg-chart-2',
  'bg-chart-3',
  'bg-chart-4',
  'bg-chart-5',
  'bg-chart-other',
  'bg-chart-positive',
  'bg-chart-negative',
  'bg-chart-seq-1',
  'bg-chart-seq-2',
  'bg-chart-seq-3',
  'bg-chart-seq-4',
  'bg-chart-seq-5',
]

const deploySteps = [
  { id: 'start', title: 'Start deploy', description: 'Published in block 4201', state: 'done' },
  { id: 'chunk-0', title: 'Chunk 1 of 3', state: 'done' },
  { id: 'chunk-1', title: 'Chunk 2 of 3', description: 'Waiting for wallet approval', state: 'active' },
  { id: 'chunk-2', title: 'Chunk 3 of 3', state: 'waiting' },
  { id: 'finalize', title: 'Finalize', description: 'Rejected by the wallet', state: 'failed' },
] as const
const bridgeSteps: StepItem[] = [
  { id: 'send', title: 'Send on Zenon', description: 'Confirmed in momentum 9,876,543', state: 'done', href: 'https://zenonhub.io' },
  { id: 'relay', title: 'Relay to Ethereum', description: 'The bridge is paused by its administrator', state: 'paused' },
  { id: 'redeem', title: 'Redeem', state: 'waiting' },
]
const sampleHex = '0x' + 'a7ffc6f8bf1ed76651c14756a061d662f580ff4de43b49fa82d80a4b80f8434a'.repeat(5)
</script>

<template>
  <Section
    id="blockchain"
    title="Blockchain primitives"
    description="Domain components for wallets, bridges and explorers — built on the type + status foundation."
  >
    <Example label="Address / hash">
      <div class="flex flex-col gap-3">
        <Address :address="addr" />
        <Address :address="addr" :href="`https://explorer.example/address/${addr}`" target="_blank" />
        <Address :address="addr" :start="10" :end="8" :copy="false" />
        <Address :address="addr" :tooltip="false" />
        <Address address="z1qqjnwjjpnue8xmmpanz6csze6tcmtzzdtfsww7" />
      </div>
    </Example>

    <Example label="Amount">
      <div class="flex flex-col gap-3">
        <Amount :value="12408.50319" symbol="ZNN" />
        <Amount :value="0.00021" symbol="ZNN" :decimals="8" />
        <Amount :value="6223.85548333" symbol="ZNN" />
        <Amount :value="1500" symbol="QSR" :decimals="8" />
        <Amount :value="12408.50319" symbol="ZNN" fiat="≈ $9,420.18" />
      </div>
    </Example>

    <Example label="Amount — trailing zeros: pad (default), hide, dim">
      <div class="flex flex-col items-end gap-1">
        <Amount value="5000000" symbol="QSR" />
        <Amount value="696969.5" symbol="QSR" />
        <Amount value="0.00021" symbol="QSR" />
      </div>
      <div class="flex flex-col items-end gap-1">
        <Amount value="5000000" symbol="QSR" trailing-zeros="hide" />
        <Amount value="696969.5" symbol="ZNN" trailing-zeros="hide" />
      </div>
      <div class="flex flex-col items-end gap-1">
        <Amount value="5000000" symbol="QSR" trailing-zeros="dim" />
        <Amount value="696969.5" symbol="QSR" trailing-zeros="dim" />
      </div>
      <div class="flex flex-col items-end gap-1">
        <Amount value="1.5" symbol="QSR" dim-trailing-zeros />
        <Amount value="1.5" symbol="QSR" :dim-trailing-zeros="false" />
      </div>
    </Example>

    <Example label="Amount — signed, exact, symbol slot">
      <div class="flex flex-col gap-3">
        <Amount value="1" sign="+" symbol="ZNN" />
        <Amount value="1.123456789012345678" :decimals="18" sign="-">
          <template #symbol>
            <a href="#" class="hover:text-link hover:underline">ZNN</a>
          </template>
        </Amount>
      </div>
    </Example>

    <Example label="Amount — compact notation (≥ 10,000)">
      <div class="flex flex-col gap-3">
        <Amount :value="42500" symbol="ZNN" compact />
        <Amount :value="6223855.48" symbol="ZNN" compact />
        <Amount :value="1240000000" symbol="QSR" compact />
      </div>
    </Example>

    <Example label="Copy button">
      <span class="text-sm text-muted-foreground">Copy raw value</span>
      <CopyButton :value="addr" />
    </Example>

    <Example label="Transaction status">
      <TxStatus status="pending" />
      <TxStatus status="confirming" />
      <TxStatus status="success" />
      <TxStatus status="failed" />
    </Example>

    <Example label="Transaction direction">
      <TxDirection direction="in" />
      <TxDirection direction="out" />
      <TxDirection direction="self" />
      <TxDirection direction="in" label="Received" />
      <TxDirection direction="out" label="Sent" />
    </Example>

    <Example label="Token icon (built-in ZNN / QSR logos)">
      <TokenIcon symbol="ZNN" />
      <TokenIcon symbol="QSR" />
      <TokenIcon symbol="ETH" />
      <TokenIcon symbol="ZNN" class="size-12" />
      <TokenIcon symbol="QSR" class="size-12" />
    </Example>

    <Example label="Avatar (image + fallback + sizes)">
      <Avatar>
        <AvatarImage src="https://github.com/digitalSloth.png" alt="digitalSloth" />
        <AvatarFallback>DS</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>z1</AvatarFallback>
      </Avatar>
      <Avatar class="size-12">
        <AvatarImage src="https://github.com/digitalSloth.png" alt="digitalSloth" />
        <AvatarFallback>DS</AvatarFallback>
      </Avatar>
    </Example>

    <Example label="Progress (bridge transfer)">
      <div class="w-full max-w-sm space-y-1.5">
        <Progress :model-value="62" />
        <p class="text-xs text-muted-foreground tabular-nums">2 of 3 confirmations</p>
      </div>
    </Example>

    <Example label="Switch">
      <div class="flex items-center gap-2">
        <Switch id="auto-lock" v-model="autoLock" />
        <Label for="auto-lock">Auto-lock wallet</Label>
        <span class="text-xs text-muted-foreground">{{ autoLock ? 'on' : 'off' }}</span>
      </div>
    </Example>

    <Example label="Chart palette">
      <div class="flex flex-wrap gap-2">
        <div
          v-for="c in charts"
          :key="c"
          class="size-12 rounded-md"
          :class="c"
          :title="c.slice(3)"
        />
      </div>
    </Example>

    <Example label="Tooltip">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button variant="outline">Hover for fee detail</Button>
          </TooltipTrigger>
          <TooltipContent>Network fee: 0.00021 ZNN</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </Example>

    <Example label="Tooltip: popover variant, with and without arrow">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button variant="outline">Popover surface</Button>
          </TooltipTrigger>
          <TooltipContent variant="popover">Plasma lets you send without fees.</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button variant="outline">No arrow</Button>
          </TooltipTrigger>
          <TooltipContent variant="popover" :arrow="false" :side-offset="6">Plasma lets you send without fees.</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </Example>

    <Example label="Loading states">
      <div class="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner /> Fetching chain data…
      </div>
      <div class="w-full max-w-sm space-y-2">
        <Skeleton class="h-4 w-3/4" />
        <Skeleton class="h-4 w-1/2" />
        <Skeleton class="h-9 w-full" />
      </div>
    </Example>

    <Example label="Stepper">
      <Stepper :steps="[...deploySteps]" class="w-full max-w-md" />
    </Example>

    <Example label="Stepper: paused step and linked titles">
      <Stepper :steps="bridgeSteps" class="w-full max-w-md" />
    </Example>

    <Example label="HexView">
      <HexView :value="sampleHex" label="Return data" :preview-length="96" class="w-full max-w-xl" />
    </Example>

    <Example label="DescriptionItem">
      <div class="grid w-full max-w-xl grid-cols-2 gap-4">
        <DescriptionItem label="Domain"><span class="font-mono tabular-nums">3</span></DescriptionItem>
        <DescriptionItem label="Owner"><Address :address="addr" /></DescriptionItem>
      </div>
    </Example>
  </Section>
</template>
