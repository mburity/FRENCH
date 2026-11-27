// ===== A1 · Weeks 1–4 (new classes) =====
window.COURSE = window.COURSE || [];
COURSE.push(
{
  id: 'w01-2', level: 'A1', title: 'The alphabet, French sounds & spelling', fr: "L'alphabet et les sons", minutes: 25,
  tags: ['pronunciation', 'alphabet'],
  body: `
<p>French uses the same 26 letters as English, but they sound different. You need the alphabet to <b>spell your name</b> (épeler), an email or an address.</p>
<table><tr><th>Letter</th><th>Sounds like</th><th>Letter</th><th>Sounds like</th></tr>
<tr><td class="fr">A</td><td>"ah"</td><td class="fr">N</td><td>"enn"</td></tr>
<tr><td class="fr">B</td><td>"bay"</td><td class="fr">O</td><td>"oh"</td></tr>
<tr><td class="fr">C</td><td>"say"</td><td class="fr">P</td><td>"pay"</td></tr>
<tr><td class="fr">D</td><td>"day"</td><td class="fr">Q</td><td>"kü"</td></tr>
<tr><td class="fr">E</td><td>"uh"</td><td class="fr">R</td><td>"air" (throat r)</td></tr>
<tr><td class="fr">F</td><td>"eff"</td><td class="fr">S</td><td>"ess"</td></tr>
<tr><td class="fr">G</td><td>"zhay"</td><td class="fr">T</td><td>"tay"</td></tr>
<tr><td class="fr">H</td><td>"ash"</td><td class="fr">U</td><td>"ü" (lips rounded)</td></tr>
<tr><td class="fr">I</td><td>"ee"</td><td class="fr">V</td><td>"vay"</td></tr>
<tr><td class="fr">J</td><td>"zhee"</td><td class="fr">W</td><td>"doo-bluh-vay"</td></tr>
<tr><td class="fr">K</td><td>"kah"</td><td class="fr">X</td><td>"eeks"</td></tr>
<tr><td class="fr">L</td><td>"ell"</td><td class="fr">Y</td><td>"ee-grek"</td></tr>
<tr><td class="fr">M</td><td>"emm"</td><td class="fr">Z</td><td>"zed"</td></tr></table>
<div class="tip"><b>Watch out:</b> French <b>G</b> sounds like English J, and French <b>J</b> sounds like the "s" in "measure". <b>E</b> and <b>I</b> are the classic traps for English speakers.</div>
<h3>Accents</h3>
<p><b>é</b> accent aigu (café) · <b>è</b> accent grave (mère) · <b>ê</b> accent circonflexe (fête) · <b>ç</b> cédille (français) · <b>ë</b> tréma (Noël). When spelling: <i>e accent aigu</i>, <i>c cédille</i>. Double letters: <i>deux L</i>, <i>deux S</i>.</p>
<h3>Key sounds</h3>
<table><tr><th>Spelling</th><th>Sound</th><th>Examples</th></tr>
<tr><td class="fr">ou</td><td>"oo"</td><td class="fr">vous, rouge</td></tr>
<tr><td class="fr">u</td><td>"ü"</td><td class="fr">tu, rue</td></tr>
<tr><td class="fr">au / eau / o</td><td>"oh"</td><td class="fr">au, beau, mot</td></tr>
<tr><td class="fr">ai / è / ê</td><td>"eh"</td><td class="fr">lait, mère, tête</td></tr>
<tr><td class="fr">oi</td><td>"wah"</td><td class="fr">moi, trois</td></tr>
<tr><td class="fr">ch</td><td>"sh"</td><td class="fr">chat, chocolat</td></tr>
<tr><td class="fr">gn</td><td>"ny"</td><td class="fr">montagne, Espagne</td></tr>
<tr><td class="fr">qu</td><td>"k"</td><td class="fr">qui, quatre</td></tr></table>
<div class="ex">Comment ça s'écrit ? — B-E-R-N-A-R-D.<em>How is it spelled?</em></div>
<div class="ex">Mon e-mail, c'est marie point dupont arobase gmail point com.<em>@ = arobase, . = point, - = tiret, _ = tiret bas</em></div>
<div class="tip">The final <b>-e</b>, <b>-s</b>, <b>-t</b>, <b>-d</b>, <b>-x</b> are usually silent: <i>petit, grand, deux, Paris</i>. But <b>c, r, f, l</b> are often pronounced (think "CaReFuL"): <i>avec, bonjour, neuf, sel</i>.</div>`,
  vocab: [
    ["l'alphabet (m)", 'the alphabet'], ['épeler', 'to spell'], ["Comment ça s'écrit ?", 'How do you spell that?'], ['la lettre', 'the letter'],
    ['le son', 'the sound'], ["l'accent aigu", 'acute accent (é)'], ["l'accent grave", 'grave accent (è)'], ['la cédille', 'cedilla (ç)'],
    ['arobase', '@ (at sign)'], ['point', 'dot'], ['Pouvez-vous répéter ?', 'Can you repeat?'], ['majuscule / minuscule', 'capital / lowercase'],
  ],
  practice: [
    { t: 'mcq', q: 'The French letter <b>G</b> sounds like…', o: ['English "G" in go', 'English "J" in jay', 'English "H"'], a: 1 },
    { t: 'mcq', q: 'The French letter <b>I</b> sounds like…', o: ['"eye"', '"ee"', '"ay"'], a: 1 },
    { t: 'mcq', q: 'How do you say "@" in an email address?', o: ['at', 'arobase', 'point'], a: 1 },
    { t: 'mcq', q: 'Which word has a silent final consonant?', o: ['avec', 'bonjour', 'petit'], a: 2, e: 'Final t is silent; c and r are usually pronounced.' },
    { t: 'mcq', q: '"oi" in <i>moi</i> sounds like…', o: ['"oy"', '"wah"', '"oh"'], a: 1 },
    { t: 'listen', a: 'Comment ça s\'écrit ?' },
    { t: 'listen', a: 'Pouvez-vous répéter, s\'il vous plaît ?' },
    { t: 'speak', a: 'Je m\'appelle Laura, L-A-U-R-A.', en: 'Spell a name aloud.' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: '"ç" is called…', o: ['accent aigu', 'cédille', 'tréma'], a: 1 },
      { t: 'mcq', q: 'In "montagne", "gn" sounds like…', o: ['"g-n"', '"ny" as in canyon', '"n"'], a: 1 },
      { t: 'tr', q: 'How do you spell that?', a: ["comment ça s'écrit", "comment est-ce que ça s'écrit", "ça s'écrit comment"] },
      { t: 'listen', a: 'Mon nom, c\'est Martin, M-A-R-T-I-N.' },
      { t: 'speak', a: 'Bonjour, comment ça s\'écrit ?', en: 'Hello, how is that spelled?' },
    ],
    writing: {
      prompt: 'Write how you would spell your first name, last name and email address out loud in French (letter by letter, with arobase and point).',
      min: 20,
      checklist: ['First name spelled letter by letter', 'Last name spelled', 'Email with arobase and point', 'Used "deux" for a double letter if needed'],
      model: "Je m'appelle Anna, A-deux N-A. Mon nom de famille, c'est Moreau : M-O-R-E-A-U. Mon e-mail, c'est anna point moreau arobase mail point com.",
    },
  },
},
{
  id: 'w02-1', level: 'A1', title: 'Nationalities, countries & professions', fr: 'Nationalités et professions', minutes: 25,
  tags: ['nationalities', 'professions', 'gender'],
  body: `
<p>Nationalities and many professions change form for men and women. Unlike English, nationalities are written <b>without a capital</b> when used as adjectives: <i>Il est français.</i></p>
<h3>Nationalities</h3>
<table><tr><th>Country</th><th>Masculine</th><th>Feminine</th></tr>
<tr><td>la France</td><td class="fr">français</td><td class="fr">française</td></tr>
<tr><td>les États-Unis</td><td class="fr">américain</td><td class="fr">américaine</td></tr>
<tr><td>l'Angleterre</td><td class="fr">anglais</td><td class="fr">anglaise</td></tr>
<tr><td>l'Espagne</td><td class="fr">espagnol</td><td class="fr">espagnole</td></tr>
<tr><td>l'Italie</td><td class="fr">italien</td><td class="fr">italienne</td></tr>
<tr><td>le Brésil</td><td class="fr">brésilien</td><td class="fr">brésilienne</td></tr>
<tr><td>le Canada</td><td class="fr">canadien</td><td class="fr">canadienne</td></tr>
<tr><td>l'Allemagne</td><td class="fr">allemand</td><td class="fr">allemande</td></tr>
<tr><td>la Chine</td><td class="fr">chinois</td><td class="fr">chinoise</td></tr>
<tr><td>la Suisse</td><td class="fr">suisse</td><td class="fr">suisse</td></tr></table>
<div class="tip">Pattern: add <b>-e</b> for the feminine (<i>français → française</i>); <b>-ien → -ienne</b>; words already ending in <b>-e</b> don't change (<i>belge, suisse, russe</i>). The added <b>-e</b> makes the final consonant audible: <i>françai<u>s</u></i> (silent) vs <i>françai<u>se</u></i> ("z").</div>
<h3>Professions</h3>
<p><i>Je suis…</i> — no article before a profession!</p>
<table><tr><th>Masculine</th><th>Feminine</th><th>English</th></tr>
<tr><td class="fr">étudiant</td><td class="fr">étudiante</td><td>student</td></tr>
<tr><td class="fr">architecte</td><td class="fr">architecte</td><td>architect</td></tr>
<tr><td class="fr">ingénieur</td><td class="fr">ingénieure</td><td>engineer</td></tr>
<tr><td class="fr">médecin</td><td class="fr">médecin</td><td>doctor</td></tr>
<tr><td class="fr">avocat</td><td class="fr">avocate</td><td>lawyer</td></tr>
<tr><td class="fr">infirmier</td><td class="fr">infirmière</td><td>nurse</td></tr>
<tr><td class="fr">serveur</td><td class="fr">serveuse</td><td>waiter / waitress</td></tr>
<tr><td class="fr">acteur</td><td class="fr">actrice</td><td>actor / actress</td></tr>
<tr><td class="fr">journaliste</td><td class="fr">journaliste</td><td>journalist</td></tr></table>
<div class="ex">Tu es d'où ? — Je suis brésilienne, de São Paulo. Je suis architecte.<em>Where are you from? — I'm Brazilian, from São Paulo. I'm an architect.</em></div>
<div class="ex">Qu'est-ce que vous faites dans la vie ? — Je suis ingénieur.<em>What do you do for a living? — I'm an engineer.</em></div>
<div class="tip">With <b>c'est</b> you <i>do</i> need an article: <i>C'est un architecte célèbre.</i> But: <i>Il est architecte.</i></div>`,
  vocab: [
    ['le pays', 'country'], ['la nationalité', 'nationality'], ["Tu es d'où ?", 'Where are you from?'], ['Qu\'est-ce que vous faites dans la vie ?', 'What do you do for a living?'],
    ['le métier', 'job, trade'], ['étudiant(e)', 'student'], ['architecte', 'architect'], ['ingénieur(e)', 'engineer'], ['médecin', 'doctor'],
    ['avocat(e)', 'lawyer'], ['infirmier / infirmière', 'nurse'], ['travailler', 'to work'],
  ],
  practice: [
    { t: 'mcq', q: 'Maria vient de Madrid. Elle est…', o: ['espagnol', 'espagnole', 'Espagnole'], a: 1 },
    { t: 'fill', q: 'Giulia est ___. (Italian)', a: ['italienne'] },
    { t: 'fill', q: 'Tom est ___. (American)', a: ['américain'] },
    { t: 'mcq', q: 'How do you say "I am a doctor"?', o: ['Je suis un médecin.', 'Je suis médecin.', "J'ai médecin."], a: 1 },
    { t: 'fill', q: 'Lucie travaille dans un hôpital. Elle est ___. (nurse)', a: ['infirmière'] },
    { t: 'tr', q: 'She is Canadian and she is a lawyer.', a: ['elle est canadienne et elle est avocate'] },
    { t: 'listen', a: 'Je suis allemand, mais j\'habite en France.' },
    { t: 'speak', a: 'Je suis américain et je suis étudiant en architecture.', en: "I'm American and I'm an architecture student." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Pedro est ___. (Brazilian, m.)', a: ['brésilien'] },
      { t: 'fill', q: 'Emma est ___. (English, f.)', a: ['anglaise'] },
      { t: 'mcq', q: 'The feminine of "acteur" is…', o: ['acteure', 'actrice', 'acteuse'], a: 1 },
      { t: 'tr', q: 'What do you do for a living? (formal)', a: ["qu'est-ce que vous faites dans la vie", 'que faites-vous dans la vie'] },
      { t: 'listen', a: 'Mon amie est chinoise. Elle est journaliste.' },
    ],
    writing: {
      prompt: 'Introduce yourself and three people you know: nationality, city, and job.',
      min: 40,
      checklist: ['4 nationalities with correct gender', '4 professions without an article', "One question (Tu es d'où ?)"],
      model: "Je suis américain et je suis étudiant en architecture. Mon amie Sofia est italienne, de Milan : elle est avocate. Mon colocataire est canadien. Il est ingénieur. Ma professeure de français est française, elle est de Lyon. Et toi, tu es d'où ?",
    },
  },
},
{
  id: 'w02-3', level: 'A1', title: 'Describing people: adjectives', fr: 'Décrire une personne', minutes: 30,
  tags: ['adjectives', 'agreement'],
  body: `
<p>Adjectives <b>agree</b> with the noun: masculine/feminine, singular/plural. Most go <b>after</b> the noun.</p>
<table><tr><th>Rule</th><th>Masculine</th><th>Feminine</th></tr>
<tr><td>+ e</td><td class="fr">grand, petit, blond</td><td class="fr">grande, petite, blonde</td></tr>
<tr><td>already -e</td><td class="fr">jeune, sympathique, timide</td><td class="fr">jeune, sympathique, timide</td></tr>
<tr><td>-eux → -euse</td><td class="fr">heureux, sérieux</td><td class="fr">heureuse, sérieuse</td></tr>
<tr><td>-if → -ive</td><td class="fr">sportif, actif</td><td class="fr">sportive, active</td></tr>
<tr><td>-en → -enne</td><td class="fr">italien</td><td class="fr">italienne</td></tr>
<tr><td>irregular</td><td class="fr">beau, vieux, gentil, blanc</td><td class="fr">belle, vieille, gentille, blanche</td></tr></table>
<p><b>Plural:</b> add <b>-s</b> (silent): <i>des amis sympathiques</i>. Adjectives in <b>-eux</b> don't change: <i>heureux</i>. <b>-al → -aux</b>: <i>national → nationaux</i>.</p>
<h3>Physical description</h3>
<div class="ex">Il est grand et mince. Il a les cheveux bruns et les yeux bleus.<em>He is tall and slim. He has brown hair and blue eyes. (cheveux & yeux use avoir + les)</em></div>
<div class="ex">Elle est petite, elle a les cheveux longs et frisés.<em>She is short, she has long curly hair.</em></div>
<h3>Personality</h3>
<p><i>gentil(le)</i> kind · <i>drôle</i> funny · <i>sympa</i> nice · <i>timide</i> shy · <i>bavard(e)</i> chatty · <i>calme</i> calm · <i>intelligent(e)</i> · <i>travailleur / travailleuse</i> hard-working · <i>paresseux / paresseuse</i> lazy</p>
<div class="tip"><b>Before the noun:</b> a short group of common adjectives — remember <b>BAGS</b>: <b>B</b>eauty (beau, joli), <b>A</b>ge (jeune, vieux, nouveau), <b>G</b>oodness (bon, mauvais, gentil), <b>S</b>ize (grand, petit). <i>Une jolie maison, un vieux livre, un bon film.</i></div>
<p>Make it softer or stronger: <i>très</i> (very), <i>assez</i> (quite), <i>un peu</i> (a bit, usually negative): <i>Il est un peu timide.</i></p>`,
  vocab: [
    ['grand(e)', 'tall, big'], ['petit(e)', 'short, small'], ['mince', 'slim'], ['les cheveux (m)', 'hair'], ['les yeux (m)', 'eyes'],
    ['gentil / gentille', 'kind'], ['drôle', 'funny'], ['timide', 'shy'], ['bavard(e)', 'talkative'], ['sérieux / sérieuse', 'serious'],
    ['sportif / sportive', 'sporty'], ['vieux / vieille', 'old'],
  ],
  practice: [
    { t: 'fill', q: 'Ma sœur est très ___. (sporty)', a: ['sportive'] },
    { t: 'fill', q: 'Mes amis sont ___. (funny)', a: ['drôles'] },
    { t: 'mcq', q: 'Marc ___ les yeux verts.', o: ['est', 'a', 'sont'], a: 1 },
    { t: 'mcq', q: 'The feminine of "heureux" is…', o: ['heureuse', 'heureuxe', 'heureuze'], a: 0 },
    { t: 'mcq', q: 'Which is correct?', o: ['une maison jolie', 'une jolie maison', 'une joli maison'], a: 1, e: 'joli = beauty → goes before the noun, and agrees.' },
    { t: 'tr', q: 'She has long brown hair.', a: ['elle a les cheveux longs et bruns', 'elle a les cheveux bruns et longs', 'elle a de longs cheveux bruns'] },
    { t: 'order', a: 'Mon frère est grand et un peu timide', en: 'My brother is tall and a bit shy.' },
    { t: 'listen', a: 'Notre professeur est gentille et très drôle.' },
    { t: 'speak', a: 'Il est grand, il a les cheveux noirs et les yeux marron.', en: 'He is tall, he has black hair and brown eyes.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Ma grand-mère est ___. (old)', a: ['vieille'] },
      { t: 'fill', q: 'Elles sont ___. (serious)', a: ['sérieuses'] },
      { t: 'fill', q: 'C\'est une ___ femme. (beautiful)', a: ['belle'] },
      { t: 'tr', q: 'My friends are kind.', a: ['mes amis sont gentils', 'mes amies sont gentilles'] },
      { t: 'listen', a: 'Il est petit, mince et très bavard.' },
    ],
    writing: {
      prompt: 'Describe your best friend and a family member: physical appearance and personality. Use at least 8 adjectives.',
      min: 50,
      checklist: ['8 adjectives with correct agreement', 'cheveux / yeux with avoir', 'One BAGS adjective before a noun', 'très / assez / un peu'],
      model: "Ma meilleure amie s'appelle Inès. Elle est petite et mince, elle a les cheveux longs et frisés et les yeux noirs. Elle est très drôle et un peu bavarde ! Mon père est grand et assez sportif. Il a les cheveux gris. C'est un homme calme, sérieux et très gentil.",
    },
  },
},
{
  id: 'w02-4', level: 'A1', title: 'Asking questions: qui, où, quand, comment…', fr: 'Poser des questions', minutes: 30,
  tags: ['questions'],
  body: `
<h3>Yes/no questions — 3 ways</h3>
<table><tr><th>Register</th><th>Structure</th><th>Example</th></tr>
<tr><td>casual</td><td>rising intonation</td><td class="fr">Tu parles français ?</td></tr>
<tr><td>neutral</td><td>Est-ce que + sentence</td><td class="fr">Est-ce que tu parles français ?</td></tr>
<tr><td>formal</td><td>inversion verb-subject</td><td class="fr">Parlez-vous français ?</td></tr></table>
<h3>Question words</h3>
<table><tr><td class="fr">qui</td><td>who</td><td class="fr">Qui est-ce ?</td></tr>
<tr><td class="fr">que / qu'est-ce que / quoi</td><td>what</td><td class="fr">Qu'est-ce que tu fais ? / Tu fais quoi ?</td></tr>
<tr><td class="fr">où</td><td>where</td><td class="fr">Où est-ce que tu habites ? / Tu habites où ?</td></tr>
<tr><td class="fr">quand</td><td>when</td><td class="fr">Quand est-ce qu'il arrive ?</td></tr>
<tr><td class="fr">comment</td><td>how</td><td class="fr">Comment tu t'appelles ?</td></tr>
<tr><td class="fr">pourquoi</td><td>why</td><td class="fr">Pourquoi tu apprends le français ? — Parce que…</td></tr>
<tr><td class="fr">combien (de)</td><td>how much / many</td><td class="fr">Combien de frères as-tu ?</td></tr>
<tr><td class="fr">quel / quelle / quels / quelles</td><td>which / what</td><td class="fr">Quel âge as-tu ? Quelle heure est-il ?</td></tr></table>
<div class="tip"><b>Quoi</b> goes at the <i>end</i> (casual): <i>Tu fais quoi ?</i> <b>Qu'est-ce que</b> goes at the start: <i>Qu'est-ce que tu fais ?</i> Never say <s>Quoi tu fais ?</s></div>
<div class="tip"><b>Quel</b> agrees with the noun: <i>quel livre, quelle ville, quels films, quelles langues</i>. All four sound the same!</div>
<p>In inversion with <b>il/elle</b>, add <b>-t-</b> between two vowels: <i>Parle-t-il anglais ? A-t-elle un chien ?</i></p>
<div class="ex">Pourquoi est-ce que tu apprends le français ? — Parce que j'aime la culture française.<em>Why are you learning French? — Because I love French culture.</em></div>`,
  vocab: [
    ['qui', 'who'], ['quoi / qu\'est-ce que', 'what'], ['où', 'where'], ['quand', 'when'], ['comment', 'how'], ['pourquoi', 'why'],
    ['parce que', 'because'], ['combien', 'how much / how many'], ['quel / quelle', 'which, what'], ['est-ce que', '(question marker)'],
    ['la question', 'question'], ['la réponse', 'answer'],
  ],
  practice: [
    { t: 'mcq', q: '___ tu habites ? — À Boston.', o: ['Quand', 'Où', 'Qui'], a: 1 },
    { t: 'mcq', q: '___ âge as-tu ?', o: ['Quel', 'Quelle', 'Combien'], a: 0, e: 'âge is masculine → quel.' },
    { t: 'mcq', q: '___ langues parles-tu ?', o: ['Quel', 'Quelles', 'Quels'], a: 1 },
    { t: 'fill', q: '___ tu apprends le français ? — Parce que j\'aime voyager.', a: ['pourquoi'] },
    { t: 'fill', q: '___ -ce que tu fais ce soir ?', a: ["qu'est"] },
    { t: 'tr', q: 'Do you speak English? (formal inversion)', a: ['parlez-vous anglais'] },
    { t: 'mcq', q: 'Which is correct?', o: ['Quoi tu fais ?', 'Tu fais quoi ?', 'Qu\'est-ce tu fais ?'], a: 1 },
    { t: 'listen', a: 'Combien de frères et sœurs est-ce que tu as ?' },
    { t: 'speak', a: 'Où est-ce que vous habitez ?', en: 'Where do you live?' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: '___ est-ce ? — C\'est mon professeur. (who)', a: ['qui'] },
      { t: 'fill', q: '___ ville préfères-tu ? (which)', a: ['quelle'] },
      { t: 'tr', q: 'When does the train arrive?', a: ['quand est-ce que le train arrive', 'quand arrive le train', 'le train arrive quand'] },
      { t: 'tr', q: 'Does she have a cat? (inversion)', a: ['a-t-elle un chat'] },
      { t: 'listen', a: 'Comment est-ce qu\'on dit « thank you » en français ?' },
    ],
    writing: {
      prompt: 'You are meeting a new French classmate. Write 8 questions you would ask them, using at least 6 different question words, and answer 2 of them yourself.',
      min: 50,
      checklist: ['6 different question words', 'One est-ce que question', 'One inversion', 'quel/quelle agreeing correctly', 'parce que in an answer'],
      model: "Comment tu t'appelles ? Tu es d'où ? Quel âge as-tu ? Où est-ce que tu habites ? Qu'est-ce que tu étudies ? Pourquoi apprends-tu le français ? Combien de langues parles-tu ? Quand est-ce que tu as cours ? — Moi, j'apprends le français parce que je veux travailler à Paris. Je parle deux langues.",
    },
  },
},
{
  id: 'w03-1', level: 'A1', title: 'Family & possessive adjectives', fr: 'La famille et les possessifs', minutes: 30,
  tags: ['possessives', 'family'],
  body: `
<p>Possessive adjectives agree with the <b>thing possessed</b>, not with the owner.</p>
<table><tr><th></th><th>masc. sing.</th><th>fem. sing.</th><th>plural</th></tr>
<tr><td>my</td><td class="fr">mon père</td><td class="fr">ma mère</td><td class="fr">mes parents</td></tr>
<tr><td>your (tu)</td><td class="fr">ton frère</td><td class="fr">ta sœur</td><td class="fr">tes cousins</td></tr>
<tr><td>his / her</td><td class="fr">son oncle</td><td class="fr">sa tante</td><td class="fr">ses enfants</td></tr>
<tr><td>our</td><td class="fr" colspan="2">notre famille</td><td class="fr">nos amis</td></tr>
<tr><td>your (vous)</td><td class="fr" colspan="2">votre maison</td><td class="fr">vos livres</td></tr>
<tr><td>their</td><td class="fr" colspan="2">leur fils</td><td class="fr">leurs filles</td></tr></table>
<div class="tip"><b>His or her?</b> <i>son / sa</i> doesn't tell you! <i>sa mère</i> = his mother OR her mother. It depends on <i>mère</i> (feminine).</div>
<div class="tip">Before a feminine word starting with a vowel, use <b>mon / ton / son</b>: <i>mon amie, ton école, son adresse</i> (not <s>ma amie</s>).</div>
<h3>The family</h3>
<div class="ex">J'ai un frère et deux sœurs. Mon frère s'appelle Paul ; mes sœurs sont jumelles.<em>I have a brother and two sisters. My brother is called Paul; my sisters are twins.</em></div>
<div class="ex">Je suis fils unique / fille unique.<em>I'm an only child (son / daughter).</em></div>
<p><b>Family vocabulary:</b> les parents, le père, la mère, le frère, la sœur, le grand-père, la grand-mère, les grands-parents, l'oncle, la tante, le cousin / la cousine, le neveu / la nièce, le mari, la femme, le fils, la fille, le petit-fils, la petite-fille. Modern families: <i>le beau-père</i> (stepfather / father-in-law), <i>le demi-frère</i> (half-brother), <i>le compagnon / la compagne</i> (partner).</p>`,
  vocab: [
    ['les parents', 'parents / relatives'], ['le frère / la sœur', 'brother / sister'], ['le fils / la fille', 'son / daughter'], ['les grands-parents', 'grandparents'],
    ["l'oncle / la tante", 'uncle / aunt'], ['le cousin / la cousine', 'cousin'], ['le neveu / la nièce', 'nephew / niece'], ['le mari / la femme', 'husband / wife'],
    ['fils unique / fille unique', 'only child'], ['le demi-frère', 'half-brother'], ['les jumeaux / jumelles', 'twins'], ['marié(e) / divorcé(e)', 'married / divorced'],
  ],
  practice: [
    { t: 'fill', q: '___ mère est professeure. (my)', a: ['ma'] },
    { t: 'fill', q: '___ parents habitent à Lyon. (my)', a: ['mes'] },
    { t: 'mcq', q: 'Julie aime ___ frère. (her)', o: ['sa', 'son', 'ses'], a: 1, e: 'frère is masculine → son, even though Julie is a woman.' },
    { t: 'mcq', q: '___ amie Claire est architecte. (my)', o: ['Ma', 'Mon', 'Mes'], a: 1, e: 'Vowel → mon, even for feminine words.' },
    { t: 'fill', q: 'Les enfants aiment ___ grand-mère. (their)', a: ['leur'] },
    { t: 'tr', q: 'Our cousins live in Canada.', a: ['nos cousins habitent au canada', 'nos cousines habitent au canada'] },
    { t: 'order', a: 'Mon oncle est le frère de ma mère', en: 'My uncle is my mother\'s brother.' },
    { t: 'listen', a: 'Je suis fille unique, mais j\'ai beaucoup de cousins.' },
    { t: 'speak', a: 'Dans ma famille, nous sommes cinq.', en: 'In my family, there are five of us.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Vous aimez ___ travail ? (your, formal)', a: ['votre'] },
      { t: 'fill', q: 'Tu as ___ clés ? (your)', a: ['tes'] },
      { t: 'mcq', q: 'La fille de mon oncle, c\'est ma…', o: ['nièce', 'cousine', 'tante'], a: 1 },
      { t: 'tr', q: 'His sister is married.', a: ['sa sœur est mariée'] },
      { t: 'listen', a: 'Leurs enfants s\'appellent Léo et Manon.' },
    ],
    writing: {
      prompt: 'Present your family (or an imaginary one): who they are, names, ages, jobs, where they live, one personality trait each.',
      min: 60,
      checklist: ['mon / ma / mes used correctly', 'son / sa / ses at least twice', 'notre or leur', 'Ages with avoir', 'Adjectives that agree'],
      model: "Dans ma famille, nous sommes quatre. Mon père s'appelle David, il a cinquante-huit ans et il est médecin. Ma mère est professeure ; elle est très drôle. J'ai un frère, Lucas. Sa copine est italienne et leurs amis sont très sympas. Nos grands-parents habitent en Floride.",
    },
  },
},
{
  id: 'w03-3', level: 'A1', title: 'Likes & dislikes: aimer, adorer, préférer', fr: 'Exprimer ses goûts', minutes: 25,
  tags: ['likes', 'articles'],
  body: `
<p>A scale of feelings:</p>
<table><tr><td class="fr">J'adore</td><td>I love</td><td>❤❤</td></tr>
<tr><td class="fr">J'aime beaucoup</td><td>I really like</td><td>❤</td></tr>
<tr><td class="fr">J'aime bien</td><td>I like (it's nice)</td><td>+</td></tr>
<tr><td class="fr">Je n'aime pas beaucoup</td><td>I don't really like</td><td>−</td></tr>
<tr><td class="fr">Je n'aime pas</td><td>I don't like</td><td>−−</td></tr>
<tr><td class="fr">Je déteste</td><td>I hate</td><td>✖</td></tr></table>
<div class="tip"><b>Aimer bien</b> is weaker than <b>aimer</b> for people! <i>Je t'aime</i> = I love you. <i>Je t'aime bien</i> = I like you (as a friend).</div>
<h3>Always "the" (le / la / les) after these verbs</h3>
<p>When you talk about things <b>in general</b>, French uses the definite article, even when English doesn't:</p>
<div class="ex">J'adore le chocolat, mais je déteste les épinards.<em>I love chocolate, but I hate spinach.</em></div>
<div class="ex">Elle aime la musique classique et les films français.<em>She likes classical music and French films.</em></div>
<p><b>+ infinitive:</b> <i>J'aime danser. Je préfère lire. Je déteste attendre.</i></p>
<h3>Préférer</h3>
<p>Accent change: <i>je préf<b>è</b>re, tu préf<b>è</b>res, il préf<b>è</b>re, nous préf<b>é</b>rons, vous préf<b>é</b>rez, ils préf<b>è</b>rent</i>.</p>
<div class="ex">Tu préfères le thé ou le café ? — Je préfère le thé.<em>Do you prefer tea or coffee? — I prefer tea.</em></div>
<p>Agreeing: <i>Moi aussi !</i> (me too) · <i>Moi non plus.</i> (me neither — after a negative) · <i>Pas moi !</i> · <i>Moi, si !</i> (I do! — contradicting a negative)</p>`,
  vocab: [
    ['adorer', 'to love, adore'], ['aimer bien', 'to like'], ['détester', 'to hate'], ['préférer', 'to prefer'], ['moi aussi', 'me too'],
    ['moi non plus', 'me neither'], ['le sport', 'sport'], ['la musique', 'music'], ['la lecture', 'reading'], ['le cinéma', 'cinema'],
    ['la cuisine', 'cooking / kitchen'], ['les voyages (m)', 'travel'],
  ],
  practice: [
    { t: 'mcq', q: "J'adore ___ musique.", o: ['de la', 'la', 'une'], a: 1 },
    { t: 'mcq', q: 'Il déteste ___ légumes.', o: ['des', 'les', 'de'], a: 1 },
    { t: 'fill', q: 'Nous ___ le cinéma au théâtre. (préférer)', a: ['préférons'] },
    { t: 'fill', q: 'Elles ___ le jazz. (préférer)', a: ['préfèrent'] },
    { t: 'mcq', q: '"Je n\'aime pas le café." — "___" (me neither)', o: ['Moi aussi.', 'Moi non plus.', 'Moi si.'], a: 1 },
    { t: 'tr', q: 'I love travelling.', a: ["j'adore voyager", "j'aime voyager", "j'adore les voyages"] },
    { t: 'listen', a: 'Je n\'aime pas beaucoup le sport, je préfère la lecture.' },
    { t: 'speak', a: "J'aime bien le cinéma, mais j'adore les voyages.", en: 'I like cinema, but I love travelling.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu ___ le thé ou le café ? (préférer)', a: ['préfères'] },
      { t: 'mcq', q: '"Je ne parle pas allemand." — "___ !" (I do!)', o: ['Moi aussi', 'Moi si', 'Moi non plus'], a: 1 },
      { t: 'tr', q: 'She hates waiting.', a: ['elle déteste attendre'] },
      { t: 'tr', q: 'We like French films.', a: ['nous aimons les films français', 'on aime les films français', 'nous aimons bien les films français'] },
      { t: 'listen', a: 'Mon frère adore cuisiner, mais il déteste faire la vaisselle.' },
    ],
    writing: {
      prompt: 'Write a short dating-app or roommate profile: what you love, like, don\'t like and hate (food, music, activities). Ask one question at the end.',
      min: 50,
      checklist: ['All 4 levels: adorer, aimer, ne pas aimer, détester', 'le/la/les after the verbs', 'One verb + infinitive', 'préférer conjugated'],
      model: "Salut ! Moi, j'adore la cuisine italienne et les voyages. J'aime bien le jazz et j'aime beaucoup dessiner. Je n'aime pas les réseaux sociaux et je déteste le bruit le matin ! Je préfère les soirées calmes avec des amis. Et toi, qu'est-ce que tu préfères : la mer ou la montagne ?",
    },
  },
},
{
  id: 'w03-4', level: 'A1', title: 'Irregular verbs: aller, faire, prendre', fr: 'Aller, faire, prendre', minutes: 30,
  tags: ['present', 'irregular'],
  body: `
<p>Three of the most useful verbs in French — and all irregular.</p>
<table><tr><th></th><th>aller (to go)</th><th>faire (to do / make)</th><th>prendre (to take)</th></tr>
<tr><td>je</td><td class="fr">vais</td><td class="fr">fais</td><td class="fr">prends</td></tr>
<tr><td>tu</td><td class="fr">vas</td><td class="fr">fais</td><td class="fr">prends</td></tr>
<tr><td>il/elle/on</td><td class="fr">va</td><td class="fr">fait</td><td class="fr">prend</td></tr>
<tr><td>nous</td><td class="fr">allons</td><td class="fr">faisons</td><td class="fr">prenons</td></tr>
<tr><td>vous</td><td class="fr">allez</td><td class="fr">faites</td><td class="fr">prenez</td></tr>
<tr><td>ils/elles</td><td class="fr">vont</td><td class="fr">font</td><td class="fr">prennent</td></tr></table>
<div class="tip"><i>faisons</i> is pronounced "fuh-zon". <i>Vous faites</i> (not <s>faisez</s>) — like <i>vous êtes</i> and <i>vous dites</i>, it's one of only three -tes forms.</div>
<h3>Aller</h3>
<div class="ex">Je vais au travail en métro. Ça va ? — Ça va bien !<em>I go to work by metro. How are you? — Fine!</em></div>
<h3>Faire — very many expressions</h3>
<p><i>faire du sport / du vélo / de la natation</i> (do sport / cycling / swimming) · <i>faire la cuisine</i> (cook) · <i>faire les courses</i> (do the shopping) · <i>faire le ménage</i> (clean) · <i>faire la fête</i> (party) · <i>Il fait beau</i> (the weather is nice)</p>
<h3>Prendre (and apprendre, comprendre)</h3>
<p><i>prendre le bus, prendre un café, prendre une photo, prendre une douche</i>. Same pattern: <b>apprendre</b> (to learn), <b>comprendre</b> (to understand).</p>
<div class="ex">Je ne comprends pas. Vous pouvez répéter ?<em>I don't understand. Can you repeat?</em></div>
<div class="ex">Nous apprenons le français et nous prenons des cours le soir.<em>We are learning French and we take classes in the evening.</em></div>`,
  vocab: [
    ['aller', 'to go'], ['faire', 'to do, to make'], ['prendre', 'to take, to have (food/drink)'], ['apprendre', 'to learn'], ['comprendre', 'to understand'],
    ['faire les courses', 'to do the grocery shopping'], ['faire la cuisine', 'to cook'], ['faire le ménage', 'to clean the house'], ['faire la fête', 'to party'],
    ['prendre une photo', 'to take a picture'], ['prendre le métro', 'to take the subway'], ['Je ne comprends pas.', "I don't understand."],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ au cinéma ce soir. (aller)', a: ['allons'] },
    { t: 'fill', q: 'Vous ___ du sport ? (faire)', a: ['faites'] },
    { t: 'fill', q: 'Ils ___ le train pour Paris. (prendre)', a: ['prennent'] },
    { t: 'fill', q: 'Elles ___ à la plage. (aller)', a: ['vont'] },
    { t: 'mcq', q: 'Je ne ___ pas la question.', o: ['comprend', 'comprends', 'comprenons'], a: 1 },
    { t: 'tr', q: 'They (m.) do the shopping on Saturday.', a: ['ils font les courses le samedi', 'le samedi, ils font les courses'] },
    { t: 'tr', q: 'I am learning French.', a: ["j'apprends le français"] },
    { t: 'listen', a: 'Le dimanche, on fait la cuisine et on prend un long petit-déjeuner.' },
    { t: 'speak', a: 'Je vais au travail à vélo.', en: 'I go to work by bike.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu ___ une photo ? (prendre)', a: ['prends'] },
      { t: 'fill', q: 'Nous ___ le ménage le samedi. (faire)', a: ['faisons'] },
      { t: 'fill', q: 'Comment ___ -vous ? (aller)', a: ['allez'] },
      { t: 'tr', q: 'Do you understand? (vous)', a: ['vous comprenez', 'comprenez-vous', 'est-ce que vous comprenez'] },
      { t: 'listen', a: 'Mes enfants apprennent l\'anglais à l\'école.' },
    ],
    writing: {
      prompt: 'Describe a typical week for you and your friends/family using aller, faire and prendre. Include at least 3 expressions with faire.',
      min: 50,
      checklist: ['aller 3 times (different persons)', '3 expressions with faire', 'prendre / apprendre / comprendre', 'nous and ils forms'],
      model: "Le lundi, je vais à l'université en bus. Le mercredi, mon colocataire et moi, nous faisons les courses et nous faisons la cuisine ensemble. Le vendredi soir, mes amis vont au bar et ils font la fête. Moi, je prends un cours de français : j'apprends beaucoup, mais je ne comprends pas toujours !",
    },
  },
},
{
  id: 'w04-1', level: 'A1', title: 'Telling the time & schedules', fr: "L'heure et l'emploi du temps", minutes: 25,
  tags: ['time', 'numbers'],
  body: `
<div class="ex">Quelle heure est-il ? — Il est trois heures.<em>What time is it? — It's three o'clock.</em></div>
<table><tr><th>Time</th><th>Everyday</th><th>Official (24h)</th></tr>
<tr><td>8:00</td><td class="fr">huit heures</td><td class="fr">huit heures</td></tr>
<tr><td>8:15</td><td class="fr">huit heures et quart</td><td class="fr">huit heures quinze</td></tr>
<tr><td>8:30</td><td class="fr">huit heures et demie</td><td class="fr">huit heures trente</td></tr>
<tr><td>8:45</td><td class="fr">neuf heures moins le quart</td><td class="fr">huit heures quarante-cinq</td></tr>
<tr><td>8:50</td><td class="fr">neuf heures moins dix</td><td class="fr">huit heures cinquante</td></tr>
<tr><td>12:00</td><td class="fr">midi</td><td class="fr">douze heures</td></tr>
<tr><td>00:00</td><td class="fr">minuit</td><td class="fr">zéro heure</td></tr>
<tr><td>20:10</td><td class="fr">huit heures dix (du soir)</td><td class="fr">vingt heures dix</td></tr></table>
<div class="tip">Timetables, trains, TV and offices use the <b>24-hour clock</b>: <i>Le train part à 17 h 40</i> (dix-sept heures quarante). Written: <b>17 h 40</b> or <b>17h40</b>.</div>
<p><b>À</b> + time = at: <i>Le cours commence à neuf heures.</i> &nbsp; <b>De… à…</b> = from… to…: <i>Je travaille de 9 h à 17 h.</i> &nbsp; <b>Vers</b> = around: <i>vers midi</i>.</p>
<p>Parts of the day: <i>le matin, l'après-midi, le soir, la nuit</i>. <i>du matin / de l'après-midi / du soir</i> = a.m. / p.m.</p>
<div class="ex">Le magasin ouvre à 10 h et ferme à 19 h 30.<em>The shop opens at 10 and closes at 7:30 pm.</em></div>
<div class="ex">Tu as cours à quelle heure ? — À deux heures et demie.<em>What time is your class? — At half past two.</em></div>
<p>Punctuality words: <i>en avance</i> (early), <i>à l'heure</i> (on time), <i>en retard</i> (late).</p>`,
  vocab: [
    ["Quelle heure est-il ?", 'What time is it?'], ["l'heure (f)", 'hour, time'], ['et quart', 'quarter past'], ['et demie', 'half past'],
    ['moins le quart', 'quarter to'], ['midi', 'noon'], ['minuit', 'midnight'], ['le matin', 'morning'], ["l'après-midi", 'afternoon'],
    ['le soir', 'evening'], ['ouvrir / fermer', 'to open / to close'], ["l'emploi du temps (m)", 'timetable, schedule'],
  ],
  practice: [
    { t: 'mcq', q: '7:30 =', o: ['sept heures et quart', 'sept heures et demie', 'huit heures moins trente'], a: 1 },
    { t: 'mcq', q: '10:45 (everyday) =', o: ['onze heures moins le quart', 'dix heures moins le quart', 'dix heures et trois quarts'], a: 0 },
    { t: 'fill', q: '12:00 (day) = ___', a: ['midi'] },
    { t: 'mcq', q: 'Le train part à 18 h 20. That\'s…', o: ['8:20 am', '6:20 pm', '8:20 pm'], a: 1 },
    { t: 'tr', q: 'I work from nine to five.', a: ['je travaille de neuf heures à dix-sept heures', 'je travaille de 9 h à 17 h', 'je travaille de neuf heures à cinq heures'] },
    { t: 'listen', a: 'Le cours commence à huit heures et quart.' },
    { t: 'listen', a: 'Il est minuit moins dix.' },
    { t: 'speak', a: 'Quelle heure est-il ? Il est trois heures et demie.', en: 'What time is it? It\'s half past three.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: '9:15 = neuf heures et ___', a: ['quart'] },
      { t: 'mcq', q: '"Je suis à l\'heure" means…', o: ["I'm early", "I'm on time", "I'm late"], a: 1 },
      { t: 'listen', a: 'La pharmacie ferme à dix-neuf heures trente.' },
      { t: 'listen', a: 'On se retrouve vers midi ?' },
      { t: 'speak', a: 'Je me lève à sept heures moins le quart.', en: 'I get up at quarter to seven.' },
    ],
    writing: {
      prompt: 'Write your schedule for a typical weekday: when you get up, start work/class, eat, finish, go to bed. Include one 24-hour time.',
      min: 50,
      checklist: ['6 different times', 'et quart / et demie / moins le quart', 'One 24-hour time', 'de… à…'],
      model: "Le mardi, je commence à huit heures et demie. J'ai cours de neuf heures à midi. Je déjeune vers midi et quart. L'après-midi, je travaille à l'atelier de deux heures à six heures moins le quart. Mon bus part à 18 h 10. Je dîne à huit heures et je me couche vers minuit.",
    },
  },
},
{
  id: 'w04-2', level: 'A1', title: 'Weather & seasons', fr: 'La météo et les saisons', minutes: 25,
  tags: ['weather'],
  body: `
<p>Most weather expressions use <b>Il fait…</b> (literally "it makes").</p>
<table><tr><td class="fr">Il fait beau.</td><td>The weather is nice.</td></tr>
<tr><td class="fr">Il fait mauvais.</td><td>The weather is bad.</td></tr>
<tr><td class="fr">Il fait chaud / froid / doux.</td><td>It's hot / cold / mild.</td></tr>
<tr><td class="fr">Il fait 25 degrés.</td><td>It's 25 degrees (Celsius!).</td></tr>
<tr><td class="fr">Il pleut.</td><td>It's raining.</td></tr>
<tr><td class="fr">Il neige.</td><td>It's snowing.</td></tr>
<tr><td class="fr">Il y a du vent / du soleil / des nuages.</td><td>It's windy / sunny / cloudy.</td></tr>
<tr><td class="fr">Il y a de l'orage.</td><td>There's a storm.</td></tr>
<tr><td class="fr">Le ciel est gris / couvert.</td><td>The sky is grey / overcast.</td></tr></table>
<div class="tip"><b>Il fait froid</b> = the weather is cold. <b>J'ai froid</b> = I feel cold. Never <s>je suis froid</s> (that means you're a cold person!).</div>
<h3>Seasons</h3>
<p><i>le printemps</i> (spring) · <i>l'été</i> (summer) · <i>l'automne</i> (autumn) · <i>l'hiver</i> (winter) — all masculine.<br>
<b>en</b> été, <b>en</b> automne, <b>en</b> hiver — but <b>au</b> printemps.</p>
<div class="ex">Quel temps fait-il à Paris ? — Il pleut et il fait douze degrés.<em>What's the weather like in Paris? — It's raining and it's 12 degrees.</em></div>
<div class="ex">En hiver, il fait froid à Boston, mais au printemps il fait doux.<em>In winter it's cold in Boston, but in spring it's mild.</em></div>
<p>Quick conversion: 0 °C = 32 °F · 20 °C = 68 °F · 30 °C = 86 °F.</p>`,
  vocab: [
    ['la météo', 'weather forecast'], ['Quel temps fait-il ?', "What's the weather like?"], ['il fait beau', 'the weather is nice'], ['il pleut', "it's raining"],
    ['il neige', "it's snowing"], ['le soleil', 'sun'], ['le vent', 'wind'], ['le nuage', 'cloud'], ['le printemps', 'spring'], ["l'été (m)", 'summer'],
    ["l'automne (m)", 'autumn'], ["l'hiver (m)", 'winter'],
  ],
  practice: [
    { t: 'mcq', q: 'It\'s cold (weather).', o: ['Il est froid.', 'Il fait froid.', "J'ai froid."], a: 1 },
    { t: 'mcq', q: '___ printemps, il fait doux.', o: ['En', 'Au', 'Le'], a: 1 },
    { t: 'fill', q: '___ hiver, il neige souvent. (in)', a: ['en'] },
    { t: 'tr', q: "It's raining and it's windy.", a: ['il pleut et il y a du vent'] },
    { t: 'tr', q: "What's the weather like?", a: ['quel temps fait-il', 'quel temps il fait', "il fait quel temps"] },
    { t: 'listen', a: 'Aujourd\'hui, il y a du soleil et il fait vingt-deux degrés.' },
    { t: 'speak', a: 'En été, il fait chaud et il y a du soleil.', en: 'In summer it\'s hot and sunny.' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: 'Il y a des nuages =', o: ["It's foggy", "It's cloudy", "It's stormy"], a: 1 },
      { t: 'fill', q: 'Il ___ (snows) en montagne.', a: ['neige'] },
      { t: 'tr', q: 'I am hot.', a: ["j'ai chaud"] },
      { t: 'listen', a: 'Demain, il va pleuvoir dans le nord de la France.' },
      { t: 'speak', a: 'Quel temps fait-il chez toi ?', en: "What's the weather like where you are?" },
    ],
    writing: {
      prompt: 'Describe the weather in your city in each season and say which season you prefer and why.',
      min: 50,
      checklist: ['4 seasons with en / au', '5 weather expressions', 'Il fait vs avoir chaud/froid', 'préférer + parce que'],
      model: "À Boston, en hiver, il fait très froid et il neige beaucoup. Au printemps, il fait doux mais il pleut souvent. En été, il fait chaud et il y a du soleil. En automne, il y a du vent et les arbres sont rouges. Je préfère l'automne parce que je n'ai pas chaud et la ville est très belle.",
    },
  },
},
{
  id: 'w04-3', level: 'A1', title: 'Vouloir, pouvoir, devoir', fr: 'Vouloir, pouvoir, devoir', minutes: 30,
  tags: ['modals', 'present'],
  body: `
<p>These three verbs are followed by an <b>infinitive</b>: <i>Je veux partir. Tu peux venir ? Nous devons travailler.</i></p>
<table><tr><th></th><th>vouloir (want)</th><th>pouvoir (can)</th><th>devoir (must)</th></tr>
<tr><td>je</td><td class="fr">veux</td><td class="fr">peux</td><td class="fr">dois</td></tr>
<tr><td>tu</td><td class="fr">veux</td><td class="fr">peux</td><td class="fr">dois</td></tr>
<tr><td>il/elle/on</td><td class="fr">veut</td><td class="fr">peut</td><td class="fr">doit</td></tr>
<tr><td>nous</td><td class="fr">voulons</td><td class="fr">pouvons</td><td class="fr">devons</td></tr>
<tr><td>vous</td><td class="fr">voulez</td><td class="fr">pouvez</td><td class="fr">devez</td></tr>
<tr><td>ils/elles</td><td class="fr">veulent</td><td class="fr">peuvent</td><td class="fr">doivent</td></tr></table>
<div class="tip">Same pattern: <b>-x, -x, -t</b> for vouloir/pouvoir, and the stem changes for <i>ils</i>: <i>veulent, peuvent, doivent</i>.</div>
<h3>Uses</h3>
<div class="ex">Tu veux un café ? — Oui, je veux bien !<em>Do you want a coffee? — Yes, I'd love one! (je veux bien = yes please)</em></div>
<div class="ex">Est-ce que je peux ouvrir la fenêtre ?<em>Can I open the window? (permission)</em></div>
<div class="ex">Vous pouvez parler plus lentement, s'il vous plaît ?<em>Can you speak more slowly, please? (request)</em></div>
<div class="ex">Je dois partir, j'ai un rendez-vous.<em>I have to go, I have an appointment.</em></div>
<p><b>Negation</b> wraps the conjugated verb: <i>Je ne peux pas venir. Il ne veut pas manger.</i></p>
<div class="tip">"Je veux…" can sound blunt in a shop. Say <b>je voudrais</b> (I would like) — the polite form you saw at the café.</div>`,
  vocab: [
    ['vouloir', 'to want'], ['pouvoir', 'to be able to, can'], ['devoir', 'to have to, must'], ['je veux bien', "yes please / I'd love to"],
    ['je voudrais', 'I would like'], ['Je ne peux pas.', "I can't."], ['un rendez-vous', 'an appointment, a date'], ['plus lentement', 'more slowly'],
    ['venir', 'to come'], ['partir', 'to leave'], ['aider', 'to help'], ['ensemble', 'together'],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ partir à huit heures. (devoir)', a: ['devons'] },
    { t: 'fill', q: 'Ils ___ venir avec nous. (vouloir)', a: ['veulent'] },
    { t: 'fill', q: 'Tu ___ m\'aider ? (pouvoir)', a: ['peux'] },
    { t: 'fill', q: 'Elles ___ étudier ce soir. (devoir)', a: ['doivent'] },
    { t: 'mcq', q: 'Polite way to ask for bread in a bakery:', o: ['Je veux du pain.', 'Je voudrais du pain.', 'Je dois du pain.'], a: 1 },
    { t: 'tr', q: "I can't come tonight.", a: ['je ne peux pas venir ce soir'] },
    { t: 'tr', q: 'Can you speak more slowly? (vous)', a: ['vous pouvez parler plus lentement', 'pouvez-vous parler plus lentement', 'est-ce que vous pouvez parler plus lentement'] },
    { t: 'listen', a: 'On peut aller au cinéma ensemble, si tu veux.' },
    { t: 'speak', a: 'Désolé, je ne peux pas, je dois travailler.', en: "Sorry, I can't, I have to work." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Vous ___ un thé ? (vouloir)', a: ['voulez'] },
      { t: 'fill', q: 'Mes amis ne ___ pas venir. (pouvoir)', a: ['peuvent'] },
      { t: 'mcq', q: '"Tu veux venir ?" — "Oui, ___ !" (yes, I\'d love to)', o: ['je veux', 'je veux bien', 'je dois'], a: 1 },
      { t: 'tr', q: 'She must finish her project.', a: ['elle doit finir son projet'] },
      { t: 'listen', a: 'Est-ce que je peux poser une question ?' },
    ],
    writing: {
      prompt: 'Write a text message exchange: a friend invites you to do something; you can\'t because you have to do other things; you propose another day.',
      min: 50,
      checklist: ['vouloir, pouvoir and devoir each at least twice', 'One negative (je ne peux pas)', 'je veux bien or je voudrais', 'A day/time'],
      model: "— Salut ! Tu veux aller au musée samedi ? — Je voudrais bien, mais je ne peux pas : je dois finir mon projet pour lundi. — Dommage ! Et dimanche, tu peux ? — Dimanche, oui ! On peut y aller l'après-midi ? — D'accord, on doit juste réserver les billets. — Je veux bien m'en occuper !",
    },
  },
},
{
  id: 'w04-4', level: 'A1', title: 'Free time: jouer à / faire de', fr: 'Les loisirs', minutes: 25,
  tags: ['leisure', 'contractions'],
  body: `
<p>Two verbs for activities — and they take different prepositions.</p>
<h3>jouer à + game / sport</h3>
<p><i>à + le = <b>au</b></i>, <i>à + les = <b>aux</b></i></p>
<div class="ex">Je joue au tennis, à la pétanque et aux cartes.<em>I play tennis, pétanque and cards.</em></div>
<h3>jouer de + instrument</h3>
<p><i>de + le = <b>du</b></i>, <i>de + les = <b>des</b></i></p>
<div class="ex">Elle joue du piano et de la guitare.<em>She plays the piano and the guitar.</em></div>
<h3>faire de + activity / sport</h3>
<div class="ex">Nous faisons du vélo, de la natation, de l'escalade et du yoga.<em>We cycle, swim, climb and do yoga.</em></div>
<table><tr><th>jouer au / à la</th><th>faire du / de la</th></tr>
<tr><td class="fr">au football, au basket, au tennis, aux échecs, aux jeux vidéo</td><td class="fr">du sport, du vélo, du ski, de la danse, de la randonnée, de la photo</td></tr></table>
<div class="tip">Negation → <b>de</b>: <i>Je ne fais pas <b>de</b> sport. Il ne joue pas <b>de</b> piano.</i> But with jouer à it stays: <i>Je ne joue pas au foot.</i></div>
<h3>Other leisure verbs</h3>
<p><i>lire</i> (read), <i>dessiner</i> (draw), <i>sortir</i> (go out), <i>se promener</i> (go for a walk), <i>regarder des séries</i>, <i>écouter de la musique</i>, <i>aller au musée / au concert</i>.</p>
<p>How often: <i>toujours</i> (always), <i>souvent</i> (often), <i>parfois / de temps en temps</i> (sometimes), <i>rarement</i> (rarely), <i>ne… jamais</i> (never), <i>le week-end</i>, <i>tous les jours</i> (every day).</p>`,
  vocab: [
    ['les loisirs (m)', 'leisure, hobbies'], ['jouer au tennis', 'to play tennis'], ['jouer du piano', 'to play the piano'], ['faire du vélo', 'to cycle'],
    ['faire de la natation', 'to swim'], ['faire de la randonnée', 'to hike'], ['faire du yoga', 'to do yoga'], ['les échecs (m)', 'chess'],
    ['dessiner', 'to draw'], ['se promener', 'to go for a walk'], ['souvent', 'often'], ['de temps en temps', 'from time to time'],
  ],
  practice: [
    { t: 'fill', q: 'Je joue ___ football. (the)', a: ['au'] },
    { t: 'fill', q: 'Elle joue ___ violon.', a: ['du'] },
    { t: 'fill', q: 'Nous faisons ___ randonnée.', a: ['de la'] },
    { t: 'mcq', q: 'Ils jouent ___ jeux vidéo.', o: ['aux', 'des', 'au'], a: 0 },
    { t: 'mcq', q: 'Je ne fais pas ___ sport.', o: ['du', 'de', 'le'], a: 1 },
    { t: 'tr', q: 'I play the guitar from time to time.', a: ['je joue de la guitare de temps en temps', 'de temps en temps, je joue de la guitare'] },
    { t: 'listen', a: 'Le week-end, on fait du vélo au bord de la rivière.' },
    { t: 'speak', a: 'Je fais du yoga et je joue aux échecs.', en: 'I do yoga and I play chess.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu joues ___ cartes ?', a: ['aux'] },
      { t: 'fill', q: 'Mon frère fait ___ escalade.', a: ["de l'"] },
      { t: 'mcq', q: 'She never plays the piano.', o: ['Elle ne joue jamais du piano.', 'Elle ne joue jamais de piano.', 'Elle ne joue jamais au piano.'], a: 1 },
      { t: 'tr', q: 'We often go for a walk.', a: ['nous nous promenons souvent', 'on se promène souvent'] },
      { t: 'listen', a: 'Je dessine souvent et je fais de la photo.' },
    ],
    writing: {
      prompt: 'Describe your free time: what you play, which activities you do, how often, with whom. Mention one thing you never do.',
      min: 50,
      checklist: ['jouer à (au/aux)', 'jouer de (du/de la)', 'faire de (3 activities)', '3 frequency words', 'One negation with de'],
      model: "Pendant mon temps libre, je dessine beaucoup et je fais de la photo. Le week-end, je fais souvent du vélo avec mes amis. De temps en temps, je joue au tennis. Je joue aussi un peu de la guitare. Mais je ne fais jamais de ski : j'ai peur !",
    },
  },
},
);
