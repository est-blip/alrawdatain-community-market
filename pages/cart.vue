<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <div class="mx-auto max-w-4xl px-4 py-12">
      <h1 class="text-2xl font-black text-primary mb-8">سلة التسوق</h1>
      <div v-if="count === 0" class="text-center py-12">
        <p class="text-muted-foreground">سلتك فارغة</p>
        <NuxtLink to="/products" class="mt-4 inline-block rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90">
          تصفح المنتجات
        </NuxtLink>
      </div>
      <div v-else class="space-y-4">
        <div v-for="item in items" :key="item.productId" class="flex items-center justify-between rounded-lg border border-border bg-background p-4">
          <div>
            <p class="font-bold text-foreground">{{ item.product.nameAr }}</p>
            <p class="text-sm text-muted-foreground">السعر: {{ formatKWD(item.product.price) }}</p>
          </div>
          <div class="flex items-center gap-4">
            <button @click="updateQty(item.productId, -1)" class="h-8 w-8 rounded-full border border-input text-sm font-bold">−</button>
            <span class="font-bold">{{ item.qty }}</span>
            <button @click="updateQty(item.productId, 1)" class="h-8 w-8 rounded-full border border-input text-sm font-bold">+</button>
          </div>
        </div>
        <div class="border-t border-border pt-4">
          <div class="flex justify-between text-lg font-bold">
            <span>الإجمالي</span>
            <span class="text-primary">{{ formatKWD(subtotal) }}</span>
          </div>
          <NuxtLink to="/checkout" class="mt-4 block h-12 rounded-md bg-primary text-center text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
            إتمام الطلب
          </NuxtLink>
        </div>
      </div>
    </div>
    <SiteFooter />
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart';
import { formatKWD } from '../data/products';
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';

const { items, subtotal, count, updateQty } = useCart();
</script>