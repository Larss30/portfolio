import { useState, type FormEvent } from "react";

// Field names must match public/__forms.html, which Netlify reads at deploy time.
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => body.append(key, String(value)));
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact" name="contact" method="post" onSubmit={send} netlify>
      <h2>Send me a message</h2>
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <input name="bot-field" tabIndex={-1} autoComplete="off" />
      </p>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={4} required />
      </label>
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status">
        {status === "sent" && "Message sent. I’ll reply by email."}
        {status === "error" &&
          "Your message didn’t send. Please email larencearroz@gmail.com instead."}
      </p>
    </form>
  );
}
