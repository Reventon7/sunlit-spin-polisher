import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import { POLISHER_VARIANTS, type PolisherVariant } from "@/lib/polisher-details";
import { sendProductRequest } from "@/lib/send-product-request";

export function RequestDialog({ model }: { model?: PolisherVariant }) {
  const [selected, setSelected] = useState<PolisherVariant>(model ?? "Fine");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;
    const fields = new FormData(event.currentTarget);
    const read = (key: string) => String(fields.get(key) ?? "");
    setStatus("sending");
    try {
      const result = await sendProductRequest({
        data: {
          fullName: read("fullName"),
          email: read("email"),
          country: read("country"),
          phone: read("phone"),
          model: selected,
          notes: read("notes"),
        },
      });
      setStatus(result.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Dialog onOpenChange={(open) => {
      if (open && status !== "sending") {
        setStatus("idle");
        setSelected(model ?? "Fine");
      }
    }}>
      <DialogTrigger asChild>
        <button type="button" className="ph-btn">Submit a request <ArrowUpRight aria-hidden="true" /></button>
      </DialogTrigger>
      <DialogContent className="request-dialog">
        <p className="eyebrow">OTO / PRODUCT ENQUIRY</p>
        <DialogTitle className="request-title">Submit a request</DialogTitle>
        <DialogDescription>Tell us about yourself and the polisher you are interested in.</DialogDescription>
        {status === "sent" ? (
          <p role="status">Thanks. We’ve received your request.</p>
        ) : (
        <form className="request-form" onSubmit={submit} aria-busy={status === "sending"}>
          <div className="request-fields">
            <label>Full name<input name="fullName" autoComplete="name" placeholder="Your full name" maxLength={120} required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@practice.com" maxLength={254} required /></label>
            <label>Country<input name="country" autoComplete="country-name" placeholder="Your country" maxLength={100} required /></label>
            <label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
          </div>
        <fieldset className="model-options">
          <legend>Interested in</legend>
          {POLISHER_VARIANTS.map((variant) => (
            <label key={variant} className={selected === variant ? "selected" : ""}>
              <input type="radio" name="model" value={variant} checked={selected === variant} onChange={() => setSelected(variant)} />
              <span className={`model-swatch ${variant.toLowerCase()}`} />
              <span>{variant}</span>
              {selected === variant && <Check size={18} aria-hidden="true" />}
            </label>
          ))}
        </fieldset>
          <label className="request-notes">Anything we should know? <span>(optional)</span>
            <textarea name="notes" rows={3} maxLength={2000} placeholder="Tell us about your polishing needs, preferred model, or any questions." />
          </label>
          {status === "error" && (
            <p role="alert">We couldn’t send your request. Try again or email <a href="mailto:info@otopolish.com">info@otopolish.com</a>.</p>
          )}
          <button type="submit" className="request-submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Submit my request"}
          </button>
        </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
