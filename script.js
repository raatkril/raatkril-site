/* ==========================================================
   The Mitron Dispatch (v6) — Instagram Parody Edition
   ========================================================== */

const toastEl = document.getElementById('toast');
let toastT = null;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 2200);
}
async function copyText(str, msg) {
  try { await navigator.clipboard.writeText(str); } catch (_) {}
  toast(msg);
}

/* ---------- Mobile Menu ---------- */
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
menuBtn.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
navMenu.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Profile Buttons ---------- */
document.getElementById('copy-handle').addEventListener('click', () => {
  copyText('@iam_mutasim', 'Copied @iam_mutasim');
});
const followBtn = document.getElementById('follow-btn');
followBtn.addEventListener('click', () => {
  const following = followBtn.classList.toggle('following');
  followBtn.textContent = following ? 'Following' : 'Follow';
  toast(following ? 'Now following @iam_mutasim' : 'Unfollowed @iam_mutasim');
});

/* ---------- Instagram Post Feed (Mutasim liking Modi & BJP posts!) ---------- */
const igPosts = [
  {
    id: 'p1',
    user: 'narendramodi',
    loc: 'Global Summit • Aura Farming Edit',
    av: 'NM',
    avCls: 'p-saffron',
    verified: true,
    img: 'assets/post-aura-flight.jpg',
    alt: 'Dramatic golden sunset plane landing editorial scene',
    likes: 2418920,
    caption: 'Arriving for the summit. Thank you everyone for the unforgettable welcome.',
    mutCmt: 'Aura farming level 10,000 sir 🔥 pls check DM Day 412',
    extraCmt: { u: 'raatkril', t: 'bhai tu phir yahan comment kar raha hai??' },
    time: '3 hours ago'
  },
  {
    id: 'p2',
    user: 'melodi.edits',
    loc: 'Summit Selfie Archive',
    av: 'ME',
    avCls: 'p-saffron',
    verified: false,
    img: 'assets/post-melodi-toffee.jpg',
    alt: 'Golden wrapped toffees and sunglasses editorial shot',
    likes: 3104552,
    caption: 'Melody khaiye, khud jaan jaiye. Diplomacy peak pe hai.',
    mutCmt: 'Best crossover of the century 😭 ek packet yahan bhi sir',
    extraCmt: { u: 'umer.xd', t: 'Mutasim sent this reel to 4 groups at 2 AM' },
    time: '1 day ago'
  },
  {
    id: 'p3',
    user: 'bjp4india',
    loc: 'Morning Chai Edition',
    av: 'BJP',
    avCls: 'p-lotus',
    verified: true,
    img: 'assets/post-lotus-chai.jpg',
    alt: 'Steaming glass of chai beside a saffron lotus blossom',
    likes: 1892400,
    caption: 'Abki Baar 400 Paar energy. Good morning everyone.',
    mutCmt: 'East or West, Modi Ji Best. Admin role kab mil raha hai sir?',
    extraCmt: { u: 'faizan_09', t: 'morning chai + Mutasim liking this in 0.4s' },
    time: '2 days ago'
  },
  {
    id: 'p4',
    user: 'modiji.memes.2026',
    loc: 'Reaction Meme (Not Mutasim)',
    av: 'MM',
    avCls: 'p-meme',
    verified: false,
    img: 'assets/meme-white-shirt-cropped.jpg',
    alt: 'White shirt reaction meme image',
    likes: 48210,
    caption: 'POV: Friends telling @iam_mutasim to stop double-tapping every BJP reel at 2:30 AM. (Classic reaction meme image, not actually Mutasim.)',
    mutCmt: 'Ek Paani Do Phool, Modi Ji Beautiful. No regrets.',
    extraCmt: { u: 'bilal.xd', t: 'literally his exact energy' },
    time: '5 days ago'
  }
];

const postsWrap = document.getElementById('ig-posts-container');
igPosts.forEach((p) => {
  let liked = true; // Mutasim already liked every single one!
  let saved = false;
  const card = document.createElement('article');
  card.className = 'ig-post';
  card.innerHTML = `
    <div class="post-head">
      <div class="post-user">
        <div class="post-av ${p.avCls}">${p.av}</div>
        <div>
          <strong>${p.user}${p.verified ? '<span class="v-check">✓</span>' : ''}</strong>
          <small>${p.loc}</small>
        </div>
      </div>
      <span style="color:#666;font-weight:700;letter-spacing:1px">•••</span>
    </div>
    <div class="post-media" title="Double-tap to like">
      <img src="${p.img}" alt="${p.alt}" />
      <div class="heart-pop">
        <svg viewBox="0 0 24 24" width="84" height="84" fill="#fff"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      </div>
    </div>
    <div class="post-actions">
      <div class="act-left">
        <button type="button" class="icon-btn btn-like liked" aria-label="Like">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21s-7-4.5-9.5-8.5C.7 9.4 2.3 5 6.3 5c2.2 0 3.7 1.2 4.7 2.6C12 6.2 13.5 5 15.7 5c4 0 5.6 4.4 3.8 7.5C19 16.5 12 21 12 21z"/></svg>
        </button>
        <button type="button" class="icon-btn btn-cmt-focus" aria-label="Comment">
          <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 20.5l1.5-5A8.4 8.4 0 1 1 21 11.5z"/></svg>
        </button>
        <button type="button" class="icon-btn btn-share" aria-label="Share">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </button>
      </div>
      <button type="button" class="icon-btn btn-save" aria-label="Save">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
      </button>
    </div>
    <div class="post-body">
      <div class="liked-by">
        <img src="assets/mutassim-now-cropped.jpg" alt="iam_mutasim avatar" />
        <span>Liked by <strong>iam_mutasim</strong> and <strong class="like-num">${p.likes.toLocaleString()}</strong> others</span>
      </div>
      <div class="post-caption"><strong>${p.user}</strong>${p.caption}</div>
      <div class="post-cmt mut-cmt"><strong>iam_mutasim</strong>${p.mutCmt}</div>
      <div class="post-cmt extra-cmts"><strong>${p.extraCmt.u}</strong>${p.extraCmt.t}</div>
      <div class="post-time">${p.time}</div>
    </div>
    <form class="post-add-cmt">
      <input type="text" maxlength="110" placeholder="Add a comment..." />
      <button type="submit">Post</button>
    </form>
  `;

  const likeBtn = card.querySelector('.btn-like');
  const likeNum = card.querySelector('.like-num');
  const media = card.querySelector('.post-media');
  const pop = card.querySelector('.heart-pop');
  const saveBtn = card.querySelector('.btn-save');
  const form = card.querySelector('.post-add-cmt');
  const input = form.querySelector('input');

  function toggleLike(forceOn) {
    liked = typeof forceOn === 'boolean' ? forceOn : !liked;
    likeBtn.classList.toggle('liked', liked);
    likeNum.textContent = (p.likes + (liked ? 0 : -1)).toLocaleString();
  }
  likeBtn.addEventListener('click', () => toggleLike());
  media.addEventListener('dblclick', () => {
    toggleLike(true);
    pop.classList.add('show');
    setTimeout(() => pop.classList.remove('show'), 650);
  });
  saveBtn.addEventListener('click', () => {
    saved = !saved;
    saveBtn.classList.toggle('saved', saved);
    toast(saved ? 'Saved to collection' : 'Removed from saved');
  });
  card.querySelector('.btn-share').addEventListener('click', () => {
    copyText(`Caught @iam_mutasim liking @${p.user}'s post again: "${p.mutCmt}"`, 'Copied link to roast @iam_mutasim');
  });
  card.querySelector('.btn-cmt-focus').addEventListener('click', () => input.focus());
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const txt = input.value.trim();
    if (!txt) return;
    const row = document.createElement('div');
    row.className = 'post-cmt';
    row.innerHTML = '<strong>you</strong>';
    row.appendChild(document.createTextNode(txt));
    card.querySelector('.post-body').insertBefore(row, card.querySelector('.post-time'));
    input.value = '';
    toast('Comment posted');
  });

  postsWrap.appendChild(card);
});

/* ---------- Authentic Instagram DM Threads ---------- */
const dmThreads = {
  modi: {
    name: 'narendramodi',
    sub: 'Official account • 412-day streak • 0 replies',
    av: 'NM',
    avCls: 'av-saffron',
    verified: true,
    items: [
      { sep: 'MAR 14, 2:11 AM' },
      { out: true, text: 'Assalamualaikum sir huge fan from day 1' },
      { sep: 'APR 2, 11:48 PM' },
      { out: true, text: 'Sir BJP ka official sticker kaha se milega?' },
      { sep: 'JUL 8, 1:09 AM' },
      { out: true, text: 'Sir Melody toffee edit was peak cinema honestly' },
      { sep: 'AUG 15, 7:01 AM' },
      { out: true, text: 'Vande Mataram sir!! 🇮🇳' },
      { sep: 'OCT 11, 3:14 AM' },
      { out: true, img: 'assets/meme-white-shirt-cropped.jpg', alt: 'White shirt reaction meme' },
      { out: true, text: 'Me waiting for your reply sir' },
      { sep: 'DEC 24, 11:58 PM' },
      { out: true, text: 'Sir Ek Paani Do Phool, Modi Ji Beautiful. Ek ❤️ hi de do pls', seen: 'Sent 2h ago' },
      { note: 'No replies received yet (Day 412)' }
    ]
  },
  bjp: {
    name: 'bjp4india',
    sub: 'Official account • Also ignoring Mutasim',
    av: 'BJP',
    avCls: 'av-lotus',
    verified: true,
    items: [
      { sep: 'JUN 4, 8:20 PM' },
      { out: true, text: 'Abki baar 400 paar energy 💪💪' },
      { sep: 'SEP 17, 12:04 AM' },
      { out: true, text: 'Sir group chat mein admin position chahiye ho to batana' },
      { sep: 'NOV 3, 2:44 AM' },
      { out: true, text: 'Main aura farming reels free mein edit kar dunga sir' },
      { sep: 'DEC 18, 9:15 PM' },
      { out: true, text: 'East or West, Modi Ji Best. Raatkril ko samjhao koi pls.', seen: 'Sent 1d ago' },
      { note: 'No replies received yet' }
    ]
  },
  boys: {
    name: 'Midnight Chai Boys',
    sub: 'Raatkril, Faizan, Umer, Amaan, Bilal',
    av: '',
    avCls: 'av-boys',
    avImg: 'assets/mutassim-now-cropped.jpg',
    verified: false,
    items: [
      { sep: 'TODAY, 2:12 AM' },
      { out: false, who: 'raatkril', text: 'bhai @iam_mutasim phir se @narendramodi ke comments mein online hai 💀' },
      { out: false, who: 'umer.xd', text: 'Mutasim bro it is 2 AM please go to sleep' },
      { out: true, text: 'Aaj ka summit walk edit dekha?? Aura farming peak.' },
      { out: false, who: 'faizan_09', text: 'bro texted @narendramodi 342 times like he’s his best friend' },
      { out: true, img: 'assets/meme-white-shirt-cropped.jpg', alt: 'White shirt reaction meme' },
      { out: false, who: 'bilal.xd', text: 'NOT THE WHITE SHIRT MEME AGAIN 😭' },
      { out: true, text: 'Ek Paani Do Phool, Modi Ji Beautiful. Vande Mataram. GN.', seen: 'Seen by everyone' }
    ]
  }
};

const dmBox = document.getElementById('dm-messages');
let activeDm = 'modi';

function renderDm(key) {
  activeDm = key;
  const th = dmThreads[key];
  document.getElementById('dm-h-name').textContent = th.name;
  document.getElementById('dm-h-sub').textContent = th.sub;
  document.getElementById('dm-h-verify').style.display = th.verified ? 'inline-grid' : 'none';
  const hAv = document.getElementById('dm-h-av');
  hAv.className = `dm-av dm-av-sm ${th.avCls}`;
  hAv.innerHTML = th.avImg ? `<img src="${th.avImg}" alt="${th.name}" />` : th.av;

  dmBox.innerHTML = '';
  th.items.forEach((it) => {
    if (it.sep) {
      const s = document.createElement('div');
      s.className = 'dm-time-sep';
      s.textContent = it.sep;
      dmBox.appendChild(s);
    } else if (it.note) {
      const n = document.createElement('div');
      n.className = 'dm-no-reply';
      n.textContent = it.note;
      dmBox.appendChild(n);
    } else {
      const row = document.createElement('div');
      row.className = `ig-msg-row ${it.out ? 'out' : 'in'}`;
      if (!it.out && it.who) {
        const w = document.createElement('span');
        w.className = 'ig-sender-lbl';
        w.textContent = it.who;
        row.appendChild(w);
      }
      if (it.img) {
        const b = document.createElement('div');
        b.className = 'ig-bubble-img';
        b.innerHTML = `<img src="${it.img}" alt="${it.alt}" />`;
        row.appendChild(b);
      } else {
        const b = document.createElement('div');
        b.className = `ig-bubble ${it.out ? 'out' : 'in'}`;
        b.textContent = it.text;
        row.appendChild(b);
      }
      if (it.seen) {
        const sn = document.createElement('span');
        sn.className = 'dm-seen';
        sn.textContent = it.seen;
        row.appendChild(sn);
      }
      dmBox.appendChild(row);
    }
  });
  dmBox.scrollTop = dmBox.scrollHeight;
}
renderDm('modi');

document.querySelectorAll('.dm-thread').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.dm-thread').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    renderDm(btn.dataset.thread);
  });
});

const dmIdeas = [
  'Sir chai pe kab bula rahe ho? Ready hoon.',
  'Sir aaj maine 20 min straight aura farming reel dekhi.',
  'East or West, Modi Ji Best sir!!',
  'Ek Paani Do Phool, Modi Ji Beautiful sir ❤️',
  'Sir reply kardo Raatkril has raha hai mujhpe.'
];
document.getElementById('dm-random-btn').addEventListener('click', () => {
  document.getElementById('dm-input').value = dmIdeas[Math.floor(Math.random() * dmIdeas.length)];
});
document.getElementById('dm-meme-btn').addEventListener('click', () => {
  const th = dmThreads[activeDm];
  const noteIdx = th.items.findIndex((x) => x.note);
  const memeMsg = { out: true, img: 'assets/meme-white-shirt-cropped.jpg', alt: 'White shirt reaction meme', seen: 'Sent just now' };
  if (noteIdx >= 0) th.items.splice(noteIdx, 0, memeMsg);
  else th.items.push(memeMsg);
  renderDm(activeDm);
  toast('Sent white-shirt meme image');
});
document.getElementById('dm-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const inp = document.getElementById('dm-input');
  const txt = inp.value.trim();
  if (!txt) return;
  const th = dmThreads[activeDm];
  const noteIdx = th.items.findIndex((x) => x.note);
  const newMsg = { out: true, text: txt, seen: 'Sent just now' };
  if (noteIdx >= 0) th.items.splice(noteIdx, 0, newMsg);
  else th.items.push(newMsg);
  inp.value = '';
  renderDm(activeDm);
  toast(activeDm === 'boys' ? 'Sent to group chat' : 'Sent — still waiting for a reply');
});

/* ---------- White Shirt Meme Caption Cycler ---------- */
const wsCaptions = [
  ['WHEN MODI JI DROPS A 12-SEC', 'SUMMIT WALK REEL WITH PHONK AUDIO'],
  ['ME ON DAY 412 WAITING FOR', '@NARENDRAMODI TO OPEN MY DM'],
  ['WHEN SOMEONE SAYS', '“BRO STOP LIKING EVERY BJP REEL”'],
  ['MELODI EDIT DROPS', 'AT 2:30 AM DURING EXAM WEEK'],
  ['WHEN RAATKRIL ASKS WHY I', 'TEXTED “VANDE MATARAM” FOR GN'],
  ['EK PAANI DO PHOOL', 'MODI JI BEAUTIFUL']
];
let wsIdx = 0;
document.getElementById('ws-next').addEventListener('click', () => {
  wsIdx = (wsIdx + 1) % wsCaptions.length;
  document.getElementById('ws-top').textContent = wsCaptions[wsIdx][0];
  document.getElementById('ws-bot').textContent = wsCaptions[wsIdx][1];
  document.getElementById('ws-idx').textContent = wsIdx + 1;
});
document.getElementById('ws-copy').addEventListener('click', () => {
  copyText(`${wsCaptions[wsIdx][0]} — ${wsCaptions[wsIdx][1]}`, 'Meme caption copied');
});

/* ---------- Trending 2025–2026 Taglines Grid ---------- */
const taglineList = [
  ['East or West, Modi Ji Best', 'Classic'],
  ['Ek Paani Do Phool, Modi Ji Beautiful', 'Meme Audio'],
  ['Abki Baar 400 Paar', 'BJP Classic'],
  ['Modi Hai To Mumkin Hai', 'Campaign'],
  ['Melody Khaiye, Khud Jaan Jaiye', 'Melodi Trend'],
  ['Aura Farming Level: Global Summit', '2026 Trend'],
  ['Mitron, Aaj Raat 8 Baje', '8 PM'],
  ['Vande Mataram', 'Anthem Vibe'],
  ['Aap Chronology Samajhiye', 'Meme'],
  ['Waah Modiji Waah', 'Reaction'],
  ['Hypocrisy Ki Bhi Seema Hoti Hai', 'Reaction'],
  ['Main Akela Hi Chala Tha', 'Reel Edit'],
  ['ModiPaglu Certified', '2025–26'],
  ['Vishwaguru Energy', 'Geopolitics']
];
const tlGrid = document.getElementById('tagline-grid');
taglineList.forEach(([txt, label]) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'tl-chip';
  b.innerHTML = `“${txt}”<span>${label}</span>`;
  b.addEventListener('click', () => copyText(txt, `Copied: ${txt}`));
  tlGrid.appendChild(b);
});

/* ---------- Local Comments Wall ---------- */
const WALL_KEY = 'mitron_ig_wall_v6';
const defaultWall = [
  { u: 'raatkril', t: '342 unanswered DMs is actually crazy dedication respect bro' },
  { u: 'umer.xd', t: 'he literally put @narendramodi reel audio on my car aux' },
  { u: 'faizan_09', t: 'if @narendramodi ever replies we are throwing a party' },
  { u: 'amaan.k', t: 'East or West Modi Ji Best, cutting chai ready hai' }
];
let wall = defaultWall;
try {
  const s = localStorage.getItem(WALL_KEY);
  if (s) wall = JSON.parse(s);
} catch (_) {}

const wallList = document.getElementById('wall-list');
function renderWall() {
  wallList.innerHTML = '';
  wall.forEach((c) => {
    const row = document.createElement('div');
    row.className = 'w-row';
    const left = document.createElement('div');
    const st = document.createElement('strong');
    st.textContent = c.u;
    left.appendChild(st);
    left.appendChild(document.createTextNode(c.t));
    const right = document.createElement('span');
    right.textContent = 'Just now';
    row.appendChild(left);
    row.appendChild(right);
    wallList.appendChild(row);
  });
}
renderWall();

document.getElementById('wall-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('w-name').value.trim();
  const t = document.getElementById('w-text').value.trim();
  if (!u || !t) return;
  wall.unshift({ u, t });
  try { localStorage.setItem(WALL_KEY, JSON.stringify(wall.slice(0, 20))); } catch (_) {}
  e.target.reset();
  renderWall();
  toast('Comment posted');
});

/* ---------- Fullscreen Instagram Story Viewer ---------- */
const stories = [
  { img: 'assets/post-lotus-chai.jpg', time: '2h', cap: 'Good morning BJP family & chai lovers. Day 412 waiting for @narendramodi reply.' },
  { img: 'assets/post-aura-flight.jpg', time: '5h', cap: 'Summit landing aura farming 🔥 Raatkril & Umer could never understand.' },
  { img: 'assets/post-melodi-toffee.jpg', time: '9h', cap: 'Melody khaiye, khud jaan jaiye. Still my favorite crossover of the year.' },
  { img: 'assets/meme-white-shirt-cropped.jpg', time: '1d', cap: 'Reaction meme (not me) — exact energy when Faizan tells me to close Instagram at 2 AM.' }
];
const storyModal = document.getElementById('story-modal');
const storyBars = document.getElementById('story-bars');
const storyImg = document.getElementById('story-img');
const storyCap = document.getElementById('story-caption');
const storyTime = document.getElementById('story-time');
const storyHeart = document.getElementById('story-like-btn');
let sIdx = 0;
let sTimer = null;

function renderStory() {
  const st = stories[sIdx];
  storyImg.src = st.img;
  storyCap.textContent = st.cap;
  storyTime.textContent = st.time;
  storyHeart.classList.remove('liked');
  storyHeart.textContent = '♡';
  storyBars.innerHTML = stories
    .map((_, i) => `<div class="story-bar ${i < sIdx ? 'done' : ''}"><span></span></div>`)
    .join('');
  const activeBar = storyBars.children[sIdx]?.querySelector('span');
  if (activeBar) {
    activeBar.style.transition = 'none';
    activeBar.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      activeBar.style.transition = 'width 4.5s linear';
      activeBar.style.width = '100%';
    }));
  }
  clearTimeout(sTimer);
  sTimer = setTimeout(() => {
    if (sIdx < stories.length - 1) { sIdx += 1; renderStory(); }
    else closeStory();
  }, 4600);
}
function openStory(idx) {
  sIdx = idx;
  storyModal.classList.add('show');
  renderStory();
}
function closeStory() {
  clearTimeout(sTimer);
  storyModal.classList.remove('show');
}
document.querySelectorAll('.story-trigger').forEach((el) => {
  el.addEventListener('click', () => openStory(Number(el.dataset.story || 0)));
});
document.getElementById('story-close').addEventListener('click', closeStory);
document.getElementById('story-prev').addEventListener('click', () => { if (sIdx > 0) { sIdx -= 1; renderStory(); } });
document.getElementById('story-next').addEventListener('click', () => { if (sIdx < stories.length - 1) { sIdx += 1; renderStory(); } else closeStory(); });
storyModal.addEventListener('click', (e) => { if (e.target === storyModal) closeStory(); });
storyHeart.addEventListener('click', () => {
  const liked = storyHeart.classList.toggle('liked');
  storyHeart.textContent = liked ? '♥' : '♡';
});

/* ---------- Mutasim's Official Excuses Accordion ---------- */
document.querySelectorAll('.exc-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
  });
});

/* ---------- IG Story Poll ---------- */
const IG_POLL_KEY = 'mitron_ig_poll_v6';
const igPollData = [
  { label: 'Yes, before Day 500', votes: 11 },
  { label: 'Day 1,000 maybe', votes: 49 },
  { label: 'Zero chance (sorry bro)', votes: 124 }
];
let igVote = null;
try {
  const saved = localStorage.getItem(IG_POLL_KEY);
  if (saved !== null) igVote = Number(saved);
} catch (_) {}

function renderIgPoll() {
  const wrap = document.getElementById('ig-poll-opts');
  if (!wrap) return;
  const counts = igPollData.map((o, i) => o.votes + (igVote === i ? 1 : 0));
  const total = counts.reduce((a, b) => a + b, 0);
  wrap.innerHTML = '';
  igPollData.forEach((o, i) => {
    const pct = Math.round((counts[i] / total) * 100);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ip-btn ${igVote === i ? 'picked' : ''}`;
    b.innerHTML = `<span class="ip-fill" style="width:${igVote !== null ? pct : 0}%"></span><span class="ip-lbl">${o.label}</span><span class="ip-pct">${igVote !== null ? pct + '%' : ''}</span>`;
    b.addEventListener('click', () => {
      igVote = i;
      try { localStorage.setItem(IG_POLL_KEY, String(i)); } catch (_) {}
      renderIgPoll();
      toast('Vote saved');
    });
    wrap.appendChild(b);
  });
  document.getElementById('ig-poll-foot').textContent = `${total} votes • ${igVote !== null ? 'Voted: ' + igPollData[igVote].label : 'Tap to vote'}`;
}
renderIgPoll();

/* ---------- Saved Audio Player (10 Desktop Clips) ---------- */
const audioClips = [
  { title: 'Is Sajjan Ko Kya Takleef Hai Bhai?', sub: 'Original audio • Used when Raatkril complains', src: 'assets/audio/is-sajjan-ko-kya-takleef-hai-bhai.mp3' },
  { title: 'Waah Modiji Waah', sub: 'Classic reaction • @iam_mutasim favorite', src: 'assets/audio/wah-modiji-wah.mp3' },
  { title: 'Modi Ji Wah', sub: 'Extended wah edit • Sent to group chat', src: 'assets/audio/modi-ji-wah.mp3' },
  { title: 'Sab Changa Si', sub: 'Used whenever WiFi drops for 3 mins', src: 'assets/audio/modi-sab-changasi.mp3' },
  { title: 'Rona Band Kijiye', sub: 'Reply to Umer after losing a debate', src: 'assets/audio/modi-ji-rona-band-kijiye.mp3' },
  { title: 'Oh My God', sub: 'When @narendramodi drops a new reel', src: 'assets/audio/modis-oh-my-god.mp3' },
  { title: 'Lavanena Bhojyam', sub: 'Viral speech tongue-twister clip', src: 'assets/audio/modi-ji-bhojyam.mp3' },
  { title: 'Modi Modi Modi (Kids Chant)', sub: 'Played on Umer’s car aux at 1 AM', src: 'assets/audio/modi-modi-modi-modi-kids.mp3' },
  { title: 'Udta Hi Firu (ft. Modi)', sub: 'Plane landing aura farming edit audio', src: 'assets/audio/udta-hi-firu-ft-modi.mp3' },
  { title: 'The Angriest Scammer', sub: 'Bonus clip from Desktop folder', src: 'assets/audio/angriest-scammer.mp3' }
];

const sharedAudio = new Audio();
let activeAudioSrc = null;
let activeAudioCard = null;
const audioGrid = document.getElementById('audio-grid');
const audioCards = [];

function resetAudioUI() {
  audioCards.forEach((c) => {
    c.classList.remove('playing');
    c.querySelector('.audio-state').textContent = 'Play';
    c.querySelector('.audio-prog span').style.width = '0%';
  });
}

function playClip(src, title, cardEl) {
  if (activeAudioSrc === src && !sharedAudio.paused) {
    sharedAudio.pause();
    sharedAudio.currentTime = 0;
    activeAudioSrc = null;
    activeAudioCard = null;
    resetAudioUI();
    return;
  }
  sharedAudio.pause();
  sharedAudio.src = src;
  sharedAudio.currentTime = 0;
  resetAudioUI();
  activeAudioSrc = src;
  activeAudioCard = cardEl || audioCards.find((c) => c.dataset.src === src) || null;
  if (activeAudioCard) {
    activeAudioCard.classList.add('playing');
    activeAudioCard.querySelector('.audio-state').textContent = 'Playing';
  }
  sharedAudio.play().then(() => {
    toast(`Playing: ${title}`);
  }).catch(() => {
    toast(`Tap Play again to allow audio: ${title}`);
  });
}

if (audioGrid) {
  audioClips.forEach((clip) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'audio-card';
    btn.dataset.src = clip.src;
    btn.innerHTML = `
      <div class="audio-art">
        <span class="play-icon">▶</span>
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
      </div>
      <div class="audio-meta">
        <strong>${clip.title}</strong>
        <small>${clip.sub}</small>
      </div>
      <span class="audio-state">Play</span>
      <div class="audio-prog"><span></span></div>
    `;
    btn.addEventListener('click', () => playClip(clip.src, clip.title, btn));
    audioGrid.appendChild(btn);
    audioCards.push(btn);
  });
}

sharedAudio.addEventListener('timeupdate', () => {
  if (!activeAudioCard || !sharedAudio.duration) return;
  const pct = Math.min(100, (sharedAudio.currentTime / sharedAudio.duration) * 100);
  activeAudioCard.querySelector('.audio-prog span').style.width = `${pct}%`;
});
sharedAudio.addEventListener('ended', () => {
  activeAudioSrc = null;
  activeAudioCard = null;
  resetAudioUI();
});

document.getElementById('audio-stop-btn')?.addEventListener('click', () => {
  sharedAudio.pause();
  sharedAudio.currentTime = 0;
  activeAudioSrc = null;
  activeAudioCard = null;
  resetAudioUI();
  toast('Audio stopped');
});

document.getElementById('audio-random-btn')?.addEventListener('click', () => {
  const idx = Math.floor(Math.random() * audioClips.length);
  const clip = audioClips[idx];
  playClip(clip.src, clip.title, audioCards[idx]);
});

document.querySelectorAll('.reel-play').forEach((reel) => {
  reel.addEventListener('click', () => {
    playClip(reel.dataset.src, reel.dataset.title, null);
  });
});

/* ---------- Quick Mutasim Quiz ---------- */
const qzData = [
  { q: 'How many days has @iam_mutasim been waiting for a reply from @narendramodi?', opts: ['12 days', '412 days', '2 days'], ans: 1 },
  { q: 'What does Mutasim play when he hijacks Umer’s car aux at 1 AM?', opts: ['Lo-fi beats', 'Modi Modi (Kids) & Waah Modiji Waah', 'Rain sounds'], ans: 1 },
  { q: 'What does he send Raatkril instead of typing a paragraph?', opts: ['White-shirt reaction meme', 'A PDF invoice', 'Voice call'], ans: 0 },
  { q: 'Why does Mutasim enter the movie hall 15 minutes early?', opts: ['To sweep the floor', 'For the anthem while Faizan buys popcorn', 'Wrong screen'], ans: 1 }
];
let qzIdx = 0;
let qzPts = 0;
let qzLocked = false;

function renderQz() {
  const main = document.getElementById('qz-main');
  const done = document.getElementById('qz-done');
  if (!main || !done) return;
  if (qzIdx >= qzData.length) {
    main.classList.add('hidden');
    done.classList.remove('hidden');
    document.getElementById('qz-title').textContent = `You scored ${qzPts} / ${qzData.length}!`;
    document.getElementById('qz-desc').textContent = qzPts === qzData.length
      ? 'Certified Midnight Chai Boys insider. You clearly suffer through Mutasim’s reels daily.'
      : qzPts >= 2
        ? 'Solid knowledge. Spend one more evening with Raatkril and Umer to hit 4/4.'
        : 'You definitely muted the group chat. Respectable decision.';
    return;
  }
  main.classList.remove('hidden');
  done.classList.add('hidden');
  qzLocked = false;
  const item = qzData[qzIdx];
  document.getElementById('qz-step').textContent = `Question ${qzIdx + 1} of ${qzData.length}`;
  document.getElementById('qz-score-live').textContent = `Score: ${qzPts}`;
  document.getElementById('qz-q').textContent = item.q;
  const optsEl = document.getElementById('qz-opts');
  optsEl.innerHTML = '';
  item.opts.forEach((txt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'qz-opt';
    b.textContent = txt;
    b.addEventListener('click', () => {
      if (qzLocked) return;
      qzLocked = true;
      if (i === item.ans) {
        qzPts += 1;
        b.classList.add('correct');
      } else {
        b.classList.add('wrong');
        optsEl.children[item.ans].classList.add('correct');
      }
      setTimeout(() => { qzIdx += 1; renderQz(); }, 750);
    });
    optsEl.appendChild(b);
  });
}
document.getElementById('qz-retry')?.addEventListener('click', () => { qzIdx = 0; qzPts = 0; renderQz(); });
renderQz();
