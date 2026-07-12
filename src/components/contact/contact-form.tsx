"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const inputClasses =
  "w-full rounded-2xl border border-border-soft bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-ink-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error();
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="font-display text-xl font-bold">Message Sent</h3>
        <p className="max-w-sm text-sm text-ink-500 dark:text-ink-300">
          Thanks for reaching out — our team will get back to you within one business day.
        </p>
        <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-600 dark:text-ink-200">
            Name
          </span>
          <input
            className={inputClasses}
            placeholder="Your name"
            {...register("name", { required: true })}
          />
          {errors.name && <span className="mt-1.5 block text-xs text-red-500">Name is required</span>}
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-600 dark:text-ink-200">
            Email
          </span>
          <input
            type="email"
            className={inputClasses}
            placeholder="you@example.com"
            {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })}
          />
          {errors.email && <span className="mt-1.5 block text-xs text-red-500">Valid email required</span>}
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink-600 dark:text-ink-200">
          Subject
        </span>
        <input className={inputClasses} placeholder="How can we help?" {...register("subject")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink-600 dark:text-ink-200">
          Message
        </span>
        <textarea
          rows={5}
          className={`${inputClasses} resize-none`}
          placeholder="Tell us a bit more..."
          {...register("message", { required: true })}
        />
        {errors.message && <span className="mt-1.5 block text-xs text-red-500">Message is required</span>}
      </label>

      {status === "error" && (
        <p className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-500">
          Something went wrong sending your message. Please try again.
        </p>
      )}

      <Button type="submit" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send Message
          </>
        )}
      </Button>
    </form>
  );
}
