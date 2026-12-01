// Jev: the idea and the words inside its drawings.
export default {
  ideas: {
    "jev": { title: "Jev: mô hình ra quyết định nhanh cho AI agent", gist: "Một mô hình trả lời câu hỏi bằng xác suất thay vì câu chữ, để agent không phải gọi cả một LLM cho từng lựa chọn vụn vặt.", panels: [
      ["Việc nhỏ cũng tốn một lần gọi lớn", "AI agent làm việc theo vòng lặp: LLM (mô hình ngôn ngữ lớn, như Claude) quyết định, một tool chạy, rồi lặp lại, như trong “[Quy trình và agent](workflows-and-agents)”. Dọc đường, nó gặp rất nhiều câu hỏi nhỏ: tin nhắn này có khẩn cấp không, nên giao việc cho mô hình nào, lệnh này chạy có an toàn không? Câu nào cũng tốn thêm một lần gọi LLM trọn vẹn, viết ra cả câu trong khi chỉ cần một chữ, nên vòng lặp vừa chậm vừa tốn kém."],
      ["Trả lời bằng con số, không bằng câu chữ", "Jev là mô hình của TypeSafe AI, và nó không viết ra chữ. Bạn đưa cho nó tình huống, ở đây là tin nhắn của khách về đơn 418, kèm một câu hỏi viết bằng lời thường, và nó trả về một xác suất: “khẩn cấp?” 99,9%. Code của bạn dùng được con số đó ngay, chẳng hạn đẩy mọi tin trên 90% lên đầu hàng chờ."],
      ["Nhiều câu hỏi cùng lúc", "Câu hỏi có thể là có/không, chọn một trong vài phương án hay chấm điểm từ thấp đến cao, và Jev trả lời cùng lúc nhiều câu về cùng một tin nhắn: có khẩn cấp không, về giao hàng, thanh toán hay khiếu nại, khách bực đến mức nào? Cùng kiểu câu hỏi có/không ấy cũng phân loại được cả núi emails theo mức khẩn cấp."],
      ["Jev có thay thế LLM không? Không", "Jev không viết được câu trả lời, không giải thích hay lên kế hoạch: việc đó vẫn là của LLM. Agent hỏi Jev những câu nhỏ, nhanh và rẻ hơn nhiều, còn LLM để dành cho việc suy nghĩ và viết. Ở đây Jev nhận ra đơn 418 là khẩn cấp, rồi LLM viết câu trả lời."],
      ["Tư duy nhanh, tư duy chậm", "Những người làm ra Jev mượn hai kiểu tư duy trong cuốn “Tư duy nhanh và chậm” của nhà tâm lý học Daniel Kahneman, “Hệ thống 1” (System 1) nhanh, theo trực giác và “Hệ thống 2” (System 2) chậm, cân nhắc kỹ, và gọi Jev là mô hình Hệ thống 1. LLM là Hệ thống 2: chậm hơn, nhưng biết suy luận và viết."],
      ["Ứng dụng 1: chọn đúng mô hình", "Trước khi agent bắt đầu, Jev đọc yêu cầu rồi chọn mô hình: một mô hình nhanh, rẻ cho câu tra cứu đơn giản như “Đơn 418 tới đâu rồi?”, một mô hình mạnh cho việc khó, hệ trọng. Đây cùng ý tưởng với bước định tuyến trong “[Quy trình và agent](workflows-and-agents)”, chỉ khác là Jev phân loại thay cho một lần gọi LLM."],
      ["Ứng dụng 2: chặn lệnh nguy hiểm", "Trước khi chạy một lệnh, agent hỏi Jev “lệnh này có rủi ro không?”. `npm test` được chạy luôn; một lệnh xóa files thì bị chặn lại, và agent nhận về một thông báo lỗi thay cho kết quả. Các agents viết code đã có sẵn bước kiểm tra kiểu này, như chế độ auto trong “[Claude Code: những quy tắc nó tuân theo](claude-code-rules)”; Jev giúp bạn gắn bước đó vào agent của riêng mình."],
    ], links: {
      langchain: "Cách gắn Jev vào agent: chọn mô hình và chặn các lệnh gọi tool rủi ro",
      intro: "Nhóm làm ra Jev giải thích mô hình Hệ thống 1 (System 1) là gì, khác LLM ở đâu, và cái tên từ đâu mà có",
      quickstart: "Cài đặt Jev và hỏi câu đầu tiên, bằng code hoặc ngay trên trình duyệt (đang mở thử nghiệm, cần tài khoản TypeSafe)",
      integration: "Dùng Jev trong LangChain, với các bước chọn mô hình và kiểm tra an toàn làm sẵn cho agents",
    }},
  },

  /* words inside the drawings (draw.js) */
  art: {
    jev: {
      qs: ["khẩn cấp?", "mô hình nào?", "lệnh an toàn?"], loopCap: "câu hỏi nhỏ nào cũng tốn thêm một lần gọi LLM lớn",
      msg: "Đơn 418 vẫn\nchưa tới, mà mai\ntôi bay rồi!", q: "khẩn cấp?", yes: "có", pct: "99,9%", act: "trên 90%:\nxử lý trước",
      many: [["khẩn cấp?", "có 99,9%"], ["chủ đề?", "giao hàng 92%"], ["khách bực cỡ nào?", ""]], manyCap: "một tin nhắn, nhiều câu trả lời trong một lần gọi",
      askCap: "một con số code dùng được ngay, không phải đoạn văn",
      sys2: "Hệ thống 2\nchậm, viết ra chữ", sys1: "Hệ thống 1\nnhanh, ra con số", reply: "Xin lỗi! Để mình\nkiểm tra đơn 418…", jevDoes: "trả lời\ncâu hỏi nhỏ", llmDoes: "viết câu\ntrả lời", pairCap: "Jev phân loại, LLM viết câu trả lời",
      where: "Đơn 418\ntới đâu rồi?", fastM: "mô hình nhanh", fastSub: "nhanh, rẻ", bigM: "mô hình mạnh", bigSub: "chậm, đắt hơn", routeCap: "câu tra cứu dễ thì giao cho mô hình nhanh",
      risky: "rủi ro?", lowP: "2%", highP: "98%", run: "cho chạy", block: "chặn lại", rmNote: "xóa cả thư mục", guardCap: "kiểm tra trước khi chạy bất kỳ lệnh nào",
    },
  },
};
