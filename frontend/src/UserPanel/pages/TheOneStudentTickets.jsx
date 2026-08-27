import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Download,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Ticket,
} from "lucide-react";
import QRCode from "qrcode";
import "./TheOneStudentTickets.css";

const EVENT = {
  name: "The One",
  artist: "Santhosh Narayanan",
  date: "Saturday, 29 August 2026",
  time: "7:00 PM",
  venue: "Nehru Indoor Stadium, Chennai",
};

const TICKET_TYPES = [
  { id: "gold", label: "Gold", price: 1199, originalPrice: 1499 },
  { id: "premium", label: "Premium", price: 2499, originalPrice: 2999 },
];

const PENDING_REGISTRATIONS_KEY = "thinkuni-the-one-pending-registrations";

function queueRegistration(payload) {
  try {
    const pending = JSON.parse(localStorage.getItem(PENDING_REGISTRATIONS_KEY) || "[]");
    const withoutDuplicate = pending.filter((registration) => registration.ticketId !== payload.ticketId);
    localStorage.setItem(PENDING_REGISTRATIONS_KEY, JSON.stringify([...withoutDuplicate, payload]));
    return true;
  } catch {
    return false;
  }
}

async function sendRegistration(webhookUrl, payload) {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok || result.ok === false) throw new Error(result.message || "Registration sync failed");
  return result;
}

async function flushQueuedRegistrations(webhookUrl) {
  try {
    const pending = JSON.parse(localStorage.getItem(PENDING_REGISTRATIONS_KEY) || "[]");
    const remaining = [];
    for (const registration of pending) {
      try {
        await sendRegistration(webhookUrl, registration);
      } catch {
        remaining.push(registration);
      }
    }
    localStorage.setItem(PENDING_REGISTRATIONS_KEY, JSON.stringify(remaining));
  } catch {
    // A failed retry must never stop the current customer from receiving a ticket.
  }
}

const makeTicketId = () =>
  `TU-ONE-${Date.now().toString(36).slice(-5).toUpperCase()}${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;

const loadCanvasImage = (source) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });

function drawCoverImage(ctx, image, x, y, width, height) {
  const ratio = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawnWidth = image.naturalWidth * ratio;
  const drawnHeight = image.naturalHeight * ratio;
  ctx.drawImage(
    image,
    x + (width - drawnWidth) / 2,
    y + (height - drawnHeight) / 2,
    drawnWidth,
    drawnHeight,
  );
}

function drawFittedText(ctx, text, x, y, maxWidth, initialSize, minimumSize = 20) {
  let size = initialSize;
  const copy = String(text);
  while (size > minimumSize) {
    ctx.font = `700 ${size}px Poppins, Arial`;
    if (ctx.measureText(copy).width <= maxWidth) break;
    size -= 2;
  }
  if (ctx.measureText(copy).width <= maxWidth) {
    ctx.fillText(copy, x, y);
    return;
  }

  let shortened = copy;
  while (shortened.length > 1 && ctx.measureText(`${shortened}…`).width > maxWidth) {
    shortened = shortened.slice(0, -1);
  }
  ctx.fillText(`${shortened}…`, x, y);
}

async function createTicketImage(ticketData) {
  await document.fonts?.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#1c1c1c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const poster = document.querySelector(".one-poster");
  if (poster?.complete && poster.naturalWidth) {
    drawCoverImage(ctx, poster, 0, 0, 1080, 610);
  }

  const artworkShade = ctx.createLinearGradient(0, 170, 0, 610);
  artworkShade.addColorStop(0, "rgba(16, 10, 8, .02)");
  artworkShade.addColorStop(0.7, "rgba(16, 10, 8, .35)");
  artworkShade.addColorStop(1, "rgba(16, 10, 8, .96)");
  ctx.fillStyle = artworkShade;
  ctx.fillRect(0, 0, 1080, 610);

  ctx.fillStyle = "#ff5722";
  ctx.fillRect(0, 0, 1080, 18);
  ctx.font = "700 24px Poppins, Arial";
  ctx.fillText("THINKUNI  /  STUDENT ACCESS", 64, 76);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 90px Poppins, Arial";
  ctx.fillText("THE ONE", 64, 492);
  ctx.font = "700 28px Poppins, Arial";
  ctx.fillText("SANTHOSH NARAYANAN  ·  LIVE IN CONCERT", 68, 542);

  ctx.fillStyle = "#f5f2ed";
  ctx.beginPath();
  ctx.roundRect(0, 578, 1080, 772, [34, 34, 0, 0]);
  ctx.fill();

  ctx.fillStyle = "#ff5722";
  ctx.beginPath();
  ctx.roundRect(64, 626, 300, 48, 24);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 20px Poppins, Arial";
  ctx.fillText("PENDING VERIFICATION", 88, 658);

  ctx.fillStyle = "#1c1c1c";
  ctx.font = "700 30px Poppins, Arial";
  ctx.fillText("SAT, 29 AUG 2026  ·  7:00 PM", 64, 730);
  ctx.fillStyle = "#6e6962";
  ctx.font = "600 23px Poppins, Arial";
  ctx.fillText("NEHRU INDOOR STADIUM, CHENNAI", 64, 772);

  ctx.strokeStyle = "#d9d3ca";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 818);
  ctx.lineTo(1016, 818);
  ctx.stroke();

  ctx.fillStyle = "#817a72";
  ctx.font = "600 18px Poppins, Arial";
  ctx.fillText("ATTENDEE", 64, 868);
  ctx.fillText("COLLEGE", 560, 868);
  ctx.fillStyle = "#1c1c1c";
  drawFittedText(ctx, ticketData.name.toUpperCase(), 64, 914, 430, 31, 22);
  drawFittedText(ctx, ticketData.college.toUpperCase(), 560, 914, 456, 31, 22);

  ctx.fillStyle = "#1c1c1c";
  ctx.beginPath();
  ctx.roundRect(64, 958, 952, 96, 18);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 17px Poppins, Arial";
  ctx.fillText("ADMIT", 92, 992);
  ctx.fillText("TOTAL", 752, 992);
  ctx.font = "700 27px Poppins, Arial";
  drawFittedText(ctx, ticketData.ticketType.toUpperCase(), 92, 1029, 600, 27, 19);
  ctx.fillStyle = "#ff5722";
  ctx.font = "800 30px Poppins, Arial";
  ctx.fillText(`₹${ticketData.amount.toLocaleString("en-IN")}`, 752, 1029);

  ctx.strokeStyle = "#cfc8be";
  ctx.setLineDash([13, 12]);
  ctx.beginPath();
  ctx.moveTo(0, 1096);
  ctx.lineTo(1080, 1096);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#1c1c1c";
  ctx.beginPath();
  ctx.arc(0, 1096, 22, 0, Math.PI * 2);
  ctx.arc(1080, 1096, 22, 0, Math.PI * 2);
  ctx.fill();

  const qrContent = JSON.stringify({
    id: ticketData.ticketId,
    event: "THE ONE",
    date: "2026-08-29T19:00:00+05:30",
    tickets: ticketData.ticketBreakdown,
    quantity: ticketData.quantity,
  });
  const qrSource = await QRCode.toDataURL(qrContent, {
    width: 260,
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#1c1c1c", light: "#ffffff" },
  });
  const ticketQr = await loadCanvasImage(qrSource);

  ctx.fillStyle = "#817a72";
  ctx.font = "600 18px Poppins, Arial";
  ctx.fillText("TICKET ID", 64, 1156);
  ctx.fillStyle = "#ff5722";
  ctx.font = "800 36px Poppins, Arial";
  ctx.fillText(ticketData.ticketId, 64, 1204);
  ctx.fillStyle = "#1c1c1c";
  ctx.font = "600 20px Poppins, Arial";
  ctx.fillText("Carry this ticket + a valid student ID", 64, 1254);
  ctx.fillStyle = "#817a72";
  ctx.font = "500 17px Poppins, Arial";
  ctx.fillText("Payment and entry are subject to verification.", 64, 1288);

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(780, 1118, 236, 214, 16);
  ctx.fill();
  ctx.drawImage(ticketQr, 811, 1134, 174, 174);
  ctx.fillStyle = "#1c1c1c";
  ctx.font = "700 15px Poppins, Arial";
  ctx.textAlign = "center";
  ctx.fillText("SCAN TICKET", 898, 1322);
  ctx.textAlign = "left";

  return canvas.toDataURL("image/png");
}

export default function TheOneStudentTickets() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    college: "",
    ticketQuantities: { gold: 1, premium: 0 },
    paymentReference: "",
    paymentConfirmed: false,
  });
  const [ticketData, setTicketData] = useState(null);
  const [ticketDownloadUrl, setTicketDownloadUrl] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [qrMissing, setQrMissing] = useState(false);

  const ticketLines = useMemo(
    () => TICKET_TYPES
      .map((ticketType) => ({ ...ticketType, quantity: form.ticketQuantities[ticketType.id] || 0 }))
      .filter((ticketType) => ticketType.quantity > 0),
    [form.ticketQuantities],
  );
  const totalTickets = ticketLines.reduce((sum, ticketType) => sum + ticketType.quantity, 0);
  const totalAmount = ticketLines.reduce((sum, ticketType) => sum + ticketType.price * ticketType.quantity, 0);
  const ticketSummary = ticketLines.map((ticketType) => `${ticketType.label} × ${ticketType.quantity}`).join(" + ");

  const adjustTicketQuantity = (ticketTypeId, change) => {
    setForm((current) => {
      const currentTotal = Object.values(current.ticketQuantities).reduce((sum, quantity) => sum + quantity, 0);
      const currentQuantity = current.ticketQuantities[ticketTypeId] || 0;
      if ((change > 0 && currentTotal >= 10) || (change < 0 && currentQuantity <= 0)) return current;
      return {
        ...current,
        ticketQuantities: {
          ...current.ticketQuantities,
          [ticketTypeId]: Math.max(0, currentQuantity + change),
        },
      };
    });
    setError("");
  };

  const update = (field) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const continueToPayment = (event) => {
    event.preventDefault();
    const phone = form.phone.replace(/\D/g, "");
    if (form.name.trim().length < 2 || form.college.trim().length < 2 || phone.length !== 10) {
      setError("Enter your full name, college, and a valid 10-digit phone number.");
      return;
    }
    if (totalTickets < 1) {
      setError("Choose at least one Gold or Premium ticket.");
      return;
    }
    setStep(2);
  };

  const generateTicket = async (event) => {
    event.preventDefault();
    if (!form.paymentConfirmed) {
      setError("Confirm that you have completed the payment.");
      return;
    }

    const webhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;
    const ticketId = makeTicketId();
    const payload = {
      timestamp: new Date().toISOString(),
      ticketId,
      name: form.name.trim(),
      phone: form.phone.replace(/\D/g, ""),
      college: form.college.trim(),
      ticketType: ticketSummary,
      ticketBreakdown: ticketLines.map(({ id, label, price, quantity }) => ({ id, label, price, quantity })),
      quantity: totalTickets,
      unitPrice: ticketLines.length === 1 ? ticketLines[0].price : Math.round(totalAmount / totalTickets),
      amount: totalAmount,
      paymentReference: form.paymentReference.trim(),
      paymentConfirmed: true,
      status: "Pending verification",
      source: "The One landing page",
      event: `${EVENT.name} — ${EVENT.artist}`,
      eventDate: "2026-08-29 19:00 IST",
    };

    setSubmitting(true);
    setError("");
    let synced = false;
    let queued = false;
    try {
      if (webhookUrl) {
        await flushQueuedRegistrations(webhookUrl);
        try {
          await sendRegistration(webhookUrl, payload);
          synced = true;
        } catch {
          queued = queueRegistration(payload);
        }
      } else {
        queued = queueRegistration(payload);
      }

      const issuedTicket = { ...payload, synced, queued };
      setTicketData(issuedTicket);
      setTicketDownloadUrl(await createTicketImage(issuedTicket));
      setStep(3);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="one-page">
      <header className="one-nav">
        <a href="/" aria-label="ThinkUni home" className="one-logo-link">
          <img src="/events/the-one/thinkuni-logo.png" alt="ThinkUni" className="one-logo" />
        </a>
        <div className="one-nav-trust"><ShieldCheck size={17} /> Student-exclusive booking</div>
      </header>

      <section className="one-hero">
        <div className="one-art-column">
          <div className="one-poster-wrap">
            <img src="/events/the-one/hero-poster.jpg" alt="Official The One concert artwork" className="one-poster" />
            <div className="one-poster-shade" />
            <span className="one-discount-pill"><Sparkles size={16} /> 20% student discount</span>
          </div>
        </div>

        <div className="one-booking-column">
          <div className="one-eyebrow">ThinkUni student access</div>
          <h1><span>The</span><em>One</em></h1>
          <p className="one-artist">Santhosh Narayanan · Live in concert</p>

          <div className="one-event-meta">
            <div><CalendarDays size={20} /><span><strong>{EVENT.date}</strong>{EVENT.time}</span></div>
            <div><MapPin size={20} /><span><strong>Nehru Indoor Stadium</strong>Chennai</span></div>
          </div>

          <div className="one-progress" aria-label={`Booking step ${step} of 3`}>
            {["Your details", "Pay", "Your ticket"].map((label, index) => (
              <div className={step >= index + 1 ? "is-active" : ""} key={label}>
                <span>{step > index + 1 ? <Check size={15} /> : index + 1}</span>
                <small>{label}</small>
              </div>
            ))}
          </div>

          <section className="one-card">
            {step === 1 && (
              <form onSubmit={continueToPayment}>
                <div className="one-card-heading">
                  <div><span>Step 1 of 3</span><h2>Reserve your student ticket</h2></div>
                  <Ticket size={28} />
                </div>

                <div className="one-field-grid">
                  <label className="one-field one-field-full">Full name<input value={form.name} onChange={update("name")} placeholder="As shown on your student ID" autoComplete="name" /></label>
                  <label className="one-field">Phone number<div className="one-phone"><span>+91</span><input value={form.phone} onChange={update("phone")} placeholder="10-digit number" inputMode="numeric" autoComplete="tel" maxLength={10} /></div></label>
                  <label className="one-field">College name<input value={form.college} onChange={update("college")} placeholder="Your college or university" autoComplete="organization" /></label>
                </div>

                <fieldset className="one-ticket-picker">
                  <legend>Choose ticket quantities <span>· up to 10 total</span></legend>
                  {TICKET_TYPES.map((ticketType) => (
                    <div className={`one-ticket-option ${form.ticketQuantities[ticketType.id] > 0 ? "is-selected" : ""}`} key={ticketType.id}>
                      <span className="one-tier"><strong>{ticketType.label}</strong><small>Student admission</small></span>
                      <span className="one-price"><small>₹{ticketType.originalPrice.toLocaleString("en-IN")}</small><strong>₹{ticketType.price.toLocaleString("en-IN")}</strong></span>
                      <div className="one-stepper" aria-label={`${ticketType.label} ticket quantity`}>
                        <button type="button" aria-label={`Remove one ${ticketType.label} ticket`} disabled={form.ticketQuantities[ticketType.id] === 0} onClick={() => adjustTicketQuantity(ticketType.id, -1)}><Minus size={16} /></button>
                        <output aria-live="polite">{form.ticketQuantities[ticketType.id]}</output>
                        <button type="button" aria-label={`Add one ${ticketType.label} ticket`} disabled={totalTickets === 10} onClick={() => adjustTicketQuantity(ticketType.id, 1)}><Plus size={16} /></button>
                      </div>
                    </div>
                  ))}
                </fieldset>

                <div className="one-cart-total">
                  <div><span>{totalTickets} {totalTickets === 1 ? "ticket" : "tickets"}</span><strong>{ticketSummary || "Choose your tickets"}</strong></div>
                  <strong>₹{totalAmount.toLocaleString("en-IN")}</strong>
                </div>

                {error && <p className="one-error" role="alert">{error}</p>}
                <button className="one-primary-button" type="submit">Continue to payment <ArrowRight size={19} /></button>
                <p className="one-fine-print">A valid student ID is required at entry. Limited student inventory.</p>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={generateTicket}>
                <div className="one-card-heading">
                  <div><span>Step 2 of 3</span><h2>Scan, pay, then confirm</h2></div>
                  <ShieldCheck size={28} />
                </div>

                <div className="one-payment-layout">
                  <div className="one-qr-frame">
                    <img
                      src={qrMissing ? "/events/the-one/payment-qr-placeholder.svg" : "/events/the-one/payment-qr.png"}
                      onError={() => setQrMissing(true)}
                      alt={qrMissing ? "Payment QR placeholder" : "ThinkUni payment QR"}
                    />
                    {qrMissing && <span>QR image pending</span>}
                  </div>
                  <div className="one-payment-copy">
                    <span className="one-total-label">Amount to pay</span>
                    <strong className="one-total">₹{totalAmount.toLocaleString("en-IN")}</strong>
                    <p>{ticketSummary} · {totalTickets} student {totalTickets === 1 ? "ticket" : "tickets"}</p>
                    <ol><li>Scan the QR in any UPI app.</li><li>Pay the exact amount shown.</li><li>If available, add the transaction ID below.</li></ol>
                  </div>
                </div>

                <label className="one-field one-field-full">UPI transaction / reference ID <span className="one-optional">Optional</span><input value={form.paymentReference} onChange={update("paymentReference")} placeholder="Enter it if available" autoComplete="off" /></label>
                <label className="one-checkbox"><input type="checkbox" checked={form.paymentConfirmed} onChange={update("paymentConfirmed")} /><span><Check size={14} /></span>I have completed the payment shown above.</label>

                {error && <p className="one-error" role="alert">{error}</p>}
                <div className="one-button-row">
                  <button className="one-secondary-button" type="button" onClick={() => { setStep(1); setError(""); }}><ArrowLeft size={18} /> Back</button>
                  <button className="one-primary-button" type="submit" disabled={submitting}>{submitting ? "Saving…" : "Generate my ticket"} <ArrowRight size={19} /></button>
                </div>
                <p className="one-fine-print">Your ticket is issued as pending until the payment is verified.</p>
              </form>
            )}

            {step === 3 && ticketData && (
              <div className="one-success">
                <div className="one-success-icon"><Check size={30} /></div>
                <span className="one-success-kicker">Registration saved</span>
                <h2>Your ticket is ready.</h2>
                <p>Keep this ticket and your student ID ready at the venue.</p>
                <div className="one-ticket-preview">
                  <div><small>The One · Student access</small><strong>{ticketData.name}</strong><span>{ticketData.ticketType} · {ticketData.quantity} {ticketData.quantity === 1 ? "ticket" : "tickets"} · ₹{ticketData.amount.toLocaleString("en-IN")}</span></div>
                  <code>{ticketData.ticketId}</code>
                </div>
                <a className="one-primary-button" href={ticketDownloadUrl} download={`${ticketData.ticketId}.png`}><Download size={19} /> Download ticket</a>
                <p className="one-fine-print">
                  {ticketData.synced
                    ? "Saved to the registration tracker · Pending payment verification."
                    : ticketData.queued
                      ? "Ticket generated · Registration queued on this device for Sheet sync."
                      : "Ticket generated · Sheet sync is not connected on this device."}
                </p>
              </div>
            )}
          </section>

          <div className="one-help"><MessageCircle size={18} /><span>Need help? Call or WhatsApp <a href="tel:+919080123976">Gautam · +91 90801 23976</a></span></div>
        </div>
      </section>
    </main>
  );
}
