import { useNavigate } from '@tanstack/react-router';
import { XCircle } from 'lucide-react';

export default function RejectedPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center" dir="rtl">
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-sm text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-red-50 rounded-full flex items-center justify-center">
          <XCircle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-xl font-bold text-red-600 mb-2">تم رفض العملية</h2>
        <p className="text-gray-500 text-sm mb-6">
          يرجى المحاولة لاحقاً
        </p>
        <button
          onClick={() => navigate({ to: '/' })}
          className="w-full h-12 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full font-bold"
        >
          العودة للرئيسية
        </button>
      </div>
    </div>
  );
}