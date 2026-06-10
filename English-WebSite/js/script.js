// ─────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────
const WORDS = [
    {en:"Be",uz:"Boʻlmoq",cat:"verb"},{en:"Have",uz:"Bor boʻlmoq",cat:"verb"},{en:"Do",uz:"Bajarmoq",cat:"verb"},
    {en:"Say",uz:"Aytmoq",cat:"verb"},{en:"Go",uz:"Bormoq",cat:"verb"},{en:"Get",uz:"Olmoq",cat:"verb"},
    {en:"Make",uz:"Yaratmoq",cat:"verb"},{en:"Know",uz:"Bilmoq",cat:"verb"},{en:"Think",uz:"Oʻylamoq",cat:"verb"},
    {en:"Take",uz:"Olmoq",cat:"verb"},{en:"See",uz:"Koʻrmoq",cat:"verb"},{en:"Come",uz:"Kelmoq",cat:"verb"},
    {en:"Want",uz:"Xohlamoq",cat:"verb"},{en:"Use",uz:"Foydalanmoq",cat:"verb"},{en:"Find",uz:"Topmoq",cat:"verb"},
    {en:"Give",uz:"Bermoq",cat:"verb"},{en:"Tell",uz:"Aytmoq",cat:"verb"},{en:"Work",uz:"Ishlamoq",cat:"verb"},
    {en:"Call",uz:"Qoʻngʻiroq qilmoq",cat:"verb"},{en:"Try",uz:"Harakat qilmoq",cat:"verb"},
    {en:"Ask",uz:"Soʻramoq",cat:"verb"},{en:"Need",uz:"Kerak boʻlmoq",cat:"verb"},
    {en:"Feel",uz:"His qilmoq",cat:"verb"},{en:"Become",uz:"Aylanmoq",cat:"verb"},{en:"Leave",uz:"Tark etmoq",cat:"verb"},
    {en:"Time",uz:"Vaqt",cat:"noun"},{en:"Year",uz:"Yil",cat:"noun"},{en:"People",uz:"Odamlar",cat:"noun"},
    {en:"Way",uz:"Yoʻl",cat:"noun"},{en:"Day",uz:"Kun",cat:"noun"},{en:"Man",uz:"Erkak",cat:"noun"},
    {en:"Thing",uz:"Narsa",cat:"noun"},{en:"Woman",uz:"Ayol",cat:"noun"},{en:"Life",uz:"Hayot",cat:"noun"},
    {en:"Child",uz:"Bola",cat:"noun"},{en:"World",uz:"Dunyo",cat:"noun"},{en:"School",uz:"Maktab",cat:"noun"},
    {en:"State",uz:"Holat",cat:"noun"},{en:"Family",uz:"Oila",cat:"noun"},{en:"Student",uz:"Talaba",cat:"noun"},
    {en:"Group",uz:"Guruh",cat:"noun"},{en:"Country",uz:"Mamlakat",cat:"noun"},{en:"Problem",uz:"Muammo",cat:"noun"},
    {en:"Hand",uz:"Qoʻl",cat:"noun"},{en:"Part",uz:"Qism",cat:"noun"},{en:"Place",uz:"Joy",cat:"noun"},
    {en:"Case",uz:"Vaziyat",cat:"noun"},{en:"Week",uz:"Hafta",cat:"noun"},{en:"Company",uz:"Kompaniya",cat:"noun"},
    {en:"System",uz:"Tizim",cat:"noun"},
    {en:"Good",uz:"Yaxshi",cat:"adj"},{en:"New",uz:"Yangi",cat:"adj"},{en:"First",uz:"Birinchi",cat:"adj"},
    {en:"Last",uz:"Oxirgi",cat:"adj"},{en:"Long",uz:"Uzun",cat:"adj"},{en:"Great",uz:"Zoʻr",cat:"adj"},
    {en:"Little",uz:"Kichkina",cat:"adj"},{en:"Own",uz:"Shaxsiy",cat:"adj"},{en:"Other",uz:"Boshqa",cat:"adj"},
    {en:"Old",uz:"Eski",cat:"adj"},{en:"Right",uz:"Toʻgʻri",cat:"adj"},{en:"Big",uz:"Katta",cat:"adj"},
    {en:"High",uz:"Baland",cat:"adj"},{en:"Different",uz:"Turli",cat:"adj"},{en:"Small",uz:"Kichik",cat:"adj"},
    {en:"Large",uz:"Keng",cat:"adj"},{en:"Next",uz:"Keyingi",cat:"adj"},{en:"Early",uz:"Vaxtli",cat:"adj"},
    {en:"Young",uz:"Yosh",cat:"adj"},{en:"Important",uz:"Muhim",cat:"adj"},{en:"Few",uz:"Kam",cat:"adj"},
    {en:"Public",uz:"Ommaviy",cat:"adj"},{en:"Bad",uz:"Yomon",cat:"adj"},{en:"Same",uz:"Bir xil",cat:"adj"},
    {en:"Able",uz:"Qodir",cat:"adj"},
    {en:"And",uz:"Va",cat:"con"},{en:"But",uz:"Lekin",cat:"con"},{en:"Or",uz:"Yoki",cat:"con"},
    {en:"Because",uz:"Chunki",cat:"con"},{en:"So",uz:"Shuning uchun",cat:"con"},{en:"If",uz:"Agar",cat:"con"},
    {en:"With",uz:"Bilan",cat:"con"},{en:"Without",uz:"Siz/sizdan",cat:"con"},{en:"About",uz:"Haqida",cat:"con"},
    {en:"For",uz:"Uchun",cat:"con"},{en:"To",uz:"Ga",cat:"con"},{en:"In",uz:"Ichida",cat:"con"},
    {en:"On",uz:"Ustida",cat:"con"},{en:"At",uz:"Da",cat:"con"},{en:"From",uz:"Dan",cat:"con"},
    {en:"This",uz:"Bu",cat:"con"},{en:"That",uz:"Ana u",cat:"con"},{en:"Who",uz:"Kim",cat:"con"},
    {en:"Which",uz:"Qaysi",cat:"con"},{en:"What",uz:"Nima",cat:"con"},{en:"Where",uz:"Qayerda",cat:"con"},
    {en:"When",uz:"Qachon",cat:"con"},{en:"Why",uz:"Nega",cat:"con"},{en:"How",uz:"Qanday",cat:"con"},
    {en:"All",uz:"Hamma",cat:"con"}
];

const TOBE_DATA = {
    pos: [
        {subject:"I",verb:"am",short:"I'm",uz:"Men [...]man",example:"I'm a student."},
        {subject:"He",verb:"is",short:"He's",uz:"U (erkak) [...]",example:"He's my friend."},
        {subject:"She",verb:"is",short:"She's",uz:"U (qiz) [...]",example:"She's very smart."},
        {subject:"It",verb:"is",short:"It's",uz:"U (narsa) [...]",example:"It's a good book."},
        {subject:"We",verb:"are",short:"We're",uz:"Biz [...]miz",example:"We're ready."},
        {subject:"You",verb:"are",short:"You're",uz:"Sen/Siz [...]san/siz",example:"You're amazing!"},
        {subject:"They",verb:"are",short:"They're",uz:"Ular [...]",example:"They're students."}
    ],
    neg: [
        {subject:"I",verb:"am not",short:"I'm not",uz:"Men [...]emasman",example:"I'm not tired."},
        {subject:"He",verb:"is not",short:"He isn't",uz:"U (erkak) [...] emas",example:"He isn't here."},
        {subject:"She",verb:"is not",short:"She isn't",uz:"U (qiz) [...] emas",example:"She isn't ready."},
        {subject:"It",verb:"is not",short:"It isn't",uz:"U (narsa) [...] emas",example:"It isn't working."},
        {subject:"We",verb:"are not",short:"We aren't",uz:"Biz [...] emasmiz",example:"We aren't late."},
        {subject:"You",verb:"are not",short:"You aren't",uz:"Sen/Siz [...] emassan/emassiz",example:"You aren't wrong."},
        {subject:"They",verb:"are not",short:"They aren't",uz:"Ular [...] emas",example:"They aren't coming."}
    ],
    que: [
        {subject:"I",verb:"Am I...?",short:"Am I...?",uz:"Men [...] man/emasman?",example:"Am I late?"},
        {subject:"He",verb:"Is he...?",short:"Is he...?",uz:"U (erkak) [...] mi?",example:"Is he okay?"},
        {subject:"She",verb:"Is she...?",short:"Is she...?",uz:"U (qiz) [...] mi?",example:"Is she here?"},
        {subject:"It",verb:"Is it...?",short:"Is it...?",uz:"U (narsa) [...] mi?",example:"Is it ready?"},
        {subject:"We",verb:"Are we...?",short:"Are we...?",uz:"Biz [...] miz mi?",example:"Are we done?"},
        {subject:"You",verb:"Are you...?",short:"Are you...?",uz:"Sen/Siz [...] sanmi/siz mi?",example:"Are you sure?"},
        {subject:"They",verb:"Are they...?",short:"Are they...?",uz:"Ular [...] mi?",example:"Are they ready?"}
    ]
};

const PHRASES = {
    "Daily Chit-Chat": [
        {en:"How is everything?",uz:"Ishlar qanday?"},
        {en:"I can't complain.",uz:"Yomon emas"},
        {en:"What have you been up to?",uz:"Nimalar qilyapsan?"},
        {en:"Same as usual.",uz:"Har doimgidek"},
        {en:"It's good to see you!",uz:"Koʻrganimdan xursandman"},
        {en:"Have a nice weekend!",uz:"Dam olish kunlari yaxshi oʻtsin"},
        {en:"Text me when you are free.",uz:"Boʻsh boʻlsang yoz"},
        {en:"I'm on my way.",uz:"Yoʻldaman"},
        {en:"Let's hang out sometime.",uz:"Aylanamiz qachondir"},
        {en:"I'll call you back.",uz:"Qaytaryapman"},
        {en:"Keep in touch.",uz:"Aloqada boʻl"},
        {en:"What do you mean?",uz:"Nima demoqchisan?"},
        {en:"It doesn't matter.",uz:"Farqi yoʻq"},
        {en:"I don't care.",uz:"Menga baribir"},
        {en:"Are you sure?",uz:"Ishonching komilmi?"},
        {en:"I think so.",uz:"Shunday oʻylayman"},
        {en:"I don't think so.",uz:"Unday oʻylamayman"},
        {en:"Guess what!",uz:"Top-chi nima boʻldi"},
        {en:"Never mind.",uz:"Qoʻyaver"},
        {en:"That's a good point.",uz:"Toʻgʻri aytding"}
    ],
    "Tech & Social Media": [
        {en:"Send me the link, please.",uz:"Ssilkani yubor"},
        {en:"Check your DM.",uz:"Lichkangni tekshir"},
        {en:"My internet connection is slow.",uz:"Internet sekin"},
        {en:"The video went viral.",uz:"Video trendda"},
        {en:"Can you screenshot this?",uz:"Skrinshot qil"},
        {en:"I am editing a video right now.",uz:"Video montaj qilyapman"},
        {en:"This filter looks amazing.",uz:"Filtr daxshat"},
        {en:"Don't forget to save the file.",uz:"Soxranit qilishni unutma"},
        {en:"My phone battery is low.",uz:"Zaryad kam"},
        {en:"I'll upload it tonight.",uz:"Kechki payt yuklayman"},
        {en:"Can you share this post?",uz:"Ulashib yubor"},
        {en:"I lost my password.",uz:"Parol yoʻqoldi"},
        {en:"It's not working.",uz:"Ishlamayapti"},
        {en:"Turn on the subtitles.",uz:"Subtitrni yoq"},
        {en:"The audio quality is bad.",uz:"Ovoz sifati yomon"},
        {en:"I need to fix this error.",uz:"Xatoni toʻgʻrilash kerak"},
        {en:"This software is laggy.",uz:"Dastur qotyapti"},
        {en:"Can you restart the router?",uz:"Routerni oʻchirib yoq"},
        {en:"I downloaded a new app.",uz:"Yangi ilova oldim"},
        {en:"Tag me in the photo.",uz:"Rasmga belgilab qoʻy"}
    ],
    "Hobbies & Interests": [
        {en:"What is your favorite anime?",uz:"Sevimli animeying qaysi?"},
        {en:"The animation style is top-notch.",uz:"Animatsiya daxshat"},
        {en:"I am waiting for the next episode.",uz:"Keyingi qismni kutyapman"},
        {en:"This character is so powerful.",uz:"Personaj kuchli"},
        {en:"The plot twist was crazy.",uz:"Kutilmagan burilish boʻldi"},
        {en:"I listen to music all day.",uz:"Kun boʻyi muzika eshitaman"},
        {en:"The beat is so catchy.",uz:"Ritm daxshat"},
        {en:"Do you know the lyrics?",uz:"Matnini bilasanmi?"},
        {en:"This song makes me feel good.",uz:"Kayfiyatni koʻtaradi"},
        {en:"I want to create a content strategy.",uz:"Kontent strategiya kerak"},
        {en:"This track is trending everywhere.",uz:"Trek hamma joyda trend"},
        {en:"I really like this group.",uz:"Guruh yoqadi"},
        {en:"Who is your favorite member?",uz:"Sevimli a'zong kim?"},
        {en:"The choreography is incredible.",uz:"Raqs daxshat"},
        {en:"I am working on a new project.",uz:"Yangi loyihadaman"},
        {en:"Let's make a cool edit.",uz:"Zoʻr edit qilamiz"},
        {en:"I need some inspiration.",uz:"Ilhom kerak"},
        {en:"This looks very cinematic.",uz:"Kinodek koʻrinyapti"},
        {en:"I enjoy watching action scenes.",uz:"Jang sahnalari yoqadi"},
        {en:"I'm hooked on this show.",uz:"Kasaliman buni"}
    ],
    "Study & Money": [
        {en:"I need to manage my budget.",uz:"Budjetni boshqarish kerak"},
        {en:"We need to track our expenses.",uz:"Xarajatlarni kuzatish kerak"},
        {en:"I have an exam soon.",uz:"Yaqinda imtihon"},
        {en:"Can you help me with this task?",uz:"Yordam berib yubor"},
        {en:"Let's analyze the data.",uz:"Danilarni analiz qilamiz"},
        {en:"I am preparing a presentation.",uz:"Prezentatsiya tayyorlayapman"},
        {en:"How much does it cost?",uz:"Qancha turadi?"},
        {en:"I want to save some money.",uz:"Pul yigʻmoqchiman"},
        {en:"We need to calculate the total.",uz:"Umumiy summa kerak"},
        {en:"I made an excel sheet for this.",uz:"Excel jadval qildim"},
        {en:"It's a high risk, but high reward.",uz:"Risk yuqori, foyda yuqori"},
        {en:"I need to focus on my studies.",uz:"Oʻqishga e'tibor beraman"},
        {en:"This is an important economic concept.",uz:"Muhim iqtisodiy konsepsiya"},
        {en:"Can we split the bill?",uz:"Hisobni boʻlamizmi?"},
        {en:"I'm trying to make money online.",uz:"Internetda pul ishlayapman"},
        {en:"Time is money.",uz:"Vaqt pul"},
        {en:"I need a clear plan.",uz:"Aniq reja kerak"},
        {en:"Let's check the balance.",uz:"Balansni tekshir"},
        {en:"It's a win-win situation.",uz:"Ikki tomonga ham foyda"},
        {en:"I want to reach my goals.",uz:"Maqsadga erishmoqchiman"}
    ],
    "Feelings & Opinions": [
        {en:"I'm so excited!",uz:"Juda xursandman/hayajondaman"},
        {en:"I'm looking forward to it.",uz:"Intiqlik bilan kutyapman"},
        {en:"I am feeling confident.",uz:"Oʻzimga ishonaman"},
        {en:"Don't give up!",uz:"Taslim boʻlma!"},
        {en:"Believe in yourself.",uz:"Oʻzingga ishon"},
        {en:"I am so proud of you.",uz:"Siz bilan faxrlanaman"},
        {en:"Calm down, everything is fine.",uz:"Tinchlan, hammasi joyida"},
        {en:"It's a piece of cake.",uz:"Juda oson"},
        {en:"I'm so tired today.",uz:"Bugun charchadim"},
        {en:"It's totally worth it.",uz:"Shunga arziydi mutlaqo"},
        {en:"I don't mind.",uz:"Qarshiligim yoʻq"},
        {en:"No way!",uz:"Boʻlishi mumkin emas!"},
        {en:"That's hilarious!",uz:"Juda kulgili"},
        {en:"I'm confused.",uz:"Ikkilanib qoldim"},
        {en:"It's up to you.",uz:"Oʻzing bilasan"},
        {en:"You can do it!",uz:"Uddalaysan!"},
        {en:"That's awesome!",uz:"Daxshat!"},
        {en:"I completely agree.",uz:"Mutlaqo qoʻshilaman"},
        {en:"I disagree.",uz:"Qoʻshilmayman"},
        {en:"Let's look at the bright side.",uz:"Yaxshi tomonlama qaraymiz"}
    ],
    "Street & Home Life": [
        {en:"What's for dinner?",uz:"Kechki ovqatga nima bor?"},
        {en:"I need to clean my room.",uz:"Xonani tozalash kerak"},
        {en:"Can you turn up the volume?",uz:"Ovozni baland qil"},
        {en:"Turn off the lights, please.",uz:"Chiroqni oʻchir"},
        {en:"Where are my keys?",uz:"Kalitlarim qayerda?"},
        {en:"I am going out with friends.",uz:"Koʻchaga chiqqani ketyapman"},
        {en:"It's freezing outside.",uz:"Tashqarida daxshat sovuq"},
        {en:"It's hot today.",uz:"Bugun issiq"},
        {en:"I need to buy some groceries.",uz:"Oziq-ovqat olish kerak"},
        {en:"I'll be right back.",uz:"Srazi qaytaman"},
        {en:"Take your time.",uz:"Shoshilma"},
        {en:"Make yourself at home.",uz:"Uyingdek koʻr"},
        {en:"Can you pass me the water?",uz:"Suvni uzatvor"},
        {en:"I'm starving!",uz:"Ochlikdan oʻlyapman"},
        {en:"I am full.",uz:"Qornim toʻq"},
        {en:"Let's grab a coffee.",uz:"Kofe ichamiz"},
        {en:"Where is the nearest store?",uz:"Eng yaqin doʻkon qayerda?"},
        {en:"The traffic is terrible.",uz:"Probka yomon"},
        {en:"Watch out!",uz:"Ehtiyot boʻl!"},
        {en:"We made it!",uz:"Uddaladik/Yetib keldik!"}
    ]
};

// ─────────────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────────────
let currentWordFilter = 'all';
let currentToBeMode = 'pos';
let currentPhraseTab = Object.keys(PHRASES)[0];
let learnedWords = new Set(JSON.parse(localStorage.getItem('learnedWords') || '[]'));
let streak = parseInt(localStorage.getItem('streak') || '1');

// ─────────────────────────────────────────────────────
// WORD BANK
// ─────────────────────────────────────────────────────
function renderWords() {
    const query = document.getElementById('wordSearch').value.toLowerCase();
    const grid = document.getElementById('wordGrid');
    const filtered = WORDS.filter(w => {
        const matchCat = currentWordFilter === 'all' || w.cat === currentWordFilter;
        const matchQ = !query || w.en.toLowerCase().includes(query) || w.uz.toLowerCase().includes(query);
        return matchCat && matchQ;
    });

    if (!filtered.length) {
        grid.innerHTML = '<div class="no-results">No words found 🔍</div>';
        return;
    }

    grid.innerHTML = filtered.map(w => {
        const isLearned = learnedWords.has(w.en);
        const catLabel = {verb:'Verb',noun:'Noun',adj:'Adjective',con:'Connector'}[w.cat];
        return `
    <div class="word-card" onclick="toggleCard(this)">
      <div class="word-card-inner">
        <div class="word-face word-front">
          <div class="word-en">${w.en}</div>
          <div class="word-cat-badge">${catLabel}</div>
        </div>
        <div class="word-face word-back">
          <div class="word-uz">${w.uz}</div>
          <button class="word-mark-btn ${isLearned?'learned':''}" onclick="markLearned(event,'${w.en}')">${isLearned?'✓ Learned':'Mark Learned'}</button>
        </div>
      </div>
    </div>`;
    }).join('');
}

function toggleCard(el) { el.classList.toggle('flipped'); }

function markLearned(e, word) {
    e.stopPropagation();
    if (learnedWords.has(word)) {
        learnedWords.delete(word);
    } else {
        learnedWords.add(word);
    }
    localStorage.setItem('learnedWords', JSON.stringify([...learnedWords]));
    updateProgress();
    renderWords();
}

function setWordFilter(cat, btn) {
    currentWordFilter = cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderWords();
}

function filterWords() { renderWords(); }

// ─────────────────────────────────────────────────────
// PROGRESS
// ─────────────────────────────────────────────────────
function updateProgress() {
    const count = Math.min(learnedWords.size, 10);
    document.getElementById('learnedCount').textContent = learnedWords.size;
    document.getElementById('progressBar').style.width = `${(count / 10) * 100}%`;
    // chips
    const chips = document.getElementById('progressChips');
    const recent = [...learnedWords].slice(-5);
    chips.innerHTML = recent.map(w => `<span class="chip">${w}</span>`).join('');
}

// ─────────────────────────────────────────────────────
// TO BE
// ─────────────────────────────────────────────────────
function renderToBe() {
    const grid = document.getElementById('tobeGrid');
    const rows = TOBE_DATA[currentToBeMode];
    grid.innerHTML = rows.map(r => `
    <div class="tobe-row">
      <div class="tobe-formula">
        <span class="tobe-token">${r.subject}</span>
        <span class="tobe-arrow">+</span>
        <span class="tobe-token">${r.verb}</span>
        <span class="tobe-arrow">→</span>
        <span class="tobe-result">${r.short}</span>
      </div>
      <div class="tobe-uz">${r.uz}</div>
      <div class="tobe-example">
        <button class="tts-btn" onclick="speak('${r.example.replace(/'/g,"\\'")}')" title="Listen">🔊</button>
        <em>${r.example}</em>
      </div>
    </div>`).join('');
}

function setToBeMode(mode, btn) {
    currentToBeMode = mode;
    document.querySelectorAll('.tobe-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderToBe();
}

// ─────────────────────────────────────────────────────
// PHRASES
// ─────────────────────────────────────────────────────
function renderPhraseTabs() {
    const container = document.getElementById('phraseTabs');
    container.innerHTML = Object.keys(PHRASES).map(cat => `
    <button class="phrase-tab ${cat===currentPhraseTab?'active':''}" onclick="setPhraseTab('${cat}',this)">${cat}</button>
  `).join('');
}

function setPhraseTab(cat, btn) {
    currentPhraseTab = cat;
    document.querySelectorAll('.phrase-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPhrases();
}

function renderPhrases() {
    const list = document.getElementById('phrasesList');
    const phrases = PHRASES[currentPhraseTab];
    list.innerHTML = phrases.map((p,i) => `
    <div class="phrase-card" onclick="togglePhrase(this)">
      <div class="phrase-top">
        <div class="phrase-en">${p.en}</div>
        <div class="phrase-actions">
          <button class="tts-btn" onclick="speakStop(event,'${p.en.replace(/'/g,"\\'")}')" title="Listen">🔊</button>
          <span style="color:var(--text-muted);font-size:12px;">tap</span>
        </div>
      </div>
      <div class="phrase-uz">${p.uz}</div>
    </div>`).join('');
}

function togglePhrase(el) { el.classList.toggle('revealed'); }

function speakStop(e, text) {
    e.stopPropagation();
    speak(text);
}

// ─────────────────────────────────────────────────────
// TTS
// ─────────────────────────────────────────────────────
function speak(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const eng = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural'))) || voices.find(v => v.lang.startsWith('en'));
    if (eng) u.voice = eng;
    window.speechSynthesis.speak(u);
}

// ─────────────────────────────────────────────────────
// QUIZ
// ─────────────────────────────────────────────────────
let quizQ = [], quizIdx = 0, quizScore = 0, quizAnswered = false;

function buildQuizPool() {
    const pool = [];
    WORDS.forEach(w => pool.push({type:'word', en:w.en, uz:w.uz}));
    Object.values(PHRASES).forEach(arr => arr.forEach(p => pool.push({type:'phrase', en:p.en, uz:p.uz})));
    return pool;
}

function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

function startQuiz() {
    const pool = shuffle(buildQuizPool()).slice(0, 10);
    quizQ = pool;
    quizIdx = 0;
    quizScore = 0;
    renderQuestion();
}

function renderQuestion() {
    const wrap = document.getElementById('quizWrap');
    if (quizIdx >= quizQ.length) { showScorecard(); return; }
    quizAnswered = false;
    const q = quizQ[quizIdx];
    const allUz = buildQuizPool().map(x => x.uz);
    const wrongPool = shuffle(allUz.filter(u => u !== q.uz)).slice(0, 3);
    const options = shuffle([q.uz, ...wrongPool]);

    wrap.innerHTML = `
    <div class="quiz-progress">
      <span class="quiz-q-label">Question ${quizIdx+1} / ${quizQ.length}</span>
      <span class="quiz-score">Score: ${quizScore}</span>
    </div>
    <div class="quiz-prog-bar"><div class="quiz-prog-fill" style="width:${(quizIdx/quizQ.length)*100}%"></div></div>
    <div class="quiz-question">
      <div class="quiz-q-type">${q.type === 'word' ? 'WORD' : 'PHRASE'} — Choose Uzbek translation</div>
      <div class="quiz-q-text">${q.en}</div>
    </div>
    <div class="quiz-options">
      ${options.map(opt => `<button class="quiz-opt" onclick="selectOpt(this,'${opt.replace(/'/g,"\\'")}','${q.uz.replace(/'/g,"\\'")}')">${opt}</button>`).join('')}
    </div>
    <div id="quizFeedback"></div>
    <button class="quiz-next-btn hidden" id="quizNextBtn" onclick="nextQuestion()">Next Question →</button>
  `;
}

function selectOpt(btn, chosen, correct) {
    if (quizAnswered) return;
    quizAnswered = true;
    const opts = document.querySelectorAll('.quiz-opt');
    opts.forEach(o => o.disabled = true);
    const fb = document.getElementById('quizFeedback');
    if (chosen === correct) {
        btn.classList.add('correct');
        quizScore++;
        fb.className = 'quiz-feedback correct-fb';
        fb.textContent = '✅ Correct! Well done!';
    } else {
        btn.classList.add('wrong');
        opts.forEach(o => { if (o.textContent.trim() === correct) o.classList.add('correct'); });
        fb.className = 'quiz-feedback wrong-fb';
        fb.textContent = `❌ Wrong! Correct: "${correct}"`;
    }
    document.getElementById('quizNextBtn').classList.remove('hidden');
}

function nextQuestion() { quizIdx++; renderQuestion(); }

function showScorecard() {
    const pct = Math.round((quizScore / quizQ.length) * 100);
    let emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '👍' : '💪';
    let msg = pct >= 90 ? "Outstanding! You're a star!" : pct >= 70 ? "Great job! Keep it up!" : pct >= 50 ? "Good effort! Practice more." : "Keep studying, you'll get there!";
    document.getElementById('quizWrap').innerHTML = `
    <div class="scorecard">
      <div class="scorecard-emoji">${emoji}</div>
      <h3>${msg}</h3>
      <div class="score-pct">${pct}%</div>
      <p>You got ${quizScore} out of ${quizQ.length} questions correct.</p>
      <button class="btn-primary" onclick="startQuiz()">Try Again</button>
    </div>`;
}

// ─────────────────────────────────────────────────────
// SCROLL TOP
// ─────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 300);
});

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// ─────────────────────────────────────────────────────
// STREAK
// ─────────────────────────────────────────────────────
function initStreak() {
    const today = new Date().toDateString();
    const last = localStorage.getItem('lastVisit');
    if (!last) {
        localStorage.setItem('lastVisit', today);
        localStorage.setItem('streak', '1');
        streak = 1;
    } else if (last !== today) {
        const diff = (new Date(today) - new Date(last)) / 86400000;
        streak = diff <= 1 ? streak + 1 : 1;
        localStorage.setItem('streak', String(streak));
        localStorage.setItem('lastVisit', today);
    }
    document.getElementById('streakCount').textContent = streak;
}

// ─────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────
window.speechSynthesis && window.speechSynthesis.getVoices();
initStreak();
renderWords();
renderToBe();
renderPhraseTabs();
renderPhrases();
updateProgress();