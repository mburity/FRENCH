// Spaced repetition (SM-2 variant) for flashcards
(function () {
  const DAY = 86400000;

  function newCard(id, front, back, deck, ex) {
    return { id, front, back, deck, ex: ex || '', ef: 2.5, interval: 0, reps: 0, lapses: 0, due: Date.now(), added: Date.now() };
  }

  // rating: 0 = again, 1 = hard, 2 = good, 3 = easy
  function review(card, rating) {
    const q = [1, 3, 4, 5][rating];
    if (rating === 0) {
      card.reps = 0;
      card.lapses = (card.lapses || 0) + 1;
      card.interval = 0;
      card.due = Date.now() + 60 * 1000; // see it again in this session
    } else {
      card.reps += 1;
      if (card.reps === 1) card.interval = rating === 3 ? 3 : 1;
      else if (card.reps === 2) card.interval = rating === 1 ? 2 : rating === 3 ? 7 : 4;
      else card.interval = Math.round(card.interval * card.ef * (rating === 1 ? 0.6 : rating === 3 ? 1.3 : 1));
      card.interval = Math.max(1, card.interval);
      card.due = startOfDay(Date.now() + card.interval * DAY);
    }
    card.ef = Math.max(1.3, card.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    card.last = Date.now();
    return card;
  }

  function startOfDay(t) { const d = new Date(t); d.setHours(4, 0, 0, 0); return d.getTime(); }

  function preview(card, rating) {
    const c = review({ ...card }, rating);
    if (rating === 0) return '1 min';
    return c.interval === 1 ? '1 day' : c.interval < 31 ? `${c.interval} days` : `${Math.round(c.interval / 30)} mo`;
  }

  function due(cards) {
    const now = Date.now();
    return Object.values(cards).filter(c => c.due <= now).sort((a, b) => a.due - b.due);
  }

  function strength(c) {
    if (c.reps === 0) return 'new';
    if (c.interval >= 21) return 'mastered';
    return 'learning';
  }

  window.SRS = { newCard, review, preview, due, strength };
})();
