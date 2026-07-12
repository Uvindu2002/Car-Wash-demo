"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function LiveChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Live chat"
            className="glass mb-4 w-80 max-w-[calc(100vw-3rem)] overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-4 text-white">
              <div>
                <p className="font-display text-sm font-semibold">{siteConfig.shortName} Support</p>
                <p className="text-xs text-white/70">Typically replies within minutes</p>
              </div>
              <button aria-label="Close chat" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 px-5 py-5 text-sm">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-muted px-4 py-3 text-ink-600 dark:text-ink-200">
                👋 Hi there! Live chat is coming soon. For now, reach us on WhatsApp or give us a
                call at {siteConfig.phone}.
              </div>
            </div>
            <form
              className="flex items-center gap-2 border-t border-border-soft px-4 py-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Type a message..."
                disabled
                className="h-10 flex-1 rounded-full bg-surface-muted px-4 text-sm outline-none placeholder:text-ink-400"
              />
              <button
                type="submit"
                disabled
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white opacity-60"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label="Open live chat"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.15, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-xl shadow-brand-600/30"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
