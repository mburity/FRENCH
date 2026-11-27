// ===== Vocabulaire — thematic word lists =====
// Format: { id, title, fr, level, icon, interests:[...], words: [[french, english, example?], ...] }
// Add your own themes here — they appear automatically in the Vocabulaire page.
window.VOCAB = [
{
  id: 'famille', title: 'Family', fr: 'La famille', level: 'A1', icon: '👪', interests: ['people'],
  words: [['la mère', 'mother'], ['le père', 'father'], ['les parents', 'parents'], ['le frère', 'brother'], ['la sœur', 'sister'], ['le fils', 'son'],
    ['la fille', 'daughter / girl'], ['le grand-père', 'grandfather'], ['la grand-mère', 'grandmother'], ['l\'oncle', 'uncle'], ['la tante', 'aunt'],
    ['le cousin / la cousine', 'cousin'], ['le mari', 'husband'], ['la femme', 'wife / woman'], ['le copain / la copine', 'boyfriend / girlfriend'], ['marié(e)', 'married']],
},
{
  id: 'maison', title: 'Home', fr: 'La maison', level: 'A1', icon: '🏠', interests: ['architecture', 'design'],
  words: [['la cuisine', 'kitchen'], ['la chambre', 'bedroom'], ['la salle de bains', 'bathroom'], ['le salon', 'living room'], ['l\'escalier (m)', 'stairs'],
    ['la fenêtre', 'window'], ['la porte', 'door'], ['le mur', 'wall'], ['le toit', 'roof'], ['le jardin', 'garden'], ['le lit', 'bed'], ['la chaise', 'chair'],
    ['le canapé', 'sofa'], ['l\'étage (m)', 'floor / storey'], ['le rez-de-chaussée', 'ground floor'], ['louer', 'to rent']],
},
{
  id: 'nourriture', title: 'Food & drink', fr: 'La nourriture', level: 'A1', icon: '🥐', interests: ['food'],
  words: [['le petit-déjeuner', 'breakfast'], ['le déjeuner', 'lunch'], ['le dîner', 'dinner'], ['la viande', 'meat'], ['le poisson', 'fish'], ['les œufs', 'eggs'],
    ['le riz', 'rice'], ['les pâtes', 'pasta'], ['la pomme', 'apple'], ['la fraise', 'strawberry'], ['le beurre', 'butter'], ['le sucre', 'sugar'], ['le sel', 'salt'],
    ['un verre de', 'a glass of'], ['la boulangerie', 'bakery'], ['avoir faim', 'to be hungry']],
},
{
  id: 'ville', title: 'City & transport', fr: 'La ville', level: 'A1', icon: '🚇', interests: ['travel', 'architecture'],
  words: [['la rue', 'street'], ['la place', 'square'], ['le pont', 'bridge'], ['le quartier', 'neighbourhood'], ['la mairie', 'town hall'], ['l\'église (f)', 'church'],
    ['le métro', 'subway'], ['le bus', 'bus'], ['le vélo', 'bike'], ['à pied', 'on foot'], ['tout droit', 'straight ahead'], ['à gauche', 'to the left'],
    ['à droite', 'to the right'], ['le feu', 'traffic light'], ['le trottoir', 'sidewalk'], ['le carrefour', 'crossroads']],
},
{
  id: 'vetements', title: 'Clothes & colours', fr: 'Les vêtements et les couleurs', level: 'A1', icon: '👕', interests: ['design'],
  words: [['la chemise', 'shirt'], ['le pantalon', 'trousers'], ['la robe', 'dress'], ['la jupe', 'skirt'], ['le manteau', 'coat'], ['les chaussures', 'shoes'],
    ['le pull', 'sweater'], ['l\'écharpe (f)', 'scarf'], ['rouge', 'red'], ['bleu(e)', 'blue'], ['vert(e)', 'green'], ['jaune', 'yellow'], ['noir(e)', 'black'],
    ['blanc / blanche', 'white'], ['gris(e)', 'grey'], ['porter', 'to wear']],
},
{
  id: 'corps', title: 'Body & health', fr: 'Le corps et la santé', level: 'A2', icon: '🩺', interests: ['health', 'sport'],
  words: [['la tête', 'head'], ['le bras', 'arm'], ['la jambe', 'leg'], ['la main', 'hand'], ['le pied', 'foot'], ['le dos', 'back'], ['le ventre', 'belly'],
    ['les dents', 'teeth'], ['avoir mal à', 'to have pain in', "J'ai mal à la tête."], ['le médecin', 'doctor'], ['la pharmacie', 'pharmacy'], ['l\'ordonnance (f)', 'prescription'],
    ['la fièvre', 'fever'], ['tousser', 'to cough'], ['être enrhumé(e)', 'to have a cold'], ['guérir', 'to heal']],
},
{
  id: 'voyage', title: 'Travel', fr: 'Les voyages', level: 'A2', icon: '✈️', interests: ['travel'],
  words: [['le billet', 'ticket'], ['la valise', 'suitcase'], ['le passeport', 'passport'], ['réserver', 'to book'], ['l\'hôtel (m)', 'hotel'], ['la chambre double', 'double room'],
    ['le vol', 'flight'], ['l\'aller-retour (m)', 'return ticket'], ['le quai', 'platform'], ['la douane', 'customs'], ['le séjour', 'stay'], ['le paysage', 'landscape'],
    ['faire la queue', 'to queue'], ['en retard', 'late / delayed'], ['annuler', 'to cancel'], ['le guichet', 'ticket office']],
},
{
  id: 'travail', title: 'Work & office', fr: 'Le travail', level: 'A2', icon: '💼', interests: ['business'],
  words: [['le bureau', 'office / desk'], ['le patron', 'boss'], ['le / la collègue', 'colleague'], ['la réunion', 'meeting'], ['le salaire', 'salary'], ['le contrat', 'contract'],
    ['l\'entretien (m)', 'interview'], ['le CV', 'résumé'], ['postuler', 'to apply'], ['embaucher', 'to hire'], ['licencier', 'to fire'], ['les congés (m)', 'time off'],
    ['le délai', 'deadline / delay'], ['l\'entreprise (f)', 'company'], ['un stage', 'internship'], ['le télétravail', 'remote work']],
},
{
  id: 'emotions', title: 'Feelings & personality', fr: 'Les émotions', level: 'B1', icon: '💭', interests: ['people', 'literature'],
  words: [['heureux / heureuse', 'happy'], ['triste', 'sad'], ['inquiet / inquiète', 'worried'], ['fier / fière', 'proud'], ['jaloux / jalouse', 'jealous'], ['déçu(e)', 'disappointed'],
    ['gêné(e)', 'embarrassed'], ['ému(e)', 'moved'], ['soulagé(e)', 'relieved'], ['épuisé(e)', 'exhausted'], ['têtu(e)', 'stubborn'], ['drôle', 'funny'],
    ['sensible', 'sensitive (false friend!)'], ['bavard(e)', 'talkative'], ['timide', 'shy'], ['avoir honte', 'to be ashamed']],
},
{
  id: 'architecture', title: 'Architecture & urbanism', fr: "L'architecture et l'urbanisme", level: 'B1', icon: '🏛️', interests: ['architecture', 'design', 'art'],
  words: [['le plan', 'floor plan / map'], ['la coupe', 'section (drawing)'], ['la façade', 'façade'], ['la maquette', 'physical model'], ['le chantier', 'construction site'],
    ['le maître d\'ouvrage', 'client / project owner'], ['le maître d\'œuvre', 'project architect / manager'], ['le permis de construire', 'building permit'],
    ['l\'aménagement (m)', 'planning / layout'], ['l\'urbanisme (m)', 'urban planning'], ['le logement social', 'social housing'], ['l\'espace public', 'public space'],
    ['la densité', 'density'], ['la friche', 'brownfield / wasteland'], ['le béton', 'concrete'], ['la charpente', 'timber frame / roof structure'],
    ['le paysagiste', 'landscape architect'], ['l\'étalement urbain', 'urban sprawl'], ['réhabiliter', 'to rehabilitate (a building)'], ['concevoir', 'to design']],
},
{
  id: 'nature', title: 'Nature & environment', fr: "La nature et l'environnement", level: 'B1', icon: '🌿', interests: ['nature', 'politics'],
  words: [['la forêt', 'forest'], ['la montagne', 'mountain'], ['le fleuve', 'river (to the sea)'], ['la rivière', 'river'], ['le réchauffement climatique', 'global warming'],
    ['la pollution', 'pollution'], ['recycler', 'to recycle'], ['les déchets (m)', 'waste'], ['l\'énergie renouvelable', 'renewable energy'], ['la sécheresse', 'drought'],
    ['l\'inondation (f)', 'flood'], ['la biodiversité', 'biodiversity'], ['durable', 'sustainable'], ['gaspiller', 'to waste'], ['protéger', 'to protect'], ['l\'empreinte carbone', 'carbon footprint']],
},
{
  id: 'tech', title: 'Technology & media', fr: 'La technologie et les médias', level: 'B1', icon: '💻', interests: ['technology'],
  words: [['l\'ordinateur (m)', 'computer'], ['le portable', 'cell phone / laptop'], ['télécharger', 'to download'], ['le logiciel', 'software'], ['l\'appli (f)', 'app'],
    ['le mot de passe', 'password'], ['le réseau social', 'social network'], ['partager', 'to share'], ['la mise à jour', 'update'], ['l\'écran (m)', 'screen'],
    ['les actualités (f)', 'the news'], ['un abonnement', 'subscription'], ['l\'IA (f)', 'AI'], ['en ligne', 'online'], ['brancher', 'to plug in'], ['la souris', 'mouse']],
},
{
  id: 'arts', title: 'Arts & culture', fr: 'Les arts et la culture', level: 'B2', icon: '🎭', interests: ['art', 'cinema', 'music', 'literature'],
  words: [['le tableau', 'painting'], ['l\'œuvre (f)', 'work (of art)'], ['le chef-d\'œuvre', 'masterpiece'], ['l\'exposition (f)', 'exhibition'], ['le metteur en scène', 'stage director'],
    ['le réalisateur', 'film director'], ['le roman', 'novel'], ['le personnage', 'character'], ['l\'intrigue (f)', 'plot'], ['le dénouement', 'ending'],
    ['la critique', 'review / criticism'], ['émouvant(e)', 'moving'], ['bouleversant(e)', 'deeply moving'], ['la sortie', 'release'], ['les sous-titres', 'subtitles'], ['en version originale (VO)', 'original version']],
},
{
  id: 'societe', title: 'Society & politics', fr: 'La société et la politique', level: 'B2', icon: '🗳️', interests: ['politics'],
  words: [['le gouvernement', 'government'], ['les élections (f)', 'elections'], ['voter', 'to vote'], ['le député', 'member of parliament'], ['la loi', 'law'],
    ['la grève', 'strike'], ['manifester', 'to demonstrate'], ['le chômage', 'unemployment'], ['les inégalités (f)', 'inequalities'], ['le citoyen', 'citizen'],
    ['la laïcité', 'secularism'], ['un enjeu', 'stake / issue'], ['le débat', 'debate'], ['la réforme', 'reform'], ['le pouvoir d\'achat', 'purchasing power'], ['la mondialisation', 'globalisation']],
},
{
  id: 'fauxamis', title: 'False friends', fr: 'Les faux amis', level: 'B1', icon: '⚠️', interests: [],
  words: [['actuellement', 'currently (not actually)'], ['éventuellement', 'possibly (not eventually)'], ['sensible', 'sensitive (not sensible)'], ['une librairie', 'bookshop (not library)'],
    ['assister à', 'to attend (not assist)'], ['la monnaie', 'change / coins (not money)'], ['rester', 'to stay (not rest)'], ['le collège', 'middle school (not college)'],
    ['excité(e)', 'overexcited / aroused — careful!'], ['un préservatif', 'condom (not preservative)'], ['la journée', 'day (not journey)'], ['décevoir', 'to disappoint (not deceive)'],
    ['blesser', 'to injure (not bless)'], ['une location', 'rental (not location)'], ['le raisin', 'grape (not raisin)'], ['achever', 'to complete (not achieve)']],
},
{
  id: 'connecteurs', title: 'Linking words', fr: 'Les mots de liaison', level: 'B2', icon: '🔗', interests: [],
  words: [['d\'ailleurs', 'besides / by the way'], ['en effet', 'indeed'], ['or', 'yet / now (logic)'], ['ainsi', 'thus'], ['toutefois', 'however'], ['quant à', 'as for'],
    ['afin de', 'in order to'], ['au lieu de', 'instead of'], ['à condition de', 'on condition that'], ['dès que', 'as soon as'], ['tandis que', 'whereas / while'],
    ['du moins', 'at least'], ['en outre', 'moreover'], ['notamment', 'in particular'], ['à savoir', 'namely'], ['en fin de compte', 'in the end']],
},
{
  id: 'nuances', title: 'Advanced nuance', fr: 'Vocabulaire soutenu', level: 'C1', icon: '🎓', interests: ['literature'],
  words: [['pallier', 'to make up for'], ['entraver', 'to hinder'], ['susciter', 'to arouse, give rise to'], ['étayer', 'to support (an argument)'], ['désormais', 'from now on'],
    ['davantage', 'more'], ['néfaste', 'harmful'], ['inéluctable', 'inevitable'], ['un écueil', 'a pitfall'], ['la pérennité', 'durability, permanence'],
    ['se targuer de', 'to pride oneself on'], ['à l\'instar de', 'like, following the example of'], ['de surcroît', 'moreover'], ['saugrenu(e)', 'ludicrous'], ['mettre en exergue', 'to highlight'], ['prôner', 'to advocate']],
},
];
