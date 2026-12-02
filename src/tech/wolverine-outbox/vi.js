// Wolverine outbox: the idea and the words inside its drawings.
export default {
  ideas: {
    "wolverine-outbox": { title: "Wolverine outbox: game Cờ Tỷ Phú không bao giờ mất lượt", gist: "Cách mình dùng outbox và durable messages của Wolverine trên Postgres để game Cờ Tỷ Phú viết bằng .NET không mất nước đi nào, kể cả khi server sập.", panels: [
      ["Con bug nuốt mất một lượt", "Trong game [Cờ Tỷ Phú](https://game.mnlifeblog.com) của mình, mỗi lần đổ xúc xắc làm hai việc: lưu nước đi vào database (Postgres), rồi publish message “đã đổ xúc xắc” (`DiceRolledEvent`) lên hàng đợi (RabbitMQ) để game chạy tiếp. Server chết đúng giữa hai bước là xong: nước đi đã lưu nhưng không ai hay biết, bàn cờ đứng hình, kể cả khi server chạy lại. Đây là bài toán ghi kép (dual write)."],
      ["Outbox: message đi chung một transaction", "Wolverine, thư viện .NET lo việc gửi message trong game của mình, giải bài này bằng transactional outbox. Với `UseEntityFrameworkCoreTransactions`, event không được gửi đi ngay mà được ghi thành một dòng trong Postgres, chung một transaction với lượt đổ xúc xắc. Commit thì cả hai cùng được lưu, rollback thì cả hai cùng biến mất. Không còn chuyện nửa nước đi."],
      ["Server sập? Message vẫn được gửi", "Sau khi commit, Wolverine gửi những gì nằm trong outbox; server sập trước khi kịp gửi thì khởi động lại nó gửi tiếp các dòng còn sót. Durable inbox giữ từng message tới trong Postgres cho tới khi xử lý xong. Gặp lỗi bất ngờ thì thử lại sau 200 ms, 1 s, 3 s; vi phạm luật chơi thì vào thẳng dead-letter queue."],
      ["Hẹn giờ lượt chơi không mất khi restart", "Người chơi hay treo máy, nên lượt nào cũng có hạn chót. Lúc mở lượt, `ScheduleAsync(DiceRollEvent)` lưu hẹn giờ vào Postgres trong cùng transaction, nên restart cũng không mất. Hết giờ, server đổ hộ. Message có thể tới hai lần, nên handler kiểm tra `DiceValues.Any()` và bỏ qua nếu lượt đã đổ rồi."],
      [".NET: một stack từ đầu tới cuối", "Cả phía server viết bằng C# trên .NET 10: ASP.NET Core làm API, SignalR (MessagePack, Redis backplane) đẩy từng nước đi tới mọi người chơi, EF Core với Postgres giữ trạng thái, Wolverine với RabbitMQ lo events. Một ngôn ngữ, một debugger, kiểu dữ liệu được kiểm tra từ hub SignalR tới database. Chuyện thật, giá trị thật: [chơi thử tại game.mnlifeblog.com](https://game.mnlifeblog.com) (đăng ký bằng một tên người dùng)."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    wolv: {
      server: "server game", save: "1. lưu", saved: "đã lưu", publish: "2. publish", crashCap: "nước đi đã lưu, nhưng lượt sau không bao giờ tới",
      tx: "Postgres · 1 transaction", roll: "đổ ra 4 + 3", outbox: "outbox", after: "sau khi\ncommit", outCap: "cùng commit, hoặc cùng rollback",
      restart: "chạy lại\nsau khi sập", sent: "đã gửi", unsent: "chưa gửi", retry: "handler lỗi? thử lại:", dead: "dead-letter queue", recCap: "mọi message đều chờ trong Postgres, không nằm trong RAM",
      click: "bấm Đổ đúng\ngiây cuối", timer: "hết giờ:\nđổ hộ", first: "tới trước: tính", second: "tới sau: bỏ qua", timerCap: "hẹn giờ nằm trong Postgres, lượt đã đổ thì bỏ qua",
      players: "người chơi", stackCap: "một ngôn ngữ phía server, từ hub tới database",
    },
  },
};
