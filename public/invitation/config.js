/* ================================================================
   SITE SETTINGS — edit this file to change RSVP destination.
   ================================================================ */
window.SITE = {
  /*
   * RSVP WhatsApp number: country code + mobile number, digits only.
   * Example for India: "919876543210"  (91, then the 10-digit mobile).
   * Guests' replies open in WhatsApp addressed to this number.
   * While this is empty, the form says "RSVPs aren't connected yet".
   */
  WHATSAPP_NUMBER: "918114405128",

  /* Countdown target: the wedding morning, IST. */
  COUNTDOWN_TO: "2027-01-26T10:00:00+05:30",

  /*
   * Calendar reminders, one per event. Times are IST ("YYYY-MM-DDTHH:MM").
   * Phone reminders: 1 day before and 45 minutes before (in the .ics files).
   * After changing anything here, run:  python tools/make_ics.py
   * (it rebuilds public/cal/*.ics from this list).
   * EVENTS-JSON-START */
  EVENTS: [
    { "id": "ganesh-sthapna", "day": "day1", "title": "Ganesh Sthapna / Mandap Muhrat",
      "start": "2027-01-26T10:00", "end": "2027-01-26T12:00", "venue": "palace",
      "details": "Ganesh Sthapna and Mandap Muhrat." },
    { "id": "haldi", "day": "day1", "title": "A Carnival of Colours (Haldi)",
      "start": "2027-01-26T13:00", "end": "2027-01-26T16:00", "venue": "palace",
      "details": "A Carnival of Colours (Haldi), followed by lunch." },
    { "id": "sangeet", "day": "day1", "title": "Midnight Masquerade (Sangeet)", "onwards": true,
      "start": "2027-01-26T19:30", "end": "2027-01-26T23:30", "venue": "palace",
      "details": "Midnight Masquerade (Sangeet), 7:30 pm onwards, followed by dinner." },
    { "id": "baraat", "day": "day2", "title": "Barat",
      "start": "2027-01-27T09:00", "end": "2027-01-27T11:00", "venue": "palace",
      "details": "Barat." },
    { "id": "hastmelap", "day": "day2", "title": "The Royal Vows (Hastmelap)",
      "start": "2027-01-27T11:00", "end": "2027-01-27T13:30", "venue": "palace",
      "details": "The Royal Vows (Hastmelap), followed by lunch." },
    { "id": "grahshanti", "day": "day2", "title": "Grahshanti",
      "start": "2027-01-27T14:30", "end": "2027-01-27T16:30", "venue": "palace",
      "details": "Grahshanti." },
    { "id": "gala-dinner", "day": "day2", "title": "The Grand Finale – Gala Dinner", "onwards": true,
      "start": "2027-01-27T20:00", "end": "2027-01-27T23:30", "venue": "palace",
      "details": "The Grand Finale – Gala Dinner, 8:00 pm onwards. An evening to raise a toast to new beginnings." },
    { "id": "reception", "day": "reception", "title": "Wedding Reception", "onwards": true,
      "start": "2027-01-31T19:30", "end": "2027-01-31T23:00", "venue": "adenium",
      "details": "Wedding Reception, 7:30 p.m. onwards." }
  ],
  /* EVENTS-JSON-END */

  VENUES: {
    palace: "Kesar Bagh Palace, Chittorgarh, Village - Barada, Near Kendriya Vidhyalya - 312001",
    adenium: "Adenium (SUVIK), Bharuch, Gujarat"
  },


  SITE_URL: document.querySelector('meta[property="og:url"]').content
};
