// ===== A1 · Weeks 5–7 (new classes, incl. review & exam) =====
window.COURSE = window.COURSE || [];
COURSE.push(
{
  id: 'w05-1', level: 'A1', title: 'Places in town: il y a, au / à la', fr: 'Les lieux de la ville', minutes: 25,
  tags: ['city', 'contractions'],
  body: `
<h3>Il y a = there is / there are</h3>
<div class="ex">Dans mon quartier, il y a une boulangerie, un parc et deux cafés.<em>In my neighbourhood there's a bakery, a park and two cafés.</em></div>
<div class="ex">Il n'y a pas de cinéma.<em>There's no cinema. (negation → de)</em></div>
<div class="ex">Est-ce qu'il y a une pharmacie près d'ici ?<em>Is there a pharmacy near here?</em></div>
<h3>Going to a place: à + article</h3>
<table><tr><th>à + …</th><th>becomes</th><th>example</th></tr>
<tr><td>le</td><td class="fr"><b>au</b></td><td class="fr">Je vais au musée.</td></tr>
<tr><td>la</td><td class="fr">à la</td><td class="fr">Je vais à la gare.</td></tr>
<tr><td>l'</td><td class="fr">à l'</td><td class="fr">Je vais à l'hôpital.</td></tr>
<tr><td>les</td><td class="fr"><b>aux</b></td><td class="fr">Je vais aux toilettes.</td></tr></table>
<p>Shops named after a person → <b>chez</b>: <i>chez le boulanger, chez le médecin, chez le coiffeur</i>. And people's homes: <i>chez moi, chez Paul</i>.</p>
<h3>Places in town</h3>
<p><i>la mairie</i> (town hall) · <i>la poste</i> · <i>la banque</i> · <i>la gare</i> (train station) · <i>l'arrêt de bus</i> · <i>la bibliothèque</i> (library) · <i>la librairie</i> (bookshop!) · <i>le supermarché</i> · <i>le marché</i> · <i>la boulangerie</i> · <i>la pharmacie</i> · <i>l'église</i> · <i>la place</i> (square) · <i>le parc</i> · <i>le musée</i> · <i>l'hôpital</i></p>
<div class="tip"><b>Faux ami:</b> <i>une librairie</i> sells books; <i>une bibliothèque</i> lends them.</div>`,
  vocab: [
    ['il y a', 'there is / there are'], ['le quartier', 'neighbourhood'], ['la mairie', 'town hall'], ['la gare', 'train station'], ['la bibliothèque', 'library'],
    ['la librairie', 'bookshop'], ['la boulangerie', 'bakery'], ['la pharmacie', 'pharmacy'], ['la place', 'square'], ["l'arrêt de bus (m)", 'bus stop'],
    ['près d\'ici', 'near here'], ['chez', "at (someone's place)"],
  ],
  practice: [
    { t: 'fill', q: 'Je vais ___ cinéma.', a: ['au'] },
    { t: 'fill', q: 'Nous allons ___ bibliothèque.', a: ['à la'] },
    { t: 'fill', q: 'Elle va ___ hôpital.', a: ["à l'"] },
    { t: 'mcq', q: 'Il n\'y a pas ___ banque ici.', o: ['une', 'de', 'la'], a: 1 },
    { t: 'mcq', q: 'Where do you buy books?', o: ['à la bibliothèque', 'à la librairie', 'à la boulangerie'], a: 1 },
    { t: 'tr', q: 'Is there a pharmacy near here?', a: ["est-ce qu'il y a une pharmacie près d'ici", "il y a une pharmacie près d'ici", "y a-t-il une pharmacie près d'ici"] },
    { t: 'listen', a: 'Dans mon quartier, il y a un marché le dimanche.' },
    { t: 'speak', a: 'Je vais à la poste, puis chez le médecin.', en: "I'm going to the post office, then to the doctor's." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Les enfants vont ___ parc.', a: ['au'] },
      { t: 'fill', q: 'Tu viens ___ moi ce soir ? (to my place)', a: ['chez'] },
      { t: 'tr', q: "There isn't a museum in my town.", a: ["il n'y a pas de musée dans ma ville"] },
      { t: 'listen', a: 'La gare est à côté de la mairie.' },
      { t: 'speak', a: 'Il y a une boulangerie près d\'ici ?', en: 'Is there a bakery near here?' },
    ],
    writing: {
      prompt: 'Describe your neighbourhood: what there is and isn\'t, where you go often and why.',
      min: 50,
      checklist: ['il y a ×3', "il n'y a pas de", 'au / à la / à l\' / aux', 'chez'],
      model: "J'habite à Cambridge, dans un quartier calme. Il y a une bibliothèque, deux cafés et un petit parc. Il n'y a pas de cinéma, mais il y a un théâtre. Je vais souvent à la bibliothèque pour travailler et au café le matin. Le samedi, je vais au marché et chez le boulanger.",
    },
  },
},
{
  id: 'w05-2', level: 'A1', title: 'Directions & the imperative', fr: "Indiquer le chemin, l'impératif", minutes: 30,
  tags: ['imperative', 'directions'],
  body: `
<h3>The imperative (giving instructions)</h3>
<p>Take the present tense of <b>tu, nous, vous</b> and drop the subject. For <b>-er verbs, drop the -s</b> of the tu form.</p>
<table><tr><th></th><th>tourner</th><th>prendre</th><th>aller</th></tr>
<tr><td>(tu)</td><td class="fr">Tourne !</td><td class="fr">Prends !</td><td class="fr">Va !</td></tr>
<tr><td>(nous)</td><td class="fr">Tournons !</td><td class="fr">Prenons !</td><td class="fr">Allons !</td></tr>
<tr><td>(vous)</td><td class="fr">Tournez !</td><td class="fr">Prenez !</td><td class="fr">Allez !</td></tr></table>
<p>Irregular: <i>être → sois, soyons, soyez</i> · <i>avoir → aie, ayons, ayez</i>. Negative: <i>Ne tourne pas ! Ne traversez pas !</i></p>
<h3>Directions</h3>
<table><tr><td class="fr">Allez tout droit.</td><td>Go straight ahead.</td></tr>
<tr><td class="fr">Tournez à gauche / à droite.</td><td>Turn left / right.</td></tr>
<tr><td class="fr">Prenez la deuxième rue à droite.</td><td>Take the second street on the right.</td></tr>
<tr><td class="fr">Traversez la place / le pont.</td><td>Cross the square / the bridge.</td></tr>
<tr><td class="fr">Continuez jusqu'au carrefour.</td><td>Continue to the crossroads.</td></tr>
<tr><td class="fr">C'est au coin de la rue.</td><td>It's on the corner of the street.</td></tr>
<tr><td class="fr">C'est à cinq minutes à pied.</td><td>It's a five-minute walk.</td></tr></table>
<div class="ex">Pardon, madame, pour aller à la gare, s'il vous plaît ? — Allez tout droit, puis prenez la première rue à gauche.<em>Excuse me, how do I get to the station? — Go straight, then take the first street on the left.</em></div>
<div class="tip"><b>à droite</b> (right) vs <b>tout droit</b> (straight ahead) — a classic mix-up!</div>`,
  vocab: [
    ['tout droit', 'straight ahead'], ['à gauche', 'to the left'], ['à droite', 'to the right'], ['tourner', 'to turn'], ['traverser', 'to cross'],
    ['continuer', 'to continue'], ['le carrefour', 'crossroads'], ['le coin', 'corner'], ['le feu (rouge)', 'traffic light'], ['à pied', 'on foot'],
    ['Pour aller à… ?', 'How do I get to…?'], ['loin / près', 'far / near'],
  ],
  practice: [
    { t: 'fill', q: '(tu) ___ à droite ! (tourner)', a: ['tourne'] },
    { t: 'fill', q: '(vous) ___ la rue. (traverser)', a: ['traversez'] },
    { t: 'fill', q: '(nous) ___ au parc ! (aller)', a: ['allons'] },
    { t: 'mcq', q: '"Tout droit" means…', o: ['to the right', 'straight ahead', 'right now'], a: 1 },
    { t: 'mcq', q: 'Negative imperative: "Don\'t take the bus!" (tu)', o: ['Ne prends pas le bus !', 'Prends pas ne le bus !', 'Ne prends le bus pas !'], a: 0 },
    { t: 'tr', q: 'Take the first street on the left. (vous)', a: ['prenez la première rue à gauche'] },
    { t: 'listen', a: 'Continuez tout droit jusqu\'au feu, puis tournez à gauche.' },
    { t: 'speak', a: 'Pardon, pour aller à la gare, s\'il vous plaît ?', en: 'Excuse me, how do I get to the station?' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: '(vous) ___ patients ! (être)', a: ['soyez'] },
      { t: 'fill', q: '(tu) ___ ici ! (venir)', a: ['viens'] },
      { t: 'mcq', q: 'Which is correct (tu, -er verb)?', o: ['Regardes !', 'Regarde !', 'Regardez-tu !'], a: 1 },
      { t: 'listen', a: 'Traversez le pont et c\'est à côté du musée.' },
      { t: 'speak', a: 'C\'est à dix minutes à pied, tout droit.', en: "It's ten minutes on foot, straight ahead." },
    ],
    writing: {
      prompt: 'A French friend arrives at your nearest station. Write directions from the station to your home (or school).',
      min: 50,
      checklist: ['5 imperatives', 'gauche / droite / tout droit', 'One street/place name', 'Distance (à … minutes à pied)'],
      model: "Quand tu arrives à la gare, sors par la sortie principale. Va tout droit jusqu'au carrefour. Tourne à droite et continue jusqu'à la place. Traverse la place et prends la deuxième rue à gauche. Ma maison est au numéro 12, au coin de la rue. C'est à dix minutes à pied !",
    },
  },
},
{
  id: 'w05-3', level: 'A1', title: 'Prepositions of place', fr: 'Les prépositions de lieu', minutes: 25,
  tags: ['prepositions'],
  body: `
<table><tr><td class="fr">dans</td><td>in, inside</td><td class="fr">sur</td><td>on</td></tr>
<tr><td class="fr">sous</td><td>under</td><td class="fr">devant</td><td>in front of</td></tr>
<tr><td class="fr">derrière</td><td>behind</td><td class="fr">entre</td><td>between</td></tr>
<tr><td class="fr">à côté de</td><td>next to</td><td class="fr">en face de</td><td>opposite</td></tr>
<tr><td class="fr">près de</td><td>near</td><td class="fr">loin de</td><td>far from</td></tr>
<tr><td class="fr">au-dessus de</td><td>above</td><td class="fr">à gauche / droite de</td><td>to the left / right of</td></tr>
<tr><td class="fr">au milieu de</td><td>in the middle of</td><td class="fr">au bout de</td><td>at the end of</td></tr></table>
<h3>de + article</h3>
<p>Prepositions ending in <b>de</b> contract: <i>de + le = <b>du</b></i>, <i>de + les = <b>des</b></i>.</p>
<div class="ex">La banque est à côté du cinéma, en face de la poste, près des magasins.<em>The bank is next to the cinema, opposite the post office, near the shops.</em></div>
<div class="ex">Le chat est sous la table. Les clés sont sur le bureau.<em>The cat is under the table. The keys are on the desk.</em></div>
<div class="tip"><b>Sur / sous</b> are easy to mix: <b>sous</b> sounds like "soo" (under), <b>sur</b> has the rounded "ü" (on).</div>
<p>Where is it? <b>Où est… ? / Où sont… ?</b> — <i>Où sont mes lunettes ? — Elles sont sur ta tête !</i></p>`,
  vocab: [
    ['dans', 'in'], ['sur', 'on'], ['sous', 'under'], ['devant', 'in front of'], ['derrière', 'behind'], ['entre', 'between'],
    ['à côté de', 'next to'], ['en face de', 'opposite'], ['près de', 'near'], ['loin de', 'far from'], ['au milieu de', 'in the middle of'], ['les clés (f)', 'keys'],
  ],
  practice: [
    { t: 'fill', q: 'Le café est à côté ___ musée.', a: ['du'] },
    { t: 'fill', q: 'La gare est en face ___ hôtel.', a: ["de l'"] },
    { t: 'mcq', q: 'Le livre est ___ la table. (on)', o: ['sous', 'sur', 'dans'], a: 1 },
    { t: 'mcq', q: 'J\'habite près ___ magasins.', o: ['de les', 'des', 'du'], a: 1 },
    { t: 'tr', q: 'The cat is behind the sofa.', a: ['le chat est derrière le canapé'] },
    { t: 'order', a: 'La pharmacie est entre la banque et la poste', en: 'The pharmacy is between the bank and the post office.' },
    { t: 'listen', a: 'Mes clés sont dans mon sac, sous mon livre.' },
    { t: 'speak', a: 'Le restaurant est en face de la gare.', en: 'The restaurant is opposite the station.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Il habite loin ___ centre-ville.', a: ['du'] },
      { t: 'mcq', q: '"au milieu de" means…', o: ['at the end of', 'in the middle of', 'around'], a: 1 },
      { t: 'tr', q: 'The bus stop is in front of the school.', a: ["l'arrêt de bus est devant l'école"] },
      { t: 'listen', a: 'Le parc est au bout de la rue, à gauche de l\'église.' },
    ],
    writing: {
      prompt: 'Describe your room or desk: where at least 8 objects are, using 8 different prepositions.',
      min: 50,
      checklist: ['8 different prepositions', 'du / des contraction', 'Où est… ? question'],
      model: "Dans ma chambre, mon lit est à côté de la fenêtre. Sous le lit, il y a mes chaussures. Mon bureau est en face du lit. Sur le bureau, il y a mon ordinateur et une lampe. Mes livres sont sur l'étagère, au-dessus du bureau. La plante est entre la fenêtre et l'armoire. Mon sac est derrière la porte. Où sont mes clés ? Dans mon sac !",
    },
  },
},
{
  id: 'w05-4', level: 'A1', title: 'Transport: venir, partir, sortir', fr: 'Les transports', minutes: 30,
  tags: ['transport', 'present', 'irregular'],
  body: `
<h3>Means of transport</h3>
<p><b>en</b> when you're inside: <i>en bus, en métro, en train, en voiture, en avion, en taxi</i>.<br><b>à</b> when you're on top: <i>à pied, à vélo, à moto, à cheval</i>.</p>
<div class="ex">Je vais au travail en métro, mais le week-end je me déplace à vélo.<em>I go to work by subway, but at weekends I get around by bike.</em></div>
<h3>Three useful verbs</h3>
<table><tr><th></th><th>venir (come)</th><th>partir (leave)</th><th>sortir (go out)</th></tr>
<tr><td>je</td><td class="fr">viens</td><td class="fr">pars</td><td class="fr">sors</td></tr>
<tr><td>tu</td><td class="fr">viens</td><td class="fr">pars</td><td class="fr">sors</td></tr>
<tr><td>il/elle</td><td class="fr">vient</td><td class="fr">part</td><td class="fr">sort</td></tr>
<tr><td>nous</td><td class="fr">venons</td><td class="fr">partons</td><td class="fr">sortons</td></tr>
<tr><td>vous</td><td class="fr">venez</td><td class="fr">partez</td><td class="fr">sortez</td></tr>
<tr><td>ils</td><td class="fr">viennent</td><td class="fr">partent</td><td class="fr">sortent</td></tr></table>
<p><i>partir, sortir, dormir</i> share a pattern: drop the last consonant of the stem in the singular (<i>dor-s, par-s, sor-s</i>).</p>
<div class="ex">Je viens de Chicago. Le train part à 8 h. Ce soir, on sort au restaurant.<em>I come from Chicago. The train leaves at 8. Tonight we're going out to a restaurant.</em></div>
<h3>Tickets & travel</h3>
<p><i>un ticket / un billet</i> (ticket) · <i>un aller simple</i> (one-way) · <i>un aller-retour</i> (return) · <i>la ligne</i> (line) · <i>la station</i> (metro) · <i>le quai</i> (platform) · <i>descendre</i> (get off) · <i>monter</i> (get on) · <i>changer à…</i> (change at…)</p>
<div class="ex">Prenez la ligne 4, direction Porte de Clignancourt, et descendez à Châtelet.<em>Take line 4 towards Porte de Clignancourt and get off at Châtelet.</em></div>`,
  vocab: [
    ['en métro / en bus', 'by subway / by bus'], ['à pied / à vélo', 'on foot / by bike'], ['venir', 'to come'], ['partir', 'to leave'], ['sortir', 'to go out'],
    ['le billet', 'ticket'], ['un aller-retour', 'a return ticket'], ['la ligne', 'line'], ['le quai', 'platform'], ['descendre', 'to get off'],
    ['monter', 'to get on'], ['changer', 'to change'],
  ],
  practice: [
    { t: 'mcq', q: 'Je vais à l\'université ___ vélo.', o: ['en', 'à', 'par'], a: 1 },
    { t: 'mcq', q: 'Nous partons ___ train.', o: ['en', 'à', 'au'], a: 0 },
    { t: 'fill', q: 'Ils ___ de Montréal. (venir)', a: ['viennent'] },
    { t: 'fill', q: 'Le bus ___ à 9 h. (partir)', a: ['part'] },
    { t: 'fill', q: 'Vous ___ ce soir ? (sortir)', a: ['sortez'] },
    { t: 'tr', q: 'A return ticket to Lyon, please.', a: ["un aller-retour pour lyon, s'il vous plaît", "un aller-retour pour lyon s'il vous plaît"] },
    { t: 'listen', a: 'Prenez la ligne une et descendez à la station Concorde.' },
    { t: 'speak', a: 'Je viens au cours à pied.', en: 'I come to class on foot.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Je ___ tôt demain. (partir)', a: ['pars'] },
      { t: 'fill', q: 'Tu ___ avec nous ? (venir)', a: ['viens'] },
      { t: 'mcq', q: 'To get off the bus =', o: ['monter', 'descendre', 'changer'], a: 1 },
      { t: 'listen', a: 'Le train pour Bordeaux part du quai numéro trois.' },
      { t: 'speak', a: 'Un aller simple pour Nice, s\'il vous plaît.', en: 'A one-way ticket to Nice, please.' },
    ],
    writing: {
      prompt: 'Explain how you travel around your city and how you would travel from Paris to another French city (invent the details).',
      min: 50,
      checklist: ['en / à + transport (4)', 'venir, partir, sortir', 'Ticket vocabulary', 'One instruction (prenez…, descendez…)'],
      model: "En général, je vais à l'école à pied ou en bus. Le soir, quand je sors, je prends un taxi. Pour aller de Paris à Lyon, je prends le TGV : il part de la gare de Lyon et le voyage dure deux heures. J'achète un aller-retour en ligne. Mes amis viennent souvent en voiture.",
    },
  },
},
{
  id: 'w06-2', level: 'A1', title: 'At the market: quantities & prices', fr: 'Au marché', minutes: 25,
  tags: ['quantities', 'partitive', 'food'],
  body: `
<h3>Quantity + de</h3>
<p>After an expression of quantity, use <b>de</b> (d') alone — no article.</p>
<table><tr><td class="fr">un kilo de tomates</td><td>a kilo of tomatoes</td></tr>
<tr><td class="fr">cinq cents grammes de fromage</td><td>500 g of cheese</td></tr>
<tr><td class="fr">un litre de lait</td><td>a litre of milk</td></tr>
<tr><td class="fr">une bouteille d'eau</td><td>a bottle of water</td></tr>
<tr><td class="fr">une boîte de thon</td><td>a tin of tuna</td></tr>
<tr><td class="fr">un paquet de pâtes</td><td>a packet of pasta</td></tr>
<tr><td class="fr">une tranche de jambon</td><td>a slice of ham</td></tr>
<tr><td class="fr">une douzaine d'œufs</td><td>a dozen eggs</td></tr>
<tr><td class="fr">beaucoup de / peu de / trop de / assez de</td><td>a lot of / little / too much / enough</td></tr></table>
<div class="tip">Compare: <i>Je veux <b>du</b> fromage</i> (some cheese) → <i>Je veux <b>un morceau de</b> fromage</i> (a piece of cheese).</div>
<h3>Shopping dialogue</h3>
<div class="ex">— Bonjour ! Qu'est-ce que je vous sers ?<em>— Hello! What can I get you?</em></div>
<div class="ex">— Je voudrais un kilo de pommes et une barquette de fraises, s'il vous plaît.<em>— I'd like a kilo of apples and a punnet of strawberries, please.</em></div>
<div class="ex">— Et avec ceci ? — C'est tout, merci. Ça fait combien ?<em>— Anything else? — That's all, thanks. How much is it?</em></div>
<div class="ex">— Ça fait sept euros quarante.<em>— That's €7.40.</em></div>
<p>Prices: <i>3,50 €</i> = trois euros cinquante. French uses a <b>comma</b> for decimals. <i>C'est cher / pas cher / bon marché.</i></p>`,
  vocab: [
    ['un kilo de', 'a kilo of'], ['un litre de', 'a litre of'], ['une bouteille de', 'a bottle of'], ['un morceau de', 'a piece of'], ['une tranche de', 'a slice of'],
    ['une douzaine de', 'a dozen'], ['Et avec ceci ?', 'Anything else?'], ["C'est tout.", "That's all."], ['Ça fait combien ?', 'How much is it?'],
    ['cher / chère', 'expensive'], ['le marché', 'market'], ['les fruits et légumes', 'fruit and vegetables'],
  ],
  practice: [
    { t: 'mcq', q: 'Un kilo ___ carottes.', o: ['des', 'de', 'du'], a: 1 },
    { t: 'mcq', q: 'Je voudrais ___ pain. (some)', o: ['de', 'du', 'le'], a: 1 },
    { t: 'fill', q: 'Une bouteille ___ eau.', a: ["d'"] },
    { t: 'fill', q: 'Il y a beaucoup ___ monde au marché.', a: ['de'] },
    { t: 'tr', q: 'How much is it?', a: ['ça fait combien', "c'est combien", 'combien ça coûte'] },
    { t: 'tr', q: 'A dozen eggs, please.', a: ["une douzaine d'œufs, s'il vous plaît", "une douzaine d'oeufs, s'il vous plaît", "une douzaine d'œufs s'il vous plaît"] },
    { t: 'listen', a: 'Ça fait douze euros cinquante.' },
    { t: 'speak', a: 'Je voudrais cinq cents grammes de fromage, s\'il vous plaît.', en: "I'd like 500 g of cheese, please." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Un paquet ___ biscuits.', a: ['de'] },
      { t: 'mcq', q: '"Et avec ceci ?" means…', o: ['With what?', 'Anything else?', 'Is that all?'], a: 1 },
      { t: 'listen', a: 'Deux tranches de jambon et un litre de lait.' },
      { t: 'listen', a: 'Les fraises sont à quatre euros la barquette.' },
      { t: 'speak', a: 'C\'est tout, merci. Ça fait combien ?', en: "That's all, thanks. How much is it?" },
    ],
    writing: {
      prompt: 'Write your shopping list for a dinner for 6 people, then a short dialogue at the market stall.',
      min: 50,
      checklist: ['6 quantities with de', 'je voudrais', 'Et avec ceci / c\'est tout', 'A price in euros'],
      model: "Liste : un kilo de tomates, deux bouteilles de vin, un morceau de fromage, six tranches de jambon, une douzaine d'œufs, un paquet de pâtes. — Bonjour monsieur ! Je voudrais un kilo de tomates, s'il vous plaît. — Voilà. Et avec ceci ? — Un morceau de comté. C'est tout. Ça fait combien ? — Neuf euros vingt.",
    },
  },
},
{
  id: 'w06-3', level: 'A1', title: 'At the restaurant & recipes', fr: 'Au restaurant', minutes: 30,
  tags: ['restaurant', 'imperative', 'food'],
  body: `
<h3>The French meal</h3>
<p><i>l'entrée</i> (starter — not the main course!) · <i>le plat (principal)</i> (main course) · <i>le dessert</i> · <i>le menu</i> = set menu · <i>la carte</i> = the full menu · <i>le plat du jour</i> (dish of the day)</p>
<h3>Ordering</h3>
<table><tr><td class="fr">Vous avez réservé ?</td><td>Do you have a booking?</td></tr>
<tr><td class="fr">Une table pour deux, s'il vous plaît.</td><td>A table for two, please.</td></tr>
<tr><td class="fr">Vous avez choisi ?</td><td>Have you chosen?</td></tr>
<tr><td class="fr">En entrée, je vais prendre la soupe.</td><td>As a starter, I'll have the soup.</td></tr>
<tr><td class="fr">Comme plat, le poisson, s'il vous plaît.</td><td>For the main, the fish, please.</td></tr>
<tr><td class="fr">La cuisson ? — Saignant / à point / bien cuit.</td><td>How cooked? — Rare / medium / well done.</td></tr>
<tr><td class="fr">Je suis végétarien(ne). Je suis allergique aux noix.</td><td>I'm vegetarian. I'm allergic to nuts.</td></tr>
<tr><td class="fr">L'addition, s'il vous plaît.</td><td>The bill, please.</td></tr></table>
<div class="tip">In France the service is included ("service compris"). A small tip (un pourboire) is a kind extra, not an obligation.</div>
<h3>Recipes use the imperative (vous) or the infinitive</h3>
<div class="ex">Coupez les tomates. Ajoutez du sel. Faites cuire vingt minutes.<em>Cut the tomatoes. Add salt. Cook for twenty minutes.</em></div>
<p>Cooking verbs: <i>couper</i> (cut), <i>ajouter</i> (add), <i>mélanger</i> (mix), <i>faire cuire</i> (cook), <i>verser</i> (pour), <i>servir</i> (serve), <i>éplucher</i> (peel).</p>`,
  vocab: [
    ["l'entrée (f)", 'starter'], ['le plat principal', 'main course'], ['le dessert', 'dessert'], ['la carte', 'the menu (full list)'], ['le plat du jour', 'dish of the day'],
    ['réserver', 'to book'], ['saignant / à point / bien cuit', 'rare / medium / well done'], ['végétarien(ne)', 'vegetarian'], ['le pourboire', 'tip'],
    ['couper', 'to cut'], ['ajouter', 'to add'], ['mélanger', 'to mix'],
  ],
  practice: [
    { t: 'mcq', q: 'In France, "l\'entrée" is…', o: ['the main course', 'the starter', 'the drink'], a: 1 },
    { t: 'mcq', q: 'You want your steak medium:', o: ['saignant', 'à point', 'bien cuit'], a: 1 },
    { t: 'tr', q: 'A table for four, please.', a: ["une table pour quatre, s'il vous plaît", "une table pour quatre s'il vous plaît"] },
    { t: 'tr', q: "I'm allergic to nuts.", a: ['je suis allergique aux noix'] },
    { t: 'fill', q: '___ les oignons. (couper, vous)', a: ['coupez'] },
    { t: 'fill', q: '___ du poivre. (ajouter, vous)', a: ['ajoutez'] },
    { t: 'listen', a: 'Comme plat, je vais prendre le poulet avec des frites.' },
    { t: 'speak', a: 'Bonsoir, nous avons réservé une table pour deux.', en: 'Good evening, we booked a table for two.' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: '"Vous avez choisi ?" means…', o: ['Are you full?', 'Have you chosen?', 'Did you book?'], a: 1 },
      { t: 'fill', q: '___ bien. (mélanger, vous)', a: ['mélangez'] },
      { t: 'tr', q: "I'm vegetarian. (f.)", a: ['je suis végétarienne'] },
      { t: 'listen', a: 'Faites cuire les pâtes dix minutes dans l\'eau salée.' },
    ],
    writing: {
      prompt: 'Write a simple recipe you know (5–6 steps with the imperative), then the order you would place for a three-course meal in a restaurant.',
      min: 70,
      checklist: ['5 imperatives (vous)', 'Quantities (un kilo de, 200 g de)', 'entrée / plat / dessert', 'A special request (végétarien, allergique…)'],
      model: "Omelette : Cassez trois œufs dans un bol. Ajoutez du sel et du poivre. Mélangez bien. Faites chauffer du beurre dans une poêle. Versez les œufs et faites cuire deux minutes. Servez chaud ! Au restaurant : En entrée, je vais prendre la salade de chèvre. Comme plat, le saumon, s'il vous plaît. Je suis allergique aux noix. En dessert, une crème brûlée.",
    },
  },
},
{
  id: 'w06-4', level: 'A1', title: '-ir and -re verbs', fr: 'Les verbes en -ir et -re', minutes: 30,
  tags: ['present', 'regular'],
  body: `
<h3>Regular -ir verbs (finir type)</h3>
<p>Remove <b>-ir</b>, add <b>-is, -is, -it, -issons, -issez, -issent</b>.</p>
<table><tr><th>finir (to finish)</th><th>choisir (to choose)</th></tr>
<tr><td class="fr">je finis</td><td class="fr">je choisis</td></tr><tr><td class="fr">tu finis</td><td class="fr">tu choisis</td></tr>
<tr><td class="fr">il finit</td><td class="fr">il choisit</td></tr><tr><td class="fr">nous finissons</td><td class="fr">nous choisissons</td></tr>
<tr><td class="fr">vous finissez</td><td class="fr">vous choisissez</td></tr><tr><td class="fr">ils finissent</td><td class="fr">ils choisissent</td></tr></table>
<p>Also: <i>réussir</i> (succeed), <i>grandir</i> (grow up), <i>réfléchir</i> (think), <i>remplir</i> (fill), <i>rougir</i> (blush), <i>obéir</i> (obey).</p>
<div class="tip">Not all -ir verbs follow this pattern! <i>partir, sortir, dormir</i> (last class) and <i>venir, ouvrir</i> are different.</div>
<h3>Regular -re verbs (vendre type)</h3>
<p>Remove <b>-re</b>, add <b>-s, -s, —, -ons, -ez, -ent</b>.</p>
<table><tr><th>vendre (to sell)</th><th>attendre (to wait for)</th></tr>
<tr><td class="fr">je vends</td><td class="fr">j'attends</td></tr><tr><td class="fr">tu vends</td><td class="fr">tu attends</td></tr>
<tr><td class="fr">il vend</td><td class="fr">il attend</td></tr><tr><td class="fr">nous vendons</td><td class="fr">nous attendons</td></tr>
<tr><td class="fr">vous vendez</td><td class="fr">vous attendez</td></tr><tr><td class="fr">ils vendent</td><td class="fr">ils attendent</td></tr></table>
<p>Also: <i>répondre (à)</i> (answer), <i>entendre</i> (hear), <i>descendre</i> (go down), <i>perdre</i> (lose), <i>rendre</i> (give back).</p>
<div class="tip"><b>attendre</b> = to wait <i>for</i> — no preposition! <i>J'attends le bus</i> (not <s>pour le bus</s>).</div>
<div class="ex">Le cours finit à midi. Je réponds aux e-mails et j'attends mes amis.<em>The class finishes at noon. I answer emails and wait for my friends.</em></div>`,
  vocab: [
    ['finir', 'to finish'], ['choisir', 'to choose'], ['réussir', 'to succeed, to pass'], ['réfléchir', 'to think, reflect'], ['grandir', 'to grow up'],
    ['vendre', 'to sell'], ['attendre', 'to wait for'], ['répondre à', 'to answer'], ['entendre', 'to hear'], ['perdre', 'to lose'],
    ['rendre', 'to give back'], ['descendre', 'to go down, get off'],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ à 18 h. (finir)', a: ['finissons'] },
    { t: 'fill', q: 'Ils ___ un dessert. (choisir)', a: ['choisissent'] },
    { t: 'fill', q: 'Elle ___ sa maison. (vendre)', a: ['vend'] },
    { t: 'fill', q: 'J\'___ le bus. (attendre)', a: ['attends'] },
    { t: 'mcq', q: 'I\'m waiting for my sister.', o: ["J'attends pour ma sœur.", "J'attends ma sœur.", "J'attends à ma sœur."], a: 1 },
    { t: 'tr', q: 'You (vous) answer the questions.', a: ['vous répondez aux questions'] },
    { t: 'listen', a: 'Les étudiants réfléchissent et ils choisissent un sujet.' },
    { t: 'speak', a: 'Je perds toujours mes clés !', en: 'I always lose my keys!' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu ___ tes examens ? (réussir)', a: ['réussis'] },
      { t: 'fill', q: 'Vous ___ la musique ? (entendre)', a: ['entendez'] },
      { t: 'fill', q: 'Les enfants ___ vite. (grandir)', a: ['grandissent'] },
      { t: 'tr', q: 'We sell books.', a: ['nous vendons des livres', 'on vend des livres'] },
      { t: 'listen', a: 'Je réponds au téléphone et je descends au rez-de-chaussée.' },
    ],
    writing: {
      prompt: 'Describe a day at university or work using at least 6 regular -ir/-re verbs.',
      min: 50,
      checklist: ['3 -ir verbs (finir type)', '3 -re verbs', 'nous and ils forms', 'attendre without "pour"'],
      model: "Le matin, j'attends le bus devant chez moi. En cours, nous réfléchissons beaucoup et nous répondons aux questions du professeur. À midi, je choisis un sandwich à la cafétéria. L'après-midi, mes camarades finissent leurs maquettes. Moi, je perds souvent mes crayons ! Le cours finit à six heures et je descends en ville.",
    },
  },
},
{
  id: 'w07-1', level: 'A1', title: 'Home & furniture', fr: 'Le logement', minutes: 25,
  tags: ['home', 'prepositions'],
  body: `
<h3>Types of home</h3>
<p><i>un appartement</i> · <i>une maison</i> · <i>un studio</i> (one-room flat) · <i>une colocation</i> (flatshare) · <i>un immeuble</i> (apartment building) · <i>la résidence universitaire</i> (dorm)</p>
<h3>Rooms</h3>
<p><i>l'entrée</i> (hall) · <i>le salon / le séjour</i> (living room) · <i>la cuisine</i> · <i>la salle à manger</i> · <i>la chambre</i> (bedroom) · <i>la salle de bains</i> · <i>les toilettes</i> · <i>le bureau</i> (study) · <i>le balcon</i> · <i>le jardin</i></p>
<h3>Floors</h3>
<div class="ex">J'habite au troisième étage. — Il y a un ascenseur ?<em>I live on the third floor (US: 4th). — Is there an elevator?</em></div>
<div class="tip"><b>le rez-de-chaussée</b> = ground floor; <b>le premier étage</b> = the floor above (US "second floor"). Ordinal numbers: premier, deuxième, troisième, quatrième…</div>
<h3>Furniture</h3>
<p><i>le lit</i> (bed) · <i>l'armoire</i> (wardrobe) · <i>le canapé</i> (sofa) · <i>le fauteuil</i> (armchair) · <i>la table</i> · <i>la chaise</i> · <i>le bureau</i> (desk) · <i>l'étagère</i> (shelf) · <i>la lampe</i> · <i>le tapis</i> (rug) · <i>le frigo</i> · <i>le four</i> (oven) · <i>la douche</i> · <i>la baignoire</i> (bathtub)</p>
<div class="ex">C'est un appartement de 50 m² avec deux pièces : un séjour lumineux et une chambre.<em>It's a 50 m² flat with two rooms: a bright living room and a bedroom. (une pièce = any room; une chambre = bedroom)</em></div>
<p>Describing: <i>lumineux</i> (bright), <i>sombre</i> (dark), <i>calme / bruyant</i> (quiet / noisy), <i>spacieux</i>, <i>petit</i>, <i>meublé</i> (furnished), <i>moderne / ancien</i>.</p>`,
  vocab: [
    ["l'appartement (m)", 'apartment'], ["l'immeuble (m)", 'apartment building'], ['la pièce', 'room (any)'], ['la chambre', 'bedroom'], ['le salon', 'living room'],
    ["l'étage (m)", 'floor, storey'], ['le rez-de-chaussée', 'ground floor'], ["l'ascenseur (m)", 'elevator'], ["l'armoire (f)", 'wardrobe'],
    ['le canapé', 'sofa'], ['lumineux / lumineuse', 'bright, full of light'], ['meublé(e)', 'furnished'],
  ],
  practice: [
    { t: 'mcq', q: 'In France, "le premier étage" is…', o: ['the ground floor', 'one floor above the ground floor', 'the basement'], a: 1 },
    { t: 'mcq', q: '"une pièce" means…', o: ['a bedroom', 'any room', 'a piece of furniture'], a: 1 },
    { t: 'fill', q: 'J\'habite au ___ étage. (2nd)', a: ['deuxième'] },
    { t: 'tr', q: 'The living room is bright.', a: ['le salon est lumineux', 'le séjour est lumineux'] },
    { t: 'tr', q: 'Is there an elevator?', a: ["il y a un ascenseur", "est-ce qu'il y a un ascenseur", 'y a-t-il un ascenseur'] },
    { t: 'listen', a: 'C\'est un studio meublé au rez-de-chaussée.' },
    { t: 'speak', a: 'Mon appartement a trois pièces et un petit balcon.', en: 'My apartment has three rooms and a small balcony.' },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: '"bruyant" means…', o: ['bright', 'noisy', 'spacious'], a: 1 },
      { t: 'fill', q: 'Je dors dans ma ___. (bedroom)', a: ['chambre'] },
      { t: 'tr', q: 'My building is old.', a: ['mon immeuble est ancien', 'mon immeuble est vieux'] },
      { t: 'listen', a: 'La cuisine est petite, mais le salon est très spacieux.' },
    ],
    writing: {
      prompt: 'Describe your home (or dream home) room by room: size, floor, furniture, what you like and don\'t like.',
      min: 70,
      checklist: ['Type of home + floor', '4 rooms', '6 pieces of furniture', '4 adjectives (lumineux, calme…)', 'Prepositions of place'],
      model: "J'habite dans un appartement au quatrième étage d'un vieil immeuble. Il y a trois pièces : un séjour, une chambre et un petit bureau. Le séjour est très lumineux : il y a un grand canapé, une table et des étagères pleines de livres. Dans ma chambre, mon lit est à côté de la fenêtre. La cuisine est petite mais moderne. Malheureusement, il n'y a pas d'ascenseur !",
    },
  },
},
{
  id: 'w07-2', level: 'A1', title: 'Clothes, colours & shopping', fr: 'Les vêtements et les couleurs', minutes: 25,
  tags: ['clothes', 'colours', 'agreement'],
  body: `
<h3>Clothes</h3>
<p><i>le pantalon</i> (trousers) · <i>le jean</i> · <i>la chemise</i> (shirt) · <i>le tee-shirt</i> · <i>le pull</i> (sweater) · <i>la veste</i> (jacket) · <i>le manteau</i> (coat) · <i>la robe</i> (dress) · <i>la jupe</i> (skirt) · <i>les chaussures</i> (shoes) · <i>les baskets</i> (sneakers) · <i>l'écharpe</i> (scarf) · <i>le chapeau</i> · <i>le sac</i></p>
<h3>Colours agree (mostly)</h3>
<table><tr><th>masc.</th><th>fem.</th><th></th></tr>
<tr><td class="fr">noir</td><td class="fr">noire</td><td>black</td></tr>
<tr><td class="fr">vert</td><td class="fr">verte</td><td>green</td></tr>
<tr><td class="fr">bleu</td><td class="fr">bleue</td><td>blue</td></tr>
<tr><td class="fr">gris</td><td class="fr">grise</td><td>grey</td></tr>
<tr><td class="fr">blanc</td><td class="fr">blanche</td><td>white</td></tr>
<tr><td class="fr">violet</td><td class="fr">violette</td><td>purple</td></tr>
<tr><td class="fr">rouge, jaune, rose, beige</td><td class="fr">(same)</td><td>already -e</td></tr>
<tr><td class="fr">marron, orange</td><td class="fr">(never change!)</td><td>brown, orange</td></tr></table>
<div class="ex">une robe noire, des chaussures blanches, un pull marron, des baskets orange<em>Colours go after the noun. marron and orange are invariable (they're also nouns: a chestnut, an orange).</em></div>
<h3>In the shop</h3>
<table><tr><td class="fr">Je peux vous aider ?</td><td>Can I help you?</td></tr>
<tr><td class="fr">Je regarde, merci.</td><td>I'm just looking, thanks.</td></tr>
<tr><td class="fr">Vous faites quelle taille ? — Je fais du 38 / du M.</td><td>What size are you? — I'm a 38 / M.</td></tr>
<tr><td class="fr">Je peux l'essayer ? — Les cabines sont au fond.</td><td>Can I try it on? — The fitting rooms are at the back.</td></tr>
<tr><td class="fr">C'est trop grand / trop petit.</td><td>It's too big / too small.</td></tr>
<tr><td class="fr">Vous l'avez en bleu ?</td><td>Do you have it in blue?</td></tr>
<tr><td class="fr">Je le prends !</td><td>I'll take it!</td></tr></table>
<p><b>Porter</b> = to wear: <i>Aujourd'hui, je porte un jean et une chemise blanche.</i> Shoe size: <i>la pointure</i> (Je fais du 42).</p>`,
  vocab: [
    ['les vêtements (m)', 'clothes'], ['le pantalon', 'trousers'], ['la chemise', 'shirt'], ['le pull', 'sweater'], ['la veste', 'jacket'],
    ['la robe', 'dress'], ['les chaussures (f)', 'shoes'], ['porter', 'to wear'], ['la taille', 'size (clothes)'], ['essayer', 'to try on'],
    ['la cabine', 'fitting room'], ['Je regarde.', "I'm just looking."],
  ],
  practice: [
    { t: 'fill', q: 'une jupe ___ (black)', a: ['noire'] },
    { t: 'fill', q: 'des chemises ___ (white)', a: ['blanches'] },
    { t: 'mcq', q: 'des chaussures ___ (brown)', o: ['marrons', 'marron', 'marronnes'], a: 1 },
    { t: 'mcq', q: '"Je regarde, merci." means…', o: ["I'm just looking, thanks.", "I'm watching you.", 'I see, thanks.'], a: 0 },
    { t: 'tr', q: 'Can I try it on? (the jacket)', a: ["je peux l'essayer", "est-ce que je peux l'essayer", "puis-je l'essayer"] },
    { t: 'tr', q: 'Today I am wearing a green sweater.', a: ["aujourd'hui, je porte un pull vert", "aujourd'hui je porte un pull vert", "je porte un pull vert aujourd'hui"] },
    { t: 'listen', a: 'Vous l\'avez en taille M, s\'il vous plaît ?' },
    { t: 'speak', a: 'C\'est un peu trop grand. Vous avez plus petit ?', en: "It's a bit too big. Do you have a smaller one?" },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'une écharpe ___ (grey)', a: ['grise'] },
      { t: 'fill', q: 'des robes ___ (purple)', a: ['violettes'] },
      { t: 'mcq', q: 'Shoe size =', o: ['la taille', 'la pointure', 'la mesure'], a: 1 },
      { t: 'listen', a: 'Elle porte une robe rouge et des baskets blanches.' },
    ],
    writing: {
      prompt: 'Describe what you are wearing today and your favourite outfit, then write a short dialogue in a clothes shop.',
      min: 60,
      checklist: ['6 clothes', '5 colours with agreement', 'marron or orange (invariable)', 'Shop phrases: taille, essayer, je le prends'],
      model: "Aujourd'hui, je porte un jean bleu, une chemise blanche et des baskets noires. Ma tenue préférée : un pull marron, une veste verte et une écharpe grise. — Bonjour, je peux vous aider ? — Oui, je voudrais essayer cette veste. Vous l'avez en M ? — Oui, voilà. Les cabines sont au fond. — Elle est parfaite, je la prends !",
    },
  },
},
{
  id: 'w07-3', level: 'A1', title: 'A1 review', fr: 'Révisions A1', minutes: 40,
  tags: ['review-a1'],
  body: `
<p>This class pulls together everything from weeks 1–7. Read the summary, then do the mixed practice. Your weak topics will show up on the dashboard afterwards.</p>
<h3>Verbs in the present</h3>
<table><tr><th>Type</th><th>Example</th></tr>
<tr><td>-er</td><td class="fr">je parle, nous parlons, ils parlent</td></tr>
<tr><td>-ir (finir)</td><td class="fr">je finis, nous finissons, ils finissent</td></tr>
<tr><td>-re</td><td class="fr">je vends, il vend, ils vendent</td></tr>
<tr><td>être / avoir</td><td class="fr">je suis, tu es… / j'ai, tu as…</td></tr>
<tr><td>aller / faire / prendre</td><td class="fr">je vais, je fais, je prends</td></tr>
<tr><td>vouloir / pouvoir / devoir + inf.</td><td class="fr">je veux / peux / dois partir</td></tr>
<tr><td>venir / partir / sortir</td><td class="fr">je viens, je pars, je sors</td></tr></table>
<h3>Articles</h3>
<table><tr><td>the (definite) — general likes</td><td class="fr">le, la, l', les — J'aime le café.</td></tr>
<tr><td>a / some (indefinite)</td><td class="fr">un, une, des</td></tr>
<tr><td>some (uncountable)</td><td class="fr">du, de la, de l'</td></tr>
<tr><td>after negation / quantity</td><td class="fr">de — pas de café, un kilo de pommes</td></tr>
<tr><td>à / de + le / les</td><td class="fr">au, aux / du, des</td></tr></table>
<h3>Agreement</h3>
<p>Adjectives: <i>un grand appartement, une grande maison, des grandes villes</i>. Possessives agree with the thing: <i>sa mère</i> (his/her mother).</p>
<h3>Questions & negation</h3>
<p><i>Tu viens ? / Est-ce que tu viens ? / Viens-tu ?</i> — <i>ne … pas / jamais</i>.</p>
<h3>Expressions</h3>
<p>Age: <i>j'ai 20 ans</i> · Weather: <i>il fait beau</i> · Time: <i>il est 3 h et demie</i> · Feelings: <i>j'ai faim / froid</i> · Imperative: <i>Tournez à gauche !</i></p>`,
  vocab: [
    ['réviser', 'to revise, review'], ['les révisions (f)', 'revision'], ["l'erreur (f)", 'mistake'], ['corriger', 'to correct'], ['facile', 'easy'],
    ['difficile', 'difficult'], ['le progrès', 'progress'], ['bravo !', 'well done!'],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ (être) en retard.', a: ['sommes'] },
    { t: 'fill', q: 'Ils ___ (faire) du sport.', a: ['font'] },
    { t: 'fill', q: 'Vous ___ (choisir) un dessert ?', a: ['choisissez'] },
    { t: 'mcq', q: 'Je ne mange pas ___ viande.', o: ['de la', 'de', 'la'], a: 1 },
    { t: 'mcq', q: 'Elle va ___ toilettes.', o: ['à les', 'aux', 'au'], a: 1 },
    { t: 'mcq', q: 'Paul aime ___ sœur.', o: ['son', 'sa', 'ses'], a: 1 },
    { t: 'fill', q: 'une voiture ___ (blanc)', a: ['blanche'] },
    { t: 'tr', q: 'I am 25 and I am hungry.', a: ["j'ai vingt-cinq ans et j'ai faim", "j'ai 25 ans et j'ai faim"] },
    { t: 'tr', q: "What's the weather like? It's nice.", a: ['quel temps fait-il ? il fait beau', 'quel temps fait-il il fait beau', 'quel temps il fait ? il fait beau'] },
    { t: 'mcq', q: '___ heure est-il ?', o: ['Quel', 'Quelle', 'Combien'], a: 1 },
    { t: 'order', a: 'Est-ce que tu peux venir demain', en: 'Can you come tomorrow?' },
    { t: 'listen', a: 'Le week-end, nous allons au marché et nous faisons la cuisine.' },
    { t: 'speak', a: 'Je voudrais un café et un croissant, s\'il vous plaît.', en: "I'd like a coffee and a croissant, please." },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu ___ (prendre) le bus ?', a: ['prends'] },
      { t: 'fill', q: 'Elles ___ (vouloir) partir.', a: ['veulent'] },
      { t: 'mcq', q: 'J\'habite ___ États-Unis.', o: ['au', 'aux', 'en'], a: 1 },
      { t: 'mcq', q: 'Plural of "un beau livre"?', o: ['des beaux livres', 'des belles livres', 'des beau livres'], a: 0, e: 'Formally <i>de beaux livres</i>; <i>des beaux livres</i> is common in speech.' },
      { t: 'tr', q: 'Turn right, then go straight ahead. (vous)', a: ['tournez à droite, puis allez tout droit', 'tournez à droite puis allez tout droit'] },
      { t: 'listen', a: 'Il est huit heures moins le quart et il fait froid.' },
    ],
    writing: {
      prompt: 'Write a letter to a future French host family: introduce yourself, your family, your home, your tastes, your daily routine and ask them 3 questions.',
      min: 100,
      checklist: ['Greeting and closing', 'être, avoir, aller, faire', 'Family with possessives', 'Likes with le/la/les', 'Times', '3 questions'],
      model: "Chère famille Martin,\nJe m'appelle Sam, j'ai vingt-six ans et je suis américain. Je suis étudiant en architecture à Boston. J'ai une sœur, Emily ; sa passion, c'est la musique. J'habite dans un petit appartement lumineux au troisième étage. J'adore la cuisine française et les musées, mais je n'aime pas beaucoup le sport. Le matin, je pars à huit heures et je finis vers dix-huit heures. Est-ce que vous avez des animaux ? Quel temps fait-il en mars ? Qu'est-ce que vous aimez faire le week-end ?\nÀ bientôt !\nSam",
    },
  },
},
{
  id: 'w07-4', level: 'A1', title: 'A1 exam (DELF A1 format)', fr: 'Examen A1', minutes: 60,
  tags: ['exam-a1'],
  body: `
<p>This mock exam follows the four parts of the official <b>DELF A1</b> diploma. The real exam lasts about 1 h 30 and is marked out of 100; you need 50 to pass (and at least 5/25 in each part).</p>
<table><tr><th>Part</th><th>Skill</th><th>What you do here</th></tr>
<tr><td>1</td><td>Compréhension de l'oral</td><td>Listen to short messages and announcements</td></tr>
<tr><td>2</td><td>Compréhension des écrits</td><td>Read short everyday texts</td></tr>
<tr><td>3</td><td>Production écrite</td><td>Fill in a form + write a short message (homework)</td></tr>
<tr><td>4</td><td>Production orale</td><td>Introduce yourself, ask questions (speaking items)</td></tr></table>
<h3>Reading text for part 2</h3>
<div class="ex">Salut Léa ! Ce samedi, on fait un pique-nique au parc de la Tête d'Or à midi. Apporte des boissons, moi j'apporte les sandwichs et un gâteau au chocolat. On se retrouve devant l'entrée principale. S'il pleut, on va au cinéma à 14 h. Bisous, Hugo<em>Read carefully, then answer the reading questions in the exam.</em></div>
<div class="tip"><b>Exam tips:</b> read the question <i>before</i> listening; numbers, times and places are what is usually asked; in writing, short correct sentences beat long risky ones.</div>
<p>Start the exam in tab <b>3 · Practice</b>. Your score is saved like any class. Aim for 70%+ before moving to A2.</p>`,
  vocab: [
    ["l'examen (m)", 'exam'], ['la compréhension', 'comprehension'], ['la production', 'production'], ["l'oral (m) / l'écrit (m)", 'speaking / writing'],
    ['le diplôme', 'diploma'], ['réussir un examen', 'to pass an exam'], ['la note', 'grade, mark'], ['le pique-nique', 'picnic'],
  ],
  practice: [
    { t: 'listen', a: 'Le train numéro 6512 à destination de Lyon part du quai numéro quatre.' },
    { t: 'mcq', q: '(Listening) Where does a TGV to Lyon usually leave from, in an announcement like the one you heard?', o: ['a platform (quai)', 'a bus stop', 'an airport gate'], a: 0 },
    { t: 'listen', a: 'Bonjour, c\'est Marie. Le rendez-vous chez le dentiste est mardi à dix heures et demie.' },
    { t: 'mcq', q: '(Listening) "Le rendez-vous est mardi à dix heures et demie." When?', o: ['Tuesday 10:30', 'Thursday 10:30', 'Tuesday 12:30'], a: 0 },
    { t: 'mcq', q: '(Reading — Hugo\'s message) What is the event?', o: ['A party at home', 'A picnic in the park', 'A film'], a: 1 },
    { t: 'mcq', q: '(Reading) What does Léa have to bring?', o: ['Sandwiches', 'A chocolate cake', 'Drinks'], a: 2 },
    { t: 'mcq', q: '(Reading) Where do they meet?', o: ['In front of the main entrance', 'At the cinema', "At Hugo's place"], a: 0 },
    { t: 'mcq', q: '(Reading) What happens if it rains?', o: ['They stay home', 'They go to the cinema at 2 pm', 'They go on Sunday'], a: 1 },
    { t: 'fill', q: '(Writing) Formulaire — Nationalité : je suis ___ (American, m.)', a: ['américain'] },
    { t: 'tr', q: '(Writing) I live in Boston and I am a student.', a: ["j'habite à boston et je suis étudiant", "j'habite à boston et je suis étudiante"] },
    { t: 'speak', a: 'Bonjour, je m\'appelle Sam. J\'ai vingt-six ans et j\'habite à Boston.', en: 'Speaking part 1: introduce yourself.' },
    { t: 'speak', a: 'Qu\'est-ce que tu aimes faire le week-end ?', en: 'Speaking part 2: ask a question.' },
    { t: 'speak', a: 'Je voudrais deux billets pour le concert, s\'il vous plaît. C\'est combien ?', en: 'Speaking part 3: buy tickets.' },
  ],
  homework: {
    exercises: [
      { t: 'listen', a: 'Le magasin est ouvert du lundi au samedi, de neuf heures à dix-neuf heures.' },
      { t: 'mcq', q: 'Opening hours "du lundi au samedi" = ', o: ['Monday to Saturday', 'Sunday to Monday', 'every day'], a: 0 },
      { t: 'tr', q: 'Can you come to my party on Saturday?', a: ['tu peux venir à ma fête samedi', 'est-ce que tu peux venir à ma fête samedi', 'pouvez-vous venir à ma fête samedi', 'vous pouvez venir à ma fête samedi'] },
    ],
    writing: {
      prompt: 'DELF A1 writing task: You are on holiday. Write a postcard to a French friend (40–50 words): where you are, the weather, what you do, what you eat, when you come back.',
      min: 40,
      checklist: ['Greeting (Cher / Chère…)', 'Place + weather', '2 activities', 'Food', 'When you return', 'Closing (Bisous / À bientôt)'],
      model: "Chère Camille,\nJe suis à Barcelone avec mon frère. Il fait très beau et chaud ! Le matin, nous visitons la ville et l'après-midi, nous allons à la plage. Je mange beaucoup de tapas, c'est délicieux. Je rentre à Paris samedi.\nÀ bientôt !\nSam",
    },
  },
},
);
