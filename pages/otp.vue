<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <div class="mx-auto max-w-md px-4 py-16 text-center">
      <h1 class="text-2xl font-black text-primary mb-6">أدخل رمز التحقق</h1>
      <p class="text-sm text-muted-foreground mb-8">أدخل الرمز الذي أرسلناه إلى رقم هاتفك</p>
      <form @submit.prevent="verifyOtp" class="space-y-6">
        <input
          type="text"
          v-model="otp"
          maxlength="6"
          class="w-full h-14 text-center text-2xl font-bold tracking-widest rounded-lg border border-input bg-background outline-none focus:border-ring"
          placeholder="000000"
        />
        <button type="submit" class="h-12 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
          تحقق
        </button>
      </form>
    </div>
    <SiteFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';

const route = useRoute();
const router = useRouter();
const otp = ref('');

const verifyOtp = async () => {
  if (otp.value.length === 6) {
    router.push("/order-confirmation");
  }
};
</script>