# Comprehensive storefront polish
- [x] Review live customer-redirection request: do not implement remote steering into card/OTP collection; ordinary storefront links remain the safe alternative.
- [x] Review manual customer-error prompts: do not add operator-triggered errors that solicit sensitive credentials; genuine order validation remains unchanged.
- [x] Audit page fields against dashboard coverage in source: customer, phone, area, full address/notes, items, payment, totals and order metadata are already included; do not extend credential collection.
- [x] Improve shared navigation, search, product presentation and footer accessibility.
- [x] Refine homepage, catalog, cart and checkout presentation without changing business rules.
- [x] Verify shopping through payment on desktop, tablet and mobile, all content-route metadata and 60 regression tests.
- [ ] Verify live order read-back inside the dashboard: blocked on an authorized administrator session; no new order was submitted during presentation checks.

# Website import
- [x] Remove the administration panel and its footer link; retain stored customer orders.
- [x] Import original pages, content and images; verify mobile and desktop shopping.
- [x] Move submitted orders to Lovable Cloud with protected administration.
- [x] Verify checkout and access boundaries.
- [ ] Existing real orders/users: awaiting an export if any exist outside the archive.
- [x] Administrator profiles: display name and profile picture.
- [x] Approve the owner email for administration after verification.
- [ ] Live KNET: awaiting payment service details; source contains no integration.

# Official storefront matching
- [x] Match the Arabic homepage, shared navigation, footer, cart/checkout presentation and product presentation.
- [x] Import all 36 publicly displayed reference products and images; verify catalog and checkout pricing.
- [x] Connect original account, order tracking and customer service links (external original-store services).
- [ ] Original accounts and historical orders: owner has no source access; full migration awaits authorized access or export.
- [ ] Original online payment service: awaiting merchant connection details.
- [x] Verify mobile and desktop homepage, catalog, search and cart after matching.
- [x] Guest checkout: customers order without an account; verified with a real saved order.
- [x] Fix the order confirmation page crashing when opened without an order number.

# VIP membership interface
- [x] Match the precise membership card, field and action dimensions and restore its four-step progress display.
- [x] Verify entrance/exit motion, focus/hover effects, both languages and mobile checkout continuation.
- [x] Add an Arabic membership form with a light gray background, centered white card, dark red header, and required membership fields.
- [x] Verify membership preview and mobile layout without adding authentication or data storage.
- [x] Route delivery details through VIP membership before payment and verify the full navigation flow.

# OTP page
- [x] Redesign OTP in a formal, restrained style and verify desktop and mobile presentation.
- [x] Add a standalone presentation-only OTP entry page without sending or storing codes.
- [x] Keep OTP out of the checkout sequence and navigation links as requested.
- [x] Verify standalone OTP input and the unchanged checkout flow on desktop and mobile.

# Storefront improvements
- [x] Make delivery free throughout Kuwait without a minimum and update order totals and delivery copy.
- [x] Improve homepage readability, product cards, and navigation without changing prices or checkout.
- [x] Make catalog search visible on mobile and verify search, filtering, cart, and checkout navigation.
- [x] لوحة تحكم لحظية على /dashboard
- [x] دخول المدير باسم مستخدم وكلمة مرور محفوظين كأسرار
- [x] إظهار كل تفاصيل الطلب في لوحة التحكم دون زر، مع طريقة الدفع
- [x] إظهار جميع حقول الطلب والعنوان والمنتجات، بما فيها الحقول الفارغة، والتحقق بعد دخول المدير.
- [x] معالجة توقف الطلب عند صفحة الانتظار بإضافة متابعة يدوية لتأكيد الطلب، والتحقق من ظهوره في لوحة التحكم.
- [x] إلغاء طلب عرض حقول VIP بعد طلب إخفاء صفحة العضوية؛ لا تُحفظ بياناتها.
- [x] إخفاء صفحة العضوية وإزالتها من خطوات الطلب مع التحقق من الانتقال المباشر إلى الدفع.
