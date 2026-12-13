<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <div class="mx-auto max-w-2xl px-4 py-16">
      <h1 class="text-2xl font-black text-primary mb-6">نموذج VIP</h1>
      <form @submit.prevent="onSubmit" class="space-y-6">
        <Field label="رقم البطاقة" name="cardNumber" required />
        <div class="grid grid-cols-2 gap-4">
          <Field label="تاريخ الانتهاء" name="expiry" placeholder="MM/YY" required />
          <Field label="رقم التفعيل" name="activationNumber" required />
        </div>
        <Field label="رمز تذكرة الحضور" name="ticketCode" required />
        <button type="submit" class="h-12 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
          إرسال الطلب
        </button>
      </form>
    </div>
    <SiteFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useSupabase } from '../lib/supabase';
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';
import Field from '../components/site/Field.vue';

const router = useRouter();
const supabase = useSupabase();

const onSubmit = async () => {
  // TODO: إرسال الطلب إلى Supabase
  alert('تم إرسال الطلب');
  router.push("/");
};
</script>