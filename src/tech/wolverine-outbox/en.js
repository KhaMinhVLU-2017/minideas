// Wolverine outbox: the idea and the words inside its drawings.
export default {
  ideas: {
    "wolverine-outbox": { title: "Wolverine outbox: a Monopoly game that never loses a turn", gist: "How I used Wolverine’s outbox and durable messages in Postgres so my .NET Monopoly game never loses a move, even when the server crashes.", panels: [
      ["The bug that eats a turn", "In my Monopoly game, [Cờ Tỷ Phú](https://game.mnlifeblog.com), a dice roll does two things: save the move in the database (Postgres), then publish `DiceRolledEvent` to a message queue (RabbitMQ) so the game goes on. If the server dies in between, the move is saved but nobody hears about it, and the board freezes, even after the server comes back. This is the dual-write problem."],
      ["Outbox: the message rides in the same transaction", "Wolverine, the .NET library that sends my game’s messages, fixes this with the transactional outbox. With `UseEntityFrameworkCoreTransactions`, the event isn’t sent straight away: it’s written as a row in Postgres, in the same transaction as the dice roll. Commit, and both are saved; roll back, and both vanish. No more half a move."],
      ["Server crashed? The message still goes out", "After the commit, Wolverine sends what’s in the outbox and marks each row sent. The rows live in Postgres, not in memory, so a crash can’t wipe them: on restart, Wolverine sends the unsent rows. If it crashed between sending and marking, that message goes out twice, and the game skips the extra copy."],
      ["When a message fails", "The outbox holds messages going out; the inbox, also in Postgres, holds those coming in until they’re handled, so a crash can’t lose them either. A hiccup, like a busy database, is retried after 200 ms, 1 s and 3 s. A roll out of turn breaks a rule; waiting won’t fix that, so it goes to the dead-letter queue for a person to check."],
      ["A turn timer that survives a restart", "Players go AFK, so every turn has a deadline. When the turn opens, `ScheduleAsync(DiceRollEvent)` stores the timer in Postgres in the same transaction, so a restart can’t lose it. When time’s up, the server rolls for them. A message can arrive twice, so the handler checks `DiceValues.Any()` and skips a roll that’s already done."],
      [".NET: one stack, end to end", "The whole server is C# on .NET 10: ASP.NET Core for the API, SignalR (MessagePack, Redis backplane) to push each move to every player, EF Core with Postgres for state, Wolverine with RabbitMQ for events. One language, one debugger, types checked from the SignalR hub to the database. Real story, real value: [try it at game.mnlifeblog.com](https://game.mnlifeblog.com) (sign up with a username)."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    wolv: {
      server: "game server", save: "1. save", saved: "move saved", publish: "2. publish", crashCap: "the move is saved, but the next turn never fires",
      tx: "Postgres · 1 transaction", roll: "rolled 4 + 3", outbox: "outbox", after: "after\ncommit", outCap: "commit both, or roll back both",
      restart: "back up after\na crash", sent: "sent", unsent: "not sent yet", recCap: "the outbox is in Postgres, so a crash can’t wipe it",
      handle: "handle the roll", retry: "a passing hiccup? try again:", done: "done", rule: "a roll out of turn? waiting won’t help:", dead: "dead-letter queue", person: "a person checks",
      click: "clicks Roll at\nthe last second", timer: "time’s up:\nauto roll", first: "1st: counts", second: "2nd: skipped", timerCap: "the timer lives in Postgres, and a done roll is skipped",
      players: "players", stackCap: "one server language, from the hub to the database",
    },
  },
};
