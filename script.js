/* ============ EDIT THIS PART ONLY ============ */
const CONFIG = {
  name: "Mildred",                 // her name
  from: "Lee",                      // your name
  phone: "260976906537",            // your WhatsApp: country code + number, no + / spaces / leading 0
  photo: "",                        // optional, e.g. "us.jpg" (same folder)

  gateTitle: "Tomorrow's walk is officially ON 🚶‍♀️",
  gateSub: "But first, a few very serious (and slightly silly) questions…",
  gateButton: "Start the questionnaire 📝",

  /* Each question is ONE page. Types:
       choice  = pick one            multi   = pick many
       scale   = slider with labels  text    = type an answer
       runaway = silly yes/no (only use for jokes!)   shuffle = random dare spinner
     Optional: note (small grey text), reaction (one reply) or reactions (one per option). */
  questions: [
    { type: "choice", q: "Official confirmation: are you really coming on the walk tomorrow? 🚶‍♀️",
      options: ["Yes, I'm in 😄", "Yes, and I'm bringing snacks 🍟", "Can I back out? 😅"],
      reactions: ["Yesss. My shoes are already excited 👟", "A person of culture 🍟", "Too late, I already told my shoes 👟😂"] },

    { type: "multi", q: "What do you suggest we do on our walk tomorrow? 🗺️", note: "Pick as many as you like",
      options: ["Grab some food 🍔", "Ice cream 🍦", "Silly photos 📸", "Find a random dog 🐶", "Sit and talk ☕", "Get lost on purpose 🧭"],
      reaction: "Great taste. Writing it all down 📝" },

    { type: "choice", q: "Food emergency: what are we eating? 🍽️",
      options: ["Chips & chicken 🍗", "Pizza 🍕", "Ice cream only 🍦", "Surprise me 🎲"],
      reaction: "Excellent choice. I'll bring my appetite 😋" },

    { type: "scale", q: "How fast do you walk? 🐢🐇",
      labels: ["Snail 🐌", "Casual stroll 🚶", "Power walk 💨", "Olympic sprint 🏃‍♀️"],
      reactions: ["I'll walk slow too 🐌", "Perfect pace, we'll talk more 🚶", "I'll need to stretch tonight 💨", "I'll bring water. Lots of water 🥵"] },

    { type: "runaway", q: "Do you promise not to leave me behind on the walk? 🥺", yes: "Promise 🤞", no: "No 😈" },

    { type: "choice", q: "Be honest, how do you see me? 👀",
      options: ["A good friend 🤝", "Someone interesting 😊", "A funny guy 🤡", "Still deciding 🤔"],
      reactions: ["Friends are the best start 🤝", "Interesting?! I'll take it 😎", "Correct. Obviously 🤡", "Fair. I'll try to impress you 😄"] },

    { type: "text", q: "What's one thing you've noticed about me? (good or funny!) 😌", placeholder: "Be nice, I'm sensitive 🥹" },

    { type: "shuffle", q: "Time for your random walk dare 🎰", note: "Tap spin. The universe decides.",
      items: ["Tell a joke 🤡", "Compliment a stranger's shoes 👟", "Walk backwards for 10 steps 🔙", "Take a selfie with a tree 🌳", "Sing one line of any song 🎤", "Race me to the next corner 🏁"] },

    { type: "choice", q: "From how you know me so far, do you think you can give me a chance? 💗",
      note: "Any answer is okay. I'm still coming to the walk 😄",
      options: ["Yes, let's see where it goes 💗", "Maybe, let's get to know each other more 🙂", "I need a little more time 🤍"],
      reactions: ["You just made my whole week 🥹💗", "That sounds perfect. No rush 🙂", "Totally okay. Thank you for being honest 🤍"] },

    { type: "choice", q: "Last one: another day out after tomorrow? 🗓️",
      options: ["Yes, plan it! 🎉", "Let's see how tomorrow goes 😄", "Surprise me with a day 🎁", "Not sure yet 🤍"],
      reactions: ["I'll start planning 📋", "Fair. I'll do my best tomorrow 😄", "Challenge accepted 🎁", "No pressure at all 🤍"] }
  ],

  endTitle: "Thank you!",
  finalMessage: "Thank you for answering all of this and for giving me your time. Whatever your answers were, I respect them. See you on the walk tomorrow. I'll bring the good vibes, you bring the appetite 😄",
  signature: "— Lee 💚",

  // The softer option on the last screen (a kind, no-pressure message). Edit as you like.
  slowMessage: "Hi Lee 🤍 I enjoyed your questionnaire, thank you. I'd like to take a little time to think about my answers. See you on the walk tomorrow!"
};
/* ============ END OF EDIT AREA ============ */

const $ = s => document.querySelector(s);
const screens = [...document.querySelectorAll('.screen')];
const answers = [];
const total = CONFIG.questions.length + 2;   // gate + questions + finale
let cur = 0, qi = 0;

function go(n){
  screens[cur].classList.remove('active'); cur = n; screens[n].classList.add('active');
}
function bar(p){ $('#bar').style.width = p + '%'; }
function burst(x, y, n = 10, set = ['💚','✨','🍦','👟','🌳','💛']){
  for(let i = 0; i < n; i++){
    const s = document.createElement('span'); s.className = 'burst';
    s.textContent = set[Math.floor(Math.random() * set.length)];
    s.style.left = x + 'px'; s.style.top = y + 'px';
    const a = Math.random() * 6.28, d = 60 + Math.random() * 140;
    s.style.setProperty('--x', Math.cos(a) * d + 'px');
    s.style.setProperty('--y', Math.sin(a) * d + 'px');
    s.style.setProperty('--r', (Math.random() * 80 - 40) + 'deg');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1300);
  }
}
function confetti(n = 90){
  const cols = ['#ff6b6b','#ffc145','#2bb39a','#8fe3c8','#ffe29a'];
  for(let i = 0; i < n; i++){
    const d = document.createElement('i'); d.className = 'cf';
    d.style.cssText = `left:${Math.random()*100}vw;background:${cols[i % 5]};width:${6+Math.random()*7}px;height:${10+Math.random()*10}px;animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*.6}s`;
    document.body.appendChild(d); setTimeout(() => d.remove(), 5500);
  }
}
setInterval(() => {
  const f = document.createElement('div'); f.className = 'fl';
  f.textContent = ['👟','🍦','🌳','💚','✨','🍔','🌼','🐶'][Math.floor(Math.random() * 8)];
  f.style.left = Math.random() * 100 + 'vw';
  f.style.fontSize = (18 + Math.random() * 26) + 'px';
  f.style.animationDuration = (7 + Math.random() * 7) + 's';
  document.body.appendChild(f); setTimeout(() => f.remove(), 15000);
}, 650);
document.addEventListener('pointerdown', e => {
  if(!e.target.closest('button,input,a')) burst(e.clientX, e.clientY, 6);
});

/* page 1: gate */
$('#fromLine').textContent = `💌 From ${CONFIG.from}…`;
$('#gateTitle').textContent = CONFIG.gateTitle;
$('#gateSub').textContent = CONFIG.gateSub;
$('#startBtn').textContent = CONFIG.gateButton;
$('#startBtn').onclick = e => { burst(e.clientX, e.clientY, 16); confetti(40); go(1); renderQ(); };

/* pages 2+: questions */
function renderQ(){
  const box = $('#qbox'), q = CONFIG.questions[qi];
  if(!q){ go(2); finale(); return; }
  bar((qi + 1) / (total - 1) * 100);
  box.className = 'out';
  setTimeout(() => {
    box.className = 'fade';
    box.innerHTML = `<div class="tag">Page ${qi + 2} of ${total}</div><h2 style="margin-top:8px">${q.q}</h2>${q.note ? `<p class="hint">${q.note}</p>` : ''}<div id="qa"></div>`;
    ({choice: choiceQ, multi: multiQ, scale: scaleQ, text: textQ, runaway: runQ, shuffle: shuffleQ})[q.type](q, $('#qa'));
  }, 320);
}
function done(q, a, delay = 0){ answers.push([q.q, a]); qi++; setTimeout(renderQ, delay); }

function choiceQ(q, qa){
  qa.innerHTML = '<div class="opts"></div><div class="react"></div>';
  q.options.forEach((o, i) => {
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = o;
    b.onclick = e => {
      qa.querySelectorAll('.opt').forEach(x => x.disabled = true); b.classList.add('picked');
      qa.querySelector('.react').textContent = (q.reactions && q.reactions[i]) || q.reaction || 'Nice 💚';
      burst(e.clientX, e.clientY, 8); done(q, o, 1600);
    };
    qa.querySelector('.opts').appendChild(b);
  });
}
function multiQ(q, qa){
  qa.innerHTML = '<div class="chips"></div><div class="react"></div><button class="btn done">Done 👍</button>';
  q.options.forEach(o => {
    const c = document.createElement('button'); c.className = 'chip'; c.textContent = o;
    c.onclick = e => { c.classList.toggle('on'); if(c.classList.contains('on')) burst(e.clientX, e.clientY, 4, ['✨','💚']); };
    qa.querySelector('.chips').appendChild(c);
  });
  qa.querySelector('.done').onclick = e => {
    const picks = [...qa.querySelectorAll('.chip.on')].map(c => c.textContent);
    qa.querySelector('.react').textContent = q.reaction || 'Noted 📝';
    qa.querySelectorAll('button').forEach(b => b.disabled = true);
    burst(e.clientX, e.clientY, 10); done(q, picks.join(', ') || '(nothing, just walking 😂)', 1400);
  };
}
function scaleQ(q, qa){
  qa.innerHTML = '<div class="big" id="se">🙂</div><input type="range" min="0" max="100" value="0" aria-label="answer"><div class="lbl"></div><div class="react"></div><button class="btn">Next 💚</button>';
  const r = qa.querySelector('input'), l = qa.querySelector('.lbl'), L = q.labels; let idx = 0;
  const upd = () => { idx = Math.min(L.length - 1, Math.floor(+r.value / (100 / L.length))); l.textContent = L[idx]; $('#se').textContent = L[idx].split(' ').pop(); $('#se').style.transform = `scale(${1 + r.value / 120})`; };
  r.oninput = upd; upd();
  qa.querySelector('.btn').onclick = e => {
    qa.querySelector('.react').textContent = (q.reactions && q.reactions[idx]) || '';
    qa.querySelectorAll('button').forEach(b => b.disabled = true);
    burst(e.clientX, e.clientY, 10); done(q, L[idx], 1500);
  };
}
function textQ(q, qa){
  qa.innerHTML = `<input type="text" placeholder="${q.placeholder || ''}" aria-label="answer"><button class="btn">Next 💚</button>`;
  const i = qa.querySelector('input'); i.focus({preventScroll: true});
  const next = e => { burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 10); done(q, i.value.trim() || '(shy, said nothing 🙈)'); };
  qa.querySelector('.btn').onclick = next;
  i.onkeydown = e => { if(e.key === 'Enter') next(e); };
}
function runQ(q, qa){   // runaway button: ONLY for silly questions
  qa.innerHTML = `<div class="row" style="margin-top:22px"><button class="btn" id="yes">${q.yes}</button><button class="btn alt" id="no">${q.no}</button></div>`;
  const yes = $('#yes'), no = $('#no'); let t = 0;
  const lines = [q.no, 'Are you sure? 🥺', 'Think again 😭', 'Wrong button 😏', 'Just say yes 😤', 'Nice try 😂'];
  const dodge = e => {
    e.preventDefault(); t++;
    no.textContent = lines[Math.min(t, lines.length - 1)];
    no.style.transform = `translate(${(Math.random() * 180 - 90) | 0}px,${(Math.random() * 120 - 20) | 0}px) rotate(${(Math.random() * 30 - 15) | 0}deg)`;
    yes.style.transform = `scale(${1 + t * .12})`;
  };
  no.addEventListener('pointerenter', dodge);
  no.addEventListener('touchstart', dodge, {passive: false});
  no.addEventListener('click', dodge);
  yes.onclick = e => { confetti(40); burst(e.clientX, e.clientY, 14); done(q, 'Yes' + (t ? ` (after ${t} dodges 😂)` : ''), 800); };
}
function shuffleQ(q, qa){
  qa.innerHTML = '<div class="slot" id="slot">🎰</div><div class="row"><button class="btn" id="spin">Spin 🎰</button><button class="btn alt" id="nx" hidden>Accept the dare 💪</button></div>';
  const slot = $('#slot'), spin = $('#spin'), nx = $('#nx'), it = q.items; let result = '';
  spin.onclick = () => {
    spin.disabled = true; nx.hidden = true; let n = 0;
    const t = setInterval(() => {
      slot.textContent = it[Math.floor(Math.random() * it.length)];
      if(++n > 18){ clearInterval(t); result = it[Math.floor(Math.random() * it.length)]; slot.textContent = result; slot.classList.add('win'); confetti(40); spin.textContent = 'Spin again 🔁'; spin.disabled = false; nx.hidden = false; }
    }, 90);
    slot.classList.remove('win');
  };
  nx.onclick = e => { burst(e.clientX, e.clientY, 12); done(q, 'Dare: ' + result); };
}

/* last page */
function finale(){
  bar(100);
  $('#endTitle').textContent = CONFIG.endTitle;
  $('#finalMsg').textContent = CONFIG.finalMessage;
  $('#sig').textContent = CONFIG.signature;
  if(CONFIG.photo){ const p = $('#photo'); p.src = CONFIG.photo; p.hidden = false; }
  const lines = answers.map(a => `• ${a[0]}\n   ➜ ${a[1]}`).join('\n');
  const txt = `Hi ${CONFIG.from} 📝 ${CONFIG.name} here. I finished your questionnaire!\n\n${lines}\n\nSee you tomorrow 😊`;
  const wa = t => `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(t)}`;
  $('#send').href = wa(txt); $('#slow').href = wa(CONFIG.slowMessage);
  for(let i = 0; i < 4; i++) setTimeout(() => { confetti(70); burst(innerWidth * (.2 + Math.random() * .6), innerHeight * (.2 + Math.random() * .4), 12); }, i * 700);
}
$('#again').onclick = () => location.reload();
