import { supabase } from "@/integrations/supabase/client"; 

type RazorpayCheckoutOptions = {
  amount: number;
  bookingId: string;
  userEmail: string;
  userName: string;
  orderId?: string;
  onSuccess?: (payment: any) => void;
  onFailure?: () => void;
};

export const openRazorpayCheckout = async ({
  amount,
  bookingId,
  userEmail,
  userName,
  orderId,
  onSuccess,
  onFailure,
}: RazorpayCheckoutOptions) => {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const access_token = session?.access_token;

  const response = await fetch(
    "https://alreeczvrvcruvxoxhvh.supabase.co/functions/v1/create-razorpay-order",
    {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${access_token}`,
       },
      body: JSON.stringify({ amount, bookingId }),
    }
  );

  const data = await response.json();

  const options = {
    key: "rzp_test_Gxk9WFIn7rU7YI", // Replace with your Razorpay key
    amount: data.amount,
    currency: "INR",
    name: "ServiceHive",
    description: "Service Booking",
    order_id: orderId || data.id,
    handler: function (payment: any) {
      if (onSuccess) onSuccess(payment);
    },
    prefill: {
      name: userName,
      email: userEmail,
    },
    theme: {
      color: "#6366F1",
    },
    modal: {
      ondismiss: function () {
        if (onFailure) onFailure();
      },
    },
  };

  const rzp = new (window as any).Razorpay(options);
  rzp.open();
};
