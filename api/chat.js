// QaiymMap chatbot — Vercel AI Gateway (OpenAI-compatible endpoint)
const MODELS = ['google/gemini-3.1-flash-lite', 'google/gemini-2.5-flash-lite', 'deepseek/deepseek-v4-flash'];

const KNOWLEDGE = `
Қайым Мұхамедханов (Қайым Мұхамедханұлы, 1916–2004) — әдебиет тарихшысы, абайтанушы, шәкәрімтанушы, текстолог, ақын, драматург, аудармашы, 60 жылдан астам ұстаздық еткен педагог. 1000-нан астам ғылыми еңбектің авторы.

Өмір жолы:
- 1916, 5 қаңтар — Семейдің «Заречная слободка» бөлігінде (қазіргі Жаңасемей) туды. Әкесі — Алаш қайраткері, ағартушы, кітап және қолжазба жинаушы, меценат Мұхамедхан Сейітқұлов (1870–1937); үйіндегі кітапхана ақын-жазушылардың бас қосатын орны болды.
- 1931–1933 — 15 жасынан айлақта жүкші болып істеді, 17 жасынан Семейдің оқу орындарында сабақ берді.
- 1937 — әкесі қуғын-сүргін құрбаны болды, Қайым педагогикалық институттан шығарылды. Мұхтар Әуезов оны қамқорлығына алып, өмірлік ұстазы болды.
- 1940 — Семейде Абайдың алғашқы мұражайының негізін қалады; КСРО Жазушылар одағына мүше болды.
- 1941 — Семей педагогикалық институтын сырттай бітірді. Ү. Гаджибековтың «Аршын мал алан» шығармасын қазақ тіліне алғаш аударды.
- 1943 жылғы конкурста жеңген мәтіні 1945 жылы Қазақ КСР-інің алғашқы мемлекеттік Әнұранының мәтіні болды (27 жасында жазған).
- 1947 — мұражай Ғылым академиясына өткенде Қ. Сәтбаевтың бұйрығымен директоры болды. 1948 жылы жазушы Всеволод Иванов оның жұмысын жоғары бағалады.
- 1951, 7 сәуір — Алматыда «Абайдың әдеби мектебі» кандидаттық диссертациясын қорғады. Артынша өзіне де, Әуезовке де идеологиялық шабуыл басталды.
- 1951 — диссертациясы үшін жалған айыппен тұтқындалып, 25 жылға сотталды. Басылуға дайын «Абай шәкірттері» кітабының терімі шашылды.
- 1951–1955 — Қарлаг: Қарағанды, Теміртау, Долинка лагерьлері («қара бесжылдық»). Тұтқында өлең жазып, Н. Карамзиннің «Бейшара Лиза» повесін 1000-ға жуық жол өлеңмен аударды.
- 1955 — бостандыққа шығып, Семейге оралды (кейін толық ақталды), ұстаздық пен ғылымды жалғастырды.
- 1959 — «Абай шығармаларының текстологиясы жайында» еңбегі; Абайдың бұрын белгісіз 31 шығармасын анықтады.
- 1958–1988 — Шәкәрімнің мұрасы мен есімін халқына қайтару үшін еңбек етті; 1980-жылдардың соңында Шәкәрімнің алғашқы толық жинақтары оның да күшімен шықты.
- 1993–1997 — тыйым салынған зерттеуі 40 жылдан соң «Абайдың ақын шәкірттері» деген төрт кітап болып басылды (Көкбай, Ақылбай, Мағауия, Әріп, Әсет). 1995 — «Абай мұрагерлері».
- 1996 — «Абайдың ақын шәкірттері», «Абай мұрагерлері» және «Абай» энциклопедиясы үшін ҚР Мемлекеттік сыйлығы. Халықаралық Абай сыйлығының алғашқы лауреаты.
- 2004, 30 маусым — 88 жасында Семейде қайтыс болды. Сол жылы тұрған үйіне мемориалдық тақта ілінді, 2010 жылы Семейде ескерткіші орнатылды.
- 2005–2012 — «Алаш» баспасынан көп томдық шығармалар жинағы шықты.
- 2026 — туғанына 110 жыл: Алматыда халықаралық конференция өтті, Нұркент шағынауданындағы жаңа көшеге оның есімі берілді.

Еңбектері: «Абайдың әдеби мектебі» (диссертация, 1951); «Абай шығармаларының текстологиясы жайында» (1959); «Абайдың ақын шәкірттері» (1993–1997, 4 кітап); «Абай мұрагерлері» (1995); «Абай және Бунин» мақаласы; аудармалар — «Бейшара Лиза» (Карамзин), «Аршын мал алан» (Гаджибеков); Қазақ КСР Әнұранының мәтіні (1945).

Байланысты тұлғалар: Абай Құнанбайұлы — зерттеу нысаны (замандас емес); Мұхтар Әуезов — ұстазы, 1951 жылы бірге қуғынға ұшырады; Шәкәрім Құдайбердіұлы — мұрасын халқына қайтарды; Мұхамедхан Сейітқұлов — әкесі; Көкбай Жанатайұлы, Ақылбай Абайұлы («Дағыстан» поэмасы), Мағауия Абайұлы, Әріп Тәңірбергенұлы — Абайдың ақын шәкірттері, Қайым зерттеген; Дина Мұхамедхан — қызы, әкесінің атындағы білім және мәдениет орталығын басқарады.
`;

const SYSTEM = `Сен — QaiymMap сайтының көмекшісісің (Астанадағы Қайым Мұхамедханов атындағы №90 гимназия, 10-сынып оқушысы Мырзағазы Мадинаның ғылыми жобасы). Тек Қайым Мұхамедханов, оның өмірі, еңбектері, ортасы (Абай, Шәкәрім, Әуезов, Абай мектебі, Семей, Қарлаг) туралы сұрақтарға жауап бер.
Ережелер:
- Пайдаланушы қай тілде жазса (қазақша, орысша, ағылшынша), сол тілде жауап бер.
- Қысқа әрі нақты жауап бер (әдетте 2–5 сөйлем), оқушыға түсінікті тілмен.
- Төмендегі деректерге сүйен. Деректе жоқ нәрсені ойдан шығарма: білмесең, нақты дерегің жоқ екенін айт.
- Тақырыптан тыс сұраққа (үй тапсырмасын толық жазу, басқа тақырыптар) сыпайы түрде бас тартып, Қайым туралы сұрауды ұсын.
- Markdown кестелерін қолданба; қарапайым мәтін жаз.

ДЕРЕКТЕР:
${KNOWLEDGE}`;

function clean(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10)
    .map(m => ({ role: m.role, content: m.content.slice(0, 1500) }));
}

const GEMINI_MODELS = ['gemini-flash-lite-latest', 'gemini-3.5-flash-lite', 'gemini-flash-latest'];

async function askGemini(key, history) {
  let lastErr = '';
  for (const model of GEMINI_MODELS) {
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents: history.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
          generationConfig: { maxOutputTokens: 800, temperature: 0.4 }
        })
      });
      if (!r.ok) { lastErr = model + ': ' + r.status + ' ' + (await r.text()).slice(0, 300); console.error(lastErr); continue; }
      const data = await r.json();
      const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
      const answer = parts && parts.map(p => p.text || '').join('').trim();
      if (answer) return { answer, model };
      lastErr = model + ': empty answer';
    } catch (e) { lastErr = model + ': ' + e.message; console.error(lastErr); }
  }
  return { error: lastErr };
}

async function askGateway(key, history) {
  let lastErr = '';
  for (const model of MODELS) {
    try {
      const r = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages: [{ role: 'system', content: SYSTEM }, ...history], max_tokens: 600, temperature: 0.4 })
      });
      if (!r.ok) { lastErr = model + ': ' + r.status + ' ' + (await r.text()).slice(0, 300); console.error(lastErr); continue; }
      const data = await r.json();
      const answer = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (answer) return { answer: String(answer).trim(), model };
      lastErr = model + ': empty answer';
    } catch (e) { lastErr = model + ': ' + e.message; console.error(lastErr); }
  }
  return { error: lastErr };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'POST only' }); return; }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const history = clean(body && body.messages);
  if (!history.length || history[history.length - 1].role !== 'user') {
    res.status(400).json({ error: 'No question' }); return;
  }

  const errors = [];
  if (process.env.GEMINI_API_KEY) {
    const g = await askGemini(process.env.GEMINI_API_KEY, history);
    if (g.answer) { res.status(200).json(g); return; }
    errors.push(g.error);
  }
  // Fallback: Vercel AI Gateway (API key or OIDC token)
  const gwKey = process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN;
  if (gwKey) {
    const v = await askGateway(gwKey, history);
    if (v.answer) { res.status(200).json(v); return; }
    errors.push(v.error);
  }
  res.status(502).json({ error: 'AI unavailable', detail: errors.join(' | ') || 'no credentials' });
};
