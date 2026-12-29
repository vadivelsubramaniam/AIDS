// Paste your Google web app link between the quotes (it ends in /exec)
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzT3K6ZEOPWDOZYcD7YwgMCAmmPDyivOd5M6I--nm3B-7WeVunmOr-IiJK0CxmUb1Zr/exec";
function sendToSheet(data) {
  if (!SHEET_URL) return;
  fetch(SHEET_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(data) })
    .catch(() => alert("Your answer was not sent. Copy your report and give it to your teacher."));
}
