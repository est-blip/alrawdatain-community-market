<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <div class="mx-auto max-w-md px-4 py-16 text-center">
      <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <Icon name="lucide:check-circle" class="h-10 w-10 text-green-600" />
      </div>
      <h1 class="mt-6 text-2xl font-black text-primary">تم تأكيد طلبك!</h1>
      <p class="mt-4 text-sm text-muted-foreground">شكرا لك، سيتم التواصل معك خلال 24 ساعة لتأكيد التوصيل</p>
      <p class="mt-2 text-xs text-muted-foreground">رقم الطلب: {{ orderId }}</p>
      <NuxtLink to="/" class="mt-8 inline-block rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90">
        العودة للرئيسية
      </NuxtLink>
    </div>
    <SiteFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';

const orderId = ref('ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase());
</script>