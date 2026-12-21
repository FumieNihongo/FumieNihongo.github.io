import type { Post, PostCategory } from "@/types";

export const postCategories: Record<PostCategory, { label: string; jp: string }> = {
  "tu-vung": { label: "Từ vựng theo chủ đề", jp: "語彙" },
  "ngu-phap": { label: "Ngữ pháp N5–N4", jp: "文法" },
  "hoi-thoai": { label: "Hội thoại thực tế", jp: "会話" },
  jlpt: { label: "Kinh nghiệm JLPT", jp: "試験" },
  "cong-viec": { label: "Tiếng Nhật công việc", jp: "仕事" },
  "van-hoa": { label: "Văn hóa Nhật Bản", jp: "文化" },
};

/**
 * BÀI VIẾT — thêm bài mới bằng cách thêm một phần tử vào mảng (bài mới nhất tự xếp lên đầu).
 * Mỗi bài có trang riêng tại /blog/<slug>/.
 */
export const posts: Post[] = [
  {
    slug: "tu-vung-tieng-nhat-chu-de-gia-dinh",
    title: "Từ vựng tiếng Nhật chủ đề Gia đình: nói về gia đình mình và gia đình người khác",
    excerpt:
      "Người Nhật dùng hai bộ từ khác nhau khi nói về gia đình mình và gia đình người khác. Cùng học để không bị nhầm nhé!",
    category: "tu-vung",
    publishedAt: "2026-12-15",
    readingMinutes: 4,
    cover: { alt: "Từ vựng chủ đề gia đình", kanji: "家", theme: "sakura" },
    body: [
      { type: "p", text: "Một điểm thú vị của tiếng Nhật là cách gọi thành viên gia đình thay đổi tùy theo bạn đang nói về gia đình mình (khiêm tốn) hay gia đình người khác (tôn trọng)." },
      { type: "h2", text: "Bảng từ vựng cơ bản" },
      {
        type: "table",
        head: ["Nghĩa", "Gia đình mình", "Gia đình người khác"],
        rows: [
          ["Bố", "父（ちち）", "お父さん（おとうさん）"],
          ["Mẹ", "母（はは）", "お母さん（おかあさん）"],
          ["Anh trai", "兄（あに）", "お兄さん（おにいさん）"],
          ["Chị gái", "姉（あね）", "お姉さん（おねえさん）"],
          ["Em trai", "弟（おとうと）", "弟さん（おとうとさん）"],
          ["Em gái", "妹（いもうと）", "妹さん（いもうとさん）"],
          ["Gia đình", "家族（かぞく）", "ご家族（ごかぞく）"],
        ],
      },
      { type: "h2", text: "Ví dụ" },
      { type: "example", jp: "私の父は会社員です。", reading: "わたしの ちちは かいしゃいんです。", vi: "Bố tôi là nhân viên công ty." },
      { type: "example", jp: "田中さんのお父さんはお元気ですか。", reading: "たなかさんの おとうさんは おげんきですか。", vi: "Bố của anh Tanaka có khỏe không?" },
      { type: "note", text: "Khi gọi trực tiếp bố mẹ mình trong nhà, người Nhật vẫn dùng お父さん, お母さん. Cách nói 父, 母 dùng khi kể về bố mẹ mình với người ngoài." },
    ],
  },
  {
    slug: "phan-biet-tro-tu-wa-va-ga",
    title: "Phân biệt trợ từ は (wa) và が (ga) cho người mới học",
    excerpt:
      "は và が là cặp trợ từ khiến nhiều bạn N5–N4 bối rối nhất. Bài viết tóm tắt các trường hợp cơ bản kèm ví dụ dễ nhớ.",
    category: "ngu-phap",
    publishedAt: "2026-12-10",
    readingMinutes: 5,
    cover: { alt: "Phân biệt trợ từ wa và ga", kanji: "は", theme: "matcha" },
    body: [
      { type: "p", text: "Ở trình độ sơ cấp, bạn có thể nhớ nguyên tắc chung: は đánh dấu chủ đề của câu (điều đang được nói tới), còn が nhấn mạnh chủ thể hoặc thông tin mới." },
      { type: "h2", text: "1. は – nêu chủ đề" },
      { type: "example", jp: "私は学生です。", reading: "わたしは がくせいです。", vi: "Tôi là học sinh." },
      { type: "h2", text: "2. が – trả lời cho từ để hỏi" },
      { type: "p", text: "Khi từ để hỏi (誰, 何, どれ...) đứng làm chủ ngữ, câu hỏi và câu trả lời đều dùng が." },
      { type: "example", jp: "誰が来ましたか。― 田中さんが来ました。", reading: "だれが きましたか。― たなかさんが きました。", vi: "Ai đã đến vậy? – Anh Tanaka đã đến." },
      { type: "h2", text: "3. が – với các từ chỉ cảm xúc, khả năng, sở hữu" },
      { type: "list", items: ["好きです／嫌いです (thích / ghét)", "上手です／下手です (giỏi / kém)", "分かります (hiểu)", "あります／います (có)"] },
      { type: "example", jp: "私は日本料理が好きです。", reading: "わたしは にほんりょうりが すきです。", vi: "Tôi thích món ăn Nhật." },
      { type: "h2", text: "4. は – so sánh, đối chiếu" },
      { type: "example", jp: "お酒は飲みませんが、お茶は飲みます。", reading: "おさけは のみませんが、おちゃは のみます。", vi: "Rượu thì tôi không uống, nhưng trà thì có." },
      { type: "note", text: "Mẹo: hãy học theo mẫu câu cụ thể thay vì cố nhớ lý thuyết. Trong lớp, Fumie sẽ giúp bạn luyện qua tình huống để dùng đúng một cách tự nhiên." },
    ],
  },
  {
    slug: "hoi-thoai-goi-mon-tai-nha-hang-nhat",
    title: "Hội thoại thực tế: Gọi món tại nhà hàng Nhật",
    excerpt:
      "Những câu nói ngắn gọn, tự nhiên bạn có thể dùng ngay từ lúc bước vào quán đến khi thanh toán.",
    category: "hoi-thoai",
    publishedAt: "2026-12-05",
    readingMinutes: 4,
    cover: { alt: "Hội thoại tại nhà hàng", kanji: "食", theme: "kin" },
    body: [
      { type: "h2", text: "Khi vào quán" },
      { type: "example", jp: "店員：いらっしゃいませ。何名様ですか。", vi: "Nhân viên: Xin mời quý khách. Quý khách đi mấy người ạ?" },
      { type: "example", jp: "客：二人です。", reading: "ふたりです。", vi: "Khách: Hai người ạ." },
      { type: "h2", text: "Khi gọi món" },
      { type: "example", jp: "すみません、注文お願いします。", reading: "すみません、ちゅうもん おねがいします。", vi: "Xin lỗi, cho tôi gọi món." },
      { type: "example", jp: "これを一つください。", reading: "これを ひとつ ください。", vi: "Cho tôi một phần món này." },
      { type: "example", jp: "おすすめは何ですか。", reading: "おすすめは なんですか。", vi: "Món nào được gợi ý vậy?" },
      { type: "h2", text: "Khi thanh toán" },
      { type: "example", jp: "お会計お願いします。", reading: "おかいけい おねがいします。", vi: "Cho tôi thanh toán." },
      { type: "example", jp: "ごちそうさまでした。", vi: "Cảm ơn vì bữa ăn (nói khi ra về)." },
      { type: "note", text: "ごちそうさまでした là câu nói lịch sự, thể hiện sự cảm ơn với quán. Người Nhật rất hay nói câu này khi rời đi." },
    ],
  },
  {
    slug: "kinh-nghiem-on-thi-jlpt-n5-n4",
    title: "Kinh nghiệm ôn thi JLPT N5, N4 hiệu quả",
    excerpt:
      "Hiểu cấu trúc đề, lên kế hoạch ôn tập theo tuần và luyện đề đúng cách — những điều nên làm trước kỳ thi.",
    category: "jlpt",
    publishedAt: "2026-11-28",
    readingMinutes: 5,
    cover: { alt: "Kinh nghiệm ôn thi JLPT", kanji: "試", theme: "sora" },
    body: [
      { type: "p", text: "Kỳ thi năng lực tiếng Nhật JLPT ở trình độ N5, N4 kiểm tra 3 phần: Kiến thức ngôn ngữ (chữ – từ vựng), Kiến thức ngôn ngữ (ngữ pháp) – Đọc hiểu, và Nghe hiểu." },
      { type: "h2", text: "1. Ôn chắc nền tảng trước khi luyện đề" },
      { type: "p", text: "Luyện đề khi chưa vững từ vựng và ngữ pháp dễ khiến bạn nản. Hãy đảm bảo đã nắm phần lớn kiến thức của trình độ trước khi chuyển sang giai đoạn luyện đề." },
      { type: "h2", text: "2. Lập kế hoạch theo tuần" },
      { type: "list", items: ["Mỗi ngày: ôn từ vựng – Kanji 15–20 phút", "Mỗi tuần: tổng kết các mẫu ngữ pháp đã học", "Nghe tiếng Nhật thường xuyên để quen tốc độ", "Giai đoạn cuối: làm đề tính giờ, phân tích lỗi sai"] },
      { type: "h2", text: "3. Đừng bỏ qua phần nghe" },
      { type: "p", text: "Phần nghe thường là phần khiến nhiều bạn mất điểm. Hãy luyện nghe hội thoại ngắn mỗi ngày và tập nắm ý chính thay vì cố hiểu từng từ." },
      { type: "note", text: "Lưu ý: Hãy kiểm tra lịch thi và hướng dẫn đăng ký trên trang thông tin chính thức của JLPT trước mỗi kỳ thi." },
    ],
  },
  {
    slug: "horenso-bao-cao-lien-lac-thao-luan",
    title: "Hōrensō (報連相): Quy tắc giao tiếp quan trọng ở công ty Nhật",
    excerpt:
      "Báo cáo – Liên lạc – Thảo luận là nguyên tắc làm việc mà hầu hết doanh nghiệp Nhật đều coi trọng. Kèm mẫu câu thường dùng.",
    category: "cong-viec",
    publishedAt: "2026-11-20",
    readingMinutes: 5,
    cover: { alt: "Quy tắc Horenso trong công ty Nhật", kanji: "報", theme: "matcha" },
    body: [
      { type: "p", text: "報連相 (ほうれんそう) là cách nói tắt của 報告 (báo cáo), 連絡 (liên lạc) và 相談 (thảo luận, xin ý kiến). Đây là thói quen giao tiếp giúp công việc trong nhóm diễn ra suôn sẻ." },
      { type: "h2", text: "報告 – Báo cáo" },
      { type: "example", jp: "部長、A社の件についてご報告があります。", reading: "ぶちょう、Aしゃの けんについて ごほうこくが あります。", vi: "Thưa trưởng phòng, tôi có việc cần báo cáo về công ty A." },
      { type: "h2", text: "連絡 – Liên lạc" },
      { type: "example", jp: "明日の会議は10時からに変更になりました。", reading: "あしたの かいぎは じゅうじからに へんこうに なりました。", vi: "Cuộc họp ngày mai đã đổi sang bắt đầu từ 10 giờ." },
      { type: "h2", text: "相談 – Thảo luận, xin ý kiến" },
      { type: "example", jp: "少しご相談したいことがあるのですが、今よろしいでしょうか。", reading: "すこし ごそうだんしたい ことが あるのですが、いま よろしいでしょうか。", vi: "Tôi có việc muốn xin ý kiến một chút, bây giờ anh/chị có tiện không ạ?" },
      { type: "note", text: "Báo cáo sớm, kể cả tin không tốt, được đánh giá cao hơn nhiều so với việc để vấn đề tự xử lý rồi báo sau." },
    ],
  },
  {
    slug: "itadakimasu-va-van-hoa-bua-an-nhat",
    title: "いただきます và những nét văn hóa trong bữa ăn của người Nhật",
    excerpt:
      "Vì sao người Nhật nói いただきます trước khi ăn? Cùng tìm hiểu một vài phép lịch sự nhỏ nhưng quan trọng.",
    category: "van-hoa",
    publishedAt: "2026-11-12",
    readingMinutes: 3,
    cover: { alt: "Văn hóa bữa ăn Nhật Bản", kanji: "和", theme: "sakura" },
    body: [
      { type: "p", text: "いただきます được nói trước bữa ăn để bày tỏ lòng biết ơn — với người nấu, với người đã làm ra thực phẩm và với chính thực phẩm. Sau bữa ăn, người Nhật nói ごちそうさまでした." },
      { type: "h2", text: "Một vài lưu ý khi dùng đũa" },
      { type: "list", items: ["Không cắm đũa thẳng đứng vào bát cơm", "Không chuyền thức ăn từ đũa sang đũa", "Đặt đũa lên gác đũa (箸置き) khi không dùng"] },
      { type: "note", text: "Học ngôn ngữ đi kèm văn hóa giúp bạn giao tiếp tự nhiên và tạo thiện cảm hơn với người Nhật." },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
