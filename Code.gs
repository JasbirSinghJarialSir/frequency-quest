// Google Apps Script: receives student scores and serves them to the teacher dashboard.
const KEY = "CHANGE_THIS_SECRET";   // teacher password for dashboard.html

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let t = ss.getSheetByName("Results");
  if (!t) { t = ss.insertSheet("Results"); t.appendRow(["ts","name","roll","cls","level","score","max","xp","best"]); }
  return t;
}
function doPost(e) {
  try { const d = JSON.parse(e.postData.contents);
    sheet_().appendRow([d.ts,d.name,d.roll,d.cls,d.level,d.score,d.max,d.xp,d.best]); } catch (err) {}
  return ContentService.createTextOutput("ok");
}
function doGet(e) {
  const cb = e.parameter.callback;
  const out = o => {
    const j = JSON.stringify(o);
    if (cb && /^[A-Za-z_][A-Za-z0-9_]*$/.test(cb))
      return ContentService.createTextOutput(cb + "(" + j + ")").setMimeType(ContentService.MimeType.JAVASCRIPT);
    return ContentService.createTextOutput(j).setMimeType(ContentService.MimeType.JSON);
  };
  if (!e.parameter.key || e.parameter.key !== KEY) return out({error:"unauthorized"});
  const v = sheet_().getDataRange().getValues(), h = v.shift();
  return out({rows: v.map(r => Object.fromEntries(h.map((k,i) => [k, r[i]])))});
}
