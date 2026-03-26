// src/pages/ResetPasswordExchange.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function ResetPasswordExchange() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const exchangeCode = async () => {
      const hash = window.location.hash;

      if (!hash) {
        toast.error("Invalid or missing reset token.");
        navigate("/login");
        return;
      }

      const { error } = await supabase.auth.exchangeCodeForSession(hash);
      if (error) {
        toast.error(`Session error: ${error.message}`);
        navigate("/login");
        return;
      }

      // Immediately log the user out after session exchange
      await supabase.auth.signOut();

      // Go to password form
      navigate("/reset-password");
    };

    exchangeCode();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Preparing password reset...</p>
    </div>
  );
}
