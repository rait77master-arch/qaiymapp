/* QaiymMap — ИИ-көмекші (жоғарғы оң жақта) */
(() => {
  const css = `
  nav.top .wrap{padding-right:70px}
  .qb-btn{position:fixed;top:8px;right:12px;z-index:60;height:36px;padding:0 14px 0 10px;border:0;border-radius:999px;background:var(--deep,#1c2a2e);color:var(--sand,#efe3c8);font:500 14px Oswald,sans-serif;letter-spacing:.06em;text-transform:uppercase;display:flex;align-items:center;gap:6px;cursor:pointer;box-shadow:0 6px 18px -8px rgba(0,0,0,.5)}
  .qb-btn:hover{background:var(--blue,#1b6f9a)}
  .qb-btn i{font-style:normal;font-size:16px;color:var(--sun,#f0b429)}
  .qb-panel{position:fixed;top:54px;right:12px;z-index:60;width:min(390px,calc(100vw - 24px));height:min(580px,calc(100svh - 70px));background:var(--card,#fbf5e6);border-radius:20px;box-shadow:0 30px 70px -20px rgba(28,42,46,.55);border:1px solid rgba(28,42,46,.12);display:none;flex-direction:column;overflow:hidden}
  .qb-panel.open{display:flex;animation:qbin .25s ease}
  @keyframes qbin{from{opacity:0;transform:translateY(-8px)}}
  .qb-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--deep,#1c2a2e);color:var(--sand,#efe3c8)}
  .qb-head b{font:700 17px Oswald,sans-serif;text-transform:uppercase;letter-spacing:.05em}
  .qb-head small{display:block;font:400 11px "Noto Sans",sans-serif;color:#9fb3c8}
  .qb-x{background:none;border:0;color:inherit;font-size:22px;cursor:pointer;line-height:1}
  .qb-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
  .qb-m{max-width:88%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}
  .qb-m.bot{background:var(--sand,#efe3c8);align-self:flex-start;border-bottom-left-radius:4px}
  .qb-m.me{background:var(--blue,#1b6f9a);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
  .qb-m.err{background:#f6d9d6;color:#7a1c15}
  .qb-dots span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:var(--grass2,#7c6a2c);animation:qbd 1s infinite}
  .qb-dots span:nth-child(2){animation-delay:.15s}.qb-dots span:nth-child(3){animation-delay:.3s}
  @keyframes qbd{50%{opacity:.2;transform:translateY(-3px)}}
  .qb-chips{display:flex;flex-wrap:wrap;gap:6px}
  .qb-chip{border:1.5px solid var(--grass,#b8963f);background:none;color:var(--deep,#1c2a2e);border-radius:999px;padding:6px 10px;font:600 12px "Noto Sans",sans-serif;cursor:pointer;text-align:left}
  .qb-chip:hover{background:var(--grass,#b8963f);color:#fff}
  .qb-form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(28,42,46,.12)}
  .qb-form textarea{flex:1;resize:none;border:1.5px solid rgba(28,42,46,.18);border-radius:12px;padding:9px 11px;font:400 14px "Noto Sans",sans-serif;background:#fff;color:var(--deep,#1c2a2e);max-height:100px}
  .qb-form textarea:focus{outline:none;border-color:var(--blue,#1b6f9a)}
  .qb-form button{border:0;border-radius:12px;background:var(--sun,#f0b429);color:var(--deep,#1c2a2e);font:700 18px sans-serif;width:44px;cursor:pointer}
  .qb-form button:disabled{opacity:.5;cursor:default}
  .qb-note{font-size:10.5px;color:var(--mute,#5d6a68);text-align:center;padding:0 10px 8px}
  @media (max-width:820px){.qb-btn span{display:none}.qb-btn{padding:0 11px}nav.top .wrap{padding-right:58px}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const btn = document.createElement('button');
  btn.className = 'qb-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'ИИ-көмекші');
  btn.innerHTML = '<i>✦</i><span>Сұрақ қою</span>';

  const panel = document.createElement('div');
  panel.className = 'qb-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Qaiym AI — Қайым туралы ИИ-көмекші');
  panel.innerHTML = `
    <div class="qb-head"><div><b>Qaiym AI</b><small>ИИ-көмекші · қазақша / по-русски / English</small></div><button class="qb-x" type="button" aria-label="Жабу">×</button></div>
    <div class="qb-log" aria-live="polite"></div>
    <form class="qb-form"><textarea rows="1" placeholder="Сұрағыңызды жазыңыз…" maxlength="1000"></textarea><button type="submit" aria-label="Жіберу">➤</button></form>
    <div class="qb-note">ИИ қателесуі мүмкін — маңызды деректерді «Дереккөздер» бөлімінен тексеріңіз.</div>`;
  document.body.append(btn, panel);

  const log = panel.querySelector('.qb-log'), form = panel.querySelector('form'), ta = form.querySelector('textarea'), send = form.querySelector('button');
  const history = [];
  let busy = false;

  function add(cls, text) {
    const d = document.createElement('div'); d.className = 'qb-m ' + cls; d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }

  add('bot', 'Сәлем! Мен Қайым Мұхамедханов туралы сұрақтарға жауап беремін. Сұрағыңызды жазыңыз немесе төмендегілердің бірін таңдаңыз.');
  const chips = document.createElement('div'); chips.className = 'qb-chips';
  ['Ол не үшін сотталды?', 'Абай мұражайын қашан құрды?', 'Кто такой Каиым Мухамедханов?', 'Шәкәрім үшін не істеді?'].forEach(q => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'qb-chip'; c.textContent = q;
    c.onclick = () => ask(q); chips.appendChild(c);
  });
  log.appendChild(chips);

  async function ask(q) {
    q = q.trim(); if (!q || busy) return;
    busy = true; send.disabled = true; chips.remove();
    add('me', q); history.push({role: 'user', content: q});
    ta.value = ''; ta.style.height = '';
    const wait = add('bot', ''); wait.innerHTML = '<span class="qb-dots"><span></span><span></span><span></span></span>';
    try {
      const r = await fetch('/api/chat', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({messages: history})});
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.answer) throw new Error(data.error || ('HTTP ' + r.status));
      wait.textContent = data.answer; history.push({role: 'assistant', content: data.answer});
    } catch (e) {
      wait.className = 'qb-m err';
      wait.textContent = 'Кешіріңіз, қазір жауап бере алмадым. Сәлден соң қайталап көріңіз.';
      history.pop();
    }
    log.scrollTop = log.scrollHeight; busy = false; send.disabled = false; ta.focus();
  }

  const toggle = open => { panel.classList.toggle('open', open); if (open) setTimeout(() => ta.focus(), 50); };
  btn.onclick = () => toggle(!panel.classList.contains('open'));
  panel.querySelector('.qb-x').onclick = () => toggle(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  form.onsubmit = e => { e.preventDefault(); ask(ta.value); };
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(ta.value); } });
  ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 100) + 'px'; });
})();
