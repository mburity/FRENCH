// ===== Level B2 — Intermédiaire avancé =====
window.COURSE = window.COURSE || [];
COURSE.push(
{
  id: 'b2-1', level: 'B2', title: 'The subjunctive', fr: 'Le subjonctif présent', minutes: 40,
  tags: ['subjonctif'],
  body: `
<p>The subjunctive expresses <b>subjectivity</b>: necessity, wishes, emotions, doubt. It almost always follows <b>que</b> with a <b>different subject</b>.</p>
<h3>Formation</h3>
<p>Take <b>ils</b> in the present, remove <b>-ent</b>, add <b>-e, -es, -e, -ions, -iez, -ent</b>.</p>
<div class="ex">ils finissent → que je finisse · ils prennent → que je prenne (but que nous prenions)<em>nous/vous forms look like the imparfait.</em></div>
<p><b>Irregulars:</b> être → <i>sois, sois, soit, soyons, soyez, soient</i> · avoir → <i>aie, aies, ait, ayons, ayez, aient</i> · aller → <i>aille… allions</i> · faire → <i>fasse</i> · pouvoir → <i>puisse</i> · savoir → <i>sache</i> · vouloir → <i>veuille… voulions</i></p>
<h3>Triggers</h3>
<table><tr><td><b>Necessity</b></td><td class="fr">il faut que, il est nécessaire que</td></tr>
<tr><td><b>Will / wish</b></td><td class="fr">je veux que, j'aimerais que, je souhaite que</td></tr>
<tr><td><b>Emotion</b></td><td class="fr">je suis content que, j'ai peur que, c'est dommage que</td></tr>
<tr><td><b>Doubt</b></td><td class="fr">je doute que, je ne pense pas que</td></tr>
<tr><td><b>Conjunctions</b></td><td class="fr">bien que, pour que, avant que, à condition que, sans que</td></tr></table>
<div class="ex">Il faut que tu viennes. Je suis ravi que vous soyez là.<em>You have to come. I'm delighted you're here.</em></div>
<div class="tip"><b>Espérer</b> and <b>penser / croire</b> (affirmative) take the <b>indicative</b>: <i>J'espère qu'il viendra. Je pense qu'il a raison.</i> But <i>Je ne pense pas qu'il <b>ait</b> raison.</i><br>Same subject → infinitive: <i>Je veux partir</i> (not <s>que je parte</s>).</div>`,
  vocab: [
    ['il faut que', 'it is necessary that'], ['bien que', 'although'], ['pour que', 'so that'], ['avant que', 'before'], ['à condition que', 'provided that'],
    ['je doute que', 'I doubt that'], ["c'est dommage que", "it's a pity that"], ['souhaiter', 'to wish'], ['exiger', 'to demand'], ['ravi(e)', 'delighted'],
    ['craindre', 'to fear'], ['il vaut mieux que', "it's better that"],
  ],
  practice: [
    { t: 'fill', q: 'Il faut que tu ___ (faire) attention.', a: ['fasses'] },
    { t: 'fill', q: 'Je veux que vous ___ (être) à l\'heure.', a: ['soyez'] },
    { t: 'fill', q: 'Bien qu\'il ___ (avoir) raison, je ne suis pas d\'accord.', a: ['ait'] },
    { t: 'mcq', q: "J'espère qu'il ___ beau demain.", o: ['fasse', 'fera'], a: 1, e: 'Espérer → indicative.' },
    { t: 'mcq', q: "Je ne pense pas qu'elle ___ venir.", o: ['peut', 'puisse'], a: 1 },
    { t: 'tr', q: 'I want you to come. (tu)', a: ['je veux que tu viennes'] },
    { t: 'listen', a: "C'est dommage que tu ne puisses pas rester." },
    { t: 'speak', a: "Il faut que nous partions avant qu'il pleuve.", en: 'We have to leave before it rains.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Je doute qu\'il ___ (savoir) la vérité.', a: ['sache'] },
      { t: 'fill', q: 'Parle plus fort pour qu\'on t\'___ (entendre).', a: ['entende'] },
      { t: 'fill', q: 'Il vaut mieux que nous ___ (aller) à pied.', a: ['allions'] },
      { t: 'mcq', q: 'Je suis content ___.', o: ['que je suis là', "d'être là", 'que je sois là'], a: 1, e: 'Same subject → de + infinitive.' },
      { t: 'tr', q: 'Although it is late, I am not tired.', a: ["bien qu'il soit tard, je ne suis pas fatigué", "bien qu'il soit tard, je ne suis pas fatiguée"] },
      { t: 'listen', a: "Je souhaite que vous réussissiez votre examen." },
    ],
    writing: {
      prompt: 'Write a letter to your city\'s mayor: what must change (il faut que…), what you wish (je souhaite que…), what worries you (j\'ai peur que…), and under which conditions you would support a project.',
      min: 120,
      checklist: ['6 different subjunctive triggers', 'At least 3 irregular subjunctives', 'One sentence with espérer + indicative', 'Formal greeting and closing'],
      model: "Madame la Maire,\nJe vous écris au sujet de notre quartier. Il faut que la ville fasse plus d'efforts pour les cyclistes : je souhaite que de nouvelles pistes soient créées. J'ai peur que la circulation devienne dangereuse pour les enfants, bien que la vitesse soit limitée. Je soutiendrai le projet de parc à condition que les habitants puissent participer aux décisions. J'espère que vous prendrez en compte nos remarques.\nVeuillez agréer, Madame la Maire, mes salutations distinguées.",
    },
  },
},
{
  id: 'b2-2', level: 'B2', title: 'Plus-que-parfait & past conditional', fr: 'Plus-que-parfait et conditionnel passé', minutes: 35,
  tags: ['pqp', 'si-clauses'],
  body: `
<h3>Plus-que-parfait = "had done"</h3>
<p>avoir/être in the <b>imparfait</b> + participle. It's the past of the past.</p>
<div class="ex">Quand je suis arrivé, le film avait déjà commencé.<em>When I arrived, the film had already started.</em></div>
<div class="ex">Elle était partie avant minuit.<em>She had left before midnight.</em></div>
<h3>Conditionnel passé = "would have done"</h3>
<p>avoir/être in the <b>conditionnel</b> + participle.</p>
<div class="ex">J'aurais aimé venir. Tu aurais dû me le dire !<em>I would have liked to come. You should have told me!</em></div>
<h3>The 3rd type of "si" (regrets)</h3>
<p><b>si + plus-que-parfait → conditionnel passé</b></p>
<div class="ex">Si j'avais su, je ne serais pas venu.<em>If I had known, I wouldn't have come.</em></div>
<table><tr><th>type</th><th>si + …</th><th>main clause</th></tr>
<tr><td>real</td><td>présent</td><td>futur</td></tr>
<tr><td>hypothetical</td><td>imparfait</td><td>conditionnel</td></tr>
<tr><td>past regret</td><td>plus-que-parfait</td><td>conditionnel passé</td></tr></table>`,
  vocab: [
    ['regretter', 'to regret'], ['un regret', 'a regret'], ['tu aurais dû', 'you should have'], ["j'aurais pu", 'I could have'], ["j'aurais aimé", 'I would have liked'],
    ['rater', 'to miss / fail'], ['manquer', 'to miss'], ["si j'avais su", 'if I had known'], ['à temps', 'in time'], ["s'apercevoir que", 'to realize that'],
    ['à l\'époque', 'at the time'], ['avoir de la chance', 'to be lucky'],
  ],
  practice: [
    { t: 'fill', q: "Il ___ déjà mangé quand je suis arrivé. (had)", a: ['avait'] },
    { t: 'fill', q: "Nous ___ partis avant la pluie. (had)", a: ['étions'] },
    { t: 'mcq', q: "Si tu m'avais appelé, je ___ venu.", o: ['serais', 'aurais', 'serai'], a: 0 },
    { t: 'mcq', q: "Si j'___ le temps, j'aurais visité le musée.", o: ['avais', 'aurais eu', 'avais eu'], a: 2 },
    { t: 'tr', q: 'You should have told me! (tu)', a: ['tu aurais dû me le dire', 'tu aurais dû me dire'] },
    { t: 'listen', a: "Si j'avais su, je ne serais pas venu." },
    { t: 'speak', a: "J'aurais aimé apprendre le français plus tôt.", en: 'I would have liked to learn French earlier.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: "Elle a réussi parce qu'elle ___ beaucoup travaillé. (had)", a: ['avait'] },
      { t: 'fill', q: "Sans ton aide, je n'___ jamais réussi. (would have)", a: ['aurais'] },
      { t: 'tr', q: 'If we had left earlier, we would not have missed the train.', a: ["si nous étions partis plus tôt, nous n'aurions pas raté le train", "si on était partis plus tôt, on n'aurait pas raté le train", "si nous étions partis plus tôt, nous n'aurions pas manqué le train"] },
      { t: 'listen', a: "À l'époque, je ne m'étais pas aperçu de mon erreur." },
    ],
    writing: {
      prompt: 'Write about a decision you regret (or a lucky moment). What had happened before? What would have happened if things had been different?',
      min: 120,
      checklist: ['3 verbs in plus-que-parfait', '2 sentences si + PQP → conditionnel passé', "j'aurais dû / j'aurais pu", 'Mix with imparfait and passé composé'],
      model: "Il y a cinq ans, on m'avait proposé un stage à Paris, mais j'avais déjà signé un contrat à Boston. J'ai refusé. Si j'avais accepté, j'aurais appris le français beaucoup plus tôt et j'aurais peut-être rencontré d'autres personnes. J'aurais dû écouter mon instinct. Mais si j'étais parti, je n'aurais pas connu ma meilleure amie. Finalement, je ne regrette rien !",
    },
  },
},
{
  id: 'b2-3', level: 'B2', title: 'Connectors & argumentation', fr: "Les articulateurs logiques", minutes: 35,
  tags: ['connectors', 'argumentation'],
  body: `
<p>At B2 you must <b>argue</b>: give opinions, contrast, conclude. Connectors make your French sound structured.</p>
<table><tr><th>function</th><th>connectors</th></tr>
<tr><td>order</td><td class="fr">d'abord, ensuite, de plus, par ailleurs, enfin</td></tr>
<tr><td>contrast</td><td class="fr">mais, cependant, pourtant, en revanche, néanmoins, alors que</td></tr>
<tr><td>concession</td><td class="fr">bien que (+subj.), même si (+ind.), malgré (+noun)</td></tr>
<tr><td>cause</td><td class="fr">parce que, car, puisque, grâce à (+), à cause de (−), étant donné que</td></tr>
<tr><td>consequence</td><td class="fr">donc, alors, c'est pourquoi, par conséquent, si bien que</td></tr>
<tr><td>conclusion</td><td class="fr">en conclusion, en somme, pour conclure, bref</td></tr></table>
<h3>Giving opinions</h3>
<div class="ex">À mon avis, … / Selon moi, … / Je suis convaincu(e) que … / Il me semble que …<em>In my opinion / I'm convinced that / It seems to me that</em></div>
<div class="ex">Certes, le télétravail offre de la liberté ; néanmoins, il peut isoler les salariés.<em>Admittedly, remote work offers freedom; nevertheless, it can isolate employees.</em></div>
<div class="tip"><b>Grâce à</b> = thanks to (positive). <b>À cause de</b> = because of (negative). <b>Malgré</b> + noun, <b>bien que</b> + subjunctive, <b>même si</b> + indicative.</div>`,
  vocab: [
    ['cependant', 'however'], ['en revanche', 'on the other hand'], ['néanmoins', 'nevertheless'], ['pourtant', 'yet, still'], ['malgré', 'despite'],
    ['grâce à', 'thanks to'], ['à cause de', 'because of'], ['par conséquent', 'consequently'], ['certes', 'admittedly'], ['à mon avis', 'in my opinion'],
    ['un avantage / un inconvénient', 'an advantage / a drawback'], ['bref', 'in short'],
  ],
  practice: [
    { t: 'mcq', q: "___ la pluie, nous sommes sortis.", o: ['Bien que', 'Malgré', 'Même si'], a: 1 },
    { t: 'mcq', q: "J'ai réussi ___ mes professeurs.", o: ['à cause de', 'grâce à', 'malgré que'], a: 1 },
    { t: 'mcq', q: "Il est riche ; ___, il n'est pas heureux.", o: ['donc', 'pourtant', 'car'], a: 1 },
    { t: 'mcq', q: "Même si tu ___ raison, je ne changerai pas d'avis.", o: ['aies', 'as'], a: 1 },
    { t: 'tr', q: 'In my opinion, it is a good idea.', a: ["à mon avis, c'est une bonne idée", "selon moi, c'est une bonne idée"] },
    { t: 'listen', a: "Certes, la ville est chère ; en revanche, la vie culturelle est riche." },
    { t: 'speak', a: "Il me semble que le télétravail présente plus d'avantages que d'inconvénients.", en: 'It seems to me that remote work has more advantages than drawbacks.' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: "Le train est en retard ___ une grève.", o: ['grâce à', 'à cause d\'', 'car'], a: 1 },
      { t: 'mcq', q: "Il n'a pas étudié ; ___, il a échoué.", o: ['par conséquent', 'cependant', 'puisque'], a: 0 },
      { t: 'fill', q: "___ qu'il soit malade, il travaille. (although)", a: ['bien'] },
      { t: 'listen', a: "Par ailleurs, il faut tenir compte du coût écologique." },
    ],
    writing: {
      prompt: 'Essay (DELF B2 style): "Les réseaux sociaux rapprochent-ils ou isolent-ils les gens ?" Introduction, two arguments for, two against, conclusion with your opinion.',
      min: 180,
      checklist: ['Clear introduction with the question', '6+ different connectors', 'Concession (certes… mais / bien que)', 'Personal opinion phrase', 'Conclusion with en conclusion / bref'],
      model: "Aujourd'hui, presque tout le monde utilise les réseaux sociaux. On peut donc se demander s'ils nous rapprochent ou s'ils nous isolent.\nD'abord, grâce aux réseaux sociaux, on garde contact avec des amis lointains. De plus, ils permettent de rencontrer des personnes qui partagent nos passions.\nCependant, ils peuvent aussi créer de la solitude. En effet, certains passent des heures devant leur écran au lieu de voir leurs proches. Par ailleurs, la comparaison constante peut faire baisser l'estime de soi.\nEn conclusion, à mon avis, les réseaux sociaux ne sont ni bons ni mauvais en soi : tout dépend de l'usage qu'on en fait.",
    },
  },
},
{
  id: 'b2-4', level: 'B2', title: 'Passive voice & causative', fr: 'La voix passive et "faire faire"', minutes: 30,
  tags: ['passive', 'causative'],
  body: `
<h3>The passive: être + participle (+ par)</h3>
<div class="ex">Le musée a été construit en 1900 par un architecte célèbre.<em>The museum was built in 1900 by a famous architect.</em></div>
<p>The tense is carried by <b>être</b>: <i>est construit</i> (present), <i>a été construit</i> (PC), <i>sera construit</i> (future). The participle agrees: <i>La maison a été vendu<b>e</b>.</i></p>
<div class="tip">French prefers to avoid the passive. Alternatives:<br>• <b>on</b>: <i>On parle français ici.</i> (French is spoken here)<br>• <b>se</b> + verb: <i>Ce vin se boit frais.</i> (This wine is drunk cold)</div>
<h3>Causative: faire + infinitive</h3>
<p>To have something done (by someone else):</p>
<div class="ex">Je fais réparer ma voiture. Elle s'est fait couper les cheveux.<em>I'm having my car repaired. She got her hair cut.</em></div>
<p><b>Laisser + infinitive</b> = to let: <i>Laisse-moi parler !</i> &nbsp; <b>Se faire + infinitive</b> often = something happening to you: <i>Il s'est fait voler son portable.</i> (He got his phone stolen)</p>`,
  vocab: [
    ['construire', 'to build'], ['réparer', 'to repair'], ['voler', 'to steal / to fly'], ['élire', 'to elect'], ['un bâtiment', 'a building'],
    ["l'architecte", 'architect'], ['le chantier', 'construction site'], ['rénover', 'to renovate'], ['se faire couper les cheveux', 'to get a haircut'],
    ['laisser', 'to let / leave'], ['concevoir (conçu)', 'to design'], ['inaugurer', 'to inaugurate'],
  ],
  practice: [
    { t: 'fill', q: 'La tour Eiffel a été ___ (construire) en 1889.', a: ['construite'] },
    { t: 'mcq', q: 'Active voice of: "Le livre est lu par les élèves."', o: ['Les élèves lisent le livre.', 'Les élèves ont lu le livre.', 'Le livre lit les élèves.'], a: 0 },
    { t: 'mcq', q: "I'm having my house painted.", o: ['Je peins ma maison.', 'Je fais peindre ma maison.', 'Je suis peint ma maison.'], a: 1 },
    { t: 'tr', q: 'English is spoken here.', a: ['on parle anglais ici', "ici, on parle anglais", "l'anglais est parlé ici"] },
    { t: 'tr', q: 'Let me speak!', a: ['laisse-moi parler', 'laissez-moi parler'] },
    { t: 'listen', a: 'Le bâtiment sera inauguré par le maire en septembre.' },
    { t: 'speak', a: "Ce quartier a été entièrement rénové il y a dix ans.", en: 'This neighbourhood was completely renovated ten years ago.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Les résultats seront ___ (publier) demain.', a: ['publiés'] },
      { t: 'fill', q: 'Il s\'est fait ___ (voler) son vélo.', a: ['voler'] },
      { t: 'tr', q: 'The president was elected in May.', a: ['le président a été élu en mai'] },
      { t: 'listen', a: 'Ce plat se mange chaud.' },
    ],
    writing: {
      prompt: 'Describe a famous building (or one you designed!): when and by whom it was built, how it has been changed, what will be done to it. Use the passive, "on", and faire + infinitive.',
      min: 120,
      checklist: ['4 passive sentences in different tenses', 'Correct participle agreement', 'One sentence with on', 'One causative (faire + inf.)'],
      model: "Le Centre Pompidou a été conçu par Renzo Piano et Richard Rogers. Il a été inauguré en 1977. À l'époque, il a été très critiqué : on disait qu'il ressemblait à une usine. Depuis, il a été rénové plusieurs fois. Bientôt, il sera fermé pendant cinq ans, car l'État a décidé de faire refaire toute la façade. Aujourd'hui, il est considéré comme un chef-d'œuvre de l'architecture high-tech.",
    },
  },
},
);
