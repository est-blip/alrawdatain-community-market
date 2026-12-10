import { CreditCard, Crown, MapPin, ShoppingBag } from "lucide-react";

export function MembershipSteps({ language }: { language: "ar" | "en" }) {
  const steps = [
    { icon: ShoppingBag, label: language === "ar" ? "مراجعة الطلب" : "Order review" },
    { icon: MapPin, label: language === "ar" ? "العنوان" : "Address" },
    { icon: Crown, label: language === "ar" ? "عضوية VIP" : "VIP membership" },
    { icon: CreditCard, label: language === "ar" ? "الدفع" : "Payment" },
  ];

  return (
    <ol aria-label={language === "ar" ? "خطوات الطلب" : "Order progress"} className="grid grid-cols-4 py-2">
      {steps.map((step, index) => (
        <li key={index} aria-current={index === 2 ? "step" : undefined} className="relative flex min-w-0 flex-col items-center gap-3 text-center">
          {index < 3 && <span aria-hidden="true" className={`absolute start-1/2 top-5 h-px w-full ${index < 2 ? "bg-membership-primary/25" : "bg-membership-border"}`} />}
          <span className={`relative grid size-10 place-items-center rounded-full border transition-transform duration-200 motion-reduce:transition-none ${index === 2 ? "scale-105 border-membership-primary bg-membership-primary text-membership-foreground" : index < 2 ? "border-membership-primary/20 bg-membership-primary/10 text-membership-primary" : "border-membership-border bg-membership-surface text-membership-text/50"}`}>
            <step.icon aria-hidden="true" size={18} />
          </span>
          <span className={`px-1 text-[10px] font-semibold leading-5 ${index <= 2 ? "text-membership-primary" : "text-membership-text/50"}`}>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}