import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendEnquiry } from "@/lib/enquiries.functions";
import { enquirySchema } from "@/lib/enquiry-schema";

type Props = {
  carSlug?: string;
  carTitle?: string;
};

export function EnquiryForm({ carSlug, carTitle }: Props) {
  const send = useServerFn(sendEnquiry);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setSent(true);
      else setError("Sorry, your enquiry could not be sent. Please try again.");
    },
    onError: () => setError("Sorry, your enquiry could not be sent. Please try again."),
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setError(null);
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "");
    const parsed = enquirySchema.safeParse({
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      message: text("message"),
      trap: text("company"),
      ...(carSlug ? { carSlug } : {}),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }
    mutation.mutate({ data: parsed.data });
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-6 text-center sm:p-8">
        <CheckCircle2 className="mx-auto size-10 text-charge-ink" aria-hidden="true" />
        <h3 className="mt-3 text-xl font-bold">Thank you — enquiry sent</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          We have your message{carTitle ? ` about the ${carTitle}` : ""} and will get back to you.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="enquiry-name">Your name</Label>
          <Input id="enquiry-name" name="name" autoComplete="name" maxLength={100} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="enquiry-phone">Phone (optional)</Label>
          <Input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="enquiry-email">Email</Label>
        <Input id="enquiry-email" name="email" type="email" autoComplete="email" maxLength={255} required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="enquiry-message">Message</Label>
        <Textarea
          id="enquiry-message"
          name="message"
          rows={5}
          maxLength={2000}
          required
          defaultValue={carTitle ? `Hello, I'm interested in the ${carTitle}. Is it still available?` : ""}
        />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-company">Company</label>
        <input id="enquiry-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="charge" size="lg" className="w-full rounded-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
