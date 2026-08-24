"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface FormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = { name: "", phone: "", email: "", subject: "", message: "" };

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (values.name.trim().length < 2) next.name = "Informe seu nome completo.";
    if (values.phone.trim().length < 8) next.phone = "Informe um telefone válido.";
    if (!emailRegex.test(values.email)) next.email = "Informe um e-mail válido.";
    if (values.subject.trim().length < 3) next.subject = "Conte o assunto em poucas palavras.";
    if (values.message.trim().length < 10) next.message = "Escreva uma mensagem um pouco mais detalhada.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    // Site exportado estaticamente (sem servidor) — sem endpoint para enviar de fato.
    // Pronto para integração futura (ex.: Formspree, Resend, planilha) trocando este trecho.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
    setValues(initialState);
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  const fieldClasses =
    "w-full rounded-xl border border-warm-200 bg-white px-4 py-3 text-sm text-warm-900 placeholder:text-warm-500/60 transition-all duration-200 focus:border-sante-primary focus:outline-none focus:ring-4 focus:ring-sante-primary/10";

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-sante-sage/50 bg-sante-sage-light px-8 py-16 text-center"
      >
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
          className="relative flex size-14 items-center justify-center rounded-full bg-white text-sante-primary"
        >
          <motion.span
            aria-hidden
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-sante-primary/30"
          />
          <CheckCircle2 className="size-7" />
        </motion.span>
        <h3 className="mt-5 font-display text-xl font-semibold text-sante-deep">
          Mensagem enviada com sucesso.
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-warm-500">
          Nossa equipe entrará em contato.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-sante-primary hover:underline"
        >
          Enviar outra mensagem
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-warm-700">
            Nome
          </label>
          <input
            id="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={fieldClasses}
            placeholder="Seu nome completo"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-warm-700">
            Telefone
          </label>
          <input
            id="phone"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={fieldClasses}
            placeholder="(28) 90000-0000"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-warm-700">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          className={fieldClasses}
          placeholder="voce@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-warm-700">
          Assunto
        </label>
        <input
          id="subject"
          value={values.subject}
          onChange={(e) => update("subject", e.target.value)}
          className={fieldClasses}
          placeholder="Ex.: Agendamento de consulta"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
        />
        {errors.subject && (
          <p id="subject-error" className="mt-1.5 text-xs text-red-600">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-warm-700">
          Mensagem
        </label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${fieldClasses} resize-none`}
          placeholder="Conte um pouco sobre o que você precisa"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={status === "loading"}
        icon={
          status === "loading" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )
        }
        iconPosition="left"
        className="w-full sm:w-auto"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {status === "loading" ? "Enviando..." : "Enviar mensagem"}
          </motion.span>
        </AnimatePresence>
      </Button>
    </form>
  );
}
