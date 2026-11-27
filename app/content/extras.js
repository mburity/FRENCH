// Placement test, goals and daily phrases (used for personalization)
window.EXTRAS = {
  goals: [
    { id: 'travel', label: '✈️ Travel' },
    { id: 'work', label: '💼 Work / career' },
    { id: 'study', label: '🎓 Study abroad' },
    { id: 'exam', label: '📝 Exam (DELF / DALF / TCF)' },
    { id: 'culture', label: '🎬 Films, books & culture' },
    { id: 'people', label: '🤝 Friends, family, partner' },
    { id: 'move', label: '🏡 Moving to a French-speaking place' },
  ],
  interests: ['architecture', 'design', 'food', 'travel', 'art', 'music', 'cinema', 'sport', 'nature', 'technology', 'politics', 'literature', 'business', 'health'],

  placement: [
    { level: 'A1', t: 'mcq', q: 'Je ___ étudiant.', o: ['ai', 'suis', 'es', 'est'], a: 1 },
    { level: 'A1', t: 'mcq', q: '"Merci beaucoup" means…', o: ['Good morning', 'Thank you very much', 'See you soon', 'Excuse me'], a: 1 },
    { level: 'A1', t: 'mcq', q: 'Nous ___ deux enfants.', o: ['sommes', 'avons', 'ont', 'avez'], a: 1 },
    { level: 'A1', t: 'mcq', q: "___ maison est grande.", o: ['Le', 'La', 'Les', "L'"], a: 1 },
    { level: 'A2', t: 'mcq', q: 'Hier, je ___ au cinéma.', o: ['vais', 'suis allé', 'ai allé', 'allais aller'], a: 1 },
    { level: 'A2', t: 'mcq', q: 'Tu parles à Marie ? — Oui, je ___ parle.', o: ['la', 'le', 'lui', 'leur'], a: 2 },
    { level: 'A2', t: 'mcq', q: 'Ils habitent ___ Canada.', o: ['en', 'au', 'à', 'aux'], a: 1 },
    { level: 'A2', t: 'mcq', q: 'Elle ___ lève à 7 heures.', o: ['me', 'se', 'te', 'le'], a: 1 },
    { level: 'B1', t: 'mcq', q: 'Quand j\'étais petit, je ___ au foot tous les jours.', o: ['ai joué', 'jouais', 'jouerai', 'joue'], a: 1 },
    { level: 'B1', t: 'mcq', q: 'Si j\'avais le temps, je ___ le tour du monde.', o: ['ferai', 'fais', 'ferais', 'faisais'], a: 2 },
    { level: 'B1', t: 'mcq', q: "C'est le livre ___ je t'ai parlé.", o: ['que', 'qui', 'dont', 'où'], a: 2 },
    { level: 'B1', t: 'mcq', q: 'Tu veux du café ? — Non merci, je n\'___ veux pas.', o: ['y', 'en', 'le', 'lui'], a: 1 },
    { level: 'B2', t: 'mcq', q: 'Il faut que tu ___ tes devoirs.', o: ['fais', 'feras', 'fasses', 'ferais'], a: 2 },
    { level: 'B2', t: 'mcq', q: "Si j'avais su, je ___.", o: ['ne viendrais pas', 'ne serais pas venu', "ne suis pas venu", "n'étais pas venu"], a: 1 },
    { level: 'B2', t: 'mcq', q: '___ la pluie, le match a eu lieu.', o: ['Bien que', 'Malgré', 'Grâce à', 'Car'], a: 1 },
    { level: 'B2', t: 'mcq', q: 'Le pont ___ en 1950.', o: ['a construit', 'a été construit', 'est construisant', 'se construisait par'], a: 1 },
    { level: 'C1', t: 'mcq', q: "J'ai beau ___, il ne m'écoute pas.", o: ['lui expliquer', 'que je lui explique', 'lui expliquant', 'lui explique'], a: 0 },
    { level: 'C1', t: 'mcq', q: '"Il vint" is the passé simple of…', o: ['voir', 'venir', 'vivre', 'vaincre'], a: 1 },
    { level: 'C1', t: 'mcq', q: '"Il m\'a posé un lapin" means…', o: ['He gave me a gift', 'He stood me up', 'He asked me a question', 'He tricked me'], a: 1 },
    { level: 'C1', t: 'mcq', q: '___ soient vos raisons, c\'est inacceptable.', o: ['Quoique', 'Quelles que', 'Quoi que', 'Quelque'], a: 1 },
  ],

  // Phrases of the day, by goal
  phrases: {
    travel: [["Où se trouve la gare, s'il vous plaît ?", 'Where is the train station, please?'], ['Je voudrais réserver une chambre pour deux nuits.', 'I would like to book a room for two nights.'], ["Est-ce que c'est loin d'ici ?", 'Is it far from here?'], ['Un aller-retour pour Lyon, s\'il vous plaît.', 'A return ticket to Lyon, please.']],
    work: [['Je vous remercie pour votre retour.', 'Thank you for your feedback.'], ['Pourriez-vous m\'envoyer le dossier ?', 'Could you send me the file?'], ['On fait un point demain matin ?', 'Shall we catch up tomorrow morning?'], ['Je reviens vers vous dès que possible.', "I'll get back to you as soon as possible."]],
    study: [["Pourriez-vous répéter, s'il vous plaît ?", 'Could you repeat, please?'], ['Quelle est la date limite ?', 'What is the deadline?'], ['Je dois rendre mon mémoire en juin.', 'I have to hand in my thesis in June.'], ['On révise ensemble à la bibliothèque ?', 'Shall we revise together at the library?']],
    exam: [['Dans un premier temps, nous verrons que…', 'First, we will see that…'], ['Il convient de souligner que…', 'It should be emphasized that…'], ['En définitive, …', 'Ultimately, …'], ['Ce document traite de…', 'This document deals with…']],
    culture: [["Ce film m'a vraiment bouleversé.", 'This film really moved me.'], ['Tu as lu le dernier roman de cet auteur ?', "Have you read this author's latest novel?"], ["L'expo vaut vraiment le détour.", 'The exhibition is really worth it.'], ['La mise en scène était magnifique.', 'The staging was magnificent.']],
    people: [['Ça me fait plaisir de te voir !', "I'm so happy to see you!"], ['Tu me manques.', 'I miss you.'], ['On se fait un resto ce week-end ?', 'Shall we go out to eat this weekend?'], ['Je suis trop content pour toi !', "I'm so happy for you!"]],
    move: [['Je cherche un appartement à louer.', "I'm looking for an apartment to rent."], ['Il faut ouvrir un compte bancaire.', 'I need to open a bank account.'], ['Le loyer est charges comprises ?', 'Is the rent utilities included?'], ['Où est la mairie la plus proche ?', 'Where is the nearest town hall?']],
  },
};
