<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <div class="mx-auto max-w-6xl px-4 py-12">
      <h1 class="text-2xl font-black text-primary mb-8">لوحة التحكم</h1>
      <div class="rounded-lg border border-border bg-card p-6">
        <p class="text-sm text-muted-foreground">لا توجد طلبات معلقة حاليا</p>
      </div>
    </div>
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';
</script>