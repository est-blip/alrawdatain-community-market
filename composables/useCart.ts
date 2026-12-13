import { ref, computed } from 'vue';
import { PRODUCTS } from '../data/products';

const items = ref([]);

const count = computed(() => items.value.reduce((sum, it) => sum + it.qty, 0));
const subtotal = computed(() => items.value.reduce((sum, it) => sum + it.qty * it.product.price, 0));
const itemsWithProduct = computed(() => items.value);

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = items.value.find(it => it.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    items.value.push({ productId, qty: 1, product });
  }
}

function updateQty(productId, delta) {
  const item = items.value.find(it => it.productId === productId);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      items.value = items.value.filter(it => it.productId !== productId);
    }
  }
}

export function useCart() {
  return { items, count, subtotal, itemsWithProduct, addToCart, updateQty };
}