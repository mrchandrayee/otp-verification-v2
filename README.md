# OTP Verification v2 — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/otp-verification-v2/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, interactive reconstruction of the supplied **5.03-second** screen recording (720 × 1280, 30 fps).

## Run locally
1. Extract `otp-verification-v2.zip`.
2. Open `index.html` in Chrome, Firefox, Edge or Safari.
3. No npm install, bundler or backend is required.

Optional local server:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## What appears in the video
- Browser-style top strip with the component label **OTP Verification v2**.
- Dark navy / charcoal background.
- Centered verification card headed **Verify your number**.
- Message: “Enter the 4-digit code we sent to +1 415 ••• 0142.”
- Four OTP input boxes.
- Message card showing **8402 is your verification code**, with a Copy control.
- Resend countdown.
- When all four digits are entered, the four boxes animate from a horizontal row into a connected 2×2 square with four wire segments.
- Green verified state: **Verified successfully**, “Your number has been verified”, a checkmark and Continue button.
- Three small source preview panels: `index.html`, `app.css`, and `app.js`.

## Source code legible in the recording

The video shows three code preview panels. The following fragments are transcribed from the visible screen (line breaks normalized).

### `index.html`
```html
<!-- four boxes, four wires -->
<div class="wire">
  <span data-wire="top">
  <span data-wire="left">
  <span data-wire="right">
  <span data-wire="bottom">
</div>

<label class="slot">
  <input inputmode="numeric"
    autocomplete="one-time-code">
  <span class="slot__win">
</label>
```

### `app.css`
```css
/* a fold that only translates
   is a slide — so the row is a
   3D stage and every box tips
   through depth on the way */
.code { perspective: 1000px; }

/* circuit closed: four inputs
   become one object */
.sheet[data-wired] .slot {
  box-shadow: inset 0 0 0 1.8px
    var(--ok);
}
```

### `app.js`
```js
// they turn about the CENTRE of
// the square, not their own
// middles — an arc, not a line
const T = 42 * PI / 180;
const mx = cx + (rx * cos(T)
  - ry * sin(T));

slot.animate([
  { transform:
    `translate(${mx}px)
     rotate(22deg)` },
], { duration: 520 });
```

The small source panels are visible but not every line of the original files is shown. The transcription above preserves the readable fragments; the full runnable application below is a reconstruction, not a claim to have recovered the original repository.

## Interaction in this reconstruction
- Four numeric OTP boxes; auto-advance to the next box.
- Paste a complete four-digit code.
- Backspace and arrow-key navigation.
- The demo verification code is **8402**. No SMS is sent and no real phone number is verified.
- On a complete code, the slots fold into a connected 2×2 square with green circuit wires.
- Correct demo code shows the verified-successfully state.
- Any other four-digit code shows an error and allows retry.
- Copy button fills the demo code; resend countdown resets to 24 seconds.
- Continue returns to the entry state.

## Files
- `index.html` — OTP card, source-preview panels and success state.
- `app.css` — dark UI, input slots, wire circuit, fold-ready perspective and responsive styling.
- `app.js` — input, paste, countdown, validation and 3D fold animation.
- `README.md` — extraction notes and run instructions.

## Limitations
This is a frontend-only demo. The masked phone number and SMS message are illustrative UI content from the video. The code `8402` is a local demo value. There is no SMS provider, OTP backend, database, phone-number verification, user account or production security flow.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
