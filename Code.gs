/**
 * Google Apps Script (Code.gs) for Swayambhu Shri Gurudev Datta Devasthan Notice Board
 * Sheet tab name: "Notice"
 * Row 2 columns:
 *   A2: Marathi Notice
 *   B2: English Notice
 *   C2: Updated At (IST)
 */

const ADMIN_SECRET_CODE = "CHANGE_ME_TO_YOUR_SECRET_CODE";
const SHEET_NAME = "Notice";

function getNoticeSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange("A1:C1").setValues([["Marathi Notice", "English Notice", "Updated At (IST)"]]);
  }
  return sheet;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const sheet = getNoticeSheet_();
  const [marathiNotice, englishNotice, updatedAt] = sheet.getRange("A2:C2").getValues()[0];
  return jsonResponse_({
    ok: true,
    marathiNotice: marathiNotice ? String(marathiNotice) : "",
    englishNotice: englishNotice ? String(englishNotice) : "",
    updatedAt: updatedAt ? String(updatedAt) : "",
  });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const secretCode = String(body.secretCode || "").trim();
    const marathiNotice = String(body.marathiNotice || "").trim();
    const englishNotice = String(body.englishNotice || "").trim();

    if (!secretCode || secretCode !== ADMIN_SECRET_CODE) {
      return jsonResponse_({
        ok: false,
        error: "Invalid admin secret code. Please check and try again.",
      });
    }

    if (!marathiNotice || !englishNotice) {
      return jsonResponse_({
        ok: false,
        error: "Both Marathi and English notices are required.",
      });
    }

    const updatedAt = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a 'IST'");
    const sheet = getNoticeSheet_();
    sheet.getRange("A2:C2").setValues([[marathiNotice, englishNotice, updatedAt]]);

    return jsonResponse_({
      ok: true,
      marathiNotice,
      englishNotice,
      updatedAt,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: "Unable to process request: " + (err && err.message ? err.message : String(err)),
    });
  }
}
