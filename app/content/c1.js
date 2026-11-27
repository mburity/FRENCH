// ===== Level C1 — Avancé =====
window.COURSE = window.COURSE || [];
COURSE.push(
{
  id: 'c1-1', level: 'C1', title: 'Nuance: past subjunctive & concession', fr: 'Nuancer son propos', minutes: 40,
  tags: ['subjonctif', 'concession'],
  body: `
<h3>Subjonctif passé</h3>
<p>avoir/être in the subjunctive + participle — for an action <b>completed before</b> the main verb.</p>
<div class="ex">Je suis content que tu sois venu. Bien qu'il ait beaucoup travaillé, il a échoué.<em>I'm glad you came. Although he worked a lot, he failed.</em></div>
<h3>Elegant concession</h3>
<table><tr><td class="fr">quoique + subj.</td><td>although (formal)</td><td><i>Quoiqu'il soit tard…</i></td></tr>
<tr><td class="fr">avoir beau + inf.</td><td>however much / no matter how</td><td><i>J'ai beau essayer, je n'y arrive pas.</i></td></tr>
<tr><td class="fr">quel(le) que soit</td><td>whatever</td><td><i>Quelle que soit ta décision, je te soutiendrai.</i></td></tr>
<tr><td class="fr">où que / qui que / quoi que</td><td>wherever / whoever / whatever</td><td><i>Quoi que tu fasses, fais-le bien.</i></td></tr>
<tr><td class="fr">si + adj. + que + subj.</td><td>however + adj.</td><td><i>Si intelligent qu'il soit, il se trompe.</i></td></tr>
<tr><td class="fr">toujours est-il que</td><td>the fact remains that</td><td></td></tr></table>
<div class="tip"><b>Quoique</b> (although) ≠ <b>quoi que</b> (whatever). Both take the subjunctive.</div>
<h3>Softening (atténuation)</h3>
<p><i>Il semblerait que…, dans une certaine mesure, a priori, plus ou moins, il n'est pas exclu que (+ subj.), force est de constater que…</i></p>`,
  vocab: [
    ['avoir beau', 'no matter how much'], ['quoique', 'although'], ['quoi que', 'whatever'], ['quel que soit', 'whatever / whichever'],
    ['toujours est-il que', 'the fact remains that'], ['force est de constater que', 'one has to admit that'], ['dans une certaine mesure', 'to some extent'],
    ['a priori', 'at first sight'], ['il n\'est pas exclu que', 'it is not impossible that'], ['nuancer', 'to qualify, nuance'],
    ['un enjeu', 'a stake, issue'], ['en l\'occurrence', 'in this case'],
  ],
  practice: [
    { t: 'fill', q: 'Je regrette que vous ___ (partir) si tôt. (past subj., you left)', a: ['soyez partis', 'soyez parti', 'soyez partie', 'soyez parties'] },
    { t: 'mcq', q: "J'ai beau ___, je ne comprends pas.", o: ['relire', 'relis', 'relu'], a: 0 },
    { t: 'mcq', q: '___ soient les difficultés, nous continuerons.', o: ['Quelles que', 'Quoique', 'Quelque'], a: 0 },
    { t: 'fill', q: '___ tu dises, je ne te crois pas. (whatever)', a: ['quoi que'] },
    { t: 'tr', q: 'No matter how hard he tries, he fails. (avoir beau)', a: ['il a beau essayer, il échoue', 'il a beau essayer, il rate'] },
    { t: 'listen', a: "Force est de constater que la situation s'est dégradée." },
    { t: 'speak', a: "Quelle que soit ta décision, je te soutiendrai.", en: 'Whatever your decision, I will support you.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Bien qu\'elle ___ (finir) tôt, elle est restée. (past subj.)', a: ['ait fini'] },
      { t: 'mcq', q: "___ il soit fatigué, il continue.", o: ['Quoique', 'Quoi que'], a: 0 },
      { t: 'tr', q: 'Wherever you go, I will follow you.', a: ['où que tu ailles, je te suivrai', 'où que vous alliez, je vous suivrai'] },
      { t: 'listen', a: "Il n'est pas exclu que le projet soit abandonné." },
    ],
    writing: {
      prompt: 'Write a nuanced opinion piece (tribune) on a controversial topic in your field (e.g. densification of cities, AI in design). Avoid black-and-white statements.',
      min: 200,
      checklist: ['2 subjunctifs passés', 'avoir beau', 'quel que soit / quoi que', '3 softening expressions', 'A counter-argument you partially accept'],
      model: "Il semblerait que la densification soit devenue le mot d'ordre de l'urbanisme contemporain. Dans une certaine mesure, c'est une réponse pertinente à l'étalement urbain. Toujours est-il que, quelle que soit sa légitimité écologique, elle ne saurait être imposée sans concertation. On a beau multiplier les écoquartiers, force est de constater que les habitants se sentent souvent exclus du processus...",
    },
  },
},
{
  id: 'c1-2', level: 'C1', title: 'Registers: familier, courant, soutenu', fr: 'Les registres de langue', minutes: 35,
  tags: ['registers', 'slang'],
  body: `
<p>Real fluency means adapting your French to the situation.</p>
<table><tr><th>familier</th><th>courant</th><th>soutenu</th></tr>
<tr><td class="fr">bosser</td><td class="fr">travailler</td><td class="fr">œuvrer</td></tr>
<tr><td class="fr">une bagnole</td><td class="fr">une voiture</td><td class="fr">une automobile</td></tr>
<tr><td class="fr">le fric / la thune</td><td class="fr">l'argent</td><td class="fr">les fonds</td></tr>
<tr><td class="fr">un mec / une meuf</td><td class="fr">un homme / une femme</td><td class="fr">un monsieur / une dame</td></tr>
<tr><td class="fr">bouffer</td><td class="fr">manger</td><td class="fr">se restaurer</td></tr>
<tr><td class="fr">j'sais pas</td><td class="fr">je ne sais pas</td><td class="fr">je l'ignore</td></tr>
<tr><td class="fr">c'est relou</td><td class="fr">c'est pénible</td><td class="fr">c'est fâcheux</td></tr></table>
<h3>Verlan (syllables reversed)</h3>
<p><i>fou → <b>ouf</b></i> (c'est ouf = it's crazy) · <i>femme → <b>meuf</b></i> · <i>louche → <b>chelou</b></i> (weird) · <i>énervé → <b>vénère</b></i> · <i>lourd → <b>relou</b></i> (annoying)</p>
<h3>Spoken French features</h3>
<p>Dropped <i>ne</i> (<i>c'est pas</i>), <i>on</i> instead of <i>nous</i>, <i>ouais</i>, <i>du coup</i> (so), <i>genre</i> (like), <i>trop</i> (very), <i>grave</i> (totally), <i>t'inquiète</i> (don't worry).</p>
<div class="tip">Formal written markers: inversion (<i>Puissiez-vous…</i>), <i>ne</i> explétif (<i>avant qu'il <b>ne</b> parte</i>), passé simple, and formulas like <i>Je vous prie d'agréer…</i></div>`,
  vocab: [
    ['bosser', 'to work (fam.)'], ['le boulot', 'job (fam.)'], ['une bagnole', 'car (fam.)'], ['le fric', 'money (fam.)'], ['un mec', 'guy (fam.)'],
    ["c'est ouf", "it's crazy (verlan)"], ['chelou', 'weird (verlan)'], ['relou', 'annoying (verlan)'], ['du coup', 'so, as a result'],
    ["t'inquiète", "don't worry"], ['avoir la flemme', "to not feel like doing anything"], ['kiffer', 'to love, to dig (fam.)'],
  ],
  practice: [
    { t: 'mcq', q: 'Formal equivalent of "bosser":', o: ['travailler', 'flemmarder', 'bouffer'], a: 0 },
    { t: 'mcq', q: '"Ce mec est chelou" means…', o: ['This guy is cool', 'This guy is weird', 'This guy is drunk'], a: 1 },
    { t: 'mcq', q: '"J\'ai la flemme" means…', o: ["I'm on fire", "I can't be bothered", "I'm hungry"], a: 1 },
    { t: 'tr', q: "Don't worry! (casual)", a: ["t'inquiète", "t'inquiète pas", "ne t'inquiète pas"] },
    { t: 'mcq', q: 'Which is the most formal?', o: ["J'sais pas.", 'Je ne sais pas.', "Je l'ignore."], a: 2 },
    { t: 'listen', a: "Du coup, on se retrouve devant le ciné ?" },
    { t: 'speak', a: "C'est ouf, j'ai trop kiffé ce film !", en: 'It\'s crazy, I loved this film!' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: '"Il est vénère" means he is…', o: ['old', 'angry', 'rich'], a: 1 },
      { t: 'tr', q: 'I have no money. (familier, using fric)', a: ["j'ai pas de fric", "j'ai plus de fric"] },
      { t: 'listen', a: "Ouais, t'inquiète, j'arrive dans cinq minutes." },
      { t: 'listen', a: "Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées." },
    ],
    writing: {
      prompt: 'Tell the same story twice: (1) a text message to a close friend about a bad day at work, (2) a formal email to your manager about the same issue.',
      min: 150,
      checklist: ['Version 1: 5 familiar words/verlan', 'Version 1: dropped ne', 'Version 2: formal greeting and closing', 'Version 2: conditionnel for politeness', 'Same facts in both'],
      model: "(1) Ptn quelle journée… Mon boss m'a demandé de refaire tout le dossier, c'est trop relou. J'ai bossé jusqu'à 22h, du coup j'ai même pas bouffé. J'ai la flemme de tout, on se voit demain ?\n\n(2) Madame, je me permets de revenir vers vous concernant le dossier Dupont. Les modifications demandées ont nécessité un travail considérable. Serait-il possible d'en discuter afin de mieux organiser les prochaines étapes ? Je vous prie d'agréer, Madame, mes salutations distinguées.",
    },
  },
},
{
  id: 'c1-3', level: 'C1', title: 'Idiomatic expressions', fr: 'Les expressions idiomatiques', minutes: 30,
  tags: ['idioms'],
  body: `
<p>Idioms make you sound native — and they're fun. Learn them in context.</p>
<table>
<tr><td class="fr">Poser un lapin à quelqu'un</td><td>to stand someone up</td></tr>
<tr><td class="fr">Avoir le cafard</td><td>to feel down</td></tr>
<tr><td class="fr">Coûter les yeux de la tête</td><td>to cost an arm and a leg</td></tr>
<tr><td class="fr">Tomber dans les pommes</td><td>to faint</td></tr>
<tr><td class="fr">Avoir un poil dans la main</td><td>to be lazy</td></tr>
<tr><td class="fr">Mettre son grain de sel</td><td>to put in one's two cents</td></tr>
<tr><td class="fr">Ce n'est pas la mer à boire</td><td>it's not that hard</td></tr>
<tr><td class="fr">Revenons à nos moutons</td><td>let's get back to the point</td></tr>
<tr><td class="fr">Avoir d'autres chats à fouetter</td><td>to have bigger fish to fry</td></tr>
<tr><td class="fr">Être dans la lune</td><td>to be daydreaming</td></tr>
<tr><td class="fr">Les carottes sont cuites</td><td>it's all over, no hope left</td></tr>
<tr><td class="fr">Appeler un chat un chat</td><td>to call a spade a spade</td></tr></table>
<div class="ex">Il m'a encore posé un lapin ! Franchement, j'ai d'autres chats à fouetter.<em>He stood me up again! Honestly, I have better things to do.</em></div>`,
  vocab: [
    ['poser un lapin', 'to stand someone up'], ['avoir le cafard', 'to feel down'], ['coûter les yeux de la tête', 'to cost a fortune'],
    ['tomber dans les pommes', 'to faint'], ['avoir un poil dans la main', 'to be lazy'], ['mettre son grain de sel', 'to put in one\'s two cents'],
    ["ce n'est pas la mer à boire", "it's not that hard"], ['revenons à nos moutons', "let's get back to the point"], ['être dans la lune', 'to daydream'],
    ['les carottes sont cuites', "it's all over"], ['appeler un chat un chat', 'to call a spade a spade'], ["avoir d'autres chats à fouetter", 'to have bigger fish to fry'],
  ],
  practice: [
    { t: 'mcq', q: '"Elle est tombée dans les pommes" =', o: ['She fell in love', 'She fainted', 'She went shopping'], a: 1 },
    { t: 'mcq', q: 'Your friend didn\'t show up. He…', o: ['t\'a posé un lapin', 'a le cafard', 'est dans la lune'], a: 0 },
    { t: 'mcq', q: '"Ce n\'est pas la mer à boire" =', o: ["It's impossible", "It's not that hard", "I'm thirsty"], a: 1 },
    { t: 'fill', q: 'Ce sac coûte les yeux de la ___.', a: ['tête'] },
    { t: 'fill', q: 'Bon, revenons à nos ___.', a: ['moutons'] },
    { t: 'listen', a: "Depuis qu'il est parti, j'ai un peu le cafard." },
    { t: 'speak', a: "Il a un poil dans la main, il ne fait jamais rien !", en: "He's so lazy, he never does anything!" },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: '"Les carottes sont cuites" =', o: ['Dinner is ready', "It's all over", "It's healthy"], a: 1 },
      { t: 'tr', q: 'to call a spade a spade', a: ['appeler un chat un chat'] },
      { t: 'listen', a: "Arrête d'être dans la lune et écoute-moi !" },
      { t: 'speak', a: "J'ai d'autres chats à fouetter.", en: 'I have bigger fish to fry.' },
    ],
    writing: {
      prompt: 'Write a funny short story (a terrible first date, a chaotic trip…) that naturally uses at least 6 of the idioms.',
      min: 150,
      checklist: ['6 idioms used correctly', 'A clear beginning, middle and end', 'Past tenses (imparfait / passé composé)'],
      model: "Samedi dernier, j'avais rendez-vous avec Thomas dans un restaurant qui coûtait les yeux de la tête. J'ai attendu une heure : il m'avait posé un lapin ! J'avais un peu le cafard, mais ce n'était pas la mer à boire...",
    },
  },
},
{
  id: 'c1-4', level: 'C1', title: 'Passé simple & literary French', fr: 'Le passé simple', minutes: 35,
  tags: ['passe-simple', 'literature'],
  body: `
<p>The <b>passé simple</b> replaces the passé composé in literature, history and formal narration. You mainly need to <b>recognise</b> it (3rd person especially).</p>
<table><tr><th>-er</th><th>-ir / -re</th><th>-oir & irregular</th></tr>
<tr><td class="fr">il parla</td><td class="fr">il finit / il vendit</td><td class="fr">il eut (avoir), il fut (être)</td></tr>
<tr><td class="fr">ils parlèrent</td><td class="fr">ils finirent</td><td class="fr">ils eurent, ils furent</td></tr></table>
<p>Other common forms: <b>il fit</b> (faire), <b>il vint</b> (venir), <b>il prit</b> (prendre), <b>il vit</b> (voir), <b>il dit</b> (dire), <b>il put</b> (pouvoir), <b>il mit</b> (mettre), <b>il naquit</b> (naître), <b>il mourut</b> (mourir).</p>
<div class="ex">Longtemps, je me suis couché de bonne heure. … Il entra, ferma la porte et s'assit sans un mot.<em>Narration: imparfait for background + passé simple for events.</em></div>
<h3>Nominalisation</h3>
<p>Formal writing turns verbs into nouns: <i>construire → la construction</i>, <i>augmenter → l'augmentation</i>, <i>décider → la décision</i>, <i>refuser → le refus</i>.</p>
<div class="ex">Les prix ont beaucoup augmenté → la forte augmentation des prix<em>Typical of headlines and academic French.</em></div>`,
  vocab: [
    ['il fut', 'he was (être)'], ['il eut', 'he had (avoir)'], ['il fit', 'he did (faire)'], ['il vint', 'he came (venir)'], ['il prit', 'he took (prendre)'],
    ['il naquit', 'he was born (naître)'], ['il mourut', 'he died (mourir)'], ['il s\'assit', 'he sat down'], ["l'augmentation (f)", 'increase'],
    ['le refus', 'refusal'], ['la mise en œuvre', 'implementation'], ['le récit', 'narrative, account'],
  ],
  practice: [
    { t: 'mcq', q: '"Il fut" comes from…', o: ['faire', 'être', 'fuir'], a: 1 },
    { t: 'mcq', q: '"Ils vinrent" =', o: ['they sold', 'they came', 'they saw'], a: 1 },
    { t: 'mcq', q: 'Passé simple of "elle parle":', o: ['elle parlit', 'elle parla', 'elle parlut'], a: 1 },
    { t: 'fill', q: 'Victor Hugo ___ (naître) en 1802. (passé simple)', a: ['naquit'] },
    { t: 'fill', q: 'Nominalise: refuser → le ___', a: ['refus'] },
    { t: 'listen', a: "Il entra, ferma la porte et s'assit sans un mot." },
    { t: 'speak', a: "La décision fut prise après de longues discussions.", en: 'The decision was made after long discussions.' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: '"Ils eurent peur" =', o: ['They will be afraid', 'They were afraid', 'They would be afraid'], a: 1 },
      { t: 'fill', q: 'Nominalise: construire → la ___', a: ['construction'] },
      { t: 'fill', q: 'Il ___ (prendre) son chapeau et sortit.', a: ['prit'] },
      { t: 'listen', a: "Ce soir-là, personne ne vit la lettre qu'il avait laissée." },
    ],
    writing: {
      prompt: 'Write the opening of a short story in literary style: imparfait for the setting, passé simple for the events. Then write one headline using nominalisation.',
      min: 150,
      checklist: ['5 verbs in passé simple', 'Imparfait for description', 'One plus-que-parfait', 'A nominalised headline'],
      model: "La pluie tombait sur Lyon depuis trois jours. Dans le vieil atelier, Hélène dessinait en silence. Soudain, quelqu'un frappa à la porte. Elle hésita, puis se leva et ouvrit. Un homme qu'elle n'avait jamais vu lui tendit une enveloppe et disparut dans la nuit.\n\nTitre : « Disparition mystérieuse d'un architecte lyonnais : ouverture d'une enquête »",
    },
  },
},
);
