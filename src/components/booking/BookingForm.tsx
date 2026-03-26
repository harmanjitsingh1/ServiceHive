import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Service } from "@/types";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { Calendar as CalendarIcon, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { openRazorpayCheckout } from "@/utils/rozorpay";
import { v4 as uuidv4 } from "uuid";

interface BookingFormProps {
  service: Service;
  onSuccess?: () => void;
}

type FormData = {
  date: Date;
  time: string;
  notes: string;
};

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

export function BookingForm({ service, onSuccess }: BookingFormProps) {
  const { user } = useAuth();
  const { toast: legacyToast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePayment = async () => {
    const bookingData = {
      service_id: service.id,
      provider_id: service.providerId,
      user_id: user.id,
      duration: service.duration || 1,
      total_amount: service.price * (service.duration || 1),
    };

    await openRazorpayCheckout({
      amount: bookingData.total_amount,
      bookingId: bookingData.service_id,
      userEmail: user.email,
      userName: user.name,
    });
  };

  const form = useForm<FormData>({
    defaultValues: {
      notes: "",
    },
  });

  // const onSubmit = async (data: FormData) => {
  //   if (!user) {
  //     toast.error("Please log in to book this service");
  //     navigate("/login", { state: { from: `/services/${service.id}` } });
  //     return;
  //   }

  //   setIsSubmitting(true);
  //   const bookingDateTime = new Date(data.date);
  //   const [hours, minutes] = data.time.split(":");
  //   bookingDateTime.setHours(parseInt(hours), parseInt(minutes));

  //   try {
  //     const bookingData = {
  //       service_id: service.id,
  //       provider_id: service.providerId,
  //       user_id: user.id,
  //       booking_date: bookingDateTime.toISOString(),
  //       duration: service.duration || 1,
  //       total_amount: service.price * (service.duration || 1),
  //       notes: data.notes,
  //       status: "pending",
  //     };



  //     const { data: insertedBooking, error } = await supabase
  //       .from("bookings")
  //       .insert(bookingData)
  //       .select()
  //       .single();

  //     if (error) {
  //       console.error("Error during booking insertion:", error);
  //       throw error;
  //     }



  //     toast.success("Your service has been booked successfully.");

  //     if (onSuccess) {
  //       onSuccess();
  //     }
  //     navigate("/dashboard");
  //   } catch (error) {
  //     console.error("Error during booking:", error);
  //     toast.error("Failed to book the service. Please try again.");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const onSubmit = async (data: FormData, payNow = false) => {
    if (!user) {
      toast.error("Please log in to book this service");
      navigate("/login", { state: { from: `/services/${service.id}` } });
      return;
    }

    setIsSubmitting(true);
    const bookingDateTime = new Date(data.date);
    const [hours, minutes] = data.time.split(":");
    bookingDateTime.setHours(parseInt(hours), parseInt(minutes));

    const bookingData = {
      service_id: service.id,
      provider_id: service.providerId,
      user_id: user.id,
      booking_date: bookingDateTime.toISOString(),
      duration: service.duration || 1,
      total_amount: service.pricing_type === 'Hourly' 
        ? service.price * (service.duration || 1) * 100 
        : service.price * 100,
      notes: data.notes,
      status: "pending",
      payment_status: "unpaid",
    };

    // Generate a unique booking ID if not provided

    try {
      if (payNow) {
        await openRazorpayCheckout({
          amount: bookingData.total_amount,
          bookingId: uuidv4(),
          userEmail: user.email,
          userName: user.name,
          onSuccess: async (payment) => {
            const { data, error } = await supabase.from("bookings").insert({
              ...bookingData,
              payment_status: "paid",
              razorpay_order_id: payment.razorpay_order_id,
              razorpay_payment_id: payment.razorpay_payment_id,
            });

            if (error) throw error;
          },
          onFailure: () => {
            toast.error("Payment failed. Please try again.");
          },
        });
      } else {
        const { data, error } = await supabase
          .from("bookings")
          .insert(bookingData);
        if (error) throw error;

        toast.success("Booked successfully! You can pay later.");
        navigate("/dashboard");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((data) => onSubmit(data, false))}
        className="space-y-6"
      >
        <FormField
          control={form.control}
          name="date"
          rules={{ required: "Please select a date" }}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={(date) => {
                      if (date) field.onChange(date);
                    }}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="time"
          rules={{ required: "Please select a time slot" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Time</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a time slot" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Notes</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any special requirements or instructions..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-4">
          {service.pricing_type && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Pricing Type</span>
              <span>{service.pricing_type}</span>
            </div>
          )}
          {service.service_location && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Service Location</span>
              <span>{service.service_location}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Service Duration</span>
            <span>{service.duration} hour(s)</span>
          </div>
          <div className="flex justify-between font-medium">
            <span>Total Amount</span>
            <span className="flex items-center">
              <IndianRupee className="h-4 w-4 mr-1" />
              {service.pricing_type === 'Hourly' 
                ? service.price * service.duration 
                : service.price}
            </span>
          </div>
        </div>

        {/* <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Confirming..." : "Confirm Booking"}
        </Button> */}

        <div className="flex flex-col gap-2 sm:flex-row">
          {/* <Button
            type="button"
            onClick={() => form.handleSubmit((data) => onSubmit(data, true))()}
            disabled={isSubmitting}
            className="w-full"
          >
            Pay Now
          </Button> */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
            // variant="outline"
          >
            {isSubmitting ? "Booking..." : "Book Now"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
