<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <CheckoutHero />

    <section class="mx-auto max-w-6xl px-4 pb-16 pt-2">
      <form @submit.prevent="onSubmit" class="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div class="space-y-6 lg:col-span-2">
          <div class="border-b border-border bg-background pb-6">
            <h2 class="mb-4 text-lg font-black text-foreground">طريقة الدفع</h2>
            <div class="space-y-4">
              <label class="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background p-4">
                <input type="radio" name="payment" value="cod" class="accent-primary" />
                <div>
                  <p class="font-bold text-foreground">الدفع عند الاستلام</p>
                  <p class="text-xs text-muted-foreground">ادفع نقداً عند استلام طلبك</p>
                </div>
              </label>
              <label class="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background p-4">
                <input type="radio" name="payment" value="card" class="accent-primary" />
                <div>
                  <p class="font-bold text-foreground">الدفع بالبطاقة</p>
                  <p class="text-xs text-muted-foreground">Visa / Mastercard / KNET</p>
                </div>
              </label>
            </div>
          </div>

          <div v-if="paymentMethod === 'card'" class="border-b border-border bg-background pb-6">
            <h2 class="mb-4 text-lg font-black text-foreground">بيانات البطاقة</h2>
            <div class="space-y-4">
              <Field label="اسم حامل البطاقة" name="cardName" required />
              <Field label="رقم البطاقة" name="cardNumber" type="number" required />
              <div class="grid grid-cols-2 gap-4">
                <Field label="تاريخ الانتهاء" name="cardExpiry" placeholder="MM/YY" required />
                <Field label="CVV" name="cardCvv" type="number" required />
              </div>
            </div>
          </div>
        </div>

        <aside class="lg:sticky lg:top-36 self-start rounded-lg border border-border bg-card p-6">
          <h3 class="text-lg font-black text-foreground">ملخص الطلب</h3>
          <div class="mt-4 max-h-64 space-y-2 overflow-auto pr-1 text-sm">
            <div v-for="it in itemsWithProduct" :key="it.productId" class="flex justify-between gap-2">
              <span class="line-clamp-1 text-muted-foreground">{{ it.product.nameAr }} × {{ it.qty }}</span>
              <span class="whitespace-nowrap font-bold">{{ formatKWD(it.qty * it.product.price) }}</span>
            </div>
          </div>
          <div class="my-4 h-px bg-border" />
          <div class="space-y-2 text-sm">
            <div class="flex items-baseline justify-between pt-2">
              <span class="font-bold">الإجمالي</span>
              <span class="text-2xl font-black text-primary">{{ formatKWD(total) }}</span>
            </div>
          </div>
          <button type="submit" class="mt-6 h-12 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
            تأكيد الطلب
          </button>
        </aside>
      </form>
    </section>

    <SiteFooter />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCart } from '../composables/useCart';
import { formatKWD } from '../data/products';
import SiteHeader from '../components/site/SiteHeader.vue';
import SiteFooter from '../components/site/SiteFooter.vue';
import CheckoutSteps from '../components/site/CheckoutSteps.vue';
import Field from '../components/site/Field.vue';

const router = useRouter();
const { itemsWithProduct, subtotal, count } = useCart();
const shipping = 0;
const total = computed(() => subtotal.value + shipping);
const paymentMethod = ref('cod');

const onSubmit = async () => {
  if (count.value === 0) return;
  // TODO: إرسال الطلب إلى Supabase
  router.push("/order-confirmation");
};
</script>