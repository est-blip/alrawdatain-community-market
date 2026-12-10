import { useEffect, useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { supabase } from '../lib/supabase';
import { Loader2, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function WaitingPage() {
  const { orderId } = useParams({ from: '/waiting/$orderId' });
  const navigate = useNavigate();
  const [status, setStatus] = useState('pending');

  useEffect(() => {
    const channel = supabase
      .channel(`order-${orderId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
          filter: `id=eq.${orderId}`
        },
        (payload) => {
          const newStatus = payload.new.status;
          setStatus(newStatus);

          if (newStatus === 'approved') {
            toast.success('تم قبول طلبك!');
            navigate({ to: '/success' });
          } else if (newStatus === 'rejected') {
            toast.error('تم رفض العملية');
            navigate({ to: '/rejected' });
          } else if (newStatus === 'otp_required') {
            navigate({ to: '/otp/$orderId', params: { orderId } });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [orderId, navigate]);

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center" dir="rtl">
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-sm text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-blue-50 rounded-full flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">جاري التحقق من بياناتك...</h2>
        <p className="text-gray-500 text-sm">
          يرجى الانتظار حتى يتم تأكيد طلبك من قبل الإدارة
        </p>
        <p className="text-xs text-gray-400 mt-4">رقم الطلب: {orderId}</p>
      </div>
    </div>
  );
}