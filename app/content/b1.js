// ===== Level B1 — Intermédiaire =====
window.COURSE = window.COURSE || [];
COURSE.push(
{
  id: 'b1-1', level: 'B1', title: 'Imparfait vs passé composé', fr: "L'imparfait et le passé composé", minutes: 35,
  tags: ['imparfait', 'passe-compose'],
  body: `
<h3>Forming the imparfait</h3>
<p>Take the <b>nous</b> form of the present, remove <b>-ons</b>, add <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p>
<div class="ex">nous finissons → je finissais · nous faisons → je faisais · nous prenons → je prenais<em>Only exception: être → j'étais</em></div>
<h3>When to use which?</h3>
<table><tr><th>Imparfait = the background</th><th>Passé composé = the events</th></tr>
<tr><td>descriptions, weather, feelings</td><td>specific, completed actions</td></tr>
<tr><td>habits (<i>used to</i>)</td><td>things that happened once / a set number of times</td></tr>
<tr><td>ongoing action (<i>was doing</i>)</td><td>the action that interrupts</td></tr></table>
<div class="ex">Il pleuvait et j'étais fatigué. Soudain, le téléphone a sonné.<em>It was raining and I was tired. Suddenly, the phone rang.</em></div>
<div class="ex">Quand j'étais petit, j'allais à la plage tous les étés. Un été, je suis allé en Italie.<em>When I was little, I used to go to the beach every summer. One summer, I went to Italy.</em></div>
<div class="tip">Trigger words — imparfait: <i>souvent, tous les jours, d'habitude, autrefois, pendant que</i>. Passé composé: <i>soudain, tout à coup, un jour, hier, deux fois</i>.</div>`,
  vocab: [
    ['autrefois', 'in the past, formerly'], ['soudain', 'suddenly'], ['tout à coup', 'all of a sudden'], ['pendant que', 'while'], ['quand j\'étais petit(e)', 'when I was little'],
    ['il pleuvait', 'it was raining'], ['il faisait beau', 'the weather was nice'], ['le souvenir', 'memory'], ['sonner', 'to ring'], ['se passer', 'to happen'],
    ['raconter', 'to tell (a story)'], ['une fois', 'once'],
  ],
  practice: [
    { t: 'fill', q: 'Quand j\'___ (être) enfant, j\'habitais à Lyon.', a: ['étais'] },
    { t: 'fill', q: 'Nous ___ (faire) du ski tous les hivers.', a: ['faisions'] },
    { t: 'mcq', q: 'Je dormais quand le téléphone ___.', o: ['sonnait', 'a sonné'], a: 1, e: 'The ringing interrupts the ongoing sleep.' },
    { t: 'mcq', q: 'Hier, il ___ beau, alors nous sommes sortis.', o: ['a fait', 'faisait'], a: 1, e: 'Weather = background.' },
    { t: 'tr', q: 'I used to play the piano.', a: ['je jouais du piano'] },
    { t: 'order', a: 'Pendant que je lisais il est arrivé', en: 'While I was reading, he arrived.' },
    { t: 'listen', a: "Autrefois, on n'avait pas de téléphone portable." },
    { t: 'speak', a: "Quand j'étais petit, je passais mes vacances chez mes grands-parents.", en: 'When I was little, I spent my holidays at my grandparents\'.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Ils ___ (prendre) toujours le bus.', a: ['prenaient'] },
      { t: 'mcq', q: 'Un jour, elle ___ un chat dans la rue.', o: ['trouvait', 'a trouvé'], a: 1 },
      { t: 'mcq', q: 'Il ___ minuit et tout le monde dormait.', o: ['était', 'a été'], a: 0 },
      { t: 'tr', q: 'It was cold and we were hungry.', a: ['il faisait froid et nous avions faim', 'il faisait froid et on avait faim'] },
      { t: 'listen', a: 'Tout à coup, la lumière s\'est éteinte.' },
    ],
    writing: {
      prompt: 'Tell a childhood memory: set the scene (where, weather, how you felt, what you used to do), then tell what happened on one particular day.',
      min: 90,
      checklist: ['Imparfait for the setting', 'Imparfait for habits', 'Passé composé for the events', 'A trigger word (soudain, un jour…)', 'A conclusion with a feeling'],
      model: "Quand j'avais huit ans, je passais tous mes étés chez ma tante, en Provence. Il faisait toujours chaud et ça sentait la lavande. Le matin, j'allais au marché avec elle. Un jour, pendant que nous achetions des tomates, un petit chien a volé une saucisse ! Tout le monde a crié et j'ai couru derrière lui. Je ne l'ai jamais attrapé, mais j'ai beaucoup ri. C'est mon meilleur souvenir.",
    },
  },
},
{
  id: 'b1-2', level: 'B1', title: 'Futur simple & real conditions', fr: 'Le futur simple', minutes: 30,
  tags: ['futur', 'si-clauses'],
  body: `
<p><b>Futur simple</b> = infinitive + <b>-ai, -as, -a, -ons, -ez, -ont</b> (-re verbs drop the e: <i>prendre → je prendrai</i>).</p>
<div class="ex">Je parlerai, tu finiras, il prendra, nous partirons<em>I will speak, you will finish, he will take, we will leave</em></div>
<h3>Irregular stems (same endings)</h3>
<p>être → <b>ser-</b> · avoir → <b>aur-</b> · aller → <b>ir-</b> · faire → <b>fer-</b> · pouvoir → <b>pourr-</b> · vouloir → <b>voudr-</b> · venir → <b>viendr-</b> · voir → <b>verr-</b> · savoir → <b>saur-</b> · devoir → <b>devr-</b> · falloir → <b>il faudra</b></p>
<h3>Si + présent → futur</h3>
<div class="ex">S'il fait beau demain, nous irons à la plage.<em>If the weather is nice tomorrow, we will go to the beach.</em></div>
<div class="tip">After <b>quand</b> (when) talking about the future, French uses the future too: <i>Quand je <b>serai</b> grand, je <b>serai</b> pilote.</i> (English says "when I <i>am</i>").</div>
<p>Futur proche (<i>je vais partir</i>) = near/certain, conversational. Futur simple = more distant, formal, promises and predictions.</p>`,
  vocab: [
    ["l'avenir (m)", 'the future'], ['un jour', 'one day'], ['bientôt', 'soon'], ['dans dix ans', 'in ten years'], ['prévoir', 'to forecast / plan'],
    ['la météo', 'weather forecast'], ['il faudra', 'it will be necessary'], ['réussir', 'to succeed'], ['un projet', 'a plan / project'],
    ['promettre', 'to promise'], ["s'installer", 'to settle (somewhere)'], ['devenir', 'to become'],
  ],
  practice: [
    { t: 'fill', q: 'Demain, nous ___ (aller) au musée.', a: ['irons'] },
    { t: 'fill', q: 'Tu ___ (avoir) le temps ?', a: ['auras'] },
    { t: 'fill', q: 'Ils ___ (faire) la fête samedi.', a: ['feront'] },
    { t: 'mcq', q: "Si tu ___ tes devoirs, tu pourras sortir.", o: ['finiras', 'finis', 'finissais'], a: 1 },
    { t: 'mcq', q: 'Quand je ___ à Paris, je t\'appellerai.', o: ['suis', 'serai'], a: 1 },
    { t: 'tr', q: 'I will see you tomorrow.', a: ['je te verrai demain', 'je vous verrai demain'] },
    { t: 'listen', a: "Dans dix ans, je serai peut-être installé au Québec." },
    { t: 'speak', a: "Si j'ai le temps, je viendrai te voir.", en: "If I have time, I'll come and see you." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Vous ___ (pouvoir) venir ?', a: ['pourrez'] },
      { t: 'fill', q: 'Je ___ (savoir) la réponse demain.', a: ['saurai'] },
      { t: 'fill', q: 'Il ___ (falloir) partir tôt.', a: ['faudra'] },
      { t: 'tr', q: 'If it rains, we will stay at home.', a: ["s'il pleut, nous resterons à la maison", "s'il pleut, on restera à la maison", "s'il pleut nous resterons à la maison"] },
      { t: 'listen', a: 'Je te promets que je ferai attention.' },
    ],
    writing: {
      prompt: 'Imagine your life in 10 years: work, home, family, French level, travels. Include at least two "si" sentences and one "quand" + future.',
      min: 90,
      checklist: ['8+ verbs in futur simple', '4 irregular stems', '2 sentences with si + présent', 'One quand + futur'],
      model: "Dans dix ans, j'aurai quarante ans. Je serai architecte et je travaillerai sur des projets de logements durables. J'habiterai peut-être à Montréal. Si je trouve un bon poste là-bas, je m'y installerai avec ma famille. Je parlerai français couramment et je pourrai lire Proust ! Quand j'aurai plus de temps, je ferai le tour de l'Afrique de l'Ouest. Si tout va bien, ce sera une belle vie.",
    },
  },
},
{
  id: 'b1-3', level: 'B1', title: 'Conditional & hypotheses', fr: 'Le conditionnel présent', minutes: 30,
  tags: ['conditionnel', 'si-clauses'],
  body: `
<p><b>Conditionnel</b> = future stem + imparfait endings (<b>-ais, -ais, -ait, -ions, -iez, -aient</b>).</p>
<div class="ex">je voudrais, tu pourrais, il serait, nous aurions, vous devriez, ils feraient<em>I would like, you could, he would be, we would have, you should, they would do</em></div>
<h3>Uses</h3>
<p><b>1. Politeness:</b> <i>Pourriez-vous m'aider ? Je voudrais un renseignement.</i><br>
<b>2. Advice:</b> <i>Tu devrais dormir plus. À ta place, je partirais.</i><br>
<b>3. Wishes:</b> <i>J'aimerais voyager au Japon.</i><br>
<b>4. Unreal hypotheses:</b> <b>si + imparfait → conditionnel</b></p>
<div class="ex">Si j'avais de l'argent, j'achèterais une maison.<em>If I had money, I would buy a house.</em></div>
<div class="tip">Never put the conditional after <b>si</b>: <s>Si j'aurais</s> → <b>Si j'avais</b>. Even many French people make this mistake!</div>
<p><b>5. Unconfirmed news</b> (journalism): <i>Le président serait malade.</i> = The president is reportedly ill.</p>`,
  vocab: [
    ['je voudrais', 'I would like'], ["j'aimerais", 'I would love to'], ['tu devrais', 'you should'], ['pourriez-vous… ?', 'could you…?'],
    ['à ta place', 'if I were you'], ['un conseil', 'a piece of advice'], ['gagner au loto', 'to win the lottery'], ['un rêve', 'a dream'],
    ['un renseignement', 'information'], ['ça me plairait', 'I would like that'], ['au cas où', 'just in case'], ['sinon', 'otherwise'],
  ],
  practice: [
    { t: 'fill', q: '___-vous fermer la porte ? (could you)', a: ['pourriez'] },
    { t: 'fill', q: 'Si j\'avais le temps, je ___ (lire) plus.', a: ['lirais'] },
    { t: 'mcq', q: "Si nous ___ riches, nous voyagerions.", o: ['serions', 'étions', 'sommes'], a: 1 },
    { t: 'tr', q: 'You should rest. (tu)', a: ['tu devrais te reposer'] },
    { t: 'tr', q: 'If I were you, I would accept.', a: ["à ta place, j'accepterais", "si j'étais toi, j'accepterais", "à votre place, j'accepterais"] },
    { t: 'listen', a: "J'aimerais beaucoup vivre au bord de la mer." },
    { t: 'speak', a: "Excusez-moi, pourriez-vous me dire où est la gare ?", en: 'Excuse me, could you tell me where the station is?' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Elle ___ (vouloir) un café.', a: ['voudrait'] },
      { t: 'fill', q: 'Si tu venais, on ___ (s\'amuser) bien.', a: ["s'amuserait"] },
      { t: 'mcq', q: 'Si je ___ français, je travaillerais à Paris.', o: ['parlerais', 'parlais', 'parle'], a: 1 },
      { t: 'tr', q: 'What would you do?', a: ['que ferais-tu', 'que feriez-vous', "qu'est-ce que tu ferais", "qu'est-ce que vous feriez", 'tu ferais quoi'] },
      { t: 'listen', a: "Le ministre aurait démissionné ce matin." },
    ],
    writing: {
      prompt: 'Answer: "Si tu gagnais un million d\'euros, que ferais-tu ?" Then give advice to a friend who wants to learn French quickly.',
      min: 90,
      checklist: ['3 sentences si + imparfait → conditionnel', '2 pieces of advice (tu devrais / à ta place)', 'One polite request', 'No conditional after si!'],
      model: "Si je gagnais un million d'euros, je ne quitterais pas mon travail, mais je prendrais une année sabbatique. J'achèterais un petit appartement à Lisbonne et je donnerais une partie de l'argent à une association. Si j'avais plus de temps, j'apprendrais aussi l'italien. Et toi, si tu veux apprendre le français vite, tu devrais regarder des séries françaises. À ta place, je parlerais avec des francophones chaque semaine.",
    },
  },
},
{
  id: 'b1-4', level: 'B1', title: 'Relative pronouns', fr: 'Qui, que, où, dont', minutes: 30,
  tags: ['relatives'],
  body: `
<p>Relative pronouns link two sentences.</p>
<table><tr><th>pronoun</th><th>replaces</th><th>example</th></tr>
<tr><td class="fr">qui</td><td>the subject</td><td>C'est l'homme <b>qui</b> habite ici.</td></tr>
<tr><td class="fr">que (qu')</td><td>the direct object</td><td>C'est le livre <b>que</b> je lis.</td></tr>
<tr><td class="fr">où</td><td>place or time</td><td>La ville <b>où</b> je suis né. Le jour <b>où</b> je t'ai vu.</td></tr>
<tr><td class="fr">dont</td><td>de + noun</td><td>Le film <b>dont</b> je parle. (parler <b>de</b>)</td></tr></table>
<div class="tip"><b>Quick test:</b> is the next word a verb? → <b>qui</b>. Is it a subject (je, il, Marie…)? → <b>que</b>.</div>
<div class="ex">Voici la femme dont je t'ai parlé.<em>Here is the woman I told you about. (parler de quelqu'un)</em></div>
<p><b>Dont</b> also = whose: <i>Un ami <b>dont</b> le père est médecin.</i> Common verbs with <i>de</i>: parler de, avoir besoin de, avoir envie de, se souvenir de, être fier de.</p>
<p><b>Ce qui / ce que</b> = what: <i>Je ne sais pas <b>ce qu'</b>il veut. <b>Ce qui</b> m'intéresse, c'est l'art.</i></p>`,
  vocab: [
    ['avoir besoin de', 'to need'], ['avoir envie de', 'to feel like / want'], ['être fier de', 'to be proud of'], ['ce qui / ce que', 'what (that which)'],
    ['le quartier', 'neighbourhood'], ["l'endroit (m)", 'place, spot'], ['le collègue', 'colleague'], ['le roman', 'novel'], ['la personne', 'person'],
    ['rencontrer', 'to meet'], ['conseiller', 'to recommend'], ['préféré(e)', 'favourite'],
  ],
  practice: [
    { t: 'mcq', q: "C'est un film ___ j'adore.", o: ['qui', 'que', 'dont'], a: 1 },
    { t: 'mcq', q: "J'ai un ami ___ parle cinq langues.", o: ['qui', 'que', 'où'], a: 0 },
    { t: 'mcq', q: "C'est le livre ___ j'ai besoin.", o: ['que', 'dont', 'où'], a: 1 },
    { t: 'fill', q: 'Paris est la ville ___ je suis né.', a: ['où'] },
    { t: 'fill', q: 'Dis-moi ___ tu veux. (what)', a: ['ce que'] },
    { t: 'tr', q: 'The woman who is singing is my sister.', a: ['la femme qui chante est ma sœur', 'la femme qui chante, c\'est ma sœur'] },
    { t: 'listen', a: "C'est le quartier où j'ai rencontré ma femme." },
    { t: 'speak', a: "Le roman dont je te parle est vraiment génial.", en: "The novel I'm telling you about is really great." },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: "Voilà la collègue ___ le mari est chef.", o: ['qui', 'que', 'dont'], a: 2 },
      { t: 'mcq', q: "Le jour ___ il est parti, il pleuvait.", o: ['où', 'quand', 'que'], a: 0 },
      { t: 'fill', q: '___ me plaît, c\'est la musique. (what)', a: ['ce qui'] },
      { t: 'fill', q: 'Les gens ___ tu as invités sont sympas.', a: ['que'] },
      { t: 'listen', a: 'Je ne comprends pas ce que tu dis.' },
    ],
    writing: {
      prompt: 'Describe your favourite place in your city using relative pronouns: what it looks like, who goes there, what you do there, a memory connected to it.',
      min: 90,
      checklist: ['qui', 'que', 'où', 'dont', 'ce qui or ce que'],
      model: "L'endroit que je préfère dans ma ville, c'est un petit parc qui se trouve près de la rivière. C'est un lieu où les étudiants viennent lire et où les familles font des pique-niques. Il y a un vieux banc dont la peinture est verte : c'est là que j'ai rencontré mon meilleur ami. Ce qui me plaît, c'est le calme. C'est exactement ce dont j'ai besoin après le travail.",
    },
  },
},
{
  id: 'b1-5', level: 'B1', title: 'The pronouns y and en', fr: 'Les pronoms y et en', minutes: 30,
  tags: ['y-en'],
  body: `
<h3>Y = there / to it</h3>
<p>Replaces a place (à, en, chez, dans…) or <b>à + thing</b>.</p>
<div class="ex">Tu vas à Paris ? — Oui, j'<b>y</b> vais demain.<em>Yes, I'm going there tomorrow.</em></div>
<div class="ex">Tu penses à ton examen ? — Oui, j'<b>y</b> pense.<em>Yes, I'm thinking about it.</em></div>
<h3>En = some / of it / from there</h3>
<p>Replaces <b>de + thing</b>, partitives, and quantities.</p>
<div class="ex">Tu veux du café ? — Oui, j'<b>en</b> veux. / Non merci, je n'<b>en</b> veux pas.<em>Yes, I want some. / No thanks, I don't want any.</em></div>
<div class="ex">Tu as des frères ? — J'<b>en</b> ai deux.<em>I have two (of them). Keep the number!</em></div>
<div class="ex">Tu reviens de Rome ? — Oui, j'<b>en</b> reviens.<em>Yes, I'm coming back from there.</em></div>
<div class="tip">Fixed expressions: <b>il y a</b>, <b>on y va !</b> (let's go), <b>je n'en peux plus</b> (I can't take it anymore), <b>ça y est !</b> (that's it! done!), <b>je m'en vais</b> (I'm leaving), <b>vas-y !</b> (go on!).</div>`,
  vocab: [
    ['on y va !', "let's go!"], ['vas-y !', 'go ahead!'], ['ça y est !', "that's it! / done!"], ["je n'en peux plus", "I can't take it anymore"],
    ["je m'en vais", "I'm leaving"], ['penser à', 'to think about'], ['s\'occuper de', 'to take care of'], ['revenir de', 'to come back from'],
    ['une bouteille', 'a bottle'], ['plusieurs', 'several'], ['quelques-uns', 'a few (of them)'], ["s'en ficher", "to not care (informal)"],
  ],
  practice: [
    { t: 'mcq', q: 'Tu vas au marché ? — Oui, j\'___ vais.', o: ['y', 'en', 'le'], a: 0 },
    { t: 'mcq', q: 'Tu as des enfants ? — Oui, j\'___ ai trois.', o: ['y', 'en', 'les'], a: 1 },
    { t: 'mcq', q: 'Il pense à ses vacances ? — Oui, il ___ pense.', o: ['y', 'en', 'lui'], a: 0 },
    { t: 'fill', q: 'Vous voulez du pain ? — Non, je n\'___ veux pas.', a: ['en'] },
    { t: 'tr', q: "Let's go!", a: ['on y va', 'allons-y'] },
    { t: 'tr', q: "I can't take it anymore.", a: ["je n'en peux plus", "j'en peux plus"] },
    { t: 'listen', a: "Tu t'occupes des billets ? — Oui, je m'en occupe." },
    { t: 'speak', a: "Du chocolat ? J'en mange tous les jours !", en: 'Chocolate? I eat some every day!' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Elle est chez Paul ? — Oui, elle ___ est.', a: ['y'] },
      { t: 'fill', q: 'Combien de livres as-tu ? — J\'___ ai beaucoup.', a: ['en'] },
      { t: 'fill', q: 'Tu reviens du bureau ? — Oui, j\'___ reviens.', a: ['en'] },
      { t: 'tr', q: "Have you been there? (tu)", a: ["tu y es allé", "tu y es allée", "y es-tu allé", "est-ce que tu y es allé"] },
      { t: 'listen', a: "Ça y est, j'ai enfin fini !" },
    ],
    writing: {
      prompt: 'Write a dialogue between two roommates preparing a party: who goes where, how many drinks/snacks are needed, who takes care of what. Use y and en at least 4 times each.',
      min: 80,
      checklist: ['4 uses of y', '4 uses of en', 'One quantity with en', 'One fixed expression (on y va, ça y est…)'],
      model: "— Tu vas au supermarché ? — Oui, j'y vais dans une heure. Il nous faut des chips ? — Oui, prends-en trois paquets. — Et du jus ? — On en a déjà deux bouteilles, ça suffit. — Qui s'occupe de la musique ? — Je m'en occupe ! — Tu as pensé aux verres ? — Oui, j'y ai pensé, il y en a dans le placard. — Parfait, ça y est, on est prêts. On y va !",
    },
  },
},
);
