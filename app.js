(() => {
  const $ = (s) => document.querySelector(s);
  const sheet = $('#sheet');
  const slots = [...sheet.querySelectorAll('input')];
  const entryView = $('#entryView');
  const successView = $('#successView');
  const error = $('#error');
  const resend = $('#resend');
  const countdown = $('#countdown');
  const CORRECT_CODE = '8402'; // demo only — no SMS is sent
  let remaining = 24;
  let timer = null;
  let checking = false;

  function value() { return slots.map((input) => input.value).join(''); }
  function focusAt(index) {
    const next = slots[Math.max(0, Math.min(3, index))];
    next.focus();
    next.select();
  }
  function updateSlots() {
    slots.forEach((input) => input.classList.toggle('filled', !!input.value));
    if (slots.every((input) => input.value)) sheet.dataset.wired = 'true';
    else delete sheet.dataset.wired;
  }
  function startCountdown() {
    clearInterval(timer);
    remaining = 24;
    resend.disabled = true;
    countdown.textContent = `${remaining}s`;
    timer = setInterval(() => {
      remaining -= 1;
      countdown.textContent = `${remaining}s`;
      if (remaining <= 0) {
        clearInterval(timer);
        resend.disabled = false;
        resend.textContent = 'Resend code';
      }
    }, 1000);
  }
  function resetEntry() {
    checking = false;
    successView.hidden = true;
    entryView.hidden = false;
    error.classList.remove('show');
    slots.forEach((input) => { input.value = ''; input.disabled = false; });
    updateSlots();
    focusAt(0);
  }
  function showError(message) {
    checking = false;
    error.textContent = message;
    error.classList.add('show');
    sheet.classList.add('invalid');
    setTimeout(() => sheet.classList.remove('invalid'), 500);
    slots.forEach((input) => { input.disabled = false; });
    focusAt(0);
  }

  // The visible source uses a 3D stage: the four slots fold into a square.
  function foldIntoCircuit() {
    sheet.dataset.wired = 'true';
    const positions = [
      { x: -21, y: -18, rotate: -22 },
      { x: 21, y: -18, rotate: 22 },
      { x: -21, y: 18, rotate: 22 },
      { x: 21, y: 18, rotate: -22 }
    ];
    slots.forEach((slot, index) => {
      const p = positions[index];
      slot.animate([
        { transform: 'translate(0,0) rotate(0deg) scale(1)', offset: 0 },
        { transform: `translate(${p.x}px,${p.y}px) rotate(${p.rotate}deg) scale(.96)`, offset: .65 },
        { transform: `translate(${p.x}px,${p.y}px) rotate(0deg) scale(1)`, offset: 1 }
      ], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
    });
    sheet.classList.add('folded');
  }

  function verify() {
    if (checking || value().length !== 4) return;
    checking = true;
    slots.forEach((input) => { input.disabled = true; });
    error.classList.remove('show');
    foldIntoCircuit();
    setTimeout(() => {
      if (value() === CORRECT_CODE) {
        entryView.hidden = true;
        successView.hidden = false;
        clearInterval(timer);
      } else {
        sheet.classList.remove('folded');
        showError('Incorrect code. The demo code is 8402.');
      }
    }, 1050);
  }

  slots.forEach((input, index) => {
    input.addEventListener('input', () => {
      if (checking) return;
      const digit = input.value.replace(/\D/g, '').slice(-1);
      input.value = digit;
      updateSlots();
      if (digit && index < 3) focusAt(index + 1);
      if (value().length === 4) verify();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Backspace' && !input.value && index > 0) {
        slots[index - 1].value = '';
        updateSlots();
        focusAt(index - 1);
      } else if (event.key === 'ArrowLeft' && index > 0) focusAt(index - 1);
      else if (event.key === 'ArrowRight' && index < 3) focusAt(index + 1);
      else if (event.key === 'Enter') verify();
    });
    input.addEventListener('paste', (event) => {
      const pasted = (event.clipboardData || window.clipboardData)
        .getData('text').replace(/\D/g, '').slice(0, 4);
      if (!pasted) return;
      event.preventDefault();
      slots.forEach((slot, i) => { slot.value = pasted[i] || ''; });
      updateSlots();
      if (pasted.length === 4) verify();
      else focusAt(pasted.length);
    });
  });

  $('#copyCode').addEventListener('click', async () => {
    slots.forEach((slot, i) => { slot.value = CORRECT_CODE[i]; });
    updateSlots();
    focusAt(3);
    try { await navigator.clipboard?.writeText(CORRECT_CODE); } catch (_) {}
    verify();
  });

  resend.addEventListener('click', () => {
    resetEntry();
    startCountdown();
    resend.textContent = 'Resend in';
  });
  $('#continue').addEventListener('click', () => {
    resetEntry();
    sheet.classList.remove('folded');
    startCountdown();
  });

  startCountdown();
  focusAt(0);
})();