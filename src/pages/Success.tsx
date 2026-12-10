import { useNavigate } from '@tanstack/react-router';
import { CheckCircle } from 'lucide-react';

export default function SuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center" dir="rtl">
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-sm text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-green-50 rounded-full flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">تم قبول طلبك بنجاح!</h2>
        <p className="text-gray-500 text-sm mb-6">
          سيتم التواصل معك خلال 24 ساعة لتأكيد التوصيل
        </p>
        <button
          onClick={() => navigate({ to: '/' })}
          className="w-full h-12 bg-[#0b7a8c] hover:bg-[#096270] text-white rounded-full font-bold"
        >
          العودة للرئيسية
        </button>
      </div>
    </div>
  );
}