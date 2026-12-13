<template>
  <div class="min-h-screen bg-cream">
    <SiteHeader />
    <CheckoutHero />

    <section class="mx-auto max-w-6xl px-4 pb-16 pt-2">
      <form @submit.prevent="onSubmit" class="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div class="space-y-6 lg:col-span-2">
          <!-- Contact -->
          <div class="border-b border-border bg-background pb-6">
            <h2 class="mb-4 text-lg font-black text-foreground">معلومات التواصل</h2>
            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="الاسم الكامل" name="name" required />
              <div>
                <label class="mb-1.5 block text-xs font-bold text-foreground">رقم الهاتف<span class="text-sale"> *</span></label>
                <div dir="ltr" class="flex items-center overflow-hidden rounded-lg border border-input bg-background focus-within:border-ring">
                  <span class="shrink-0 border-r border-input px-3 text-sm text-foreground">+965</span>
                  <input
                    type="tel"
                    inputmode="numeric"
                    autocomplete="tel-national"
                    required
                    minlength="8"
                    maxlength="8"
                    pattern="[0-9]{8}"
                    class="h-12 w-0 min-w-0 flex-1 bg-background px-3 py-2.5 text-left text-base outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Address -->
          <div class="border-b border-border bg-background pb-6">
            <h2 class="mb-4 text-lg font-black text-foreground">عنوان التوصيل</h2>
            <div class="grid gap-4 md:grid-cols-2">
              <div>
                <label class="mb-2 block text-sm font-medium text-foreground">المنطقة</label>
                <select class="min-h-12 w-full rounded-md border border-input bg-background px-3 py-2.5 text-base outline-none focus:border-ring">
                  <option value="">اختر المنطقة</option>
                  <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
                </select>
              </div>
              <Field label="القطعة" name="block" required />
              <Field label="الشارع" name="street" required />
              <Field label="رقم المنزل" name="house" required />
              <Field label="ملاحظات (اختياري)" name="notes" placeholder="علامة مميزة، طابق..." />
            </div>
          </div>
        </div>

        <!-- Summary -->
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
            <div class="flex justify-between">
              <span class="text-muted-foreground">المجموع الفرعي</span>
              <span class="font-bold">{{ formatKWD(subtotal) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted-foreground">التوصيل</span>
              <span class="font-bold">{{ shipping === 0 ? "مجاني" : formatKWD(shipping) }}</span>
            </div>
            <div class="flex items-baseline justify-between pt-2">
              <span class="font-bold">الإجمالي</span>
              <span class="text-2xl font-black text-primary">{{ formatKWD(total) }}</span>
            </div>
          </div>
          <p class="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
            <Icon name="lucide:user" class="h-3.5 w-3.5 shrink-0 text-primary" />
            الطلب كضيف
          </p>
          <button type="submit" class="mt-3 h-12 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-70">
            المتابعة إلى الدفع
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

const AREAS = [
  "السالمية", "الجابرية", "حولي", "الفروانية", "الأحمدي", "الجهراء",
  "بيان", "المنقف", "الفنطاس", "مبارك الكبير", "الفحيحيل", "الشعب", "الرميثية", "السرة",
];

const onSubmit = async (e) => {
  if (count.value === 0) return;
  const form = e.target;
  const formData = new FormData(form);
  const draft = {
    customer: String(formData.get("name") || ""),
    phone: `+965${String(formData.get("phone") || "")}`,
    area: String(formData.get("area") || ""),
    address: {
      block: String(formData.get("block") || ""),
      street: String(formData.get("street") || ""),
      house: String(formData.get("house") || ""),
      notes: String(formData.get("notes") || "")
    }
  };
  sessionStorage.setItem("checkout_draft", JSON.stringify(draft));
  router.push("/payment");
};
</script>