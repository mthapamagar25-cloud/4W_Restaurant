/**
 * 4W – table booking system
 * --------------------------
 * Google Apps Script that turns a Google Sheet into the restaurant's booking book.
 * The website asks it which arrival times are free and sends new bookings to it.
 *
 * Set-up (once): see "4W booking setup guide" that came with this file.
 *   1. Fill in the SETTINGS below (at least restaurantEmail).
 *   2. Run  setup  once (choose setup ▸ Run) and allow the permissions.
 *   3. Deploy ▸ New deployment ▸ Web app (Execute as: Me, Who has access: Anyone).
 *   4. Paste the web-app URL into BOOKING_API at the top of the website's script.js.
 */

// ============================== SETTINGS ===================================
const SETTINGS = {
  restaurantName: '4W',
  restaurantEmail: 'CHANGE-ME@example.com',   // where new-booking emails go
  restaurantPhone: '',                         // shown in guest emails, e.g. '020 8000 0000'
  address: '1a Selsdon Road, South Croydon, CR2 6PU',
  timeZone: 'Europe/London',
  onlineSeats: 50,          // how many guests can be booked online at the same time
  tableMinutes: 120,        // how long a table is held for one booking
  maxGuests: 20,            // biggest group that can book online (larger groups contact the restaurant)
  confirmFrom: 9,           // groups of this size or more are marked "To confirm" for staff to check
  times: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
          '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'],
  closedWeekdays: [],       // 0 = Sunday … 6 = Saturday, e.g. [1] closes every Monday
  closedDates: [],          // e.g. ['2026-12-25', '2027-01-01']
  bookAheadDays: 180,       // how far ahead people can book
  minNoticeMinutes: 30,     // no online bookings closer than this to the arrival time
  sendGuestEmails: true,
};

// Statuses staff can choose in the sheet. Cancelled and No-show free the seats again.
const FREEING_STATUSES = ['Cancelled', 'No-show'];
const STATUSES = ['Confirmed', 'To confirm', 'Seated', 'Completed', 'Cancelled', 'No-show'];

const SHEET = 'Bookings';
const HEADERS = ['Reference', 'Booked on', 'Status', 'Date', 'Day', 'Time', 'Guests', 'Name',
                 'Phone', 'Email', 'Allergies / requests', 'Staff notes', 'Cancel code'];
const COL = Object.fromEntries(HEADERS.map((h, i) => [h, i]));

// ============================== WEB ENDPOINTS ===============================
function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (p.action === 'availability') return json(availability(p.date, p.guests));
    if (p.action === 'cancel') return cancelPage(p.ref, p.code);
    return json({ ok: true, service: '4W bookings' });
  } catch (err) {
    return json({ ok: false, error: 'server', message: String(err && err.message || err) });
  }
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json({ ok: false, error: 'bad_request', message: 'The booking could not be read.' });
  }
  try {
    if (data.action === 'book') return json(book(data));
    return json({ ok: false, error: 'bad_request', message: 'Unknown request.' });
  } catch (err) {
    return json({ ok: false, error: 'server', message: 'Something went wrong on our side. Please contact us to book.' });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ============================== AVAILABILITY ================================
/** Arrival times that still have room for this many guests on this date. */
function availability(date, guests) {
  const g = +guests || 2;
  if (!isDate(date)) return { ok: false, error: 'bad_request', message: 'Choose a valid date.' };
  const closed = closedReason(date);
  if (closed) return { ok: true, date: date, slots: [], closed: closed };
  if (g > SETTINGS.maxGuests) return { ok: true, date: date, slots: [], closed: '',
    large: 'For more than ' + SETTINGS.maxGuests + ' guests, please contact us and we will plan it with you.' };
  const rows = bookingRows();
  const slots = SETTINGS.times.filter(t => timeOpen(date, t) && seatsUsed(rows, date, t) + g <= SETTINGS.onlineSeats);
  return { ok: true, date: date, slots: slots, closed: '' };
}

/** Guests already booked whose table time overlaps an arrival at time t. */
function seatsUsed(rows, date, t) {
  const m = minutes(t);
  let used = 0;
  rows.forEach(r => {
    if (cell(r, 'Date') !== date) return;
    if (FREEING_STATUSES.indexOf(cell(r, 'Status')) >= 0) return;
    if (Math.abs(minutes(cell(r, 'Time')) - m) >= SETTINGS.tableMinutes) return;
    used += +cell(r, 'Guests') || 0;
  });
  return used;
}

function timeOpen(date, t) {
  const today = todayIso();
  if (date < today) return false;
  if (date === today && minutes(t) < minutes(nowTime()) + SETTINGS.minNoticeMinutes) return false;
  return true;
}

// ============================== NEW BOOKING =================================
function book(d) {
  // simple spam guard: hidden field filled in by bots
  if (d.website) return { ok: true, ref: '4W-' + randomCode(5), status: 'Confirmed' };

  const problem = validate(d);
  if (problem) return { ok: false, error: 'invalid', message: problem };

  if (tooManyRequests(d.email)) {
    return { ok: false, error: 'rate', message: 'We have received several bookings from this email. Please contact us to book.' };
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    return { ok: false, error: 'busy', message: 'We are busy taking another booking. Please try again in a moment.' };
  }
  try {
    const guests = +d.guests;
    if (seatsUsed(bookingRows(), d.date, d.time) + guests > SETTINGS.onlineSeats) {
      return { ok: false, error: 'taken', message: 'Sorry, ' + d.time + ' has just been booked up. Please choose another time.' };
    }
    const status = guests >= SETTINGS.confirmFrom ? 'To confirm' : 'Confirmed';
    const ref = newReference();
    const code = randomCode(10);
    const row = [];
    row[COL['Reference']] = ref;
    row[COL['Booked on']] = Utilities.formatDate(new Date(), SETTINGS.timeZone, 'yyyy-MM-dd HH:mm');
    row[COL['Status']] = status;
    row[COL['Date']] = d.date;
    row[COL['Day']] = dayName(d.date);
    row[COL['Time']] = d.time;
    row[COL['Guests']] = guests;
    row[COL['Name']] = safe(d.name, 80);
    row[COL['Phone']] = safe(d.phone, 30);
    row[COL['Email']] = safe(d.email, 120);
    row[COL['Allergies / requests']] = safe(d.notes, 1000);
    row[COL['Staff notes']] = '';
    row[COL['Cancel code']] = code;
    sheet().appendRow(row);
    SpreadsheetApp.flush();

    const booking = rowToBooking(row);
    notifyRestaurant(booking);
    if (SETTINGS.sendGuestEmails) emailGuest(booking, 'new');
    return { ok: true, ref: ref, status: status };
  } finally {
    lock.releaseLock();
  }
}

function validate(d) {
  if (!d || typeof d !== 'object') return 'The booking could not be read.';
  if (!isDate(d.date)) return 'Choose a date.';
  const today = todayIso();
  if (d.date < today) return 'That date has already passed.';
  if (d.date > addDays(today, SETTINGS.bookAheadDays)) return 'We take bookings up to ' + SETTINGS.bookAheadDays + ' days ahead.';
  const closed = closedReason(d.date);
  if (closed) return closed;
  if (SETTINGS.times.indexOf(d.time) < 0) return 'Choose an arrival time.';
  if (!timeOpen(d.date, d.time)) return 'That time is too soon. Please choose a later time or contact us.';
  const g = +d.guests;
  if (!(g >= 1 && Math.floor(g) === g)) return 'Choose the number of guests.';
  if (g > SETTINGS.maxGuests) return 'For more than ' + SETTINGS.maxGuests + ' guests, please contact us to book.';
  if (!clean(d.name, 80)) return 'Enter your name.';
  if (String(d.phone || '').replace(/\D/g, '').length < 7) return 'Enter a valid phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email || '').trim())) return 'Enter a valid email address.';
  return '';
}

function closedReason(date) {
  if (SETTINGS.closedDates.indexOf(date) >= 0) return 'Sorry, we are closed on that day.';
  if (SETTINGS.closedWeekdays.indexOf(new Date(date + 'T12:00:00Z').getUTCDay()) >= 0) return 'Sorry, we are closed on ' + dayName(date) + 's.';
  return '';
}

function tooManyRequests(email) {
  const cache = CacheService.getScriptCache();
  const key = 'n:' + String(email || '').toLowerCase().trim();
  const n = +(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 3600);
  return n > 5;
}

// ============================== CANCELLATION (guest link) ===================
function cancelPage(ref, code) {
  const sh = sheet();
  const values = sh.getDataRange().getDisplayValues();
  let msg = 'We could not find that booking. Please contact us.';
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    if (code && String(r[COL['Reference']]) === String(ref) && String(r[COL['Cancel code']]) === String(code)) {
      if (r[COL['Status']] === 'Cancelled') { msg = 'This booking was already cancelled.'; break; }
      if (String(r[COL['Date']]) < todayIso()) { msg = 'This booking is in the past and can no longer be cancelled online.'; break; }
      sh.getRange(i + 1, COL['Status'] + 1).setValue('Cancelled');
      const b = rowToBooking(r);
      b.status = 'Cancelled';
      notifyRestaurant(b, true);
      if (SETTINGS.sendGuestEmails) emailGuest(b, 'cancelled');
      msg = 'Your booking ' + b.ref + ' for ' + prettyDate(b.date) + ' at ' + b.time + ' has been cancelled.';
      break;
    }
  }
  const html = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(SETTINGS.restaurantName) + '</title>' +
    '<body style="font-family:Georgia,serif;background:#2f3a26;color:#f1ebdd;display:grid;place-items:center;min-height:90vh;margin:0;padding:24px">' +
    '<div style="max-width:440px;text-align:center"><h1 style="color:#c9a45c;letter-spacing:.08em;font-size:46px">' + esc(SETTINGS.restaurantName) +
    '</h1><p style="font-size:18px;line-height:1.5">' + esc(msg) + '</p></div></body>';
  return HtmlService.createHtmlOutput(html).setTitle(SETTINGS.restaurantName);
}

// ============================== EMAILS ======================================
function restaurantEmailSet() { return /@/.test(SETTINGS.restaurantEmail) && !/CHANGE-ME/.test(SETTINGS.restaurantEmail); }

function notifyRestaurant(b, cancelled) {
  if (!restaurantEmailSet()) return;
  const subject = (cancelled ? 'Cancelled: ' : (b.status === 'To confirm' ? 'New booking to confirm: ' : 'New booking: ')) +
    b.ref + ' · ' + prettyDate(b.date) + ' ' + b.time + ' · ' + b.guests + ' guest' + (b.guests > 1 ? 's' : '');
  const rows = [['Reference', b.ref], ['Status', b.status], ['Date', prettyDate(b.date)], ['Time', b.time],
    ['Guests', b.guests], ['Name', b.name], ['Phone', b.phone], ['Email', b.email],
    ['Allergies / requests', b.notes || '-']];
  MailApp.sendEmail({
    to: SETTINGS.restaurantEmail, replyTo: b.email, subject: subject,
    htmlBody: table(rows) + '<p><a href="' + SpreadsheetApp.getActive().getUrl() + '">Open the bookings sheet</a></p>',
    name: SETTINGS.restaurantName + ' bookings',
  });
}

/** kind: 'new' | 'confirmed' | 'cancelled' */
function emailGuest(b, kind) {
  if (!/@/.test(b.email)) return;
  const first = String(b.name).split(' ')[0];
  const when = prettyDate(b.date) + ' at ' + b.time;
  let subject, intro;
  if (kind === 'cancelled') {
    subject = 'Your booking at ' + SETTINGS.restaurantName + ' has been cancelled';
    intro = 'Your booking for ' + when + ' has been cancelled. We hope to see you another time.';
  } else if (kind === 'confirmed' || b.status === 'Confirmed') {
    subject = 'Your table at ' + SETTINGS.restaurantName + ' is confirmed · ' + when;
    intro = 'Thank you, your table for ' + b.guests + ' on ' + when + ' is confirmed. We look forward to welcoming you.';
  } else {
    subject = 'We have received your booking request at ' + SETTINGS.restaurantName;
    intro = 'Thank you for your booking request for ' + b.guests + ' guests on ' + when +
      '. As this is a larger group, our team will be in touch shortly to confirm your table.';
  }
  const rows = [['Reference', b.ref], ['When', when], ['Guests', b.guests]];
  if (b.notes) rows.push(['Your requests', b.notes]);
  const cancelUrl = kind === 'cancelled' ? '' : ScriptApp.getService().getUrl() + '?action=cancel&ref=' +
    encodeURIComponent(b.ref) + '&code=' + encodeURIComponent(b.code);
  const html = '<div style="font-family:Georgia,serif;font-size:16px;color:#222;max-width:560px">' +
    '<h2 style="color:#2f3a26;letter-spacing:.06em;font-size:34px;margin-bottom:4px">' + esc(SETTINGS.restaurantName) + '</h2>' +
    '<p style="margin-top:0;color:#8a6a2f;font-size:13px;letter-spacing:.14em">DRY-AGED STEAKS · EXCEPTIONAL SEAFOOD</p>' +
    '<p>Dear ' + esc(first) + ',</p><p>' + esc(intro) + '</p>' + table(rows) +
    '<p>Please let us know about any allergies or dietary requirements before you order.</p>' +
    (cancelUrl ? '<p style="font-size:14px">Can\'t make it? <a href="' + cancelUrl + '">Cancel this booking</a>' +
      (SETTINGS.restaurantPhone ? ' or call us on ' + esc(SETTINGS.restaurantPhone) : '') + '.</p>' : '') +
    '<p style="font-size:14px;color:#666">' + esc(SETTINGS.restaurantName) + ' · ' + esc(SETTINGS.address) + '</p></div>';
  const opts = { to: b.email, subject: subject, htmlBody: html, name: SETTINGS.restaurantName };
  if (restaurantEmailSet()) opts.replyTo = SETTINGS.restaurantEmail;
  MailApp.sendEmail(opts);
}

function table(rows) {
  return '<table style="border-collapse:collapse;font-size:15px">' + rows.map(r =>
    '<tr><td style="padding:4px 14px 4px 0;color:#8a6a2f;vertical-align:top">' + esc(r[0]) +
    '</td><td style="padding:4px 0">' + esc(r[1]).replace(/\n/g, '<br>') + '</td></tr>').join('') + '</table>';
}

// ============================== STAFF MENU IN THE SHEET =====================
function onOpen() {
  SpreadsheetApp.getUi().createMenu('4W')
    .addItem('Confirm selected booking + email guest', 'confirmSelected')
    .addItem('Cancel selected booking + email guest', 'cancelSelected')
    .addItem('Show today\'s bookings', 'filterToday')
    .addItem('Show all bookings', 'clearFilter')
    .addToUi();
}

function selectedBooking() {
  const sh = SpreadsheetApp.getActiveSheet();
  const r = sh.getActiveRange().getRow();
  if (sh.getName() !== SHEET || r < 2) {
    SpreadsheetApp.getUi().alert('Click on a booking row in the Bookings sheet first.');
    return null;
  }
  const row = sh.getRange(r, 1, 1, HEADERS.length).getDisplayValues()[0];
  return { sheet: sh, rowNo: r, booking: rowToBooking(row) };
}

function confirmSelected() {
  const s = selectedBooking(); if (!s) return;
  s.sheet.getRange(s.rowNo, COL['Status'] + 1).setValue('Confirmed');
  s.booking.status = 'Confirmed';
  emailGuest(s.booking, 'confirmed');
  SpreadsheetApp.getActive().toast('Booking confirmed and emailed to ' + s.booking.email);
}

function cancelSelected() {
  const s = selectedBooking(); if (!s) return;
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('Cancel booking ' + s.booking.ref + ' for ' + s.booking.name + '?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  s.sheet.getRange(s.rowNo, COL['Status'] + 1).setValue('Cancelled');
  s.booking.status = 'Cancelled';
  emailGuest(s.booking, 'cancelled');
  SpreadsheetApp.getActive().toast('Booking cancelled and guest emailed.');
}

function filterToday() {
  const sh = sheet();
  clearFilter();
  if (sh.getLastRow() > 2) sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length)
    .sort([{ column: COL['Date'] + 1, ascending: true }, { column: COL['Time'] + 1, ascending: true }]);
  const range = sh.getRange(1, 1, Math.max(sh.getLastRow(), 2), HEADERS.length);
  range.createFilter().setColumnFilterCriteria(COL['Date'] + 1,
    SpreadsheetApp.newFilterCriteria().whenTextEqualTo(todayIso()).build());
}

function clearFilter() {
  const f = sheet().getFilter();
  if (f) f.remove();
}

// ============================== ONE-TIME SETUP ==============================
function setup() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) sh = ss.insertSheet(SHEET, 0);
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setBackground('#2f3a26').setFontColor('#f1ebdd');
  sh.setFrozenRows(1);
  sh.getRange('A:M').setNumberFormat('@');                        // keep dates and times as plain text
  sh.getRange(2, COL['Guests'] + 1, sh.getMaxRows() - 1, 1).setNumberFormat('0');
  const rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  const statusRange = sh.getRange(2, COL['Status'] + 1, sh.getMaxRows() - 1, 1);
  statusRange.setDataValidation(rule);
  const colour = (text, bg) => SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(text)
    .setBackground(bg).setRanges([statusRange]).build();
  sh.setConditionalFormatRules([
    colour('Confirmed', '#d9ead3'), colour('To confirm', '#fff2cc'), colour('Seated', '#cfe2f3'),
    colour('Completed', '#eeeeee'), colour('Cancelled', '#f4cccc'), colour('No-show', '#ea9999'),
  ]);
  sh.hideColumns(COL['Cancel code'] + 1);
  [110, 120, 110, 95, 90, 60, 60, 160, 120, 200, 240, 200].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  const blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);
  MailApp.getRemainingDailyQuota();   // asks for email permission now, so the first booking does not fail
  return 'Bookings sheet is ready.';
}

// ============================== HELPERS =====================================
function sheet() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  if (!sh) throw new Error('Run setup first.');
  return sh;
}
function bookingRows() {
  const sh = sheet();
  const last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, HEADERS.length).getDisplayValues();
}
function cell(r, h) { return r[COL[h]]; }
function rowToBooking(r) {
  const u = v => String(v == null ? '' : v).replace(/^'/, '');
  return {
    ref: r[COL['Reference']], status: r[COL['Status']], date: String(r[COL['Date']]), time: String(r[COL['Time']]),
    guests: +r[COL['Guests']], name: u(r[COL['Name']]), phone: u(r[COL['Phone']]), email: u(r[COL['Email']]),
    notes: u(r[COL['Allergies / requests']]), code: r[COL['Cancel code']],
  };
}
function newReference() {
  const existing = {};
  bookingRows().forEach(r => { existing[r[COL['Reference']]] = true; });
  let ref;
  do { ref = '4W-' + randomCode(5); } while (existing[ref]);
  return ref;
}
function randomCode(n) {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < n; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}
function isDate(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s)) && !isNaN(new Date(s + 'T12:00:00Z')); }
function minutes(t) { const m = /^(\d{1,2}):(\d{2})/.exec(String(t)); return m ? +m[1] * 60 + +m[2] : -9999; }
function todayIso() { return Utilities.formatDate(new Date(), SETTINGS.timeZone, 'yyyy-MM-dd'); }
function nowTime() { return Utilities.formatDate(new Date(), SETTINGS.timeZone, 'HH:mm'); }
function addDays(iso, n) {
  const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function dayName(iso) { return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(iso + 'T12:00:00Z').getUTCDay()]; }
function prettyDate(iso) {
  const d = new Date(iso + 'T12:00:00Z');
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return dayName(iso) + ' ' + d.getUTCDate() + ' ' + months[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
}
function clean(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max); }
/** Text typed by guests is stored as plain text, never as a spreadsheet formula. */
function safe(s, max) { const v = clean(s, max); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
