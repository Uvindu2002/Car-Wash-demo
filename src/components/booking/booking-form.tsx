"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { CalendarCheck2, CheckCircle2, Loader2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { pricingPlans } from "@/data/pricing";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type BookingFormValues = {
  name: string;
  phone: string;
  email: string;
  vehicleType: string;
  vehicleModel: string;
  service: string;
  date: string;
  time: string;
  notes: string;
};

const vehicleTypes = ["Sedan", "SUV", "Truck", "Coupe", "Van / Minivan", "Luxury / Sports"];
const timeSlots = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

const inputClasses =
  "w-full rounded-2xl border border-border-soft bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-ink-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-ink-600 dark:text-ink-200">
        {label}
      </span>
      {children}
      {error ? <span className="mt-1.5 block text-xs text-red-500">{error}</span> : null}
    </label>
  );
}

export function BookingForm() {
  const searchParams = useSearchParams();
  const presetService = searchParams.get("service") ?? "";
  const presetPlan = searchParams.get("plan") ?? "";

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    defaultValues: {
      service: presetService || presetPlan || "",
    },
  });

  const onSubmit = async (values: BookingFormValues) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message ?? "Something went wrong");
      setConfirmationCode(data.confirmationCode);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <GlassCard className="mx-auto max-w-xl p-10 text-center">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500"
        >
          <CheckCircle2 className="h-9 w-9" />
        </motion.span>
        <h3 className="mt-6 font-display text-2xl font-bold">Booking Confirmed!</h3>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          Thanks for booking with {siteConfig.shortName}. A confirmation has been sent to your
          email. Your reference code is:
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-5 py-2 font-display text-lg font-bold text-brand-600 dark:text-brand-300">
          <CalendarCheck2 className="h-5 w-5" />
          {confirmationCode}
        </p>
        <div className="mt-8">
          <Button variant="secondary" onClick={() => setStatus("idle")}>
            Book Another Appointment
          </Button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="mx-auto max-w-3xl p-6 sm:p-10" hover={false}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Full Name" error={errors.name?.message}>
            <input
              className={inputClasses}
              placeholder="Jane Doe"
              {...register("name", { required: "Name is required" })}
            />
          </Field>
          <Field label="Phone Number" error={errors.phone?.message}>
            <input
              type="tel"
              className={inputClasses}
              placeholder="(555) 234-7890"
              {...register("phone", { required: "Phone number is required" })}
            />
          </Field>
        </div>

        <Field label="Email Address" error={errors.email?.message}>
          <input
            type="email"
            className={inputClasses}
            placeholder="jane@example.com"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })}
          />
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Vehicle Type" error={errors.vehicleType?.message}>
            <select
              className={inputClasses}
              defaultValue=""
              {...register("vehicleType", { required: "Select a vehicle type" })}
            >
              <option value="" disabled>
                Select vehicle type
              </option>
              {vehicleTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Vehicle Model" error={errors.vehicleModel?.message}>
            <input
              className={inputClasses}
              placeholder="e.g. BMW 5 Series"
              {...register("vehicleModel", { required: "Vehicle model is required" })}
            />
          </Field>
        </div>

        <Field label="Service" error={errors.service?.message}>
          <select
            className={inputClasses}
            {...register("service", { required: "Select a service" })}
          >
            <option value="" disabled>
              Select a service
            </option>
            <optgroup label="Services">
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name} — from ${s.price}
                </option>
              ))}
            </optgroup>
            <optgroup label="Pricing Plans">
              {pricingPlans.map((p) => (
                <option key={p.name} value={p.name.toLowerCase().replace(/\s+/g, "-")}>
                  {p.name} Plan — ${p.price}
                </option>
              ))}
            </optgroup>
          </select>
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Preferred Date" error={errors.date?.message}>
            <input
              type="date"
              min={todayStr}
              className={cn(inputClasses, "dark:[color-scheme:dark]")}
              {...register("date", { required: "Select a preferred date" })}
            />
          </Field>
          <Field label="Preferred Time" error={errors.time?.message}>
            <select
              className={inputClasses}
              defaultValue=""
              {...register("time", { required: "Select a preferred time" })}
            >
              <option value="" disabled>
                Select a time slot
              </option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Additional Notes (optional)">
          <textarea
            rows={4}
            className={cn(inputClasses, "resize-none")}
            placeholder="Anything we should know about your vehicle or requests?"
            {...register("notes")}
          />
        </Field>

        {status === "error" && (
          <p className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-500">
            Something went wrong submitting your booking. Please try again.
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Booking...
            </>
          ) : (
            "Confirm Booking"
          )}
        </Button>
      </form>
    </GlassCard>
  );
}
