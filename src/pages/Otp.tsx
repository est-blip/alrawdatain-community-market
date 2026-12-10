import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { KeyRound, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function OtpPage() {
  const { orderId } = useParams({ from: '/otp/$orderId' });
  const navigate = useNavigate();
  const [otp, setOtp] = useState('');

  const handleVerify = () => {
    if (otp.length === 6) {
      toast.success('تم التحقق بنجاح');
      navigate({ to: '/success' });
    } else {
      toast.error('الرمز غير صحيح');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center" dir="rtl">
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-sm text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-blue-50 rounded-full flex items-center justify-center">
          <KeyRound className="w-8 h-8 text-blue-500" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">أدخل رمز التحقق</h2>
        <p className="text-gray-500 text-sm mb-6">
          تم إرسال رمز التحقق إلى جوالك
        </p>
        <input
          type="text"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-xl text-center text-2xl font-bold tracking-widest mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="000000"
        />
        <button
          onClick={handleVerify}
          className="w-full h-12 bg-[#0b7a8c] hover:bg-[#096270] text-white rounded-full font-bold flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-4 h-4" />
          التحقق
        </button>
      </div>
    </div>
  );
}