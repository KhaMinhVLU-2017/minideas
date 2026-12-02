export default {
  slug: "wolverine-outbox",
  date: "2026-12-03",
  by: { name: "Minh Nguyen", url: "https://www.mnlifeblog.com" },
  related: "software-foundations",
  panels: [["wolvCrash"], ["wolvOutbox"], ["wolvRecover"], ["wolvRetry"], ["wolvTimer"], ["wolvStack"]],
  resources: [
    { name: "MOP · Cờ Tỷ Phú", url: "https://game.mnlifeblog.com",
      about: "Play the game from this story: Cờ Tỷ Phú, a Monopoly-style board game in the browser (sign up with a username)" },
    { name: "Durable Messaging – Wolverine", url: "https://wolverinefx.net/guide/durability/",
      about: "Wolverine’s durable messaging: the transactional inbox and outbox, scheduled messages and dead letters" },
    { name: "Entity Framework Core Integration – Wolverine", url: "https://wolverinefx.net/guide/durability/efcore/",
      about: "Using Wolverine with EF Core: transactions, and the outbox and inbox in the same database" },
    { name: "Scheduling Message Delivery or Execution – Wolverine", url: "https://wolverinefx.net/guide/messaging/message-bus.html#scheduling-message-delivery-or-execution",
      about: "Scheduling a message for later with Wolverine, the trick behind the turn timer" },
    { name: "Pattern: Transactional outbox – microservices.io", url: "https://microservices.io/patterns/data/transactional-outbox.html",
      about: "The transactional outbox pattern on its own, and why consumers should be ready for duplicates" },
  ],
};
