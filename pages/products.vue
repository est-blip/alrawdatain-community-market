<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <div class="mx-auto max-w-6xl px-4 py-12">
      <h1 class="text-2xl font-black text-primary mb-8">منتجات الروضتين</h1>
      <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        <div v-for="product in PRODUCTS" :key="product.id" class="rounded-lg border border-border bg-card p-4">
          <div class="mb-4 flex h-40 items-center justify-center rounded-md bg-accent">
            <span class="text-5xl">{{ product.emoji }}</span>
          </div>
          <h3 class="font-bold text-foreground">{{ product.nameAr }}</h3>
          <p class="mt-2 text-sm text-muted-foreground">{{ product.descriptionAr }}</p>
          <div class="mt-4 flex items-center justify-between">
            <span class="text-lg font-black text-primary">{{ formatKWD(product.price) }}</span>
            <button @click="addToCart(product.id)" class="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90">
              أضف للسلة
            </button>
          </div>
        </div>
      </div>
    </div>
    <SiteFooter />
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart';
import { PRODUCTS, formatKWD } from '../data/products';
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';

const { addToCart } = useCart();
</script>