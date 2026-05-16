const philosophers = [
  { name:'Søren Kierkegaard', year:'1813–1855', initials:'SK', concepts:'Anxiety, leap of faith, subjectivity', influence:'Existentialism, theology, psychology of inwardness', critique:'Accused of over-privileging individual inwardness against public life.', quote:'Life can only be understood backwards; but it must be lived forwards.' },
  { name:'Friedrich Nietzsche', year:'1844–1900', initials:'FN', concepts:'Nihilism, will to power, eternal recurrence, genealogy', influence:'Existentialism, post-structuralism, psychoanalysis, literary theory', critique:'Often misread as endorsing crude domination; his aphoristic style resists system-building.', quote:'He who has a why to live can bear almost any how.' },
  { name:'Martin Heidegger', year:'1889–1976', initials:'MH', concepts:'Being, Dasein, thrownness, technology', influence:'Phenomenology, hermeneutics, existentialism, deconstruction', critique:'His political involvement remains ethically catastrophic and inseparable from reception debates.', quote:'Language is the house of Being.' },
  { name:'Ludwig Wittgenstein', year:'1889–1951', initials:'LW', concepts:'Language-games, forms of life, limits of language', influence:'Analytic philosophy, ordinary language philosophy, philosophy of mind', critique:'Rejects grand metaphysics so sharply that some readers see his work as therapeutic rather than constructive.', quote:'The limits of my language mean the limits of my world.' },
  { name:'Jean-Paul Sartre', year:'1905–1980', initials:'JS', concepts:'Freedom, bad faith, nothingness, responsibility', influence:'Existentialism, political theory, literature', critique:'His absolute freedom can seem too voluntarist against material and psychological constraints.', quote:'Existence precedes essence.' },
  { name:'Hannah Arendt', year:'1906–1975', initials:'HA', concepts:'Action, plurality, natality, totalitarianism', influence:'Political philosophy, ethics, public sphere theory', critique:'Her distinctions between labor, work, and action can appear too rigid.', quote:'The sad truth is that most evil is done by people who never make up their minds to be good or evil.' },
  { name:'Albert Camus', year:'1913–1960', initials:'AC', concepts:'Absurd, revolt, lucidity, measure', influence:'Existential literature, ethics, anti-totalitarian thought', critique:'His refusal of systematic philosophy is sometimes taken as philosophical incompleteness.', quote:'One must imagine Sisyphus happy.' },
  { name:'Michel Foucault', year:'1926–1984', initials:'MF', concepts:'Power/knowledge, discourse, discipline, genealogy', influence:'Critical theory, sociology, history of medicine, cultural studies', critique:'His account of power sometimes appears to weaken normative grounds for resistance.', quote:'Where there is power, there is resistance.' },
  { name:'Jacques Derrida', year:'1930–2004', initials:'JD', concepts:'Deconstruction, différance, trace, supplement', influence:'Literary theory, law, theology, architecture', critique:'Frequently accused of obscurity, though his target is often the hidden structure of clarity itself.', quote:'There is nothing outside the text.' },
  { name:'Gilles Deleuze', year:'1925–1995', initials:'GD', concepts:'Difference, becoming, rhizome, desire', influence:'Aesthetics, political theory, cinema theory, posthumanism', critique:'His conceptual creativity can become difficult to operationalize without distortion.', quote:'A concept is a brick. It can be used to build a courthouse of reason. Or it can be thrown through the window.' },
  { name:'Jean Baudrillard', year:'1929–2007', initials:'JB', concepts:'Hyperreality, simulacra, media, symbolic exchange', influence:'Media theory, cultural criticism, cyberculture', critique:'His style can blur diagnosis and provocation until critique itself becomes theatrical.', quote:'The simulacrum is never what hides the truth—it is truth that hides the fact that there is none.' },
  { name:'Slavoj Žižek', year:'1949–', initials:'SZ', concepts:'Ideology, Lacan, Hegel, contradiction', influence:'Contemporary critical theory, film analysis, public philosophy', critique:'His speed and breadth produce dazzling synthesis but also charges of inconsistency.', quote:'We feel free because we lack the very language to articulate our unfreedom.' }
];

const concepts = {
  Nihilism: {
    beginner: 'Nihilism is the feeling that inherited meanings have collapsed. It asks: what remains when old gods, old morals, and old certainties no longer command belief?',
    intermediate: 'In Nietzsche, nihilism is not mere pessimism but a historical diagnosis: Western metaphysics devalues this world by grounding value beyond it. When that beyond collapses, values lose their guarantee.',
    advanced: 'Nihilism names the self-overcoming crisis of Platonism-Christianity: the will to truth destroys the metaphysical world that once sustained truth as absolute. It is both disease and threshold.',
    example: 'A person achieves every social goal yet feels empty because the script itself no longer persuades them.',
    metaphor: 'A cathedral whose stained glass still glows, though no one believes the liturgy beneath it.'
  },
  Existentialism: {
    beginner: 'Existentialism says human beings are not born with a fixed essence. We become ourselves through choices, responsibility, and confrontation with anxiety.',
    intermediate: 'For Sartre, existence precedes essence: consciousness is a lack, always projecting itself beyond what it already is. Freedom is therefore unavoidable and burdensome.',
    advanced: 'Existentialism radicalizes subjectivity by locating meaning in situated projection rather than metaphysical nature. It makes ontology ethically charged: to be is to answer for oneself.',
    example: 'Choosing a life path when no external authority can fully justify it for you.',
    metaphor: 'A blank stage where the actor discovers the role only while performing it.'
  },
  Absurdism: {
    beginner: 'Absurdism is the clash between our hunger for meaning and the silence of the universe.',
    intermediate: 'Camus refuses both suicide and false hope. The absurd person lives lucidly, without appeal, transforming meaninglessness into revolt.',
    advanced: 'The absurd is not in the world or mind alone but in their relation: the disproportion between rational desire and ontological indifference.',
    example: 'Working, loving, and creating even while knowing no cosmic guarantee validates any of it.',
    metaphor: 'A man pushing a stone uphill while the mountain remains silent.'
  },
  Phenomenology: {
    beginner: 'Phenomenology studies experience as it appears from the first-person point of view.',
    intermediate: 'Husserl and Heidegger shift philosophy from detached objects to lived appearance, intentionality, embodiment, and worldhood.',
    advanced: 'Phenomenology suspends naturalistic assumptions to disclose structures of givenness: horizon, temporality, embodiment, care, and being-in-the-world.',
    example: 'Not asking what a chair is chemically, but how it appears as something usable, familiar, near, or threatening.',
    metaphor: 'Cleaning a window not to worship the glass, but to see how seeing itself happens.'
  },
  Postmodernism: {
    beginner: 'Postmodernism questions grand stories that claim to explain history, truth, culture, or identity once and for all.',
    intermediate: 'It examines how power, language, media, and institutions construct what appears natural or universal.',
    advanced: 'Postmodern critique destabilizes metanarratives by showing how truth-regimes emerge through discourse, difference, repetition, and institutional authorization.',
    example: 'Questioning why one version of “normal life” is treated as neutral while others are marked as deviant.',
    metaphor: 'A museum label that reveals the frame has been curating your vision all along.'
  },
  Structuralism: {
    beginner: 'Structuralism says meaning comes from relations inside a system, not from isolated things.',
    intermediate: 'Language, myths, kinship, and culture are read as structures whose differences generate meaning.',
    advanced: 'The structuralist move displaces subject-centered interpretation by privileging synchronic systems of differential relations over individual intention.',
    example: 'A word has meaning because it differs from other words in a language system.',
    metaphor: 'A chess piece whose identity depends on the whole board, not its material.'
  },
  Consciousness: {
    beginner: 'Consciousness is the fact that experience feels like something from within.',
    intermediate: 'Philosophy asks whether consciousness can be reduced to brain activity, computation, embodiment, or relational process.',
    advanced: 'The hard problem concerns subjective phenomenal character: why physical processes are accompanied by qualitative givenness at all.',
    example: 'A machine may report pain, but the question remains whether there is felt suffering inside.',
    metaphor: 'A lamp that illuminates the room and also somehow reveals that it is illuminating.'
  },
  Being: {
    beginner: 'Being asks what it means for anything to be at all.',
    intermediate: 'Heidegger argues that Western thought forgot the question of Being by focusing only on beings—objects, entities, things.',
    advanced: 'Being is not an object but the clearing in which entities become intelligible; Dasein is the being for whom Being is an issue.',
    example: 'Before asking what a tool is made of, ask how it shows up as useful within a world of purposes.',
    metaphor: 'The invisible openness that lets a landscape appear.'
  },
  Hyperreality: {
    beginner: 'Hyperreality is when images, media, and simulations feel more real than reality itself.',
    intermediate: 'For Baudrillard, signs no longer merely represent reality; they circulate independently and produce reality-effects.',
    advanced: 'Simulacra mark the implosion of referent and representation: the map does not cover the territory; it precedes and organizes it.',
    example: 'Experiencing a city mainly through Instagram aesthetics before encountering the actual place.',
    metaphor: 'A mirror maze where the original face has quietly disappeared.'
  },
  'Eternal Recurrence': {
    beginner: 'Eternal recurrence asks whether you could affirm your life if you had to live it again forever.',
    intermediate: 'Nietzsche uses it as an existential test: can you love your fate so radically that repetition becomes blessing rather than curse?',
    advanced: 'As thought-experiment, cosmological provocation, and ethical intensifier, recurrence converts time into a criterion of affirmation.',
    example: 'Choosing in such a way that you would not need to erase your life afterward.',
    metaphor: 'A circle of fire that asks whether your steps can become a dance.'
  }
};

const library = [
  { title:'Nietzsche: The Death of God and the Birth of Value', type:'Essay', tags:'nihilism value morality', text:'Nietzsche’s announcement of the death of God is not a slogan of atheism but a civilizational event. It means the highest values have lost their transcendent guarantee. The question becomes not whether meaning exists somewhere else, but whether human beings can create values strong enough to survive lucidity.' },
  { title:'Heidegger: Technology as Enframing', type:'Manuscript note', tags:'technology being heidegger ai', text:'Technology is not merely a collection of devices. For Heidegger, modern technology reveals the world as standing-reserve: everything appears as resource, inventory, data, optimization. The danger is not machines, but a mode of revealing that makes every being calculable.' },
  { title:'Camus: The Ethics of Revolt', type:'Reading fragment', tags:'absurdism revolt camus meaning', text:'Camus begins with absurdity, but refuses despair. Revolt is the dignity of a consciousness that says no to humiliation and yes to shared limits. It does not solve the silence of the universe; it turns that silence into responsibility.' },
  { title:'Foucault: Power, Body, Archive', type:'Lecture map', tags:'power knowledge foucault discipline', text:'Power is not only repressive. It produces bodies, categories, norms, institutions, and subjectivities. The archive is not simply where documents rest; it is the law of what can be said, classified, punished, treated, and remembered.' },
  { title:'Deleuze: Becoming and the Rhizome', type:'Concept file', tags:'deleuze becoming rhizome desire', text:'Deleuze invites thought away from fixed identity and toward becoming. A rhizome has no single trunk, no origin that commands the whole. It spreads by connection, rupture, multiplicity, and unexpected alliance.' },
  { title:'AI and the Question of Consciousness', type:'Research draft', tags:'ai consciousness agi ethics posthumanism', text:'Artificial intelligence turns philosophy of mind into public infrastructure. If intelligence can be simulated, we must ask whether consciousness, agency, moral status, and responsibility can also migrate beyond biology—or whether computation only imitates the surface of thought.' }
];

const films = [
  { title:'The Tree of Life', themes:['Grace versus nature','Memory as prayer','Cosmic scale and childhood intimacy'], essay:'Malick turns family memory into metaphysical cinema: the private grief of a household opens into the birth of stars, suggesting that existence is both wound and gift.' },
  { title:'Stalker', themes:['Faith under ruin','Zone as spiritual test','Desire and contamination'], essay:'Tarkovsky treats space as moral pressure. The Zone is less a location than an interior ordeal where desire becomes visible and dangerous.' },
  { title:'Persona', themes:['Identity collapse','Silence as violence','Face as philosophical surface'], essay:'Bergman strips cinema to face, voice, and fracture. Selfhood becomes porous, performative, and terrifyingly dependent on the gaze of another.' },
  { title:'The Seventh Seal', themes:['Death and silence','Faith after plague','The chessboard as metaphysical image'], essay:'A knight plays chess with Death, but the deeper game is between longing and silence. Bergman’s medieval world becomes modern existential anxiety in costume.' },
  { title:'2001: A Space Odyssey', themes:['Evolutionary mystery','AI and alien intelligence','Technology as ritual object'], essay:'Kubrick films intelligence as an abyss: bone, spaceship, monolith, and machine become stages in a ceremony humans barely understand.' },
  { title:'Synecdoche, New York', themes:['Life as theater','Infinite self-representation','Mortality and failed totality'], essay:'Kaufman imagines art as an impossible archive of life. The more the protagonist tries to represent existence, the more existence exceeds the representation.' }
];

const quotes = [
  { q:'One must imagine Sisyphus happy.', a:'Albert Camus', analysis:'Camus does not deny suffering. He denies that suffering must be given metaphysical redemption before life can be affirmed.' },
  { q:'Language is the house of Being.', a:'Martin Heidegger', analysis:'For Heidegger, language is not merely a tool; it is the clearing where world and meaning become inhabitable.' },
  { q:'Where there is power, there is resistance.', a:'Michel Foucault', analysis:'Power is relational and productive, which means resistance is not outside power but immanent to its networks.' },
  { q:'The limits of my language mean the limits of my world.', a:'Ludwig Wittgenstein', analysis:'The sentence marks how thought depends on forms of expression, grammar, and shared life.' },
  { q:'Existence precedes essence.', a:'Jean-Paul Sartre', analysis:'Human beings are not completed definitions; they are projects forced to answer for themselves.' },
  { q:'To think is to differ.', a:'Gilles Deleuze', analysis:'Thinking begins when habit cracks and difference forces the mind to create a concept.' }
];

const heroQuotes = [
  '“He who has a why to live can bear almost any how.” — Friedrich Nietzsche',
  '“Language is the house of Being.” — Martin Heidegger',
  '“One must imagine Sisyphus happy.” — Albert Camus',
  '“Where there is power, there is resistance.” — Michel Foucault',
  '“The limits of my language mean the limits of my world.” — Ludwig Wittgenstein'
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: .12 });
  $$('.reveal').forEach(el => observer.observe(el));
}

function initProgress() {
  const bar = $('#progress');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = `${Math.max(0, scrollY / max) * 100}%`;
  });
}

function initHeroQuote() {
  let i = 0;
  setInterval(() => {
    i = (i + 1) % heroQuotes.length;
    const el = $('#heroQuote');
    el.animate([{ opacity: 1, transform:'translateY(0)' }, { opacity: 0, transform:'translateY(8px)' }], { duration: 400, easing:'ease' }).onfinish = () => {
      el.textContent = heroQuotes[i];
      el.animate([{ opacity: 0, transform:'translateY(8px)' }, { opacity: 1, transform:'translateY(0)' }], { duration: 700, easing:'ease' });
    };
  }, 5200);
}

function initTimeline() {
  const root = $('#timeline');
  root.innerHTML = philosophers.map((p, index) => `
    <div class="timeline-item reveal" style="transition-delay:${Math.min(index * .04, .35)}s">
      <div class="timeline-dot"></div>
      <article class="philosopher-card glass">
        <div class="portrait" aria-hidden="true">${p.initials}</div>
        <div>
          <p class="eyebrow">${p.year}</p>
          <h3>${p.name}</h3>
          <p>${p.concepts}</p>
        </div>
        <button class="open-link" data-philosopher="${index}">Open dossier →</button>
      </article>
    </div>
  `).join('');
  root.querySelectorAll('[data-philosopher]').forEach(button => {
    button.addEventListener('click', () => openPhilosopher(Number(button.dataset.philosopher)));
  });
}

function openPhilosopher(index) {
  const p = philosophers[index];
  $('#modalContent').innerHTML = `
    <p class="eyebrow">Philosopher dossier</p>
    <h2>${p.name}</h2>
    <p>${p.year}</p>
    <dl>
      <dt>Core concepts</dt><dd>${p.concepts}</dd>
      <dt>Influence</dt><dd>${p.influence}</dd>
      <dt>Critique</dt><dd>${p.critique}</dd>
      <dt>Famous quote</dt><dd>“${p.quote}”</dd>
    </dl>
  `;
  $('#modal').showModal();
}

function initGraph() {
  const root = $('#influenceGraph');
  const coords = [
    [15,70],[23,35],[38,24],[38,66],[51,44],[60,74],[67,28],[76,50],[86,24],[86,74],[52,16],[72,84]
  ];
  const links = [[0,4],[1,2],[1,6],[1,7],[2,8],[2,9],[3,8],[4,6],[5,7],[7,8],[8,9],[9,10],[10,11],[6,11],[7,9]];
  root.innerHTML = links.map(([a,b]) => {
    const [x1,y1] = coords[a], [x2,y2] = coords[b];
    const dx = x2-x1, dy = y2-y1;
    const length = Math.sqrt(dx*dx + dy*dy);
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
    return `<span class="graph-line" style="left:${x1}%;top:${y1}%;width:${length}%;transform:rotate(${angle}deg)"></span>`;
  }).join('') + philosophers.map((p, i) => `<button class="graph-node" style="left:${coords[i][0]}%;top:${coords[i][1]}%" data-philosopher="${i}">${p.name.split(' ').pop()}</button>`).join('');
  root.querySelectorAll('[data-philosopher]').forEach(button => button.addEventListener('click', () => openPhilosopher(Number(button.dataset.philosopher))));
}

let activeConcept = 'Nihilism';
let activeLevel = 'beginner';
function renderConcepts() {
  $('#conceptNodes').innerHTML = Object.keys(concepts).map(name => `<button class="concept-node ${name === activeConcept ? 'active' : ''}" data-concept="${name}">${name}</button>`).join('');
  $('#conceptNodes').querySelectorAll('[data-concept]').forEach(button => button.addEventListener('click', () => {
    activeConcept = button.dataset.concept;
    renderConcepts();
    renderConceptDetail();
  }));
}
function renderConceptDetail() {
  const c = concepts[activeConcept];
  $('#conceptTitle').textContent = activeConcept;
  $('#conceptBody').textContent = c[activeLevel];
  $('#conceptExample').textContent = c.example;
  $('#conceptMetaphor').textContent = c.metaphor;
}
function initLevels() {
  $$('.level-tabs button').forEach(button => button.addEventListener('click', () => {
    $$('.level-tabs button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    activeLevel = button.dataset.level;
    renderConceptDetail();
  }));
}

function localAI(question, mode) {
  const q = question.toLowerCase();
  let topic = 'pertanyaanmu';
  if (q.includes('nietzsche')) topic = 'Nietzsche';
  if (q.includes('camus')) topic = 'Camus';
  if (q.includes('heidegger')) topic = 'Heidegger';
  if (q.includes('foucault')) topic = 'Foucault';
  if (q.includes('ai') || q.includes('agi')) topic = 'AI dan kesadaran';

  const base = {
    akademik: `${topic} dapat dibaca sebagai masalah struktur makna. Secara akademik, pertanyaan utamanya bukan hanya “apa definisinya?”, melainkan kondisi apa yang membuat konsep itu mungkin, bagaimana ia bekerja dalam sejarah, dan konsekuensi etis apa yang lahir darinya. Jika kita memadatkannya: filsafat modern bergerak dari kepastian metafisik menuju krisis makna, bahasa, tubuh, kekuasaan, dan teknologi.`,
    puitis: `${topic} adalah semacam ruangan sunyi. Kita masuk bukan untuk menemukan jawaban yang langsung selesai, tetapi untuk mendengar gema dari pertanyaan yang lebih tua dari diri kita. Filsafat di sini menjadi cahaya redup: tidak menghapus gelap, tetapi membuat gelap bisa ditatap.`,
    sederhana: `${topic} bisa dipahami begini: filsafat membantu kita melihat hal yang biasanya kita anggap biasa. Ia bertanya: kenapa hidup harus bermakna, siapa yang menentukan benar-salah, apakah diri kita sungguh bebas, dan apakah teknologi membuat manusia makin sadar atau makin terasing?`,
    debat: `Saya akan menantang premisnya. Apakah ${topic} benar-benar membutuhkan jawaban tunggal? Mungkin pencarian jawaban final justru bagian dari masalah. Nietzsche akan curiga pada kebutuhan akan kepastian; Camus akan meminta keberanian hidup tanpa kepastian; Foucault akan bertanya: siapa yang diuntungkan oleh definisi itu?`
  };
  return base[mode] || base.akademik;
}

function initChat() {
  const log = $('#chatLog');
  const form = $('#chatForm');
  const input = $('#chatInput');
  let mode = 'akademik';
  const saved = JSON.parse(localStorage.getItem('mpa-chat') || '[]');
  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = `msg ${who}`;
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }
  if (saved.length === 0) addMsg('Selamat datang. Tanyakan konsep sulit, bandingkan filsuf, atau minta analogi eksistensial.', 'ai');
  saved.forEach(m => addMsg(m.text, m.who));

  $$('.mode').forEach(button => button.addEventListener('click', () => {
    $$('.mode').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    mode = button.dataset.mode;
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    addMsg(question, 'user');
    const ai = addMsg('', 'ai');
    const answer = localAI(question, mode);
    let i = 0;
    const timer = setInterval(() => {
      ai.textContent = answer.slice(0, i++);
      log.scrollTop = log.scrollHeight;
      if (i > answer.length) {
        clearInterval(timer);
        const messages = [...log.querySelectorAll('.msg')].slice(-20).map(el => ({ text: el.textContent, who: el.classList.contains('user') ? 'user' : 'ai' }));
        localStorage.setItem('mpa-chat', JSON.stringify(messages));
      }
    }, 12);
  });
}

let activeLibrary = 0;
function renderLibrary(filter = '') {
  const items = library.filter(item => `${item.title} ${item.type} ${item.tags} ${item.text}`.toLowerCase().includes(filter.toLowerCase()));
  $('#libraryGrid').innerHTML = items.map((item, i) => `
    <article class="library-card glass reveal visible">
      <div>
        <p class="eyebrow">${item.type}</p>
        <h3>${item.title}</h3>
        <p>${item.text.slice(0, 150)}...</p>
      </div>
      <button data-library="${library.indexOf(item)}">Open text →</button>
    </article>
  `).join('');
  $('#libraryGrid').querySelectorAll('[data-library]').forEach(button => button.addEventListener('click', () => openLibrary(Number(button.dataset.library))));
}
function openLibrary(index) {
  activeLibrary = index;
  const item = library[index];
  $('#readerTitle').textContent = item.title;
  $('#readerText').textContent = item.text;
  $('#noteBox').value = localStorage.getItem(`mpa-note-${item.title}`) || '';
  $('#bookmarkBtn').textContent = localStorage.getItem(`mpa-bookmark-${item.title}`) ? 'Bookmarked' : 'Bookmark';
  location.hash = 'reader';
}
function initLibrary() {
  renderLibrary();
  $('#searchInput').addEventListener('input', e => renderLibrary(e.target.value));
  $('#noteBox').addEventListener('input', e => {
    const item = library[activeLibrary];
    localStorage.setItem(`mpa-note-${item.title}`, e.target.value);
  });
  $('#bookmarkBtn').addEventListener('click', () => {
    const item = library[activeLibrary];
    const key = `mpa-bookmark-${item.title}`;
    if (localStorage.getItem(key)) localStorage.removeItem(key); else localStorage.setItem(key, 'true');
    $('#bookmarkBtn').textContent = localStorage.getItem(key) ? 'Bookmarked' : 'Bookmark';
  });
  $('#clearBookmarks').addEventListener('click', () => {
    Object.keys(localStorage).forEach(k => { if (k.startsWith('mpa-bookmark-')) localStorage.removeItem(k); });
    $('#bookmarkBtn').textContent = 'Bookmark';
  });
}

function initCinema() {
  $('#cinemaGrid').innerHTML = films.map(f => `
    <article class="cinema-card glass reveal visible">
      <p class="eyebrow">Cinema essay</p>
      <h3>${f.title}</h3>
      <p>${f.essay}</p>
      <ul>${f.themes.map(t => `<li>${t}</li>`).join('')}</ul>
    </article>
  `).join('');
}

function initQuotesWall() {
  const positions = [[7,18],[46,12],[18,42],[58,42],[10,70],[50,74]];
  $('#quotesWall').innerHTML = quotes.map((item, i) => `<button class="quote-chip" style="left:${positions[i][0]}%;top:${positions[i][1]}%;animation-delay:${-i * 1.7}s" data-quote="${i}">“${item.q}” — ${item.a}</button>`).join('');
  $('#quotesWall').querySelectorAll('[data-quote]').forEach(button => button.addEventListener('click', () => {
    const item = quotes[Number(button.dataset.quote)];
    $('#modalContent').innerHTML = `<p class="eyebrow">Quote analysis</p><h2>“${item.q}”</h2><p>— ${item.a}</p><p>${item.analysis}</p>`;
    $('#modal').showModal();
  }));
}

function initThemeAndMenu() {
  $('#themeBtn').addEventListener('click', () => {
    const root = document.documentElement;
    const light = root.dataset.theme !== 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    $('#themeBtn').textContent = light ? 'Dark' : 'Light';
  });
  $('#menuBtn').addEventListener('click', () => $('#mobilePanel').classList.toggle('open'));
  $('#mobilePanel').querySelectorAll('a').forEach(a => a.addEventListener('click', () => $('#mobilePanel').classList.remove('open')));
  $('#closeModal').addEventListener('click', () => $('#modal').close());
}

function initAmbientCanvas() {
  const canvas = $('#ambient-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  function resize() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    particles = Array.from({ length: Math.min(90, Math.floor(innerWidth / 16)) }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.8 + .35,
      vx: (Math.random() - .5) * .18,
      vy: (Math.random() - .5) * .18
    }));
  }
  function draw() {
    ctx.clearRect(0,0,innerWidth,innerHeight);
    ctx.fillStyle = 'rgba(226, 199, 130, .55)';
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
      if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
    });
    ctx.strokeStyle = 'rgba(226, 199, 130, .08)';
    for (let i=0;i<particles.length;i++) for (let j=i+1;j<particles.length;j++) {
      const a = particles[i], b = particles[j], d = Math.hypot(a.x-b.x, a.y-b.y);
      if (d < 125) { ctx.globalAlpha = 1 - d/125; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); ctx.globalAlpha = 1; }
    }
    requestAnimationFrame(draw);
  }
  resize(); draw(); addEventListener('resize', resize);
}

function initAmbientSound() {
  let audioCtx, osc, gain, active = false;
  $('#soundBtn').addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      osc = audioCtx.createOscillator();
      gain = audioCtx.createGain();
      osc.type = 'sine'; osc.frequency.value = 82;
      gain.gain.value = 0;
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
    }
    active = !active;
    gain.gain.linearRampToValueAtTime(active ? .025 : 0, audioCtx.currentTime + .6);
    $('#soundBtn').textContent = active ? 'Silence' : 'Ambient';
    $('#soundBtn').setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function initPWA() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}

initAmbientCanvas();
initProgress();
initHeroQuote();
initTimeline();
initGraph();
renderConcepts();
renderConceptDetail();
initLevels();
initChat();
initLibrary();
initCinema();
initQuotesWall();
initThemeAndMenu();
initAmbientSound();
initPWA();
initReveal();
