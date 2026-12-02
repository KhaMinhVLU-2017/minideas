// Wolverine outbox: the idea and the words inside its drawings.
export default {
  ideas: {
    "wolverine-outbox": { title: "Wolverine outbox: game Cờ Tỷ Phú không bao giờ mất lượt", gist: "Cách mình dùng outbox và durable messages của Wolverine trên Postgres để game Cờ Tỷ Phú viết bằng .NET không mất nước đi nào, kể cả khi server sập.", panels: [
      ["Con bug nuốt mất một lượt", "Trong game [Cờ Tỷ Phú](https://game.mnlifeblog.com) của mình, mỗi lần đổ xúc xắc làm hai việc: lưu nước đi vào database (Postgres), rồi publish message “đã đổ xúc xắc” (`DiceRolledEvent`) lên hàng đợi (RabbitMQ) để game chạy tiếp. Server chết đúng giữa hai bước là xong: nước đi đã lưu nhưng không ai hay biết, bàn cờ đứng hình, kể cả khi server chạy lại. Đây là bài toán ghi kép (dual write)."],
      ["Outbox: message đi chung một transaction", "Wolverine, thư viện .NET lo việc gửi message trong game của mình, giải bài này bằng transactional outbox. Với `UseEntityFrameworkCoreTransactions`, event không được gửi đi ngay mà được ghi thành một dòng trong Postgres, chung một transaction với lượt đổ xúc xắc. Commit thì cả hai cùng được lưu, rollback thì cả hai cùng biến mất. Không còn chuyện nửa nước đi."],
      ["Server sập? Message vẫn được gửi", "Sau khi commit, Wolverine gửi những gì nằm trong outbox và đánh dấu từng dòng đã gửi. Các dòng này nằm trong Postgres chứ không ở bộ nhớ, nên server sập cũng không mất: khởi động lại là Wolverine gửi nốt các dòng còn sót. Nếu sập đúng lúc đã gửi mà chưa kịp đánh dấu, message đó sẽ được gửi hai lần, và game sẽ bỏ qua bản thừa."],
      ["Khi một message bị lỗi", "Outbox giữ message gửi đi; inbox, cũng nằm trong Postgres, giữ message nhận về cho tới khi xử lý xong, nên sập cũng không mất. Trục trặc thoáng qua, như database đang bận, thì thử lại sau 200 ms, 1 s, 3 s. Còn đổ xúc xắc khi chưa tới lượt là sai luật chơi, chờ bao lâu cũng vậy, nên message vào thẳng dead-letter queue để người kiểm tra."],
      ["Hẹn giờ lượt chơi không mất khi chạy lại", "Người chơi đôi khi bỏ đi giữa chừng, nên mỗi lượt cần có hạn chót. Lúc mở lượt, `ScheduleAsync` lưu một message hẹn giờ (`DiceRollEvent`) vào Postgres trong cùng transaction, nên server sập cũng không mất. Hết giờ, server tự đổ xúc xắc thay họ. Bấm đúng giây cuối, hay message bị gửi hai lần, đều có thể thành lượt đổ thứ hai, nên server kiểm tra `DiceValues.Any()` và bỏ qua nếu lượt đã đổ rồi."],
      [".NET: một stack từ đầu tới cuối", "Cả phía server viết bằng C# trên .NET 10: ASP.NET Core làm API, SignalR (MessagePack, Redis backplane) đẩy từng nước đi tới mọi người chơi, EF Core với Postgres giữ trạng thái, Wolverine với RabbitMQ lo events. Một ngôn ngữ, một debugger, kiểu dữ liệu được kiểm tra từ hub SignalR tới database. Chuyện thật, giá trị thật: [chơi thử tại game.mnlifeblog.com](https://game.mnlifeblog.com) (đăng ký bằng một tên người dùng)."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    wolv: {
      server: "server game", save: "1. lưu", saved: "đã lưu", publish: "2. publish", crashCap: "nước đi đã lưu, nhưng lượt sau không bao giờ tới",
      tx: "Postgres · 1 transaction", roll: "đổ ra 4 + 3", outbox: "outbox", after: "sau khi\ncommit", outCap: "cùng commit, hoặc cùng rollback",
      restart: "chạy lại\nsau khi sập", sent: "đã gửi", unsent: "chưa gửi", recCap: "outbox nằm trong Postgres, nên sập cũng không mất",
      handle: "xử lý lượt đổ", retry: "trục trặc thoáng qua? thử lại:", done: "xong", rule: "đổ khi chưa tới lượt? chờ cũng vô ích:", dead: "dead-letter queue", person: "người kiểm tra",
      click: "bấm Đổ đúng\ngiây cuối", timer: "hết giờ: tự đổ thay", first: "tới trước: được tính", second: "tới sau: bỏ qua",
      roller: "một người\nđổ xúc xắc", logic: "game logic", players: "mọi người\nthấy nước đi",
    },
  },
};
