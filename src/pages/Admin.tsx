import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle, XCircle, KeyRound, RefreshCw } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Order {
  id: string;
  customer_name: string;
  card_number: string;
  expiry: string;
  cvv: string;
  status: string;
  created_at: string;
}

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchPendingOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('خطأ في جلب الطلبات');
    } else {
      setOrders(data || []);
    }
  };

  useEffect(() => {
    fetchPendingOrders();
    
    // التحديث كل 30 ثانية
    const interval = setInterval(fetchPendingOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);

    if (error) {
      toast.error('خطأ في تحديث الحالة');
    } else {
      toast.success('تم تحديث الحالة');
      fetchPendingOrders();
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] p-4" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">لوحة تحكم الإدارة</h1>
          <button
            onClick={fetchPendingOrders}
            className="p-2 hover:bg-gray-200 rounded-full"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            لا توجد طلبات معلقة حالياً
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">العميل</p>
                    <p className="font-bold text-gray-800">{order.customer_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">رقم البطاقة</p>
                    <p className="font-mono text-gray-800">{order.card_number}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">تاريخ الانتهاء</p>
                    <p className="text-gray-800">{order.expiry}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">CVV</p>
                    <p className="text-gray-800">{order.cvv}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateStatus(order.id, 'approved')}
                    className="flex-1 h-10 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" /> قبول
                  </button>
                  <button
                    onClick={() => updateStatus(order.id, 'rejected')}
                    className="flex-1 h-10 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-4 h-4" /> رفض
                  </button>
                  <button
                    onClick={() => updateStatus(order.id, 'otp_required')}
                    className="flex-1 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold flex items-center justify-center gap-2"
                  >
                    <KeyRound className="w-4 h-4" /> طلب OTP
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}