<script setup lang="ts">
import { ref, watch } from 'vue'
import {
  Input,
  Textarea,
  Label,
  Checkbox,
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
  InputGroupButton,
  FileDropzone,
  SearchInput,
} from 'nom-ui-vue'
import { SearchIcon, MailIcon, CopyIcon } from '@lucide/vue'
import Section from '../components/Section.vue'
import Example from '../components/Example.vue'

const name = ref('')
const bio = ref('')
const terms = ref(false)
const fruit = ref('')
const amount = ref('1250.00')

const moduleFile = ref<File | null>(null)

const query = ref('')
const searching = ref(false)
const searchError = ref<string | null>(null)
watch(query, () => {
  searchError.value = null
})
function onSearch(value: string) {
  searching.value = true
  setTimeout(() => {
    searching.value = false
    if (!value.startsWith('z1')) searchError.value = `No match for ${value}`
  }, 600)
}
</script>

<template>
  <Section id="forms" title="Form controls" description="Inputs, selects, checkboxes and the Field / InputGroup layouts.">
    <Example label="Input & Textarea">
      <div class="w-full max-w-sm space-y-3">
        <div class="space-y-1.5">
          <Label for="name">Name</Label>
          <Input id="name" v-model="name" placeholder="Ada Lovelace" />
        </div>
        <div class="space-y-1.5">
          <Label for="bio">Bio</Label>
          <Textarea id="bio" v-model="bio" placeholder="Tell us about yourself…" />
        </div>
        <p class="text-xs text-muted-foreground">Bound value: {{ name || '—' }}</p>
      </div>
    </Example>

    <Example label="Amount input (numeric — tabular figures + decimal keypad)">
      <div class="w-full max-w-sm space-y-1.5">
        <Label for="amount">Amount</Label>
        <Input id="amount" v-model="amount" numeric placeholder="0.00" class="text-right" />
      </div>
    </Example>

    <Example label="Checkbox">
      <label class="flex items-center gap-2 text-sm">
        <Checkbox v-model="terms" /> Accept terms and conditions
      </label>
      <span class="text-xs text-muted-foreground">checked: {{ terms }}</span>
    </Example>

    <Example label="Select">
      <Select v-model="fruit">
        <SelectTrigger class="w-[200px]">
          <SelectValue placeholder="Pick a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="orange">Orange</SelectItem>
            <SelectItem value="grape">Grape</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <span class="text-xs text-muted-foreground">selected: {{ fruit || '—' }}</span>
    </Example>

    <Example label="Field (with description & error)">
      <Field class="w-full max-w-sm">
        <FieldLabel for="email">Email</FieldLabel>
        <Input id="email" type="email" placeholder="you@example.com" aria-invalid="true" />
        <FieldDescription>We'll never share your email.</FieldDescription>
        <FieldError :errors="[{ message: 'Enter a valid email address.' }]" />
      </Field>
    </Example>

    <Example label="FieldError: message prop (a form library's error string)">
      <Field class="w-full max-w-sm">
        <FieldLabel for="handle">Handle</FieldLabel>
        <Input id="handle" placeholder="satoshi" aria-invalid="true" />
        <FieldError message="That handle is taken." />
      </Field>
    </Example>

    <Example label="Input group">
      <div class="w-full max-w-sm space-y-3">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search…" />
        </InputGroup>

        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="yoursite.com" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton aria-label="Copy"><CopyIcon /></InputGroupButton>
          </InputGroupAddon>
        </InputGroup>

        <InputGroup>
          <InputGroupAddon>
            <MailIcon />
          </InputGroupAddon>
          <InputGroupInput type="email" placeholder="name@email.com" />
        </InputGroup>
      </div>
    </Example>

    <Example label="FileDropzone">
      <FileDropzone
        v-model="moduleFile"
        accept=".wasm"
        :max-size="256 * 1024"
        hint=".wasm, up to 256 KiB"
        class="w-full max-w-md"
      >
        Drop a contract module here, or click to choose
      </FileDropzone>
    </Example>

    <Example label="SearchInput">
      <SearchInput
        v-model="query"
        class="w-72"
        placeholder="Search address or hash"
        :loading="searching"
        :error="searchError"
        @submit="onSearch"
      />
    </Example>
  </Section>
</template>
