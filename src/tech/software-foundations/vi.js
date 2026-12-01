// Software foundations: the collection, its ideas and the words inside its drawings.
export default {
  collections: {
    "software-foundations": {
      title: "Kiến thức nền tảng lập trình",
      lede: "Những khái niệm lập trình viên nào rồi cũng gặp, giải thích từ đầu.",
      links: {
        stripe: "Stripe giới hạn API của họ thế nào: token bucket và các kiểu giới hạn khác họ dùng",
        mdn429: "Mã trạng thái 429 và header Retry-After, trong tài liệu web của MDN",
        backoff: "Vì sao thử lại cần chờ lâu dần và cộng thêm chút ngẫu nhiên (jitter), có biểu đồ minh họa",
      },
    },
  },

  ideas: {
    "rate-limiting": { title: "Rate limit: khi API bảo bạn “chậm lại”", gist: "Vì sao API giới hạn số lần bạn gọi, chúng đếm thế nào, và cách thử lại mà không làm mọi thứ tệ thêm.", panels: [
      ["Một app gọi dồn, cả shop chậm theo", "Ví dụ có một shop online: website, app và các đối tác đều gọi chung một API, hỏi những câu như “Đơn 418 tới đâu rồi?”. Rồi một app bị lỗi hỏi câu đó cả nghìn lần mỗi phút: server chậm hẳn, requests của khách khác đều báo lỗi. Vì vậy API đặt mức trần cho mỗi client, ví dụ 60 requests mỗi phút, vượt thì từ chối. Đó là giới hạn tần suất (rate limit)."],
      ["Đếm bằng một cái xô", "Một cách đếm phổ biến: mỗi client có một cái xô chứa 10 tokens, mỗi giây được thêm 1 token. Mỗi request lấy một token; xô cạn thì request bị từ chối. Nhờ vậy client gửi dồn 10 requests một lúc được, nhưng về lâu dài chỉ được một request mỗi giây. Cách này gọi là token bucket."],
      ["429: lát nữa quay lại", "Request bị từ chối nhận được câu trả lời rõ ràng: mã trạng thái 429 Too Many Requests, thường kèm header Retry-After cho biết phải chờ bao nhiêu giây. Nhiều API còn cho biết bạn gửi được thêm bao nhiêu requests nữa, qua các header như X-RateLimit-Remaining, để client tự giảm tốc trước khi chạm ngưỡng."],
      ["Thử lại, nhưng chờ lâu dần", "Thử lại ngay chỉ làm tắc thêm. Client viết đúng cách sẽ chờ đủ số giây Retry-After yêu cầu; nếu không có header này, nó chờ lâu dần sau mỗi lần lỗi: 1 giây, rồi 2, rồi 4. Đó là lùi theo cấp số nhân (exponential backoff). Mỗi lần chờ cộng thêm chút ngẫu nhiên, để các client bị chặn cùng lúc không quay lại cùng lúc."],
      ["Giới hạn ở cả hai phía", "Các dịch vụ mà app của bạn dùng, như thanh toán, bản đồ hay gửi email, đều giới hạn bạn, gói trả phí thì hạn mức cao hơn. Ngược lại, API của bạn cũng nên giới hạn người dùng, theo API key, tài khoản hay địa chỉ IP, để một app lỗi không làm cả shop chậm theo."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    rl: {
      buggy: "app bị lỗi", flood: "1.000 lần/phút", api: "API của shop", slow: "chậm…", fail: "lỗi", floodCap: "chỉ một app, mà ai cũng bị chậm",
      refill: "+1 token mỗi giây", cap: "tối đa 10", req: "request", pass: "đi qua", empty: "xô cạn:\nbị từ chối", bucketCap: "gửi dồn 10 cái được, sau đó mỗi giây một",
      wait: "30 giây nữa quay lại",
      now: "thử lại ngay", still: "vẫn 429", grow: "chờ lâu dần", ok: "200 OK",
      users: "người dùng", shop: "API của shop", outside: "API\nthanh toán", youLimit: "shop giới hạn\nngười dùng", theyLimit: "API thanh toán\ngiới hạn shop", bothCap: "chặng nào cũng có giới hạn riêng",
    },
  },
};
