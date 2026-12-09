/**
 * A Common Bond review site: Google Apps Script for recording results.
 *
 * Setup (once):
 * 1. Open the results Google Sheet > Extensions > Apps Script. Paste this whole file in place of the starter code.
 * 2. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone.
 * 3. Copy the Web app URL into common-bond/config.js (window.CB_SCRIPT_URL).
 *
 * Practice tests send:  {type:"quiz",  name, period, test, score, total, percent, missed, answers, written}
 * Vocabulary Match sends: {type:"vocab", name, period, test, score, total, missed}
 */
const QUIZ_HEADERS  = ["Timestamp", "Name", "Period", "Test", "Score", "Total", "Percent", "Missed", "Answers", "Written Response"];
const VOCAB_HEADERS = ["Timestamp", "Name", "Period", "Activity", "Score", "Total", "Missed"];

function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const now = new Date();
    if (d.type === "vocab") {
      sheet_("Vocab Results", VOCAB_HEADERS).appendRow(
        [now, d.name, d.period, d.test || "Vocabulary Match", d.score, d.total, d.missed]);
    } else {
      const pct = d.percent != null ? d.percent / 100 : (d.total ? d.score / d.total : "");
      sheet_("Quiz Results", QUIZ_HEADERS).appendRow(
        [now, d.name, d.period, d.test || "", d.score, d.total, pct, d.missed, d.answers || "", d.written || ""]);
    }
    return ContentService.createTextOutput(JSON.stringify({ok: true})).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("A Common Bond results endpoint is running.");
}

/** Run once from the editor to create both tabs with headers. */
function setup() {
  sheet_("Quiz Results", QUIZ_HEADERS);
  sheet_("Vocab Results", VOCAB_HEADERS);
}
