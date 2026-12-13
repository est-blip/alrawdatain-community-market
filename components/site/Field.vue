<template>
  <div>
    <label class="mb-1.5 block text-xs font-bold text-foreground">{{ label }}<span v-if="required" class="text-sale"> *</span></label>
    <input
      :type="type || 'text'"
      :name="name"
      :placeholder="placeholder || ''"
      :required="required"
      class="min-h-12 w-full rounded-md border border-input bg-background px-3 py-2.5 text-base outline-none focus:border-ring"
    />
  </div>
</template>

<script setup>
defineProps({
  label: String,
  name: String,
  type: String,
  placeholder: String,
  required: Boolean,
});
</script>