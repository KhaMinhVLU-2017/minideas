// Wolverine outbox: the idea and the words inside its drawings.
export default {
  ideas: {
    "wolverine-outbox": { title: "Wolverine outbox: a Monopoly game that never loses a turn", gist: "How I used Wolverine’s outbox and durable messages in Postgres so my .NET Monopoly game never loses a move, even when the server crashes.", panels: [
      ["The bug that eats a turn", "In my Monopoly game, [Cờ Tỷ Phú](https://game.mnlifeblog.com), a dice roll does two things: save the move in the database (Postgres), then publish `DiceRolledEvent` to a message queue (RabbitMQ) so the game goes on. If the server dies in between, the move is saved but nobody hears about it, and the board freezes, even after the server comes back. This is the dual-write problem."],
      ["Outbox: the message rides in the same transaction", "Wolverine, the .NET library that sends my game’s messages, fixes this with the transactional outbox. With `UseEntityFrameworkCoreTransactions`, the event isn’t sent straight away: it’s written as a row in Postgres, in the same transaction as the dice roll. Commit, and both are saved; roll back, and both vanish. No more half a move."],
      ["Server crashed? The message still goes out", "After the commit, Wolverine sends what’s in the outbox; if the server crashes first, it sends the unsent rows on restart. The durable inbox keeps each incoming message in Postgres until it’s handled. An unexpected error retries after 200 ms, 1 s and 3 s; a broken game rule goes straight to the dead-letter queue."],
      ["A turn timer that survives a restart", "Players go AFK, so every turn has a deadline. When the turn opens, `ScheduleAsync(DiceRollEvent)` stores the timer in Postgres in the same transaction, so a restart can’t lose it. When time’s up, the server rolls for them. A message can arrive twice, so the handler checks `DiceValues.Any()` and skips a roll that’s already done."],
      [".NET: one stack, end to end", "The whole server is C# on .NET 10: ASP.NET Core for the API, SignalR (MessagePack, Redis backplane) to push each move to every player, EF Core with Postgres for state, Wolverine with RabbitMQ for events. One language, one debugger, types checked from the SignalR hub to the database. Real story, real value: [try it at game.mnlifeblog.com](https://game.mnlifeblog.com) (sign up with a username)."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    wolv: {
      server: "game server", save: "1. save", saved: "move saved", publish: "2. publish", crashCap: "the move is saved, but the next turn never fires",
      tx: "Postgres · 1 transaction", roll: "rolled 4 + 3", outbox: "outbox", after: "after\ncommit", outCap: "commit both, or roll back both",
      restart: "back up after\na crash", sent: "sent", unsent: "not sent yet", retry: "handler fails? try again:", dead: "dead-letter queue", recCap: "every message waits in Postgres, not in RAM",
      click: "clicks Roll at\nthe last second", timer: "time’s up:\nauto roll", first: "1st: counts", second: "2nd: skipped", timerCap: "the timer lives in Postgres, and a done roll is skipped",
      players: "players", stackCap: "one server language, from the hub to the database",
    },
  },
};
