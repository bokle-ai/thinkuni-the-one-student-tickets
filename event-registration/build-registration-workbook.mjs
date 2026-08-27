import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputPath = fileURLToPath(new URL("./ThinkUni-The-One-Registrations.xlsx", import.meta.url));
const workbook = Workbook.create();
const registrations = workbook.worksheets.add("Registrations");
const dashboard = workbook.worksheets.add("Dashboard");
const setup = workbook.worksheets.add("Setup");

const orange = "#FF5722";
const ink = "#1C1C1C";
const paper = "#F5F2ED";
const line = "#DED8CF";
const white = "#FFFFFF";

registrations.showGridLines = false;
registrations.mergeCells("A1:P1");
registrations.getRange("A1").values = [["THE ONE — STUDENT TICKET REGISTRATIONS"]];
registrations.getRange("A1:P1").format = {
  fill: orange,
  font: { name: "Poppins", size: 18, bold: true, color: white },
  verticalAlignment: "center",
};
registrations.getRange("A1:P1").format.rowHeight = 34;
registrations.mergeCells("A2:P2");
registrations.getRange("A2").values = [["Santhosh Narayanan · 29 Aug 2026 · Nehru Indoor Stadium, Chennai"]];
registrations.getRange("A2:P2").format = {
  fill: ink,
  font: { name: "Poppins", size: 10, color: white },
  verticalAlignment: "center",
};

const headers = [[
  "Timestamp", "Ticket ID", "Full Name", "Phone", "College", "Ticket Tier", "Quantity", "Unit Price",
  "Total Amount", "Payment Reference", "Payment Confirmed", "Status", "Source", "Event", "Event Date", "Notes",
]];
registrations.getRange("A4:P4").values = headers;
registrations.getRange("A4:P4").format = {
  fill: ink,
  font: { name: "Poppins", size: 10, bold: true, color: white },
  wrapText: true,
  verticalAlignment: "center",
  borders: { bottom: { style: "medium", color: orange } },
};
registrations.getRange("A4:P4").format.rowHeight = 34;
registrations.getRange("A5:P504").format = {
  font: { name: "Poppins", size: 10, color: ink },
  fill: white,
  borders: { insideHorizontal: { style: "thin", color: line } },
  verticalAlignment: "center",
};
registrations.getRange("A5:A504").setNumberFormat("yyyy-mm-dd hh:mm");
registrations.getRange("D5:D504").setNumberFormat("@");
registrations.getRange("G5:G504").setNumberFormat("0");
registrations.getRange("H5:I504").setNumberFormat("₹#,##0");
registrations.getRange("J5:J504").setNumberFormat("@");
registrations.getRange("O5:O504").setNumberFormat("yyyy-mm-dd hh:mm");
registrations.getRange("L5:L504").dataValidation = {
  rule: { type: "list", values: ["Pending verification", "Verified", "Rejected", "Checked in"] },
};
registrations.getRange("F5:F504").dataValidation = {
  rule: { type: "list", values: ["Gold", "Platinum"] },
};
registrations.getRange("L5:L504").conditionalFormats.add("containsText", {
  text: "Verified",
  format: { fill: "#E5F7EC", font: { color: "#166534", bold: true } },
});
registrations.getRange("L5:L504").conditionalFormats.add("containsText", {
  text: "Pending",
  format: { fill: "#FFF4E5", font: { color: "#9A4A00", bold: true } },
});
registrations.getRange("L5:L504").conditionalFormats.add("containsText", {
  text: "Rejected",
  format: { fill: "#FDE8E8", font: { color: "#991B1B", bold: true } },
});
registrations.freezePanes.freezeRows(4);

const widths = [145, 145, 170, 110, 220, 105, 90, 105, 110, 160, 120, 150, 160, 220, 155, 220];
widths.forEach((width, index) => {
  registrations.getRangeByIndexes(0, index, 504, 1).format.columnWidthPx = width;
});

dashboard.showGridLines = false;
dashboard.mergeCells("A1:H1");
dashboard.getRange("A1").values = [["THE ONE — REGISTRATION DASHBOARD"]];
dashboard.getRange("A1:H1").format = { fill: ink, font: { name: "Poppins", size: 20, bold: true, color: white }, verticalAlignment: "center" };
dashboard.getRange("A1:H1").format.rowHeight = 40;
dashboard.getRange("A3:B3").merge();
dashboard.getRange("D3:E3").merge();
dashboard.getRange("G3:H3").merge();
dashboard.getRange("A3").values = [["TOTAL TICKETS"]];
dashboard.getRange("D3").values = [["VERIFIED"]];
dashboard.getRange("G3").values = [["REVENUE LOGGED"]];
dashboard.getRange("A4:B5").merge();
dashboard.getRange("D4:E5").merge();
dashboard.getRange("G4:H5").merge();
dashboard.getRange("A4").formulas = [["=SUM(Registrations!G5:G504)"]];
dashboard.getRange("D4").formulas = [["=COUNTIF(Registrations!L5:L504,\"Verified\")"]];
dashboard.getRange("G4").formulas = [["=SUM(Registrations!I5:I504)"]];
dashboard.getRange("G4").setNumberFormat("₹#,##0");
dashboard.getRange("A3:H3").format = { fill: orange, font: { name: "Poppins", size: 9, bold: true, color: white }, horizontalAlignment: "center", verticalAlignment: "center" };
dashboard.getRange("A4:H5").format = { fill: white, font: { name: "Poppins", size: 24, bold: true, color: ink }, horizontalAlignment: "center", verticalAlignment: "center", borders: { preset: "outside", style: "thin", color: line } };
dashboard.getRange("A7:C7").values = [["Ticket Tier", "Tickets", "Amount"]];
dashboard.getRange("A8:A9").values = [["Gold"], ["Platinum"]];
dashboard.getRange("B8").formulas = [["=SUMIF(Registrations!$F$5:$F$504,A8,Registrations!$G$5:$G$504)"]];
dashboard.getRange("B8:B9").fillDown();
dashboard.getRange("C8").formulas = [["=SUMIF(Registrations!$F$5:$F$504,A8,Registrations!$I$5:$I$504)"]];
dashboard.getRange("C8:C9").fillDown();
dashboard.getRange("C8:C9").setNumberFormat("₹#,##0");
dashboard.getRange("A7:C7").format = { fill: ink, font: { name: "Poppins", size: 10, bold: true, color: white } };
dashboard.getRange("A8:C9").format = { font: { name: "Poppins", size: 10, color: ink }, borders: { insideHorizontal: { style: "thin", color: line }, bottom: { style: "thin", color: line } } };
dashboard.getRange("A1:H12").format.columnWidthPx = 112;
dashboard.getRange("A1:H12").format.rowHeight = 27;

setup.showGridLines = false;
setup.getRange("A1:D1").merge();
setup.getRange("A1").values = [["EVENT & INTEGRATION SETUP"]];
setup.getRange("A1:D1").format = { fill: orange, font: { name: "Poppins", size: 18, bold: true, color: white }, verticalAlignment: "center" };
setup.getRange("A3:B11").values = [
  ["Event", "The One — Santhosh Narayanan"],
  ["Date", "29 August 2026"],
  ["Time", "7:00 PM"],
  ["Venue", "Nehru Indoor Stadium, Chennai"],
  ["Student discount", "20%"],
  ["Gold", 1199],
  ["Platinum", 2499],
  ["Support", "Gautam · +91 90801 23976"],
  ["Landing page", "/the-one-student-tickets"],
];
setup.getRange("A3:A11").format = { fill: ink, font: { name: "Poppins", size: 10, bold: true, color: white } };
setup.getRange("B3:B11").format = { fill: white, font: { name: "Poppins", size: 10, color: ink }, borders: { insideHorizontal: { style: "thin", color: line } } };
setup.getRange("B8:B9").setNumberFormat("₹#,##0");
setup.getRange("A13:D13").merge();
setup.getRange("A13").values = [["WEBHOOK SETUP"]];
setup.getRange("A13:D13").format = { fill: ink, font: { name: "Poppins", size: 11, bold: true, color: white } };
setup.getRange("A14:D17").merge(true);
setup.getRange("A14:A17").values = [
  ["1. Open Extensions → Apps Script from this Google Sheet."],
  ["2. Paste the provided Code.gs and deploy it as a Web app."],
  ["3. Set access to Anyone and copy the deployment URL."],
  ["4. Add it to the frontend as VITE_GOOGLE_SHEETS_WEBHOOK_URL."],
];
setup.getRange("A14:D17").format = { fill: paper, font: { name: "Poppins", size: 10, color: ink }, wrapText: true, borders: { preset: "outside", style: "thin", color: line } };
setup.getRange("A1:D20").format.columnWidthPx = 175;
setup.getRange("A1:D20").format.rowHeight = 28;

const output = await SpreadsheetFile.exportXlsx(workbook);
await fs.mkdir(fileURLToPath(new URL("./", import.meta.url)), { recursive: true });
await output.save(outputPath);

const inspection = await workbook.inspect({
  kind: "sheet,formula,region",
  maxChars: 6000,
  tableMaxRows: 10,
  tableMaxCols: 14,
});
console.log(inspection.ndjson);

const preview = await workbook.render({ sheetName: "Dashboard", autoCrop: "all", scale: 1, format: "png" });
await fs.writeFile(fileURLToPath(new URL("./registration-dashboard-preview.png", import.meta.url)), new Uint8Array(await preview.arrayBuffer()));
