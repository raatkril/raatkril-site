/* ============================================================
   The Mitron Dispatch — Mutasim (@iam_mutasim)
   ============================================================ */

const toastEl = document.getElementById('toast');
let toastT = null;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 2200);
}
async function copyStr(s, msg) {
  try { await navigator.clipboard.writeText(s); } catch (_) {}
  toast(msg);
}

/* ---------- Alert Dismiss ---------- */
document.getElementById('alert-close')?.addEventListener('click', () => {
  document.getElementById('alert-strip')?.classList.add('hidden');
});

/* ---------- 9 Clickable Official BJP Leader Accounts ---------- */
const accounts = [
  { handle: 'narendramodi', name: 'Narendra Modi', pfp: 'assets/pfp-modi.jpg', stats: '1,735 posts • 107M followers • 0 following', bio: 'Prime Minister of India 🇮🇳', badge: '0.4s like', actText: 'Turns on notifications for every reel, speech, and summit clip.', nums: ['312 Liked', '342 DMs', '0 Replies'], dmKey: 'modi' },
  { handle: 'amitshahofficial', name: 'Amit Shah', pfp: 'assets/pfp-amitshah.jpg', stats: '1,941 posts • 33.9M followers • 27 following', bio: 'Union Home Minister, Government of India | MP, Gandhinagar Lok Sabha', badge: 'Chronology', actText: 'Sends chronology memes and asks him to explain unread messages.', nums: ['214 Liked', '19 DMs', '0 Replies'], dmKey: 'amit' },
  { handle: 'myogi_adityanath', name: 'Shri Yogi Adityanath', pfp: 'assets/pfp-yogi.jpg', stats: '3,966 posts • 18.5M followers • 13 following', bio: 'Official Instagram Account of Chief Minister of Uttar Pradesh.', badge: 'Renamed GC', actText: 'Begged him to officially rename the group chat to Seen Zone Nagar.', nums: ['190 Liked', '12 DMs', '0 Replies'], dmKey: 'yogi' },
  { handle: 'bjp4india', name: 'BJP - Bharatiya Janata Party', pfp: 'assets/pfp-bjp.jpg', stats: '23.6K posts • 10.2M followers • 4 following', bio: 'Building #ViksitBharat by 2047.', badge: 'Bell ON', actText: 'Likes every carousel before his friends wake up.', nums: ['489 Liked', '27 DMs', '0 Replies'], dmKey: 'bjp' },
  { handle: 'gadkari.nitin', name: 'Nitin Gadkari', pfp: 'assets/pfp-gadkari.jpg', stats: '13.1K posts • 6.5M followers • 6 following', bio: 'Minister of Road Transport & Highways, Government of India.', badge: 'Highway', actText: 'Demanded an 8-lane expressway straight out of Islamabad snow.', nums: ['102 Liked', '8 DMs', '0 Replies'], dmKey: 'gadkari' },
  { handle: 'drs.jaishankar', name: 'S. Jaishankar', pfp: 'assets/pfp-jaishankar.jpg', stats: '3,958 posts • 4.1M followers • 30 following', bio: 'External Affairs Minister of India and MP (Rajya Sabha).', badge: 'Diplomacy', actText: 'Requested diplomatic extraction from heavy snow.', nums: ['167 Liked', '11 DMs', '0 Replies'], dmKey: 'jaishankar' },
  { handle: 'himantabiswasarma', name: 'Himanta Biswa Sarma', pfp: 'assets/pfp-himanta.jpg', stats: '654 posts • 3M followers • 7 following', bio: 'Chief Minister of Assam.', badge: '2026 Wrap', actText: 'Sent him his own 2026 Unanswered DM Wrapped.', nums: ['74 Liked', '4 DMs', '0 Replies'], dmKey: 'modi' },
  { handle: 'rajnathsinghbjp', name: 'Rajnath Singh', pfp: 'assets/pfp-rajnath.jpg', stats: '736 posts • 2.8M followers • 55 following', bio: 'Raksha Mantri, Govt. of India.', badge: 'Kadi Ninda', actText: 'Waiting for him to condemn @raatkril’s complaints.', nums: ['63 Liked', '3 DMs', '0 Replies'], dmKey: 'bjp' },
  { handle: 'officialrekhagupta', name: 'Rekha Gupta', pfp: 'assets/pfp-rekha.jpg', stats: '6,374 posts • 1.6M followers • 149 following', bio: 'Chief Minister of Delhi.', badge: 'Followed', actText: 'Double-taps every morning post before 7 AM.', nums: ['51 Liked', '2 DMs', '0 Replies'], dmKey: 'bjp' }
];

const accGrid = document.getElementById('acc-grid');
const lModal = document.getElementById('leader-modal');
let modalDmKey = 'modi';

accounts.forEach((a) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'acc-card';
  b.innerHTML = `<img src="${a.pfp}" alt="${a.handle}" /><div class="acc-info"><div class="ig-u-row"><strong>${a.handle}</strong><span class="v-badge">✓</span></div><small>${a.name}</small><span class="acc-stats">${a.stats.split(' • ').slice(0,2).join(' • ')}</span></div><span class="acc-status">${a.badge}</span>`;
  b.addEventListener('click', () => {
    document.getElementById('lm-pfp').src = a.pfp;
    document.getElementById('lm-pfp').alt = a.name;
    document.getElementById('lm-handle').textContent = a.handle;
    document.getElementById('lm-name').textContent = a.name;
    document.getElementById('lm-stats').textContent = a.stats;
    document.getElementById('lm-bio').textContent = a.bio;
    document.getElementById('lm-act-text').textContent = a.actText;
    document.getElementById('lm-act-nums').innerHTML = a.nums.map((n) => `<span>${n}</span>`).join('');
    document.getElementById('lm-ig-link').href = `https://www.instagram.com/${a.handle}/`;
    modalDmKey = a.dmKey;
    lModal.classList.add('show');
  });
  accGrid.appendChild(b);
});
document.getElementById('lm-close').addEventListener('click', () => lModal.classList.remove('show'));
lModal.addEventListener('click', (e) => { if (e.target === lModal) lModal.classList.remove('show'); });
document.getElementById('lm-dm-btn').addEventListener('click', () => {
  lModal.classList.remove('show');
  renderChat(modalDmKey);
  document.getElementById('dms').scrollIntoView({ behavior: 'smooth' });
});

/* ---------- Laser Eyes Studio ---------- */
const lzFrame = document.getElementById('laser-frame');
const lzToggle = document.getElementById('lz-toggle');
const lzBw = document.getElementById('lz-bw');
const lzCaps = [
  '“When @narendramodi drops a summit reel at 2 AM”',
  '“When Faiez says there is no snow in Islamabad”',
  '“When someone plays the wrong song on Umer’s aux”',
  '“Day 412 waiting for one ❤️ from @amitshahofficial”'
];
let lzIdx = 0;
lzToggle.addEventListener('click', () => {
  const on = lzFrame.classList.toggle('is-on');
  lzToggle.textContent = on ? 'Turn OFF' : 'Turn ON';
});
lzBw.addEventListener('click', () => {
  const bw = lzFrame.classList.toggle('is-bw');
  lzBw.textContent = bw ? 'Color Mode' : 'B&W Sigma Filter';
});
document.getElementById('lz-cap-next').addEventListener('click', () => {
  lzIdx = (lzIdx + 1) % lzCaps.length;
  document.getElementById('lz-cap').textContent = lzCaps[lzIdx];
});

/* ---------- Instagram Posts Feed (Funny Chai Replacement + More Leaders!) ---------- */
const postsData = [
  { user: 'narendramodi', av: 'assets/pfp-modi.jpg', sub: '107M followers', v: true, img: 'assets/post-aura-flight.jpg', cover: true, likes: 2841920, cap: 'Thank you everyone for the warmth and energy upon arrival.', c1: { u: 'iam_mutasim', t: 'Sir Islamabad mein snow gir rahi hai rescue team bhej do pls 😭' }, c2: { u: 'raatkril', t: 'bhai tu mere message ka reply kab dega??' }, time: '3 hours ago' },
  { user: 'bjp4india', av: 'assets/pfp-bjp.jpg', sub: '10.2M followers', v: true, img: 'assets/meme-sabka-vote.jpg', cover: false, likes: 1192400, cap: 'Ek hi jawab. No further questions.', c1: { u: 'iam_mutasim', t: 'East or West, Modi Ji Best. Admin role khaali ho to batana sir.' }, c2: { u: 'faiez', t: 'liked in 0.4 seconds flat' }, time: '1 day ago' },
  { user: 'bjp4mp', av: 'assets/pfp-bjp.jpg', sub: '18K likes', v: true, img: 'assets/meme-emergency-rare.jpg', cover: false, likes: 18422, cap: 'A rare glimpse from the archives....', c1: { u: 'iam_mutasim', t: 'Peak aura bhai. Umer ko bhi bhej diya.' }, c2: { u: 'umer.xd', t: 'bro saved this in 3 folders' }, time: '2 days ago' },
  { user: 'modimemes.daily', av: 'assets/meme-good-morning.jpg', sub: 'Trending reel', v: false, img: 'assets/meme-melodi-pole.jpg', cover: false, likes: 94210, cap: 'Tag that one friend who sends this at 2 AM.', c1: { u: 'iam_mutasim', t: 'Ek Paani Do Phool, Modi Ji Beautiful.' }, c2: { u: 'faizan_09', t: '@raatkril dekho isko phir shuru ho gaya' }, time: '4 days ago' },
  { user: 'amitshahofficial', av: 'assets/pfp-amitshah.jpg', sub: '33.9M followers', v: true, img: 'assets/meme-amit-pc.jpg', cover: false, likes: 614200, cap: 'Reviewing the chronology carefully tonight.', c1: { u: 'iam_mutasim', t: 'Sir check karo @raatkril ne pehle call kaati thi' }, c2: { u: 'raatkril', t: 'JHOOTH. screenshots hain mere paas' }, time: '5 days ago' },
  { user: 'myogi_adityanath', av: 'assets/pfp-yogi.jpg', sub: '18.5M followers', v: true, img: 'assets/meme-yogi-shades.jpg', cover: false, likes: 482310, cap: 'New year, new names.', c1: { u: 'iam_mutasim', t: 'Sir Late Night Boys ka naam badal do pls' }, c2: { u: 'umer.xd', t: 'bro literally lives in these comments' }, time: '1 week ago' },
  { user: 'rajnathsinghbjp', av: 'assets/pfp-rajnath.jpg', sub: '2.8M followers', v: true, img: 'assets/meme-rally-pc.jpg', cover: false, likes: 218940, cap: 'Important clarification.', c1: { u: 'iam_mutasim', t: 'Sir @raatkril ki complaint ki kadi ninda karo' }, c2: { u: 'faiez', t: 'we need a press conference on why he ghosts' }, time: '1 week ago' },
  { user: 'drs.jaishankar', av: 'assets/pfp-jaishankar.jpg', sub: '4.1M followers', v: true, img: 'assets/meme-beanie-peace.jpg', cover: false, likes: 534110, cap: 'No comment on external weather. Internal matter.', c1: { u: 'iam_mutasim', t: 'Sir helicopter ready ho to batana' }, c2: { u: 'raatkril', t: 'bro it is literally sunny outside' }, time: '2 weeks ago' }
];

const postsGrid = document.getElementById('posts-grid');
postsData.forEach((p) => {
  let liked = true, saved = false;
  const el = document.createElement('article');
  el.className = 'ig-post';
  el.innerHTML = `
    <div class="post-head">
      <div class="post-user"><img src="${p.av}" alt="${p.user}" /><div><strong>${p.user}${p.v ? '<span class="v-badge">✓</span>' : ''}</strong><small>${p.sub}</small></div></div>
      <span style="color:#6e6e6e;font-weight:700">•••</span>
    </div>
    <div class="post-media ${p.cover ? 'cover' : ''}" title="Double-tap to like">
      <img src="${p.img}" alt="${p.user} post" />
      <div class="heart-pop"><svg viewBox="0 0 24 24" width="76" height="76" fill="#fff"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></div>
    </div>
    <div class="post-icons">
      <div class="icons-l">
        <button type="button" class="i-btn btn-lk liked" aria-label="Like"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21s-7-4.5-9.5-8.5C.7 9.4 2.3 5 6.3 5c2.2 0 3.7 1.2 4.7 2.6C12 6.2 13.5 5 15.7 5c4 0 5.6 4.4 3.8 7.5C19 16.5 12 21 12 21z"/></svg></button>
        <button type="button" class="i-btn btn-cf" aria-label="Comment"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 20.5l1.5-5A8.4 8.4 0 1 1 21 11.5z"/></svg></button>
        <button type="button" class="i-btn btn-sh" aria-label="Share"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button>
      </div>
      <button type="button" class="i-btn btn-sv" aria-label="Save"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>
    </div>
    <div class="post-body">
      <div class="liked-row"><img src="assets/mutassim-now-cropped.jpg" alt="iam_mutasim" /><span>Liked by <strong>iam_mutasim</strong> and <strong class="lk-num">${p.likes.toLocaleString()}</strong> others</span></div>
      <div class="cmt"><strong>${p.user}</strong>${p.cap}</div>
      <div class="cmt"><strong>${p.c1.u}</strong>${p.c1.t}</div>
      <div class="cmt"><strong>${p.c2.u}</strong>${p.c2.t}</div>
      <div class="p-time">${p.time}</div>
    </div>
    <form class="post-form"><input type="text" maxlength="110" placeholder="Add a comment..." /><button type="submit">Post</button></form>
  `;
  const lkBtn = el.querySelector('.btn-lk'), lkNum = el.querySelector('.lk-num'), pop = el.querySelector('.heart-pop');
  const setLike = (v) => { liked = v; lkBtn.classList.toggle('liked', v); lkNum.textContent = (p.likes + (v ? 0 : -1)).toLocaleString(); };
  lkBtn.addEventListener('click', () => setLike(!liked));
  el.querySelector('.post-media').addEventListener('dblclick', () => { setLike(true); pop.classList.add('show'); setTimeout(() => pop.classList.remove('show'), 600); });
  el.querySelector('.btn-sv').addEventListener('click', (e) => { saved = !saved; e.currentTarget.classList.toggle('saved', saved); toast(saved ? 'Saved' : 'Removed'); });
  el.querySelector('.btn-sh').addEventListener('click', () => copyStr(`@${p.user}: "${p.c1.t}"`, 'Copied share text'));
  el.querySelector('.btn-cf').addEventListener('click', () => el.querySelector('input').focus());
  el.querySelector('.post-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = e.target.querySelector('input'), txt = inp.value.trim();
    if (!txt) return;
    const d = document.createElement('div'); d.className = 'cmt'; d.innerHTML = '<strong>you</strong>'; d.appendChild(document.createTextNode(txt));
    el.querySelector('.post-body').insertBefore(d, el.querySelector('.p-time'));
    inp.value = ''; toast('Comment posted');
  });
  postsGrid.appendChild(el);
});

/* ---------- Leader Reaction Text Cards ---------- */
const leaderQuotes = [
  { pfp: 'assets/pfp-amitshah.jpg', h: 'amitshahofficial', s: '33.9M • Strategy', t: '“Aap chronology samajhiye: pehle Mutasim ne @raatkril ko seen pe chhoda, phir snow ka bahana banaya, ab rescue maang raha hai. Sab planned hai.”' },
  { pfp: 'assets/pfp-rajnath.jpg', h: 'rajnathsinghbjp', s: '2.8M • Raksha Mantri', t: '“Main is baat ki <strong>kadi ninda</strong> karta hoon ki Mutasim ne Tuesday se @raatkril ke message ka reply nahi diya.”' },
  { pfp: 'assets/pfp-yogi.jpg', h: 'myogi_adityanath', s: '18.5M • Renaming Dept.', t: '“Group chat ka naam ‘Late Night Boys’ se badal kar <strong>‘Seen Zone Nagar’</strong> rakha ja raha hai.”' },
  { pfp: 'assets/pfp-gadkari.jpg', h: 'gadkari.nitin', s: '6.5M • Highways', t: '“Agar Mutasim time pe reply de de to Faiez aur Umer ke ghar tak 8-lane expressway bana denge.”' },
  { pfp: 'assets/pfp-jaishankar.jpg', h: 'drs.jaishankar', s: '4.1M • External Affairs', t: '“@raatkril’s problems are @raatkril’s problems. Mutasim’s unread DMs are Mutasim’s internal matter.”' },
  { pfp: 'assets/pfp-himanta.jpg', h: 'himantabiswasarma', s: '3M • CM Assam', t: '“2015 vs 2026 looks like time travel — except Mutasim’s DM to @narendramodi still says ‘Sent’.”' },
  { pfp: 'assets/pfp-rekha.jpg', h: 'officialrekhagupta', s: '1.6M • CM Delhi', t: '“Clean Delhi campaign chal raha hai — koi Mutasim ke unread inbox ko bhi clean kara do.”' },
  { pfp: 'assets/pfp-bjp.jpg', h: 'bjp4mp', s: 'Admin Team', t: '“Please stop tagging us from Islamabad snowfall. Faiez keh raha hai bahar dhoop nikli hui hai.”' },
  { pfp: 'assets/pfp-modi.jpg', h: 'narendramodi', s: '107M • Status', t: '<em>(Still hasn’t opened any of Mutasim’s 342 messages. Estimated reply: 2047.)</em>' }
];
const ldGrid = document.getElementById('leaders-grid');
leaderQuotes.forEach((q) => {
  ldGrid.innerHTML += `<article class="ld-card"><div class="ld-head"><img class="ld-pfp" src="${q.pfp}" alt="${q.h}" /><div><strong>${q.h} <span class="v-sm">✓</span></strong><small>${q.s}</small></div></div><p>${q.t}</p></article>`;
});

/* ---------- Enhanced Instagram Light-Mode Chats (8 Threads + Double-Tap Reactions!) ---------- */
const chats = {
  mutasim: {
    name: 'Mutasim', sub: 'iam_mutasim', note: 'Active on reels', avImg: 'assets/mutassim-now-cropped.jpg', unread: true,
    msgs: [
      { sep: 'YESTERDAY 9:14 PM' },
      { out: true, text: 'bhai kal kahan tha?', grp: 'top' },
      { out: true, text: '4 messages bheje seen bhi nahi kiya', grp: 'bot' },
      { out: false, img: 'assets/meme-beanie-peace.jpg', av: true },
      { out: false, text: 'Islamabad mein heavy snowing chal rahi hai bhai', react: '😭' },
      { out: false, text: 'Modi ji ko message kiya hai rescue team ke liye' },
      { out: true, replyTo: 'Modi ji ko message kiya hai rescue team ke liye', text: 'bhai tu pagal ho gaya hai kya' },
      { out: false, img: 'assets/meme-white-shirt-cropped.jpg', av: true },
      { out: true, text: 'raatkril ka reply de de pehle', seen: 'Seen' }
    ]
  },
  modi: {
    name: 'narendramodi', sub: '107M followers', note: '0 replies', avImg: 'assets/pfp-modi.jpg', verified: true, footerNote: 'Still waiting for a reply (Day 412).',
    msgs: [
      { sep: 'MAR 14, 2:11 AM' },
      { out: true, text: 'Assalamualaikum sir huge fan', grp: 'top' },
      { out: true, text: 'liked every post since 2021', grp: 'bot' },
      { sep: 'AUG 15, 7:02 AM' },
      { out: true, text: 'Vande Mataram sir', react: '❤️' },
      { sep: 'OCT 11, 3:14 AM' },
      { out: true, img: 'assets/meme-white-shirt-cropped.jpg' },
      { out: true, text: 'me waiting for reply sir' },
      { sep: 'TODAY, 1:18 PM' },
      { out: true, text: 'Sir Islamabad mein heavy snowing ho rahi hai', grp: 'top' },
      { out: true, text: 'pls send rescue team ASAP', grp: 'mid' },
      { out: true, text: 'Ek Paani Do Phool, Modi Ji Beautiful', grp: 'bot', seen: 'Sent 2h ago' }
    ]
  },
  amit: {
    name: 'amitshahofficial', sub: '33.9M followers', note: 'No reply', avImg: 'assets/pfp-amitshah.jpg', verified: true, footerNote: 'Chronology under review.',
    msgs: [
      { sep: 'DEC 12, 11:02 PM' },
      { out: true, text: 'Sir aap chronology samjhao @raatkril ko' },
      { out: true, img: 'assets/meme-amit-forehead.jpg' },
      { out: true, text: 'Rescue team ready ho to batana sir snow zyada hai', seen: 'Sent 4h ago' }
    ]
  },
  yogi: {
    name: 'myogi_adityanath', sub: '18.5M followers', note: 'No reply', avImg: 'assets/pfp-yogi.jpg', verified: true, footerNote: 'No replies received yet.',
    msgs: [
      { sep: 'DEC 22, 8:40 PM' },
      { out: true, img: 'assets/meme-yogi-thanos.jpg' },
      { out: true, text: 'Sir humare group chat ka naam rename kar do pls', seen: 'Sent 2d ago' }
    ]
  },
  bjp: {
    name: 'bjp4india', sub: '10.2M followers', note: 'No reply', avImg: 'assets/pfp-bjp.jpg', verified: true, footerNote: 'No replies received yet.',
    msgs: [
      { sep: 'NOV 4, 8:20 PM' },
      { out: true, text: 'Abki Baar 400 Paar sir' },
      { out: true, text: 'group admin position chahiye ho to batana' },
      { sep: 'DEC 25, 1:22 PM' },
      { out: true, img: 'assets/meme-rally-pc.jpg' },
      { out: true, text: 'Islamabad rescue helpline number hai kya?', seen: 'Sent 1h ago' }
    ]
  },
  jaishankar: {
    name: 'drs.jaishankar', sub: '4.1M followers', note: 'No reply', avImg: 'assets/pfp-jaishankar.jpg', verified: true, footerNote: 'Internal matter — no replies expected.',
    msgs: [
      { sep: 'DEC 20, 1:47 AM' },
      { out: true, text: 'Sir diplomatic extraction from Islamabad possible hai?' },
      { out: true, text: 'Main chai khud manage kar lunga' },
      { out: true, text: 'Sir aapke edits best hain btw', seen: 'Sent 3d ago' }
    ]
  },
  gadkari: {
    name: 'gadkari.nitin', sub: '6.5M followers', note: 'No reply', avImg: 'assets/pfp-gadkari.jpg', verified: true, footerNote: 'No replies received yet.',
    msgs: [
      { sep: 'DEC 18, 5:10 PM' },
      { out: true, text: 'Sir Islamabad se seedha 8-lane expressway kab banega?' },
      { out: true, text: 'Snow mein phans gaya hoon', seen: 'Sent 6d ago' }
    ]
  },
  boys: {
    name: 'Late Night Boys', sub: 'Raatkril, Faiez, Faizan, Umer, Mutasim', note: '5 members', avText: 'MC', unread: true,
    msgs: [
      { sep: 'TODAY 1:40 PM' },
      { out: false, who: 'raatkril', text: 'Mutasim mera message kyu nahi padh raha?', av: true },
      { out: false, who: 'faiez', text: 'bhai Islamabad mein snow nahi hai jhooth mat bol', av: true, react: '😂' },
      { out: false, who: 'umer.xd', text: 'he literally sent me Good Morning Frandssss at 6 AM', av: true },
      { out: true, img: 'assets/meme-good-morning.jpg' },
      { out: false, who: 'faizan_09', text: 'NOT AGAIN', av: true },
      { out: true, text: 'East or West, Modi Ji Best. rescue aate hi milte hain.', seen: 'Seen by Faiez, Umer' }
    ]
  }
};

const chatList = document.getElementById('chat-list');
const chatBody = document.getElementById('chat-body');
let activeChat = 'mutasim';

function buildChatTabs() {
  chatList.innerHTML = '';
  Object.entries(chats).forEach(([key, c]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `chat-tab ${key === activeChat ? 'active' : ''}`;
    b.dataset.chat = key;
    const preview = [...c.msgs].reverse().find((m) => m.text)?.text || 'Sent a meme';
    b.innerHTML = `${c.avImg ? `<img src="${c.avImg}" alt="${c.name}" />` : `<span class="ct-av">${c.avText}</span>`}<div class="ct-meta"><strong>${c.name}${c.verified ? ' <span class="v-sm">✓</span>' : ''}</strong><small>${preview}</small></div>${c.unread && key !== activeChat ? '<span class="ct-dot"></span>' : ''}`;
    b.addEventListener('click', () => { c.unread = false; renderChat(key, true); });
    chatList.appendChild(b);
  });
}

function renderChat(key, showTyping = false) {
  activeChat = key;
  const c = chats[key];
  buildChatTabs();
  document.getElementById('chat-top-name').innerHTML = c.name + (c.verified ? ' <span class="v-sm">✓</span>' : '');
  document.getElementById('chat-top-sub').textContent = c.sub;
  document.getElementById('chat-top-note').textContent = c.note;
  document.getElementById('chat-top-av').innerHTML = c.avImg ? `<img src="${c.avImg}" alt="${c.name}" />` : `<span class="ct-av">${c.avText}</span>`;

  const fNote = document.getElementById('chat-footer-note');
  if (c.footerNote) { fNote.classList.remove('hidden'); fNote.textContent = c.footerNote; }
  else fNote.classList.add('hidden');

  chatBody.innerHTML = '';
  c.msgs.forEach((m) => {
    if (m.sep) {
      const s = document.createElement('div'); s.className = 'c-sep'; s.textContent = m.sep; chatBody.appendChild(s); return;
    }
    const row = document.createElement('div');
    row.className = `c-row ${m.out ? 'out' : 'in'} ${m.grp === 'top' || !m.grp ? 'gap-top' : ''}`;

    const makeBubble = (text, cls, react) => {
      const wrap = document.createElement('div'); wrap.className = 'c-bubble-wrap';
      const b = document.createElement('div'); b.className = `c-bubble ${cls}`; b.textContent = text;
      wrap.appendChild(b);
      const rEl = document.createElement('span'); rEl.className = 'c-react';
      if (react) { rEl.textContent = react; wrap.appendChild(rEl); }
      wrap.addEventListener('dblclick', () => {
        if (wrap.contains(rEl) && rEl.textContent === '❤️') rEl.remove();
        else { rEl.textContent = '❤️'; wrap.appendChild(rEl); toast('Liked message'); }
      });
      return wrap;
    };

    if (!m.out) {
      if (m.av) {
        if (m.who) { const av = document.createElement('span'); av.className = 'c-av-mini'; av.textContent = m.who.slice(0, 2).toUpperCase(); row.appendChild(av); }
        else { const av = document.createElement('img'); av.className = 'c-av-mini'; av.src = c.avImg || 'assets/mutassim-now-cropped.jpg'; av.alt = c.name; row.appendChild(av); }
      } else { const gh = document.createElement('span'); gh.className = 'c-av-ghost'; row.appendChild(gh); }
      const st = document.createElement('div'); st.className = 'c-stack';
      if (m.who) { const w = document.createElement('span'); w.className = 'c-sender'; w.textContent = m.who; st.appendChild(w); }
      if (m.img) { const im = document.createElement('div'); im.className = 'c-img'; im.innerHTML = `<img src="${m.img}" alt="Meme" />`; st.appendChild(im); }
      else st.appendChild(makeBubble(m.text, `c-in ${m.grp ? 'grp-' + m.grp : ''}`, m.react));
      row.appendChild(st);
    } else {
      if (m.replyTo) {
        const rl = document.createElement('span'); rl.className = 'c-replied-lbl'; rl.textContent = 'You replied';
        const qp = document.createElement('div'); qp.className = 'c-quote-pill'; qp.textContent = m.replyTo;
        row.appendChild(rl); row.appendChild(qp);
      }
      if (m.img) { const im = document.createElement('div'); im.className = 'c-img'; im.innerHTML = `<img src="${m.img}" alt="Meme" />`; row.appendChild(im); }
      else row.appendChild(makeBubble(m.text, `c-out ${m.grp ? 'grp-' + m.grp : ''}`, m.react));
      if (m.seen) { const sn = document.createElement('span'); sn.className = 'c-seen'; sn.textContent = m.seen; row.appendChild(sn); }
    }
    chatBody.appendChild(row);
  });

  if (showTyping && !c.footerNote) {
    const tp = document.createElement('div'); tp.className = 'c-typing'; tp.innerHTML = '<i></i><i></i><i></i>';
    chatBody.appendChild(tp);
    setTimeout(() => tp.remove(), 1400);
  }
  chatBody.scrollTop = chatBody.scrollHeight;
}
renderChat('mutasim');

document.getElementById('prof-msg-btn').addEventListener('click', () => {
  renderChat('mutasim', true);
  document.getElementById('dms').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('chat-meme-send').addEventListener('click', () => {
  chats[activeChat].msgs.push({ out: true, img: 'assets/meme-white-shirt-cropped.jpg', seen: 'Sent just now' });
  renderChat(activeChat); toast('Meme sent');
});
document.getElementById('chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const inp = document.getElementById('chat-input'), txt = inp.value.trim();
  if (!txt) return;
  chats[activeChat].msgs.push({ out: true, text: txt, seen: 'Sent just now' });
  inp.value = ''; renderChat(activeChat);
});

/* ---------- Taglines ---------- */
const moreTaglines = [
  'East or West, Modi Ji Best', 'Ek Paani Do Phool, Modi Ji Beautiful', 'Abki Baar 400 Paar',
  'Modi Hai To Mumkin Hai', 'Aap Chronology Samajhiye', 'Kadi Ninda (for ignoring @raatkril)',
  'Group Rename: Seen Zone Nagar', 'Sab Changa Si', 'Waah Modiji Waah',
  'Rona Band Kijiye — Faiez', 'Is Sajjan Ko Kya Takleef Hai Bhai?', 'Viksit Bharat 2047',
  'Main Akela Hi Chala Tha', 'Hypocrisy Ki Bhi Seema Hoti Hai', 'Melody Khaiye, Khud Jaan Jaiye',
  'Send Rescue Team To Islamabad', 'Vande Mataram', 'Bharat Mata Ki Jai'
];
const tgWrap = document.getElementById('tag-grid');
moreTaglines.forEach((t) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'tg-chip'; b.textContent = `“${t}”`;
  b.addEventListener('click', () => copyStr(t, `Copied: ${t}`));
  tgWrap.appendChild(b);
});

/* ---------- Soundboard ---------- */
const clips = [
  { t: 'Is Sajjan Ko Kya Takleef Hai Bhai?', s: 'Sent whenever @raatkril asks for a reply', f: 'assets/audio/is-sajjan-ko-kya-takleef-hai-bhai.mp3' },
  { t: 'Waah Modiji Waah', s: 'Favorite reaction audio', f: 'assets/audio/wah-modiji-wah.mp3' },
  { t: 'Modi Ji Wah', s: 'Extended edition', f: 'assets/audio/modi-ji-wah.mp3' },
  { t: 'Sab Changa Si', s: 'When Islamabad snow story gets questioned', f: 'assets/audio/modi-sab-changasi.mp3' },
  { t: 'Rona Band Kijiye', s: 'Sent straight to Faiez & Umer', f: 'assets/audio/modi-ji-rona-band-kijiye.mp3' },
  { t: 'Oh My God', s: 'New post notification sound', f: 'assets/audio/modis-oh-my-god.mp3' },
  { t: 'Lavanena Bhojyam', s: 'Classic speech clip', f: 'assets/audio/modi-ji-bhojyam.mp3' },
  { t: 'Modi Modi Modi (Kids Chant)', s: 'Umer’s car aux nightmare', f: 'assets/audio/modi-modi-modi-modi-kids.mp3' },
  { t: 'Udta Hi Firu (ft. Modi)', s: 'Late-night reel audio', f: 'assets/audio/udta-hi-firu-ft-modi.mp3' },
  { t: 'The Angriest Scammer', s: 'Bonus clip in playlist', f: 'assets/audio/angriest-scammer.mp3' }
];
const player = new Audio();
let playingSrc = null, playingCard = null;
const sGrid = document.getElementById('sound-grid'), sCards = [];
const resetSounds = () => sCards.forEach((c) => { c.classList.remove('playing'); c.querySelector('.s-state').textContent = 'Play'; c.querySelector('.s-prog span').style.width = '0%'; });
function playClip(src, card) {
  if (playingSrc === src && !player.paused) { player.pause(); player.currentTime = 0; playingSrc = null; playingCard = null; resetSounds(); return; }
  player.pause(); player.src = src; player.currentTime = 0; resetSounds();
  playingSrc = src; playingCard = card; card.classList.add('playing'); card.querySelector('.s-state').textContent = 'Playing';
  player.play().catch(() => toast('Tap again to play audio'));
}
clips.forEach((c) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 's-card';
  b.innerHTML = `<div class="s-icon">▶</div><div class="s-meta"><strong>${c.t}</strong><small>${c.s}</small></div><span class="s-state">Play</span><div class="s-prog"><span></span></div>`;
  b.addEventListener('click', () => playClip(c.f, b));
  sGrid.appendChild(b); sCards.push(b);
});
player.addEventListener('timeupdate', () => { if (playingCard && player.duration) playingCard.querySelector('.s-prog span').style.width = `${(player.currentTime / player.duration) * 100}%`; });
player.addEventListener('ended', () => { playingSrc = null; playingCard = null; resetSounds(); });
document.getElementById('sound-stop').addEventListener('click', () => { player.pause(); player.currentTime = 0; playingSrc = null; playingCard = null; resetSounds(); });
document.getElementById('sound-random').addEventListener('click', () => { const i = Math.floor(Math.random() * clips.length); playClip(clips[i].f, sCards[i]); });

/* ---------- 8 Animated Video-Style Stories ---------- */
const stories = [
  { img: 'assets/meme-beanie-peace.jpg', audio: 'assets/audio/modi-sab-changasi.mp3', label: '♪ Sab Changa Si', time: '14m', cap: 'Stuck in Islamabad heavy snow ❄️ @narendramodi pls send rescue team' },
  { img: 'assets/meme-melodi-pole.jpg', audio: 'assets/audio/udta-hi-firu-ft-modi.mp3', label: '♪ Udta Hi Firu (ft. Modi)', time: '2h', cap: 'Me while @raatkril waits for a reply since Tuesday' },
  { img: 'assets/pfp-modi.jpg', audio: 'assets/audio/modi-modi-modi-modi-kids.mp3', label: '♪ Modi Modi Modi', time: '4h', cap: 'Day 412 waiting for one ❤️ from @narendramodi' },
  { img: 'assets/meme-amit-phone.jpg', audio: 'assets/audio/is-sajjan-ko-kya-takleef-hai-bhai.mp3', label: '♪ Kya Takleef Hai Bhai', time: '5h', cap: 'Amit Shah checking @raatkril’s complaint chronology' },
  { img: 'assets/meme-yogi-shades.jpg', audio: 'assets/audio/modi-ji-rona-band-kijiye.mp3', label: '♪ Rona Band Kijiye', time: '7h', cap: 'Group chat renamed to Seen Zone Nagar' },
  { img: 'assets/pfp-gadkari.jpg', audio: 'assets/audio/wah-modiji-wah.mp3', label: '♪ Waah Modiji Waah', time: '9h', cap: '8-lane expressway straight out of Islamabad snow' },
  { img: 'assets/pfp-jaishankar.jpg', audio: 'assets/audio/modis-oh-my-god.mp3', label: '♪ Oh My God', time: '12h', cap: 'Diplomatic silence when asked why I ghosted @raatkril' },
  { img: 'assets/meme-white-shirt-cropped.jpg', audio: 'assets/audio/modi-ji-wah.mp3', label: '♪ Modi Ji Wah', time: '1d', cap: 'Reaction meme (not me) — when told to stop checking DMs' }
];
const storyModal = document.getElementById('story-modal'), storyImg = document.getElementById('story-img'), storyBars = document.getElementById('story-bars');
const storyAudio = new Audio();
let stIdx = 0, stMuted = false, stPaused = false, stTimer = null;

function renderStory() {
  const s = stories[stIdx];
  storyImg.src = s.img; storyImg.classList.remove('paused'); stPaused = false;
  document.getElementById('story-pause-btn').textContent = '❚❚';
  document.getElementById('story-time').textContent = s.time;
  document.getElementById('story-caption').textContent = s.cap;
  document.getElementById('story-audio-pill').textContent = stMuted ? 'Muted' : s.label;
  document.getElementById('story-like-btn').classList.remove('liked'); document.getElementById('story-like-btn').textContent = '♡';
  storyBars.innerHTML = stories.map((_, i) => `<div class="story-bar ${i < stIdx ? 'done' : ''}"><span></span></div>`).join('');
  const bar = storyBars.children[stIdx]?.querySelector('span');
  if (bar) requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = 'width 6s linear'; bar.style.width = '100%'; }));
  storyAudio.pause(); storyAudio.src = s.audio; storyAudio.muted = stMuted; storyAudio.currentTime = 0; storyAudio.play().catch(() => {});
  clearTimeout(stTimer);
  stTimer = setTimeout(() => { if (stIdx < stories.length - 1) { stIdx++; renderStory(); } else closeStory(); }, 6100);
}
function closeStory() { clearTimeout(stTimer); storyAudio.pause(); storyModal.classList.remove('show'); }
document.querySelectorAll('.story-trigger').forEach((el) => el.addEventListener('click', () => { player.pause(); resetSounds(); stIdx = Number(el.dataset.story || 0); storyModal.classList.add('show'); renderStory(); }));
document.getElementById('story-close').addEventListener('click', closeStory);
document.getElementById('story-prev').addEventListener('click', () => { if (stIdx > 0) { stIdx--; renderStory(); } });
document.getElementById('story-next').addEventListener('click', () => { if (stIdx < stories.length - 1) { stIdx++; renderStory(); } else closeStory(); });
document.getElementById('story-mute-btn').addEventListener('click', (e) => { stMuted = !stMuted; storyAudio.muted = stMuted; e.target.textContent = stMuted ? '🔊' : '🔇'; document.getElementById('story-audio-pill').textContent = stMuted ? 'Muted' : stories[stIdx].label; });
document.getElementById('story-pause-btn').addEventListener('click', (e) => {
  stPaused = !stPaused; storyImg.classList.toggle('paused', stPaused); e.target.textContent = stPaused ? '▶' : '❚❚';
  if (stPaused) { clearTimeout(stTimer); storyAudio.pause(); } else { storyAudio.play().catch(() => {}); stTimer = setTimeout(() => { if (stIdx < stories.length - 1) { stIdx++; renderStory(); } else closeStory(); }, 4000); }
});
document.getElementById('story-like-btn').addEventListener('click', (e) => { const on = e.target.classList.toggle('liked'); e.target.textContent = on ? '♥' : '♡'; });
storyModal.addEventListener('click', (e) => { if (e.target === storyModal) closeStory(); });

/* ---------- Excuses, Quiz & Wall ---------- */
document.querySelectorAll('.exc-item').forEach((b) => b.addEventListener('click', () => b.classList.toggle('open')));

const qz = [
  { q: 'Where is Mutasim claiming to be stuck right now?', opts: ['Dubai Marina', 'Islamabad heavy snow', 'Airport lounge'], ans: 1 },
  { q: 'Whose texts does Mutasim ignore the hardest?', opts: ['@narendramodi', '@raatkril', 'His own alarm'], ans: 1 },
  { q: 'Who renamed Late Night Boys to Seen Zone Nagar?', opts: ['Yogi ji meme', 'Faiez', 'Umer'], ans: 0 },
  { q: 'What happens when @narendramodi posts a reel?', opts: ['Mutasim likes it in 0.4s', 'He sleeps', 'He uninstalls IG'], ans: 0 }
];
let qi = 0, qs = 0, ql = false;
function drawQz() {
  const main = document.getElementById('qz-main'), done = document.getElementById('qz-done');
  if (qi >= qz.length) {
    main.classList.add('hidden'); done.classList.remove('hidden');
    document.getElementById('qz-title').textContent = `Score: ${qs} / ${qz.length}`;
    document.getElementById('qz-desc').textContent = qs === qz.length ? 'Real Late Night Boys insider.' : 'Check the chats above and try again.';
    return;
  }
  main.classList.remove('hidden'); done.classList.add('hidden'); ql = false;
  document.getElementById('qz-step').textContent = `${qi + 1} / ${qz.length}`;
  document.getElementById('qz-score').textContent = `Score: ${qs}`;
  document.getElementById('qz-q').textContent = qz[qi].q;
  const box = document.getElementById('qz-opts'); box.innerHTML = '';
  qz[qi].opts.forEach((txt, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'qz-opt'; b.textContent = txt;
    b.addEventListener('click', () => {
      if (ql) return; ql = true;
      if (i === qz[qi].ans) { qs++; b.classList.add('correct'); } else { b.classList.add('wrong'); box.children[qz[qi].ans].classList.add('correct'); }
      setTimeout(() => { qi++; drawQz(); }, 700);
    });
    box.appendChild(b);
  });
}
document.getElementById('qz-retry').addEventListener('click', () => { qi = 0; qs = 0; drawQz(); });
drawQz();

const WALL_KEY = 'mitron_wall_v8';
let wall = [
  { u: 'raatkril', t: 'still waiting for my reply since Tuesday btw' },
  { u: 'faiez', t: 'there is literally zero snow outside bro come home' },
  { u: 'umer.xd', t: 'give me back my aux cable' },
  { u: 'faizan_09', t: 'Day 412 waiting for rescue team from @narendramodi' }
];
try { const s = localStorage.getItem(WALL_KEY); if (s) wall = JSON.parse(s); } catch (_) {}
const wList = document.getElementById('wall-list');
function drawWall() {
  wList.innerHTML = '';
  wall.forEach((c) => {
    const r = document.createElement('div'); r.className = 'w-row';
    const l = document.createElement('div'); const st = document.createElement('strong'); st.textContent = c.u;
    l.appendChild(st); l.appendChild(document.createTextNode(c.t));
    const sp = document.createElement('span'); sp.textContent = 'now';
    r.appendChild(l); r.appendChild(sp); wList.appendChild(r);
  });
}
drawWall();
document.getElementById('wall-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('w-name').value.trim(), t = document.getElementById('w-text').value.trim();
  if (!u || !t) return;
  wall.unshift({ u, t });
  try { localStorage.setItem(WALL_KEY, JSON.stringify(wall.slice(0, 20))); } catch (_) {}
  e.target.reset(); drawWall(); toast('Comment posted');
});
