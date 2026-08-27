const REGISTRATION_SHEET = "Registrations";

function doPost(e) {
  const lock = LockService.getDocumentLock();
  lock.waitLock(10000);

  try {
    const data = JSON.parse(e.postData.contents || "{}");
    if (data.website) return jsonResponse({ ok: false, message: "Invalid request" });

    const required = ["ticketId", "name", "phone", "college", "ticketType", "quantity", "unitPrice", "amount"];
    const missing = required.filter((key) => !String(data[key] || "").trim());
    if (missing.length) return jsonResponse({ ok: false, message: `Missing: ${missing.join(", ")}` });

    const phone = String(data.phone).replace(/\D/g, "");
    if (phone.length !== 10) return jsonResponse({ ok: false, message: "Invalid phone number" });
    const ticketBreakdown = Array.isArray(data.ticketBreakdown) ? data.ticketBreakdown : [];
    const validTiers = ["Gold", "Premium"];
    if (
      !ticketBreakdown.length ||
      ticketBreakdown.some((ticket) => !validTiers.includes(ticket.label) || !Number.isInteger(Number(ticket.quantity)) || Number(ticket.quantity) < 1)
    ) return jsonResponse({ ok: false, message: "Invalid ticket selection" });
    const quantity = Number(data.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return jsonResponse({ ok: false, message: "Invalid ticket quantity" });
    if (ticketBreakdown.reduce((sum, ticket) => sum + Number(ticket.quantity), 0) !== quantity) {
      return jsonResponse({ ok: false, message: "Ticket quantity mismatch" });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(REGISTRATION_SHEET);
    if (!sheet) throw new Error(`Sheet '${REGISTRATION_SHEET}' was not found`);

    const existingIds = sheet.getRange(5, 2, Math.max(sheet.getLastRow() - 4, 1), 1).getDisplayValues().flat();
    if (existingIds.includes(data.ticketId)) return jsonResponse({ ok: true, ticketId: data.ticketId, duplicate: true });

    sheet.appendRow([
      data.timestamp ? new Date(data.timestamp) : new Date(),
      safeCell(data.ticketId),
      safeCell(data.name),
      safeCell(phone),
      safeCell(data.college),
      safeCell(data.ticketType),
      quantity,
      Number(data.unitPrice),
      Number(data.amount),
      safeCell(data.paymentReference),
      Boolean(data.paymentConfirmed),
      "Pending verification",
      safeCell(data.source || "The One landing page"),
      safeCell(data.event || "The One — Santhosh Narayanan"),
      safeCell(data.eventDate || "2026-08-29 19:00 IST"),
      safeCell(JSON.stringify(ticketBreakdown)),
    ]);

    return jsonResponse({ ok: true, ticketId: data.ticketId });
  } catch (error) {
    return jsonResponse({ ok: false, message: error.message || "Unable to save registration" });
  } finally {
    lock.releaseLock();
  }
}

function safeCell(value) {
  const text = String(value || "").trim().slice(0, 300);
  return /^[=+\-@]/.test(text) ? `'${text}` : text;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
