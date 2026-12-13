<template>
  <header class="sticky top-0 z-50 border-b border-border bg-card">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
      <NuxtLink to="/" class="flex items-center gap-2">
        <img src="/main/hero/logo.png" alt="الروضتين" class="h-8 object-contain" />
        <span class="text-lg font-black text-primary">الروضتين</span>
      </NuxtLink>
      <nav class="hidden items-center gap-6 md:flex">
        <NuxtLink to="/" class="text-sm font-bold text-foreground hover:text-primary">الرئيسية</NuxtLink>
        <NuxtLink to="/products" class="text-sm font-bold text-foreground hover:text-primary">المنتجات</NuxtLink>
        <NuxtLink to="/cart" class="relative text-sm font-bold text-foreground hover:text-primary">
          السلة
          <span v-if="count > 0" class="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">{{ count }}</span>
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { useCart } from '../../composables/useCart';
const { count } = useCart();
</script>