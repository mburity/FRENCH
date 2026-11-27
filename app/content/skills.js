// ===== Skills content: Listening, Speaking, Writing =====
window.SKILLS = {};

// ---------- LISTENING ----------
// lines: [speaker ('A'|'B'|'N' narrator), text]. Questions are asked after listening.
SKILLS.listening = [
{
  id: 'l-a1-cafe', level: 'A1', title: 'Au café', icon: '☕',
  lines: [['A', 'Bonjour madame, vous désirez ?'], ['B', "Bonjour ! Je voudrais un café crème et un croissant, s'il vous plaît."], ['A', 'Très bien. Sur place ou à emporter ?'], ['B', 'Sur place. Ça fait combien ?'], ['A', 'Quatre euros cinquante.'], ['B', 'Voilà. Merci, bonne journée !']],
  questions: [
    { t: 'mcq', q: 'What does the woman order?', o: ['A tea and a croissant', 'A café crème and a croissant', 'An espresso and a sandwich'], a: 1 },
    { t: 'mcq', q: 'Where will she eat?', o: ['To take away', 'At the café', 'At home'], a: 1 },
    { t: 'mcq', q: 'How much does it cost?', o: ['€4.50', '€5.40', '€14.50'], a: 0 },
  ],
  dictation: ['Je voudrais un café crème.', 'Sur place ou à emporter ?'],
},
{
  id: 'l-a1-presentation', level: 'A1', title: 'Se présenter', icon: '👋',
  lines: [['N', "Salut ! Je m'appelle Karim. J'ai vingt-quatre ans et j'habite à Marseille. Je suis étudiant en médecine. J'aime le football et la musique. J'ai une sœur, elle s'appelle Nora. Elle a dix-neuf ans."]],
  questions: [
    { t: 'mcq', q: 'How old is Karim?', o: ['22', '24', '34'], a: 1 },
    { t: 'mcq', q: 'Where does he live?', o: ['Paris', 'Montréal', 'Marseille'], a: 2 },
    { t: 'mcq', q: 'What does he study?', o: ['Medicine', 'Music', 'Law'], a: 0 },
    { t: 'mcq', q: 'Who is Nora?', o: ['His girlfriend', 'His sister', 'His mother'], a: 1 },
  ],
  dictation: ["J'ai vingt-quatre ans.", 'Elle a dix-neuf ans.'],
},
{
  id: 'l-a2-gare', level: 'A2', title: 'À la gare', icon: '🚆',
  lines: [['A', 'Bonjour, je voudrais un billet pour Bordeaux, pour demain matin.'], ['B', 'Aller simple ou aller-retour ?'], ['A', 'Aller-retour. Je reviens dimanche soir.'], ['B', "Il y a un train à huit heures douze, il arrive à onze heures et demie. C'est quatre-vingt-cinq euros."], ['A', "C'est un peu cher… Il n'y a pas moins cher ?"], ['B', 'Le train de six heures quarante coûte soixante euros.'], ['A', "D'accord, je prends celui-là."]],
  questions: [
    { t: 'mcq', q: 'Where is the traveler going?', o: ['Bordeaux', 'Bruxelles', 'Boulogne'], a: 0 },
    { t: 'mcq', q: 'When is she/he coming back?', o: ['Saturday evening', 'Sunday evening', 'Sunday morning'], a: 1 },
    { t: 'mcq', q: 'Which train do they choose?', o: ['8:12', '6:40', '11:30'], a: 1 },
    { t: 'mcq', q: 'How much does it cost?', o: ['€85', '€60', '€65'], a: 1 },
  ],
  dictation: ['Je voudrais un billet pour demain matin.', "Il n'y a pas moins cher ?"],
},
{
  id: 'l-a2-weekend', level: 'A2', title: 'Le week-end de Julie', icon: '🌤️',
  lines: [['N', "Samedi dernier, Julie s'est levée tôt. Elle a pris le petit-déjeuner avec sa colocataire, puis elles sont allées au marché. L'après-midi, il pleuvait, alors Julie est restée chez elle et elle a lu un roman. Le soir, elle est sortie avec des amis : ils ont mangé dans un restaurant libanais et ils sont rentrés à minuit."]],
  questions: [
    { t: 'mcq', q: 'What did Julie do in the morning?', o: ['She worked', 'She went to the market', 'She slept late'], a: 1 },
    { t: 'mcq', q: 'Why did she stay home in the afternoon?', o: ['She was tired', 'It was raining', 'She was sick'], a: 1 },
    { t: 'mcq', q: 'What kind of restaurant?', o: ['Italian', 'Lebanese', 'Japanese'], a: 1 },
  ],
  dictation: ["Julie s'est levée tôt.", 'Ils sont rentrés à minuit.'],
},
{
  id: 'l-b1-appart', level: 'B1', title: 'Visiter un appartement', icon: '🏢',
  lines: [['A', "Alors, voici le salon. Il est lumineux, car il est orienté plein sud. Les fenêtres donnent sur une cour intérieure, donc c'est très calme."], ['B', 'Il fait combien de mètres carrés, l’appartement ?'], ['A', "Cinquante-deux mètres carrés, avec deux chambres. La cuisine a été refaite l'année dernière."], ['B', 'Et le loyer, il est de combien ?'], ['A', "Mille cent euros, charges comprises. Il faudrait aussi un garant et deux mois de dépôt de garantie."], ['B', "D'accord. Est-ce qu'il y a un ascenseur ? Je vois qu'on est au cinquième étage."], ['A', "Malheureusement non, mais l'immeuble est très bien entretenu."]],
  questions: [
    { t: 'mcq', q: 'Why is the living room quiet?', o: ['It faces the street', 'It faces an inner courtyard', 'It is on the ground floor'], a: 1 },
    { t: 'mcq', q: 'How big is the apartment?', o: ['42 m²', '52 m²', '62 m²'], a: 1 },
    { t: 'mcq', q: 'What was renovated last year?', o: ['The bathroom', 'The kitchen', 'The facade'], a: 1 },
    { t: 'mcq', q: 'What is the downside?', o: ['No elevator on the 5th floor', 'Very noisy', 'No kitchen'], a: 0 },
  ],
  dictation: ['La cuisine a été refaite l\'année dernière.', 'Mille cent euros, charges comprises.'],
},
{
  id: 'l-b1-souvenir', level: 'B1', title: "Un souvenir d'enfance", icon: '🧒',
  lines: [['N', "Quand j'étais enfant, nous passions toutes nos vacances en Bretagne, chez mes grands-parents. Ils avaient une vieille maison en pierre près de la mer. Chaque matin, mon grand-père m'emmenait pêcher. Un jour, nous avons attrapé un poisson énorme ; il était si lourd que mon grand-père est tombé dans l'eau ! Nous avons ri pendant des heures. Je pense encore souvent à cette journée."]],
  questions: [
    { t: 'mcq', q: 'Where did the narrator spend holidays?', o: ['In Provence', 'In Brittany', 'In the Alps'], a: 1 },
    { t: 'mcq', q: 'What did they do every morning?', o: ['Swim', 'Go fishing', 'Go to the market'], a: 1 },
    { t: 'mcq', q: 'What happened one day?', o: ['The grandfather fell into the water', 'They lost the boat', 'A storm came'], a: 0 },
  ],
  dictation: ['Ils avaient une vieille maison en pierre.', 'Nous avons ri pendant des heures.'],
},
{
  id: 'l-b2-teletravail', level: 'B2', title: 'Débat : le télétravail', icon: '🎙️',
  lines: [['A', "Depuis la pandémie, le télétravail s'est généralisé. Selon vous, est-ce une bonne chose ?"], ['B', "Globalement, oui. On gagne du temps de transport, et beaucoup de salariés se disent plus productifs. En revanche, il ne faut pas négliger le risque d'isolement."], ['A', 'Justement, certaines entreprises exigent un retour au bureau à plein temps.'], ['B', "C'est une erreur, à mon avis. Il faudrait plutôt trouver un équilibre : deux ou trois jours sur place pour que les équipes puissent se retrouver, et le reste à distance. Bien que ce modèle hybride soit plus complexe à organiser, il répond aux attentes de la majorité."]],
  questions: [
    { t: 'mcq', q: 'What main advantage is mentioned?', o: ['Higher salaries', 'Saving commute time', 'Bigger offices'], a: 1 },
    { t: 'mcq', q: 'What risk is mentioned?', o: ['Isolation', 'Data theft', 'Unemployment'], a: 0 },
    { t: 'mcq', q: "What is the speaker's position?", o: ['Full return to the office', '100% remote', 'A hybrid model'], a: 2 },
    { t: 'mcq', q: 'Which structure introduces a concession?', o: ['En revanche', 'Bien que', 'Justement'], a: 1 },
  ],
  dictation: ["Il ne faut pas négliger le risque d'isolement.", 'Il faudrait plutôt trouver un équilibre.'],
},
{
  id: 'l-b2-ville', level: 'B2', title: 'La ville du quart d’heure', icon: '🗺️',
  lines: [['N', "Le concept de « ville du quart d'heure », popularisé par l'urbaniste Carlos Moreno, propose que chaque habitant puisse accéder aux services essentiels — travail, commerces, santé, éducation, loisirs — en moins de quinze minutes à pied ou à vélo. L'objectif est double : réduire la dépendance à la voiture et recréer de la vie de quartier. Toutefois, ses détracteurs soulignent que, sans politique du logement ambitieuse, ce modèle risque d'accélérer la gentrification des centres urbains."]],
  questions: [
    { t: 'mcq', q: 'What is the maximum travel time in this concept?', o: ['5 minutes', '15 minutes', '30 minutes'], a: 1 },
    { t: 'mcq', q: 'Which two goals are mentioned?', o: ['Less car dependence and more neighbourhood life', 'More tourism and taxes', 'Taller buildings and more parking'], a: 0 },
    { t: 'mcq', q: 'What do critics fear?', o: ['Traffic jams', 'Gentrification', 'Pollution'], a: 1 },
  ],
  dictation: ["L'objectif est de réduire la dépendance à la voiture.", 'Ce modèle risque d\'accélérer la gentrification.'],
},
{
  id: 'l-c1-chronique', level: 'C1', title: 'Chronique : la lenteur', icon: '🐌',
  lines: [['N', "On a beau nous vanter les mérites de l'efficacité, force est de constater que notre rapport au temps s'est profondément dégradé. Nous courons après chaque minute, persuadés qu'elle nous échappera. Or, ralentir n'est pas renoncer : c'est, au contraire, reprendre la main sur ce qui compte. Quoi qu'en disent les adeptes de la productivité, l'ennui lui-même pourrait bien être le terreau de la créativité. Encore faudrait-il oser s'y abandonner."]],
  questions: [
    { t: 'mcq', q: 'What is the author\'s main argument?', o: ['Efficiency is the key to happiness', 'Slowing down means regaining control', 'Boredom should be avoided'], a: 1 },
    { t: 'mcq', q: '"Le terreau de la créativité" means…', o: ['The enemy of creativity', 'The breeding ground for creativity', 'The end of creativity'], a: 1 },
    { t: 'mcq', q: '"Encore faudrait-il oser…" expresses…', o: ['A condition that is hard to meet', 'A certainty', 'A past regret'], a: 0 },
  ],
  dictation: ['Ralentir n\'est pas renoncer.', "Force est de constater que notre rapport au temps s'est dégradé."],
},
];

// ---------- SPEAKING ----------
SKILLS.pronunciation = [
  { id: 'p-u', title: 'u vs ou', level: 'A1', tip: 'For <b>u</b>, say "ee" with rounded lips like whistling. <b>ou</b> is like English "oo".', items: ['tu / tout', 'vu / vous', 'rue / roue', 'dessus / dessous', 'Tu as vu la rue ?', 'Où sont tous vos outils ?'] },
  { id: 'p-nasal', title: 'Nasal vowels', level: 'A1', tip: 'Air goes through the nose; don\'t pronounce the n/m. <b>an/en</b> (sans), <b>on</b> (bon), <b>in/ain</b> (vin).', items: ['sans / son / saint', 'blanc / blond / plein', 'Un bon vin blanc.', "J'ai faim, maman !", 'Le temps change souvent en automne.'] },
  { id: 'p-r', title: 'The French R', level: 'A1', tip: 'Made at the back of the throat, like a soft gargle. Practice with <b>gr</b> and <b>tr</b> first.', items: ['rouge', 'Paris', 'très', 'grand', 'Le rat rentre rapidement.', 'Trois gros rats gris.'] },
  { id: 'p-e', title: 'é, è and e', level: 'A2', tip: '<b>é</b> is a closed sound (café). <b>è/ê</b> is open (mère, fête). Unaccented <b>e</b> is often silent or "uh".', items: ['été / était', 'les / lait', 'fée / fait', 'Mon frère préfère le café.', "J'ai été très fière de mon père."] },
  { id: 'p-liaison', title: 'Liaisons', level: 'A2', tip: 'A silent final consonant is pronounced when the next word starts with a vowel: les‿amis = "lé-za-mi".', items: ['les amis', 'vous avez', 'un grand homme', 'Ils ont deux enfants.', 'Nous allons en Italie.', 'C\'est un petit animal.'] },
  { id: 'p-tongue', title: 'Tongue twisters', level: 'B1', tip: 'Virelangues: start slowly, then speed up!', items: ['Les chaussettes de l\'archiduchesse sont-elles sèches ?', 'Un chasseur sachant chasser doit savoir chasser sans son chien.', 'Je veux et j\'exige d\'exquises excuses.', 'Ton thé t\'a-t-il ôté ta toux ?'] },
];

// Conversation prompts: the app reads the question aloud; answer freely into the mic.
SKILLS.conversation = [
  { id: 'c-a1-1', level: 'A1', q: 'Comment tu t\'appelles et où est-ce que tu habites ?', en: 'What is your name and where do you live?', hints: ["je m'appelle", "j'habite"], model: "Je m'appelle Sam et j'habite à Boston." },
  { id: 'c-a1-2', level: 'A1', q: 'Qu\'est-ce que tu aimes faire le week-end ?', en: 'What do you like to do on weekends?', hints: ["j'aime", 'le week-end'], model: "Le week-end, j'aime faire du vélo et regarder des films." },
  { id: 'c-a1-3', level: 'A1', q: 'Décris ta famille.', en: 'Describe your family.', hints: ["j'ai", 'frère', 'sœur', 'parents'], model: "J'ai une sœur et un frère. Mes parents habitent à Chicago." },
  { id: 'c-a2-1', level: 'A2', q: "Qu'est-ce que tu as fait hier soir ?", en: 'What did you do last night?', hints: ["j'ai", 'je suis', 'hier'], model: "Hier soir, j'ai dîné avec des amis, puis je suis rentré chez moi." },
  { id: 'c-a2-2', level: 'A2', q: 'Où est-ce que tu vas partir en vacances cette année ?', en: 'Where are you going on holiday this year?', hints: ['je vais', 'en', 'au'], model: "Cette année, je vais aller au Portugal avec ma famille." },
  { id: 'c-a2-3', level: 'A2', q: 'Raconte ta routine du matin.', en: 'Describe your morning routine.', hints: ['je me lève', 'je me douche', 'ensuite'], model: "Je me lève à sept heures, je me douche, ensuite je prends un café." },
  { id: 'c-b1-1', level: 'B1', q: 'Quand tu étais enfant, qu\'est-ce que tu voulais devenir ?', en: 'When you were a child, what did you want to become?', hints: ["quand j'étais", 'je voulais'], model: "Quand j'étais petit, je voulais devenir astronaute parce que j'adorais les étoiles." },
  { id: 'c-b1-2', level: 'B1', q: "Si tu pouvais vivre dans n'importe quelle ville, laquelle choisirais-tu et pourquoi ?", en: 'If you could live in any city, which would you choose and why?', hints: ['je choisirais', 'parce que', 'si'], model: "Si je pouvais, je vivrais à Lyon, parce que la ville est belle et on y mange très bien." },
  { id: 'c-b1-3', level: 'B1', q: 'Parle-moi d\'un livre ou d\'un film qui t\'a marqué.', en: 'Tell me about a book or film that marked you.', hints: ['qui', 'que', 'ça parle de'], model: "Un film qui m'a marqué, c'est Amélie. Ça parle d'une jeune femme qui aide les gens autour d'elle." },
  { id: 'c-b2-1', level: 'B2', q: 'Penses-tu que les villes devraient interdire les voitures dans le centre ?', en: 'Do you think cities should ban cars downtown?', hints: ['à mon avis', 'cependant', 'il faut que'], model: "À mon avis, c'est une bonne idée. Cependant, il faut que les transports en commun soient efficaces avant." },
  { id: 'c-b2-2', level: 'B2', q: "Qu'est-ce que tu aurais fait différemment dans tes études ?", en: 'What would you have done differently in your studies?', hints: ["j'aurais", 'si j\'avais'], model: "Si j'avais su, j'aurais appris le français beaucoup plus tôt." },
  { id: 'c-c1-1', level: 'C1', q: "L'intelligence artificielle va-t-elle transformer les métiers créatifs ? Nuance ta réponse.", en: 'Will AI transform creative jobs? Give a nuanced answer.', hints: ['dans une certaine mesure', 'toutefois', 'quoi que'], model: "Dans une certaine mesure, oui. Toutefois, quoi qu'on en dise, la créativité humaine reste irremplaçable." },
  { id: 'c-c1-2', level: 'C1', q: 'Quel rôle l\'architecture joue-t-elle dans la cohésion sociale ?', en: 'What role does architecture play in social cohesion?', hints: ["l'espace public", 'favoriser', 'force est de constater'], model: "L'architecture peut favoriser les rencontres, notamment à travers l'espace public. Force est de constater que..." },
];

// ---------- WRITING ----------
SKILLS.writing = [
  { id: 'w-a1-postcard', level: 'A1', title: 'A postcard', prompt: 'Écrivez une carte postale à un ami pendant vos vacances : où vous êtes, le temps, ce que vous faites.', min: 30, checklist: ['Greeting (Cher / Chère…)', 'Where you are', 'The weather (il fait…)', 'Two activities', 'Closing (Bisous / À bientôt)'], model: "Chère Léa,\nJe suis à Nice avec ma famille. Il fait très beau et chaud ! Le matin, je nage à la plage et le soir, nous mangeons au restaurant. C'est super !\nBisous, Sam" },
  { id: 'w-a1-ad', level: 'A1', title: 'Roommate ad', prompt: 'Écrivez une petite annonce pour trouver un(e) colocataire : décrivez-vous et votre appartement.', min: 35, checklist: ['Your name and age', 'Your personality (2 adjectives)', 'The apartment (rooms, city)', 'The price', 'Contact'], model: "Bonjour ! Je m'appelle Alex, j'ai 27 ans. Je suis calme et sympa. Mon appartement est à Lyon, il a deux chambres et une grande cuisine. Le loyer est de 450 euros. Écrivez-moi !" },
  { id: 'w-a2-email', level: 'A2', title: 'Email to a friend', prompt: 'Écrivez un email à un ami pour lui raconter votre semaine et l\'inviter à une fête samedi.', min: 60, checklist: ['Passé composé (3 verbs)', 'Futur proche', 'Date, time, place of the party', 'A question to your friend'], model: "Salut Hugo !\nCette semaine, j'ai beaucoup travaillé, mais mercredi je suis allé au cinéma avec Clara. On a vu un film génial. Samedi, je vais faire une fête chez moi pour mon anniversaire, à 20 heures. Tu vas venir ? Tu peux apporter ta guitare ?\nÀ samedi !" },
  { id: 'w-a2-review', level: 'A2', title: 'Restaurant review', prompt: 'Écrivez un avis sur un restaurant (en ligne) : ce que vous avez mangé, le service, le prix, votre note.', min: 60, checklist: ['What you ate (passé composé)', 'Opinion adjectives', 'The price', 'A recommendation'], model: "Nous avons dîné au Petit Zinc samedi soir. J'ai pris un magret de canard délicieux et mon ami a mangé un poisson. Le service était un peu lent, mais le serveur était très gentil. C'est un peu cher (45 € par personne). Je recommande ! 4/5" },
  { id: 'w-b1-letter', level: 'B1', title: 'Complaint letter', prompt: 'Vous avez acheté un produit en ligne qui est arrivé cassé. Écrivez un email de réclamation au service client.', min: 100, checklist: ['Formal greeting (Madame, Monsieur)', 'Facts in the past (PC + imparfait)', 'Polite request (conditionnel)', 'What you expect', 'Formal closing'], model: "Madame, Monsieur,\nLe 3 novembre, j'ai commandé une lampe sur votre site (commande n° 4521). Elle est arrivée hier, mais le verre était cassé. Je vous serais reconnaissant de bien vouloir me l'échanger ou me rembourser. Pourriez-vous m'indiquer la marche à suivre ?\nDans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées." },
  { id: 'w-b1-story', level: 'B1', title: 'An unexpected encounter', prompt: 'Racontez une rencontre inattendue (réelle ou imaginaire).', min: 120, checklist: ['Imparfait for setting', 'Passé composé for events', 'Relative pronouns (qui, que, où)', 'Feelings', 'An ending'], model: "C'était un mardi soir de décembre. Il neigeait et j'attendais le bus..." },
  { id: 'w-b2-essay', level: 'B2', title: 'Argumentative essay', prompt: '« Faut-il apprendre une langue étrangère à l\'école primaire ? » Donnez votre opinion de façon argumentée.', min: 200, checklist: ['Introduction with problem statement', '2 arguments + examples', 'A counter-argument', '6 connectors', 'Subjunctive (il faut que / bien que)', 'Conclusion'], model: "De nos jours, de nombreux pays introduisent les langues étrangères dès l'école primaire. Mais est-ce vraiment efficace ?..." },
  { id: 'w-b2-cover', level: 'B2', title: 'Cover letter', prompt: 'Rédigez une lettre de motivation pour un stage dans une agence d\'architecture (ou dans votre domaine) en France.', min: 180, checklist: ['Formal structure (vous, moi, nous)', 'Your experience (PC)', 'Your motivation', 'Conditionnel for politeness', 'Formal closing formula'], model: "Madame, Monsieur,\nActuellement étudiant(e) en master d'architecture, je me permets de vous adresser ma candidature pour un stage de six mois au sein de votre agence..." },
  { id: 'w-c1-synthesis', level: 'C1', title: 'Opinion column', prompt: 'Rédigez une tribune pour un journal : « La ville de demain sera-t-elle plus humaine ? »', min: 250, checklist: ['Striking introduction', 'Nuanced argumentation (concession)', 'Advanced vocabulary (C1 list)', 'Subjonctif passé / avoir beau / quel que soit', 'Strong conclusion'], model: "On a beau multiplier les écoquartiers et les pistes cyclables, force est de constater que nos villes peinent à devenir plus humaines..." },
  { id: 'w-c1-review', level: 'C1', title: 'Critical review', prompt: 'Rédigez une critique d\'une œuvre (film, livre, bâtiment, exposition) que vous avez découverte récemment.', min: 220, checklist: ['Context of the work', 'Analysis (not just summary)', 'Strengths and weaknesses', 'Registre soutenu', 'Personal verdict'], model: "Présentée cet automne au Centre Pompidou, l'exposition consacrée à ... s'impose d'emblée comme l'un des événements de la saison..." },
];
