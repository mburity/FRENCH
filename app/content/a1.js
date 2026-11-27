// ===== Level A1 — Débutant =====
// Each lesson = a class (body), vocabulary (becomes flashcards), in-class practice, and homework.
window.COURSE = window.COURSE || [];
COURSE.push(
{
  id: 'a1-1', level: 'A1', title: 'Bonjour ! Greetings & introductions', fr: 'Se présenter', minutes: 20,
  tags: ['greetings', 'pronunciation'],
  body: `
<p>French has two ways to say <b>you</b>: <b>tu</b> (friends, family, children, people your age in casual settings) and <b>vous</b> (strangers, older people, work, or more than one person). When in doubt, use <b>vous</b>.</p>
<h3>Saying hello and goodbye</h3>
<table><tr><th>French</th><th>When</th></tr>
<tr><td class="fr">Bonjour</td><td>Hello / good morning (all day)</td></tr>
<tr><td class="fr">Bonsoir</td><td>Good evening (after ~6 pm)</td></tr>
<tr><td class="fr">Salut</td><td>Hi / bye (casual, with <i>tu</i>)</td></tr>
<tr><td class="fr">Au revoir</td><td>Goodbye</td></tr>
<tr><td class="fr">À bientôt / À demain</td><td>See you soon / tomorrow</td></tr></table>
<h3>Introducing yourself</h3>
<div class="ex">Je m'appelle Léa. J'habite à Lyon.<em>My name is Léa. I live in Lyon.</em></div>
<div class="ex">Comment vous appelez-vous ? — Je m'appelle Marc. Enchanté !<em>What is your name? (formal) — My name is Marc. Nice to meet you!</em></div>
<div class="ex">Tu t'appelles comment ? — Moi, c'est Inès.<em>What's your name? (casual) — I'm Inès.</em></div>
<h3>How are you?</h3>
<div class="ex">Comment allez-vous ? — Très bien, merci. Et vous ?<em>How are you? (formal) — Very well, thanks. And you?</em></div>
<div class="ex">Ça va ? — Ça va bien / Pas mal / Bof…<em>How's it going? — Good / Not bad / Meh…</em></div>
<div class="tip"><b>Pronunciation:</b> final consonants are usually silent: <i>salut</i> = "sa-lu", <i>vous</i> = "vou". The French <b>r</b> is made in the throat. Click 🔊 everywhere to hear words.</div>
<div class="tip"><b>Women vs men:</b> <i>Enchanté</i> (man) / <i>Enchantée</i> (woman) — same pronunciation, different spelling.</div>`,
  vocab: [
    ['bonjour', 'hello / good morning'], ['bonsoir', 'good evening'], ['salut', 'hi / bye (casual)'], ['au revoir', 'goodbye'],
    ['merci', 'thank you'], ["s'il vous plaît", 'please (formal)'], ["s'il te plaît", 'please (casual)'], ['enchanté(e)', 'nice to meet you'],
    ["je m'appelle…", 'my name is…'], ["j'habite à…", 'I live in…'], ['ça va ?', 'how is it going?'], ['à bientôt', 'see you soon'],
  ],
  practice: [
    { t: 'mcq', q: 'You meet your new boss. How do you ask how she is?', o: ['Ça va ?', 'Comment allez-vous ?', 'Salut, tu vas bien ?'], a: 1, e: 'Use <i>vous</i> with someone you respect or don\'t know.' },
    { t: 'mcq', q: 'It\'s 9 pm and you arrive at a dinner party. You say…', o: ['Bonjour', 'Bonsoir', 'Bonne nuit'], a: 1, e: '<i>Bonne nuit</i> is only for going to bed.' },
    { t: 'fill', q: 'Je ___ Marie. (My name is Marie.)', a: ["m'appelle"], e: 'Je m\'appelle = I call myself.' },
    { t: 'tr', q: 'Thank you, see you soon!', a: ['merci, à bientôt', 'merci à bientôt'] },
    { t: 'order', a: "Je m'appelle Paul et j'habite à Paris", en: 'My name is Paul and I live in Paris.' },
    { t: 'listen', a: 'Bonjour, comment allez-vous ?' },
    { t: 'speak', a: "Bonjour, je m'appelle Alex. Enchanté !", en: 'Hello, my name is Alex. Nice to meet you!' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: 'Which one is casual?', o: ['Au revoir', 'Salut', 'Bonsoir'], a: 1 },
      { t: 'fill', q: 'Comment ___-vous ? — Très bien, merci.', a: ['allez'] },
      { t: 'tr', q: 'Please (to a stranger)', a: ["s'il vous plaît"] },
      { t: 'tr', q: 'I live in Montréal.', a: ["j'habite à montréal"] },
      { t: 'listen', a: 'Salut, ça va ? Moi, ça va bien.' },
    ],
    writing: {
      prompt: 'Write a short introduction of yourself (name, where you live, how you are). Imagine you are meeting your French teacher for the first time.',
      min: 25,
      checklist: ['I used Bonjour', "I used je m'appelle", "I used j'habite à", 'I used vous (formal)', 'I ended with a goodbye'],
      model: "Bonjour madame ! Je m'appelle Sam. J'habite à Boston. Je vais très bien, merci. Et vous ? Enchanté ! Au revoir et à bientôt.",
    },
  },
},
{
  id: 'a1-2', level: 'A1', title: 'Être & avoir — the two key verbs', fr: 'Être et avoir', minutes: 25,
  tags: ['etre-avoir', 'pronouns'],
  body: `
<p>Subject pronouns: <b>je</b> (I), <b>tu</b> (you), <b>il / elle / on</b> (he / she / we-casual), <b>nous</b> (we), <b>vous</b> (you formal/plural), <b>ils / elles</b> (they).</p>
<h3>Être — to be</h3>
<table><tr><th></th><th>être</th><th></th><th>avoir</th></tr>
<tr><td>je</td><td class="fr">suis</td><td>j'</td><td class="fr">ai</td></tr>
<tr><td>tu</td><td class="fr">es</td><td>tu</td><td class="fr">as</td></tr>
<tr><td>il/elle/on</td><td class="fr">est</td><td>il/elle/on</td><td class="fr">a</td></tr>
<tr><td>nous</td><td class="fr">sommes</td><td>nous</td><td class="fr">avons</td></tr>
<tr><td>vous</td><td class="fr">êtes</td><td>vous</td><td class="fr">avez</td></tr>
<tr><td>ils/elles</td><td class="fr">sont</td><td>ils/elles</td><td class="fr">ont</td></tr></table>
<div class="ex">Je suis étudiant. Elle est française.<em>I am a student. She is French.</em></div>
<div class="tip">No article before a profession: <i>Je suis professeur</i> (not <s>un professeur</s>).</div>
<h3>Avoir — to have (and some "to be" in English!)</h3>
<div class="ex">J'ai vingt ans. Nous avons faim. Tu as raison.<em>I am 20 (years old). We are hungry. You are right.</em></div>
<p>Expressions with avoir: <b>avoir faim</b> (hungry), <b>avoir soif</b> (thirsty), <b>avoir chaud / froid</b> (hot / cold), <b>avoir peur</b> (afraid), <b>avoir … ans</b> (to be … years old).</p>
<div class="tip"><b>Elision:</b> je → <b>j'</b> before a vowel: <i>j'ai</i>, <i>j'habite</i>.</div>`,
  vocab: [
    ['être', 'to be'], ['avoir', 'to have'], ['étudiant(e)', 'student'], ['professeur', 'teacher'], ['fatigué(e)', 'tired'],
    ['content(e)', 'happy, pleased'], ['avoir faim', 'to be hungry'], ['avoir soif', 'to be thirsty'], ['avoir froid', 'to be cold'],
    ['avoir peur', 'to be afraid'], ['avoir raison', 'to be right'], ['un ami / une amie', 'a friend'],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ étudiants.', a: ['sommes'] },
    { t: 'fill', q: "J'___ vingt-cinq ans.", a: ['ai'] },
    { t: 'mcq', q: 'Vous ___ fatigué ?', o: ['es', 'êtes', 'est'], a: 1 },
    { t: 'mcq', q: 'How do you say "I am cold"?', o: ['Je suis froid', "J'ai froid", 'Je froid'], a: 1, e: 'Physical sensations use <i>avoir</i>.' },
    { t: 'tr', q: 'They (masc.) are hungry.', a: ['ils ont faim'] },
    { t: 'order', a: 'Elle est professeur à Paris', en: 'She is a teacher in Paris.' },
    { t: 'listen', a: "Tu as raison, j'ai très soif." },
    { t: 'speak', a: "J'ai trente ans et je suis content.", en: "I'm 30 and I'm happy." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Ils ___ un chien. (they have)', a: ['ont'] },
      { t: 'fill', q: 'Tu ___ française ? (are you)', a: ['es'] },
      { t: 'fill', q: 'On ___ chaud ! (we are hot)', a: ['a'] },
      { t: 'tr', q: 'I am afraid.', a: ["j'ai peur"] },
      { t: 'tr', q: 'You (formal) are right.', a: ['vous avez raison'] },
      { t: 'speak', a: 'Nous sommes amis.', en: 'We are friends.' },
    ],
    writing: {
      prompt: 'Describe yourself and a friend: who you are, age, profession, and how you feel today. Use être and avoir at least 3 times each.',
      min: 35,
      checklist: ['3+ forms of être', '3+ forms of avoir', 'An age (avoir … ans)', 'A feeling (avoir faim/soif/froid…)'],
      model: "Je suis architecte et j'ai trente-deux ans. Mon amie s'appelle Clara. Elle est étudiante et elle a vingt ans. Aujourd'hui, nous sommes fatigués et nous avons faim. Clara a froid, mais moi, j'ai chaud !",
    },
  },
},
{
  id: 'a1-3', level: 'A1', title: 'Articles & gender', fr: 'Le, la, un, une', minutes: 25,
  tags: ['articles', 'gender'],
  body: `
<p>Every French noun is <b>masculine</b> or <b>feminine</b>. Learn each noun <i>with</i> its article.</p>
<table><tr><th></th><th>masculine</th><th>feminine</th><th>plural</th></tr>
<tr><td>the</td><td class="fr">le (l')</td><td class="fr">la (l')</td><td class="fr">les</td></tr>
<tr><td>a / some</td><td class="fr">un</td><td class="fr">une</td><td class="fr">des</td></tr></table>
<div class="ex">le livre, la table, l'école, les enfants<em>the book, the table, the school, the children</em></div>
<div class="ex">un café, une maison, des amis<em>a coffee, a house, (some) friends</em></div>
<h3>Gender clues</h3>
<p>Usually <b>feminine</b>: endings <i>-tion, -sion, -té, -ure, -ette, -ence</i> (la nation, la liberté, la voiture).<br>
Usually <b>masculine</b>: endings <i>-ment, -age, -eau, -isme</i> (le moment, le fromage, le bateau).</p>
<div class="tip">Plural: usually add <b>-s</b> (silent!). <i>-eau</i> → <i>-eaux</i>, <i>-al</i> → <i>-aux</i> (un journal → des journaux).</div>
<h3>Adjectives agree</h3>
<div class="ex">un petit chat / une petite maison / des petits chats<em>Most adjectives go after the noun, but short common ones (petit, grand, beau, bon, nouveau, jeune, vieux) go before.</em></div>`,
  vocab: [
    ['le livre', 'the book'], ['la maison', 'the house'], ["l'école (f)", 'the school'], ['la voiture', 'the car'], ['le fromage', 'the cheese'],
    ['la ville', 'the city / town'], ['le pays', 'the country'], ["l'enfant", 'the child'], ['petit(e)', 'small'], ['grand(e)', 'big, tall'],
    ['beau / belle', 'beautiful'], ['nouveau / nouvelle', 'new'],
  ],
  practice: [
    { t: 'mcq', q: '___ liberté', o: ['le', 'la', 'les'], a: 1, e: '-té → feminine.' },
    { t: 'mcq', q: '___ fromage', o: ['le', 'la', "l'"], a: 0, e: '-age → masculine.' },
    { t: 'fill', q: "J'ai ___ voiture rouge. (a)", a: ['une'] },
    { t: 'fill', q: '___ enfants sont à l\'école. (the)', a: ['les'] },
    { t: 'tr', q: 'a small house', a: ['une petite maison'] },
    { t: 'mcq', q: 'Plural of "un journal"?', o: ['des journals', 'des journaux', 'des journeaux'], a: 1 },
    { t: 'listen', a: 'La ville est grande et belle.' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: '___ situation', o: ['le', 'la'], a: 1 },
      { t: 'mcq', q: '___ gâteau', o: ['le', 'la'], a: 0 },
      { t: 'fill', q: "C'est ___ école. (the)", a: ["l'"] },
      { t: 'tr', q: 'some new books', a: ['des nouveaux livres', 'de nouveaux livres'], e: 'Formally, <i>des</i> becomes <i>de</i> before an adjective: <i>de nouveaux livres</i>.' },
      { t: 'tr', q: 'a beautiful city', a: ['une belle ville'] },
    ],
    writing: {
      prompt: 'Describe your home or your room: list at least 6 objects with the correct article and an adjective.',
      min: 30,
      checklist: ['6 nouns with articles', 'Both le/la and un/une', 'At least 3 adjectives that agree', 'One plural'],
      model: "Dans ma chambre, il y a un grand lit, une petite table et des livres. La lampe est nouvelle. Le tapis est bleu et les rideaux sont blancs. J'ai aussi une belle plante.",
    },
  },
},
{
  id: 'a1-4', level: 'A1', title: 'Numbers, age & dates', fr: 'Les nombres', minutes: 25,
  tags: ['numbers'],
  body: `
<table><tr><td>0 zéro</td><td>1 un</td><td>2 deux</td><td>3 trois</td><td>4 quatre</td><td>5 cinq</td></tr>
<tr><td>6 six</td><td>7 sept</td><td>8 huit</td><td>9 neuf</td><td>10 dix</td><td>11 onze</td></tr>
<tr><td>12 douze</td><td>13 treize</td><td>14 quatorze</td><td>15 quinze</td><td>16 seize</td><td>17 dix-sept</td></tr>
<tr><td>20 vingt</td><td>21 vingt et un</td><td>22 vingt-deux</td><td>30 trente</td><td>40 quarante</td><td>50 cinquante</td></tr></table>
<h3>The fun part: 60–99</h3>
<p><b>60</b> soixante · <b>70</b> soixante-dix (60+10) · <b>71</b> soixante et onze · <b>80</b> quatre-vingts (4×20) · <b>90</b> quatre-vingt-dix (4×20+10) · <b>99</b> quatre-vingt-dix-neuf · <b>100</b> cent</p>
<div class="tip">In Belgium and Switzerland: <i>septante</i> (70), <i>nonante</i> (90), and in Switzerland <i>huitante</i> (80).</div>
<h3>Dates & days</h3>
<p>lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche — janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre (no capitals!)</p>
<div class="ex">Nous sommes le 14 juillet. Mon anniversaire, c'est le premier mai.<em>It's July 14th. My birthday is May 1st. (Only the 1st uses "premier".)</em></div>
<div class="ex">Quelle heure est-il ? — Il est trois heures et demie.<em>What time is it? — It's half past three.</em></div>`,
  vocab: [
    ['vingt', '20'], ['trente', '30'], ['soixante', '60'], ['soixante-dix', '70'], ['quatre-vingts', '80'], ['quatre-vingt-dix', '90'],
    ['cent', '100'], ['mille', '1000'], ['lundi', 'Monday'], ['dimanche', 'Sunday'], ["aujourd'hui", 'today'], ['demain', 'tomorrow'],
    ['hier', 'yesterday'], ["l'anniversaire (m)", 'birthday'],
  ],
  practice: [
    { t: 'mcq', q: '75 = ?', o: ['soixante-quinze', 'septante-cinq', 'soixante-dix-cinq'], a: 0 },
    { t: 'mcq', q: '92 = ?', o: ['quatre-vingt-douze', 'nonante-deux', 'quatre-vingt-dix-deux'], a: 0 },
    { t: 'fill', q: '80 = ___', a: ['quatre-vingts', 'quatre vingts'] },
    { t: 'tr', q: 'I am 18 years old.', a: ["j'ai dix-huit ans", "j'ai 18 ans"] },
    { t: 'tr', q: 'Today is Monday.', a: ["aujourd'hui, c'est lundi", "aujourd'hui c'est lundi", "aujourd'hui on est lundi", "nous sommes lundi"] },
    { t: 'listen', a: 'Mon anniversaire, c\'est le vingt-trois avril.' },
    { t: 'speak', a: 'Soixante-dix, quatre-vingts, quatre-vingt-dix.', en: '70, 80, 90' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: '71 = soixante et ___', a: ['onze'] },
      { t: 'fill', q: '16 = ___', a: ['seize'] },
      { t: 'mcq', q: 'The first of June =', o: ['le un juin', 'le premier juin', 'le première juin'], a: 1 },
      { t: 'listen', a: 'Il est huit heures et quart.' },
      { t: 'listen', a: 'Le numéro est quatre-vingt-dix-sept.' },
    ],
    writing: {
      prompt: 'Write about important numbers in your life: your age, birthday, phone number (invented), how many people in your family, your address number.',
      min: 30,
      checklist: ['Age with avoir', 'Birthday with le + date', 'At least one number above 60 written in words'],
      model: "J'ai vingt-neuf ans. Mon anniversaire, c'est le dix-sept mars. Dans ma famille, nous sommes cinq. J'habite au soixante-quatorze, rue Victor Hugo. Mon numéro est le zéro six, quatre-vingt-douze...",
    },
  },
},
{
  id: 'a1-5', level: 'A1', title: '-er verbs & negation', fr: 'Le présent et la négation', minutes: 30,
  tags: ['present', 'negation'],
  body: `
<p>About 90% of French verbs end in <b>-er</b> and follow one pattern. Remove <b>-er</b> and add the endings:</p>
<table><tr><th>parler (to speak)</th><th>ending</th></tr>
<tr><td class="fr">je parle</td><td>-e</td></tr><tr><td class="fr">tu parles</td><td>-es</td></tr><tr><td class="fr">il/elle parle</td><td>-e</td></tr>
<tr><td class="fr">nous parlons</td><td>-ons</td></tr><tr><td class="fr">vous parlez</td><td>-ez</td></tr><tr><td class="fr">ils/elles parlent</td><td>-ent (silent!)</td></tr></table>
<div class="tip"><i>parle, parles, parlent</i> all sound identical. Only <i>nous</i> and <i>vous</i> sound different.</div>
<h3>Negation: ne … pas</h3>
<p>Wrap the verb: <b>ne + verb + pas</b>. <b>ne → n'</b> before a vowel.</p>
<div class="ex">Je ne parle pas espagnol. Il n'aime pas le café.<em>I don't speak Spanish. He doesn't like coffee.</em></div>
<div class="ex">Je n'ai pas de voiture.<em>After a negation, un/une/des → <b>de</b> (I don't have a car).</em></div>
<p>In spoken French, <i>ne</i> often disappears: <i>J'sais pas</i>, <i>C'est pas grave</i>.</p>
<h3>Asking questions</h3>
<div class="ex">Tu parles français ? / Est-ce que tu parles français ? / Parles-tu français ?<em>Intonation (casual) → est-ce que (neutral) → inversion (formal)</em></div>`,
  vocab: [
    ['parler', 'to speak'], ['aimer', 'to like, to love'], ['habiter', 'to live (somewhere)'], ['travailler', 'to work'], ['regarder', 'to watch'],
    ['écouter', 'to listen'], ['manger', 'to eat'], ['chercher', 'to look for'], ['ne … pas', 'not'], ['ne … jamais', 'never'],
    ['beaucoup', 'a lot'], ['est-ce que…', '(question marker)'],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ (habiter) à Nice.', a: ['habitons'] },
    { t: 'fill', q: 'Ils ___ (regarder) la télé.', a: ['regardent'] },
    { t: 'fill', q: 'Vous ___ (travailler) le samedi ?', a: ['travaillez'] },
    { t: 'tr', q: "I don't like tea.", a: ["je n'aime pas le thé"] },
    { t: 'mcq', q: "Je n'ai pas ___ frère.", o: ['un', 'de', 'le'], a: 1 },
    { t: 'order', a: 'Est-ce que tu écoutes la radio', en: 'Do you listen to the radio?' },
    { t: 'listen', a: 'Elle ne mange jamais de viande.' },
    { t: 'speak', a: "Je parle un peu français, mais je n'aime pas parler vite.", en: "I speak a little French, but I don't like speaking fast." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu ___ (chercher) tes clés ?', a: ['cherches'] },
      { t: 'fill', q: 'Nous ___ (manger) à midi.', a: ['mangeons'], e: '-ger verbs keep an <b>e</b> before -ons: mangeons.' },
      { t: 'tr', q: 'They (fem.) never work on Sunday.', a: ['elles ne travaillent jamais le dimanche'] },
      { t: 'tr', q: 'Do you (formal) speak English?', a: ['vous parlez anglais', 'est-ce que vous parlez anglais', 'parlez-vous anglais'] },
      { t: 'listen', a: "Nous n'habitons pas à Paris." },
    ],
    writing: {
      prompt: 'Describe your typical week: what you like, what you don\'t like, where you work or study. Use at least 5 different -er verbs and 2 negations.',
      min: 45,
      checklist: ['5 different -er verbs', '2 negations (ne…pas / ne…jamais)', 'One question with est-ce que', 'Correct endings for nous/vous'],
      model: "Je travaille dans un bureau du lundi au vendredi. J'aime beaucoup mon travail, mais je n'aime pas le métro le matin. Le soir, je regarde des séries et j'écoute de la musique. Je ne mange jamais au restaurant le mardi. Le week-end, mes amis et moi, nous jouons au tennis. Et vous, est-ce que vous aimez le sport ?",
    },
  },
},
{
  id: 'a1-6', level: 'A1', title: 'At the café: food & ordering', fr: 'Au café', minutes: 25,
  tags: ['partitive', 'food'],
  body: `
<h3>Partitive articles: "some"</h3>
<p>For things you can't count (bread, water, courage), French uses <b>du / de la / de l' / des</b>.</p>
<table><tr><td class="fr">du pain</td><td>(masc.) some bread</td></tr><tr><td class="fr">de la confiture</td><td>(fem.) some jam</td></tr>
<tr><td class="fr">de l'eau</td><td>(vowel) some water</td></tr><tr><td class="fr">des fraises</td><td>(plural) some strawberries</td></tr></table>
<div class="tip">After <b>aimer, adorer, détester, préférer</b> → use le/la/les (general): <i>J'aime le chocolat</i>. After <b>manger, boire, prendre, vouloir</b> → partitive: <i>Je mange du chocolat</i>.<br>Negation → <b>de</b>: <i>Je ne bois pas de café</i>.</div>
<h3>Ordering politely</h3>
<div class="ex">Bonjour ! Je voudrais un café et un croissant, s'il vous plaît.<em>Hello! I would like a coffee and a croissant, please.</em></div>
<div class="ex">Pour moi, ce sera une carafe d'eau.<em>For me, it'll be a jug of (tap) water.</em></div>
<div class="ex">L'addition, s'il vous plaît. — C'est combien ?<em>The check, please. — How much is it?</em></div>
<p>Always greet with <b>Bonjour</b> when you enter a shop or café — it's essential French politeness.</p>`,
  vocab: [
    ['je voudrais', 'I would like'], ["l'addition (f)", 'the bill / check'], ['le pain', 'bread'], ["l'eau (f)", 'water'], ['le vin', 'wine'],
    ['la bière', 'beer'], ['le poulet', 'chicken'], ['les légumes (m)', 'vegetables'], ['le serveur / la serveuse', 'waiter / waitress'],
    ["c'est combien ?", 'how much is it?'], ['délicieux / délicieuse', 'delicious'], ['boire', 'to drink'],
  ],
  practice: [
    { t: 'mcq', q: 'Je mange ___ pain.', o: ['le', 'du', 'de la'], a: 1 },
    { t: 'mcq', q: "J'adore ___ fromage.", o: ['le', 'du', 'de'], a: 0, e: 'Preference verbs take le/la/les.' },
    { t: 'mcq', q: 'Il ne boit pas ___ vin.', o: ['du', 'de', 'le'], a: 1 },
    { t: 'fill', q: 'Tu veux ___ eau ? (some)', a: ["de l'"] },
    { t: 'tr', q: 'I would like a beer, please.', a: ["je voudrais une bière, s'il vous plaît", "je voudrais une bière s'il vous plaît"] },
    { t: 'listen', a: "L'addition, s'il vous plaît." },
    { t: 'speak', a: "Bonjour ! Je voudrais un café et un croissant, s'il vous plaît.", en: 'Order a coffee and croissant.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Nous prenons ___ salade. (some)', a: ['de la'] },
      { t: 'fill', q: "Je n'ai pas ___ argent.", a: ["d'"] },
      { t: 'mcq', q: 'Elle déteste ___ légumes.', o: ['des', 'les', 'de'], a: 1 },
      { t: 'tr', q: 'How much is it?', a: ["c'est combien", 'combien ça coûte', "ça fait combien"] },
      { t: 'speak', a: "Pour moi, ce sera le poulet avec des légumes.", en: "For me, it'll be the chicken with vegetables." },
    ],
    writing: {
      prompt: 'Write a dialogue at a café between you and the waiter: greet, order food and drinks, ask a question, and ask for the bill.',
      min: 50,
      checklist: ['Greeting with Bonjour', 'je voudrais', '2 partitive articles', 'Asked for the bill', "Used s'il vous plaît"],
      model: "— Bonjour monsieur ! — Bonjour madame, qu'est-ce que vous prenez ? — Je voudrais un thé et de la tarte aux pommes, s'il vous plaît. Est-ce que vous avez du lait d'avoine ? — Oui, bien sûr. — Parfait. ... — L'addition, s'il vous plaît. — Ça fait huit euros cinquante. — Merci, bonne journée !",
    },
  },
},
);
