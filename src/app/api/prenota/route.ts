import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

// ── Schema validazione server-side ──────────────────────────────────────────
const schema = z
  .object({
    nome: z.string().min(2),
    cognome: z.string().min(2),
    email: z.string().email(),
    telefono: z.string().min(6),
    checkIn: z.string().min(1),
    checkOut: z.string().min(1),
    ospiti: z.enum(["1 Adulto", "2 Adulti", "3 Adulti", "Famiglia"]),

    note: z.string().optional(),
  })
  .refine(
    (data) => new Date(data.checkOut) > new Date(data.checkIn),
    { message: "checkOut must be after checkIn" }
  );

// ── Helper: formato data leggibile ────────────────────────────────────────────
function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("it-IT", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ── Email HTML – Notifica Hotel ───────────────────────────────────────────────
function emailHotel(data: z.infer<typeof schema>): string {
  return `
<!DOCTYPE html>
<html lang="it">
<head><meta charset="utf-8"/><style>
  body { font-family: Arial, sans-serif; color: #1a1c1c; background: #f9f9f9; }
  .container { max-width: 600px; margin: 0 auto; background: white; border: 1px solid #e0e0e0; }
  .header { background: #fbc02d; padding: 24px 32px; }
  .header h1 { margin: 0; font-size: 22px; color: #000; }
  .body { padding: 32px; }
  .field { margin-bottom: 16px; }
  .label { font-size: 12px; font-weight: bold; text-transform: uppercase; color: #5e5e5e; margin-bottom: 4px; }
  .value { font-size: 16px; color: #1a1c1c; }
  .divider { border: none; border-top: 1px solid #e0e0e0; margin: 24px 0; }
  .footer { padding: 16px 32px; background: #f3f3f4; font-size: 12px; color: #5e5e5e; }
</style></head>
<body>
<div class="container">
  <div class="header">
    <h1>🏨 Nuova richiesta di prenotazione</h1>
  </div>
  <div class="body">
    <div class="field">
      <div class="label">Ospite</div>
      <div class="value">${data.nome} ${data.cognome}</div>
    </div>
    <div class="field">
      <div class="label">Email</div>
      <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
    </div>
    <div class="field">
      <div class="label">Telefono</div>
      <div class="value"><a href="tel:${data.telefono}">${data.telefono}</a></div>
    </div>
    <hr class="divider"/>
    <div class="field">
      <div class="label">Check-in</div>
      <div class="value">${formatDate(data.checkIn)}</div>
    </div>
    <div class="field">
      <div class="label">Check-out</div>
      <div class="value">${formatDate(data.checkOut)}</div>
    </div>
    <div class="field">
      <div class="label">Ospiti</div>
      <div class="value">${data.ospiti}</div>
    </div>
    ${
      data.note
        ? `<hr class="divider"/>
    <div class="field">
      <div class="label">Note del cliente</div>
      <div class="value">${data.note}</div>
    </div>`
        : ""
    }
  </div>
  <div class="footer">
    Richiesta ricevuta il ${new Date().toLocaleDateString("it-IT", { dateStyle: "full" })} alle ${new Date().toLocaleTimeString("it-IT", { timeStyle: "short" })}
  </div>
</div>
</body>
</html>`;
}

// ── Email HTML – Conferma Cliente ─────────────────────────────────────────────
function emailCliente(data: z.infer<typeof schema>): string {
  return `
<!DOCTYPE html>
<html lang="it">
<head><meta charset="utf-8"/><style>
  body { font-family: Arial, sans-serif; color: #1a1c1c; background: #f9f9f9; }
  .container { max-width: 600px; margin: 0 auto; background: white; border: 1px solid #e0e0e0; }
  .header { background: #fbc02d; padding: 24px 32px; }
  .header h1 { margin: 0; font-size: 22px; color: #000; }
  .body { padding: 32px; line-height: 1.6; }
  .summary { background: #f3f3f4; border-left: 4px solid #fbc02d; padding: 16px 20px; margin: 24px 0; }
  .summary table { width: 100%; border-collapse: collapse; }
  .summary td { padding: 6px 0; font-size: 14px; }
  .summary td:first-child { font-weight: bold; width: 40%; }
  .footer { padding: 24px 32px; background: #1a1c1c; color: #d4d4d4; font-size: 12px; }
  .footer a { color: #fbc02d; text-decoration: none; }
</style></head>
<body>
<div class="container">
  <div class="header">
    <h1>✅ Abbiamo ricevuto la tua richiesta</h1>
  </div>
  <div class="body">
    <p>Gentile <strong>${data.nome} ${data.cognome}</strong>,</p>
    <p>grazie per aver scelto l'<strong>Hotel 2000</strong>. Abbiamo ricevuto la tua richiesta di prenotazione e ti contatteremo entro 24 ore per confermare la disponibilità.</p>
    <div class="summary">
      <table>
        <tr><td>Check-in:</td><td>${formatDate(data.checkIn)}</td></tr>
        <tr><td>Check-out:</td><td>${formatDate(data.checkOut)}</td></tr>
        <tr><td>Ospiti:</td><td>${data.ospiti}</td></tr>
        ${data.note ? `<tr><td>Note:</td><td>${data.note}</td></tr>` : ""}
      </table>
    </div>
    <p>Per qualsiasi esigenza puoi contattarci direttamente:</p>
    <ul>
      <li>📞 Telefono: <a href="tel:+390731000000">+39 0731 000000</a></li>
      <li>✉️ Email: <a href="mailto:info@hotel2000.it">info@hotel2000.it</a></li>
    </ul>
    <p>A presto,<br/><strong>Lo Staff dell'Hotel 2000</strong></p>
  </div>
  <div class="footer">
    <strong style="color:white">Hotel 2000</strong> | Via del Commercio, Monsano (AN) 60030<br/>
    Tel: <a href="tel:+390731000000">+39 0731 000000</a> | <a href="mailto:info@hotel2000.it">info@hotel2000.it</a>
  </div>
</div>
</body>
</html>`;
}

// ── Route Handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate
    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: "Dati non validi. Controlla i campi e riprova." },
        { status: 400 }
      );
    }
    const data = result.data;

    // Check env vars
    const apiKey = process.env.RESEND_API_KEY;
    const hotelEmail = process.env.HOTEL_EMAIL ?? "info@hotel2000.it";

    if (!apiKey) {
      console.error("RESEND_API_KEY non configurata");
      return NextResponse.json(
        { success: false, error: "Servizio email non configurato. Contattaci telefonicamente." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    // Send both emails in parallel
    const [hotelResult, clienteResult] = await Promise.allSettled([
      resend.emails.send({
        from: "Hotel 2000 <noreply@hotel2000monsano.it>",
        to: [hotelEmail],
        subject: `Nuova prenotazione – ${data.nome} ${data.cognome} – Check-in ${formatDate(data.checkIn)}`,
        html: emailHotel(data),
      }),
      resend.emails.send({
        from: "Hotel 2000 <noreply@hotel2000monsano.it>",
        to: [data.email],
        subject: "Abbiamo ricevuto la tua richiesta – Hotel 2000 Monsano",
        html: emailCliente(data),
      }),
    ]);

    // Log failures without blocking success
    if (hotelResult.status === "rejected") {
      console.error("Errore invio email hotel:", hotelResult.reason);
    }
    if (clienteResult.status === "rejected") {
      console.error("Errore invio email cliente:", clienteResult.reason);
    }

    // Return success if at least the hotel email went through
    if (hotelResult.status === "fulfilled" && !hotelResult.value.error) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    return NextResponse.json(
      { success: false, error: "Errore nell'invio. Riprova o contattaci telefonicamente." },
      { status: 500 }
    );
  } catch (err) {
    console.error("Errore API /prenota:", err);
    return NextResponse.json(
      { success: false, error: "Errore interno del server. Riprova tra qualche minuto." },
      { status: 500 }
    );
  }
}
