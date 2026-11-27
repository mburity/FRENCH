// ===== The one-year programme (48 study weeks + 4 flexible weeks) =====
// Each week = one unit with 4 classes. A class id that exists in COURSE is available;
// otherwise it shows as "coming soon". Add a class by giving it the same id in a1.js…c1.js.
window.SYLLABUS = [
// ---------------- A1 · Débutant (weeks 1–7) ----------------
{ week: 1, level: 'A1', theme: 'Premiers pas', en: 'First steps', goal: 'Greet people, introduce yourself, spell your name, give numbers and dates.', classes: [
  ['a1-1', 'Bonjour ! Greetings & introductions'], ['w01-2', 'The alphabet, French sounds & spelling'], ['a1-2', 'Être & avoir — the two key verbs'], ['a1-4', 'Numbers, age & dates'] ] },
{ week: 2, level: 'A1', theme: 'Qui êtes-vous ?', en: 'Who are you?', goal: 'Talk about nationality, profession and personality; ask basic questions.', classes: [
  ['w02-1', 'Nationalities, countries & professions'], ['a1-3', 'Articles & gender'], ['w02-3', 'Describing people: adjectives'], ['w02-4', 'Asking questions: qui, où, quand, comment…'] ] },
{ week: 3, level: 'A1', theme: 'Ma famille et mes goûts', en: 'Family & tastes', goal: 'Present your family, say what you like and do.', classes: [
  ['w03-1', 'Family & possessive adjectives'], ['a1-5', '-er verbs & negation'], ['w03-3', 'Likes & dislikes: aimer, adorer, préférer'], ['w03-4', 'Irregular verbs: aller, faire, prendre'] ] },
{ week: 4, level: 'A1', theme: 'Ma journée', en: 'My day', goal: 'Tell the time, describe the weather, your schedule and free time.', classes: [
  ['w04-1', 'Telling the time & schedules'], ['w04-2', 'Weather & seasons'], ['w04-3', 'Vouloir, pouvoir, devoir'], ['w04-4', 'Free time: jouer à / faire de'] ] },
{ week: 5, level: 'A1', theme: 'En ville', en: 'In town', goal: 'Find your way, ask for and give directions, use transport.', classes: [
  ['w05-1', 'Places in town: il y a, au / à la'], ['w05-2', 'Directions & the imperative'], ['w05-3', 'Prepositions of place'], ['w05-4', 'Transport: venir, partir, sortir'] ] },
{ week: 6, level: 'A1', theme: 'Manger et boire', en: 'Food & drink', goal: 'Order in a café, shop at the market, talk about meals.', classes: [
  ['a1-6', 'At the café: food & ordering'], ['w06-2', 'At the market: quantities & prices'], ['w06-3', 'At the restaurant & recipes'], ['w06-4', '-ir and -re verbs'] ] },
{ week: 7, level: 'A1', theme: 'Chez moi · Bilan A1', en: 'Home · A1 review', goal: 'Describe your home and clothes; pass the A1 exam.', classes: [
  ['w07-1', 'Home & furniture'], ['w07-2', 'Clothes, colours & shopping'], ['w07-3', 'A1 review'], ['w07-4', 'A1 exam (DELF A1 format)'] ] },

// ---------------- A2 · Élémentaire (weeks 8–15) ----------------
{ week: 8, level: 'A2', theme: 'Raconter le passé', en: 'Telling the past', goal: 'Tell what you did with the passé composé.', classes: [
  ['a2-1', 'Passé composé with avoir'], ['a2-2', 'Passé composé with être'], ['w08-3', 'Telling a story: d\'abord, ensuite, enfin'], ['w08-4', 'Passé composé: negation, questions & pronouns'] ] },
{ week: 9, level: 'A2', theme: 'Le quotidien et la santé', en: 'Daily life & health', goal: 'Describe routines, talk about health, see a doctor.', classes: [
  ['a2-4', 'Reflexive verbs & daily routine'], ['w09-2', 'Adverbs: frequency & -ment'], ['w09-3', 'The body & health'], ['w09-4', 'At the doctor\'s & the pharmacy'] ] },
{ week: 10, level: 'A2', theme: 'Voyager', en: 'Travelling', goal: 'Plan a trip, book transport and hotels, compare places.', classes: [
  ['a2-3', 'Near future & places'], ['w10-2', 'Booking: hotel, train, plane'], ['w10-3', 'Comparatives & superlatives'], ['w10-4', 'Describing places & landscapes'] ] },
{ week: 11, level: 'A2', theme: 'Les relations', en: 'Relationships', goal: 'Invite, accept, refuse; avoid repetition with pronouns.', classes: [
  ['a2-5', 'Object pronouns'], ['w11-2', 'Inviting, accepting & refusing'], ['w11-3', 'Demonstratives: ce, cette, celui…'], ['w11-4', 'Phone calls & messages'] ] },
{ week: 12, level: 'A2', theme: 'Souvenirs', en: 'Memories', goal: 'Describe the past and childhood with the imparfait.', classes: [
  ['w12-1', 'The imparfait: describing the past'], ['w12-2', 'Childhood & habits: quand j\'étais petit'], ['w12-3', 'Possessive pronouns: le mien, la tienne'], ['w12-4', 'Then and now: comparing past & present'] ] },
{ week: 13, level: 'A2', theme: 'Le travail', en: 'Work', goal: 'Talk about jobs, obligations and opinions; write a simple formal email.', classes: [
  ['w13-1', 'Jobs & the workplace'], ['w13-2', 'Obligation: il faut, devoir, avoir besoin de'], ['w13-3', 'Giving your opinion'], ['w13-4', 'Writing a formal email'] ] },
{ week: 14, level: 'A2', theme: 'Loisirs et culture', en: 'Leisure & culture', goal: 'Talk about films, books and music; recommend something.', classes: [
  ['w14-1', 'Hobbies, cinema & music'], ['w14-2', 'Introducing y and en'], ['w14-3', 'Negations: jamais, rien, personne, plus'], ['w14-4', 'Recommending a film or a book'] ] },
{ week: 15, level: 'A2', theme: 'Bilan A2', en: 'A2 review', goal: 'Consolidate A2 and pass the A2 exam.', classes: [
  ['w15-1', 'Questions: inversion & quel'], ['w15-2', 'Time: depuis, il y a, pendant, dans'], ['w15-3', 'A2 review'], ['w15-4', 'A2 exam (DELF A2 format)'] ] },

// ---------------- B1 · Intermédiaire (weeks 16–26) ----------------
{ week: 16, level: 'B1', theme: 'Raconter une histoire', en: 'Storytelling', goal: 'Tell stories mixing tenses naturally.', classes: [
  ['b1-1', 'Imparfait vs passé composé'], ['w16-2', 'Narration: setting the scene'], ['w16-3', 'Plus-que-parfait (introduction)'], ['w16-4', 'Telling an anecdote out loud'] ] },
{ week: 17, level: 'B1', theme: 'Projets d\'avenir', en: 'Future plans', goal: 'Talk about plans, intentions and studies.', classes: [
  ['b1-2', 'Futur simple & real conditions'], ['w17-2', 'Wishes & intentions: compter, avoir l\'intention de'], ['w17-3', 'Studying in France: the education system'], ['w17-4', 'Making promises & predictions'] ] },
{ week: 18, level: 'B1', theme: 'Et si… ?', en: 'What if…?', goal: 'Make hypotheses, give advice, make polite requests.', classes: [
  ['b1-3', 'Conditional & hypotheses'], ['w18-2', 'Advice & suggestions'], ['w18-3', 'Polite requests & complaints'], ['w18-4', 'Dreams & imagination'] ] },
{ week: 19, level: 'B1', theme: 'Relier ses idées', en: 'Linking ideas', goal: 'Build longer sentences with relative pronouns.', classes: [
  ['b1-4', 'Relative pronouns: qui, que, où, dont'], ['w19-2', 'Lequel, auquel, duquel'], ['w19-3', 'Ce qui, ce que, ce dont'], ['w19-4', 'Defining & describing objects'] ] },
{ week: 20, level: 'B1', theme: 'Les pronoms', en: 'Pronouns', goal: 'Master pronoun order and idiomatic pronominal verbs.', classes: [
  ['b1-5', 'The pronouns y and en'], ['w20-2', 'Double pronouns: je le lui donne'], ['w20-3', 'The imperative with pronouns'], ['w20-4', 'Idiomatic verbs: s\'en aller, se rendre compte'] ] },
{ week: 21, level: 'B1', theme: 'Rapporter des paroles', en: 'Reported speech', goal: 'Report what someone said or asked.', classes: [
  ['w21-1', 'Reported speech (present)'], ['w21-2', 'Reported speech in the past'], ['w21-3', 'Indirect questions'], ['w21-4', 'Reporting verbs & summarising'] ] },
{ week: 22, level: 'B1', theme: 'Cause, but, conséquence', en: 'Cause, purpose, consequence', goal: 'Explain why, what for and with what result.', classes: [
  ['w22-1', 'The gérondif: en faisant'], ['w22-2', 'Present participle & verbal adjectives'], ['w22-3', 'Cause & consequence'], ['w22-4', 'Purpose: pour, afin de, pour que'] ] },
{ week: 23, level: 'B1', theme: 'Opinions et émotions', en: 'Opinions & emotions', goal: 'Express feelings and debate politely.', classes: [
  ['w23-1', 'The subjunctive: first steps'], ['w23-2', 'Expressing emotions'], ['w23-3', 'Agreeing & disagreeing'], ['w23-4', 'Debate: pros and cons'] ] },
{ week: 24, level: 'B1', theme: 'Médias et actualité', en: 'Media & news', goal: 'Understand and summarise the news.', classes: [
  ['w24-1', 'News & media vocabulary'], ['w24-2', 'The passive voice (introduction)'], ['w24-3', 'Reading a press article'], ['w24-4', 'Writing a summary'] ] },
{ week: 25, level: 'B1', theme: 'Habiter la ville', en: 'Living in the city', goal: 'Talk about housing and cities; write a complaint.', classes: [
  ['w25-1', 'Housing & renting'], ['w25-2', 'Architecture & the city'], ['w25-3', 'Comparing cities'], ['w25-4', 'Writing a complaint letter'] ] },
{ week: 26, level: 'B1', theme: 'Bilan B1', en: 'B1 review', goal: 'Consolidate B1 and pass the DELF B1 mock exam.', classes: [
  ['w26-1', 'B1 grammar review'], ['w26-2', 'DELF B1: listening & reading'], ['w26-3', 'DELF B1: writing & speaking'], ['w26-4', 'B1 exam (DELF B1 format)'] ] },

// ---------------- B2 · Intermédiaire avancé (weeks 27–38) ----------------
{ week: 27, level: 'B2', theme: 'Le subjonctif', en: 'The subjunctive', goal: 'Use the subjunctive confidently.', classes: [
  ['b2-1', 'The subjunctive'], ['w27-2', 'Subjunctive or indicative?'], ['w27-3', 'The past subjunctive'], ['w27-4', 'Doubt & certainty'] ] },
{ week: 28, level: 'B2', theme: 'Convaincre', en: 'Persuading', goal: 'Persuade in writing and speech with subjunctive structures.', classes: [
  ['w28-1', 'Subjunctive in relative clauses: le seul qui…'], ['w28-2', 'Espérer, souhaiter, attendre que'], ['w28-3', 'Conjunctions: à moins que, pourvu que…'], ['w28-4', 'Writing a persuasive letter'] ] },
{ week: 29, level: 'B2', theme: 'Regrets et hypothèses', en: 'Regrets & hypotheses', goal: 'Talk about what could have happened.', classes: [
  ['b2-2', 'Plus-que-parfait & past conditional'], ['w29-2', 'All the si-clauses'], ['w29-3', 'Regrets & reproaches'], ['w29-4', 'Alternative history: et si… ?'] ] },
{ week: 30, level: 'B2', theme: 'Argumenter', en: 'Arguing a case', goal: 'Write a structured essay and hold a debate.', classes: [
  ['b2-3', 'Connectors & argumentation'], ['w30-2', 'Concession & opposition'], ['w30-3', 'Essay structure: the French "plan"'], ['w30-4', 'Oral debate'] ] },
{ week: 31, level: 'B2', theme: 'Processus et faits', en: 'Processes & facts', goal: 'Describe processes objectively.', classes: [
  ['b2-4', 'Passive voice & causative'], ['w31-2', 'Se faire & laisser + infinitive'], ['w31-3', 'Impersonal constructions: il est … de / que'], ['w31-4', 'Describing how things are made'] ] },
{ week: 32, level: 'B2', theme: 'Enrichir son vocabulaire', en: 'Richer vocabulary', goal: 'Replace basic words with precise ones.', classes: [
  ['w32-1', 'Word formation: prefixes & suffixes'], ['w32-2', 'Precise verbs instead of dire, faire, mettre'], ['w32-3', 'Nominalisation'], ['w32-4', 'Synonyms & shades of meaning'] ] },
{ week: 33, level: 'B2', theme: 'Le monde professionnel', en: 'Professional French', goal: 'Apply for a job and work in French.', classes: [
  ['w33-1', 'CV & cover letter'], ['w33-2', 'The job interview'], ['w33-3', 'Meetings & presentations'], ['w33-4', 'Negotiating & compromising'] ] },
{ week: 34, level: 'B2', theme: 'Environnement et sciences', en: 'Environment & science', goal: 'Discuss science and data; speculate about the future.', classes: [
  ['w34-1', 'Environment vocabulary'], ['w34-2', 'Probability: il se peut que, il est probable que'], ['w34-3', 'The futur antérieur'], ['w34-4', 'Describing data & graphs'] ] },
{ week: 35, level: 'B2', theme: 'Arts et culture', en: 'Arts & culture', goal: 'Review works of art and give a presentation.', classes: [
  ['w35-1', 'Reviewing a film or book'], ['w35-2', 'Describing art & architecture'], ['w35-3', 'Giving an oral presentation (exposé)'], ['w35-4', 'French cultural debates'] ] },
{ week: 36, level: 'B2', theme: 'Le temps du récit', en: 'Time in narrative', goal: 'Control complex time relations in stories.', classes: [
  ['w36-1', 'Time conjunctions: avant que, après que, dès que'], ['w36-2', 'Future in the past & sequence of tenses'], ['w36-3', 'Past participle agreement'], ['w36-4', 'Narrative writing (B2)'] ] },
{ week: 37, level: 'B2', theme: 'Le français parlé', en: 'Spoken French', goal: 'Sound natural in conversation.', classes: [
  ['w37-1', 'Features of spoken French'], ['w37-2', 'Conversation strategies'], ['w37-3', 'Everyday idioms'], ['w37-4', 'Humour & wordplay'] ] },
{ week: 38, level: 'B2', theme: 'Bilan B2', en: 'B2 review', goal: 'Consolidate B2 and pass the DELF B2 mock exam.', classes: [
  ['w38-1', 'B2 grammar review'], ['w38-2', 'DELF B2: listening & reading'], ['w38-3', 'DELF B2: writing & speaking'], ['w38-4', 'B2 exam (DELF B2 format)'] ] },

// ---------------- C1 · Avancé (weeks 39–48) ----------------
{ week: 39, level: 'C1', theme: 'Nuancer', en: 'Nuance', goal: 'Qualify and soften your statements.', classes: [
  ['c1-1', 'Nuance: past subjunctive & concession'], ['w39-2', 'Hedging & modalisation'], ['w39-3', 'Complex concessive structures'], ['w39-4', 'Giving a nuanced opinion orally'] ] },
{ week: 40, level: 'C1', theme: 'Registres', en: 'Registers', goal: 'Move between familiar, standard and formal French.', classes: [
  ['c1-2', 'Registers: familier, courant, soutenu'], ['w40-2', 'Formal correspondence'], ['w40-3', 'Slang & verlan in depth'], ['w40-4', 'Switching registers'] ] },
{ week: 41, level: 'C1', theme: 'Images et expressions', en: 'Imagery & idioms', goal: 'Understand and use idiomatic, figurative French.', classes: [
  ['c1-3', 'Idiomatic expressions'], ['w41-2', 'Idioms: body, animals, food'], ['w41-3', 'Proverbs & sayings'], ['w41-4', 'Metaphor & figurative language'] ] },
{ week: 42, level: 'C1', theme: 'Littérature', en: 'Literature', goal: 'Read and analyse literary texts.', classes: [
  ['c1-4', 'Passé simple & literary French'], ['w42-2', 'Literary tenses of the subjunctive (recognition)'], ['w42-3', 'Literary analysis: le commentaire'], ['w42-4', 'Stylistic devices'] ] },
{ week: 43, level: 'C1', theme: 'Le français académique', en: 'Academic French', goal: 'Read, synthesise and write academic French.', classes: [
  ['w43-1', 'Academic vocabulary & connectors'], ['w43-2', 'The synthèse de documents'], ['w43-3', 'Note-taking from lectures'], ['w43-4', 'Writing an academic essay'] ] },
{ week: 44, level: 'C1', theme: 'Rhétorique', en: 'Rhetoric', goal: 'Persuade, refute and read between the lines.', classes: [
  ['w44-1', 'Rhetoric & argument techniques'], ['w44-2', 'Refuting & conceding'], ['w44-3', 'Irony & implicit meaning'], ['w44-4', 'The persuasive speech'] ] },
{ week: 45, level: 'C1', theme: 'La francophonie', en: 'The French-speaking world', goal: 'Understand varieties of French and key cultural references.', classes: [
  ['w45-1', 'French in Québec'], ['w45-2', 'Belgium & Switzerland'], ['w45-3', 'Africa & the Caribbean'], ['w45-4', 'History & cultural references'] ] },
{ week: 46, level: 'C1', theme: 'Grammaire fine', en: 'Fine grammar', goal: 'Master the fine points of written French.', classes: [
  ['w46-1', 'Ne explétif & fine negation'], ['w46-2', 'Emphasis: c\'est… qui, ce que… c\'est'], ['w46-3', 'Advanced participle agreement'], ['w46-4', 'Inversion & formal syntax'] ] },
{ week: 47, level: 'C1', theme: 'Français de spécialité', en: 'French for architecture & design', goal: 'Work professionally in French in your field.', classes: [
  ['w47-1', 'Professional architecture vocabulary'], ['w47-2', 'Presenting a project'], ['w47-3', 'The critique & the jury'], ['w47-4', 'Writing a project description'] ] },
{ week: 48, level: 'C1', theme: 'Bilan final', en: 'Final review', goal: 'Consolidate C1 and pass the DALF C1 mock exam.', classes: [
  ['w48-1', 'C1 grammar review'], ['w48-2', 'DALF C1: listening & reading'], ['w48-3', 'DALF C1: synthesis & essay'], ['w48-4', 'Final exam (DALF C1 format)'] ] },
];
