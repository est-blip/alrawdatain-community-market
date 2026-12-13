<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <div class="mx-auto max-w-md px-4 py-16">
      <h1 class="text-2xl font-black text-primary mb-6">تسجيل الدخول</h1>
      <form @submit.prevent="onSubmit" class="space-y-6">
        <Field label="البريد الإلكتروني" name="email" type="email" required />
        <Field label="كلمة المرور" name="password" type="password" required />
        <button type="submit" class="h-12 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
          تسجيل الدخول
        </button>
      </form>
    </div>
    <SiteFooter />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';
import Field from '../components/site/Field.vue';

const router = useRouter();

const onSubmit = async () => {
  // TODO: تسجيل الدخول إلى Supabase
  router.push("/");
};
</script>