/* =========================================================================
   NỘI DUNG PORTFOLIO — chỉ cần sửa file này.
   - media: dán link bài đăng thật (TikTok / Instagram / Facebook) hoặc
     đường dẫn file trong thư mục assets (ảnh .jpg/.png/.webp, video .mp4).
     Trang tự nhận ra nền tảng và nhúng trình phát tương ứng.
   - shots: ảnh chụp số liệu gốc (đã có sẵn trong assets/, lấy từ bản audit).
   - caption: câu caption hay nhất bạn viết (để trống "" thì tự ẩn).
   Số liệu lấy từ bản audit 12/2026 (Meta Business Suite, Instagram,
   LinkedIn, TikTok), đúng khoảng thời gian bạn làm.
   ========================================================================= */

window.PORTFOLIO = {
  name: "Bắp",
  fullName: "Ngô Thị Tuyết Nhung",
  email: "tuyetnhung472004@gmail.com",
  phone: "0789 808 218",
  website: "https://tuyetnhung.gridify.io",
  cv: "cv.pdf",                 // bỏ file CV vào cùng thư mục với tên cv.pdf
  social: "",                   // link Facebook / Zalo của bạn (để trống thì ẩn nút)
  lookingFor: "Đang tìm vị trí Social Media / Content",

  heroStats: [
    { value: "10", label: "thương hiệu & dự án đã phụ trách" },
    { value: "1,7 triệu+", label: "lượt xem trên các kênh mình làm" },
    { value: "1.900+", label: "nội dung đã sản xuất (bài, Reels, Story, video)" },
    { value: "5", label: "nền tảng: Facebook, Instagram, TikTok, LinkedIn, Website" }
  ],

  featured: [
    {
      id: "sndq",
      name: "SNDQ",
      role: "Social Media (full-time)",
      period: "03/2026 – nay",
      tint: "#E9EEFB", ink: "#2346C9",
      context: "Nền tảng phần mềm quản lý tòa nhà cho khách hàng B2B tại Bỉ. Mình xây dựng và triển khai nội dung LinkedIn, Facebook và Instagram.",
      media: [
        "https://www.instagram.com/reel/DV329E1Fa0n/",
        "https://www.instagram.com/reel/DcJeLIpJHZu/",
        "https://www.instagram.com/reel/DW9QYjXDcK0/"
      ],
      caption: "",
      kpis: [
        { value: "+146%", label: "lượt xem Instagram", note: "14.596 lượt xem, 100% organic" },
        { value: "+63%", label: "lượt xem Facebook", note: "4.115 lượt xem, 100% organic" },
        { value: "+151% / +65%", label: "tương tác IG / FB", note: "465 và 139 lượt tương tác" },
        { value: "11,1% → 12,9%", label: "tỉ lệ tương tác LinkedIn", note: "5.757 lượt hiển thị · 546 lượt nhấp" }
      ],
      shots: [
        { src: "assets/sndq-ig.jpg", label: "Instagram · 01/03 – 13/12/2026" },
        { src: "assets/sndq-fb.jpg", label: "Facebook · 01/03 – 13/12/2026" },
        { src: "assets/sndq-li.jpg", label: "LinkedIn · 01/03 – 12/12/2026" }
      ],
      did: [
        "Lên kế hoạch & viết content hằng tuần cho LinkedIn, Facebook, Instagram",
        "Viết nội dung giới thiệu sản phẩm cho khách hàng B2B tại Bỉ",
        "Theo dõi số liệu, tối ưu định dạng bài để tăng tương tác"
      ]
    },
    {
      id: "truefit",
      name: "TrueFit Uniform",
      role: "Social Media · Freelance",
      period: "10/2025 – nay",
      tint: "#FBEDE7", ink: "#C2410C",
      context: "Doanh nghiệp sản xuất đồng phục và quà tặng doanh nghiệp. Mình xây hệ thống kênh số từ đầu: Facebook, Instagram, TikTok, bộ nhận diện hình ảnh và website (tự phát triển, quản lý tên miền, triển khai qua GitHub).",
      media: [
        "https://www.tiktok.com/@truefituniform/video/7688739680833047829",
        "https://www.tiktok.com/@truefituniform/video/7703804113712205077",
        "https://www.instagram.com/reel/Dd3kbENiMQh/",
        "https://www.instagram.com/p/Da2nDIgCdKD/"
      ],
      caption: "",
      kpis: [
        { value: "103.144", label: "lượt xem Facebook", note: "tiếp cận 62.228 người" },
        { value: "28.000+", label: "lượt xem organic FB + IG", note: "FB 20.101 + IG ~8.100" },
        { value: "~10.000", label: "lượt xem TikTok", note: "24 nội dung trong 3 tháng đầu" },
        { value: "159", label: "nội dung Facebook", note: "+ 240 nội dung Instagram" },
        { value: "841", label: "lượt nhấp link FB + IG", note: "về website / kênh bán hàng" },
        { value: "28 đơn", label: "cho 19 khách hàng doanh nghiệp", note: "JBL, PGI, Techcombank, F88… · 35.000+ sản phẩm" }
      ],
      shots: [
        { src: "assets/truefit-fb.jpg", label: "Facebook · 06/10/2025 – 13/12/2026" },
        { src: "assets/truefit-tt.jpg", label: "TikTok Studio" },
        { src: "assets/truefit-ig.jpg", label: "Instagram · bài TrueFit x PGI" }
      ],
      did: [
        "Viết content tiếng Việt cho khách hàng doanh nghiệp",
        "Tìm nhà cung cấp, làm việc với xưởng và đối tác khi sản xuất",
        "Đi xưởng lấy hàng về chụp ảnh, quay video sản phẩm; kiểm soát chất lượng (QC)",
        "Tự làm website, quản lý tên miền và triển khai qua GitHub"
      ]
    }
  ],

  others: [
    {
      name: "Vietnam Marching Band", type: "TikTok · 2 series hướng dẫn kỹ thuật", period: "2022 – 02/2026",
      tint: "#FDECEC", ink: "#B42318",
      stats: [["1 triệu+", "lượt xem"], ["26.156", "lượt thích"], ["21", "video"], ["6.600+", "follower kênh"]],
      line: "Xây dựng 2 series Drumline và Color Guard trên TikTok; video cao nhất 208,8K lượt xem.",
      media: [
        "https://www.tiktok.com/@vietnammarchingband/video/7321218399969824002",
        "https://www.tiktok.com/@vietnammarchingband/video/7370564839686688001",
        "https://www.tiktok.com/@vietnammarchingband/video/7527276674799504647"
      ],
      shots: [{ src: "assets/vnmb-tt.jpg", label: "Trang TikTok @vietnammarchingband" }, { src: "assets/vnmb-drum.jpg", label: "Series Drumline – Warm Up (14 video)" }]
    },
    {
      name: "MK Two Hotel", type: "Fanpage khách sạn · Facebook", period: "11/2024 – nay",
      tint: "#F4EEE3", ink: "#8A5A12",
      stats: [["206.602", "lượt xem (88% organic)"], ["61.523", "lượt xem Reels"], ["369", "nội dung"], ["3.795", "lượt theo dõi mới"]],
      line: "Quản lý fanpage và toàn bộ quy trình sản xuất nội dung: thiết kế, chụp ảnh, dựng video.",
      media: [
        "https://www.instagram.com/reel/DcD31uKEsuq/",
        "https://www.instagram.com/reel/Dcn_0OfvTA-/"
      ],
      shots: [{ src: "assets/mktwo-fb.jpg", label: "Facebook · 01/11/2024 – 13/12/2026" }, { src: "assets/mktwo-reels.jpg", label: "Reels" }]
    },
    {
      name: "Gridify (Synx Media)", type: "Facebook · Instagram · TikTok", period: "12/2024 – 12/2025",
      tint: "#E6F4EE", ink: "#127A52",
      stats: [["150.000+", "lượt xem FB + IG"], ["×2,1", "nội dung Facebook"], ["28.174", "lượt xem TikTok"], ["49", "nội dung TikTok"]],
      line: "Chiến lược nội dung cho nền tảng tạo website không cần lập trình, hướng đến doanh nghiệp nhỏ.",
      media: [
        "https://www.tiktok.com/@gridifydotio/photo/7564724144315600148",
        "https://www.tiktok.com/@gridifydotio/video/7533678557235629320",
        "https://www.instagram.com/reel/DMAe7ATp6H4/"
      ],
      shots: [{ src: "assets/gridify-fb.jpg", label: "Facebook · 01/12/2024 – 31/12/2025" }, { src: "assets/gridify-tt.jpg", label: "TikTok Studio" }, { src: "assets/gridify-ig.jpg", label: "Instagram · thông tin chi tiết bài" }]
    },
    {
      name: "Elite Arts Vietnam", type: "TikTok Content Intern", period: "04/2025 – 06/2025",
      tint: "#E8F4F8", ink: "#0E6A85",
      stats: [["35.825", "lượt xem"], ["1.708", "lượt thích"], ["51", "nội dung / 6 tuần"], ["7", "video trên 1.000 view"]],
      line: "Xây kênh TikTok mới từ đầu cho trung tâm nghệ thuật.",
      media: [
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7493156196094971144",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7492400363576839432",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7492774102751644936"
      ],
      shots: [{ src: "assets/elite-tt.jpg", label: "Trang TikTok @elite_nghethuattuso0" }]
    },
    {
      name: "Giỏ quà Tết", type: "Facebook · chiến dịch Tết 2026", period: "01/2026 – 02/2026",
      tint: "#FCEFD9", ink: "#A15C00",
      stats: [["36.444", "lượt xem"], ["13.494", "người xem"], ["563", "lượt nhấp link"], ["21", "nội dung"]],
      line: "Nội dung cho chiến dịch bán giỏ quà Tết, hướng đến khách sỉ và doanh nghiệp, kết hợp quảng cáo.",
      media: [],
      shots: [{ src: "assets/giftet-fb.jpg", label: "Facebook · 01/11/2025 – 31/03/2026" }]
    },
    {
      name: "Vietnamese Marching Band", type: "Fanpage Facebook xây từ đầu", period: "03/2025 – 06/2025",
      tint: "#EEF0FB", ink: "#3B4CB8",
      stats: [["15.739", "lượt xem (100% organic)"], ["1.355", "tương tác"], ["196", "lượt theo dõi mới"], ["22", "nội dung (15 Reels)"]],
      line: "Xây dựng bộ nhận diện và fanpage từ con số 0 trong 4 tháng.",
      media: [],
      shots: [{ src: "assets/vmb-fb.jpg", label: "Facebook · 01/03 – 30/06/2025" }]
    },
    {
      name: "Yournal", type: "Facebook · Instagram", period: "10/2024 – 06/2025",
      tint: "#F1ECFA", ink: "#6941C6",
      stats: [["21.000+", "lượt xem organic"], ["1.080", "tương tác Facebook"], ["×10", "lượng nội dung"], ["74", "bài Instagram"]],
      line: "Xây dựng fanpage từ đầu cho ứng dụng viết nhật ký.",
      media: [
        "https://www.instagram.com/reel/DCoiOs2y2XH/",
        "https://www.instagram.com/reel/DDZYwvBS_or/"
      ],
      shots: [{ src: "assets/yournal-fb.jpg", label: "Facebook · 01/10/2024 – 30/06/2025" }]
    },
    {
      name: "ẨN. Performance & Exhibition", type: "Sự kiện văn hóa gây quỹ · Facebook, Instagram", period: "06/2024 – 09/2024",
      tint: "#F3F3F1", ink: "#3D3D3A",
      stats: [["48.000+", "lượt xem Instagram"], ["1.800+", "follower Facebook"], ["100+", "nội dung / 2 tháng"], ["115 triệu", "đồng gây quỹ"]],
      line: "Viết đề xuất dự án, xây kênh từ đầu; góp phần thu hút hơn 200 khách tham dự.",
      media: [],
      shots: []
    }
  ],

  about: "Mình làm social media và viết content tiếng Việt, từ B2B (phần mềm, đồng phục doanh nghiệp) tới khách sạn, nghệ thuật và giáo dục. Mình thích tự tay làm trọn một kênh: lên kế hoạch, viết, thiết kế, chụp ảnh, dựng video, rồi đọc số liệu để làm tốt hơn.",
  skills: ["Chiến lược nội dung", "Copywriting tiếng Việt", "Content B2B", "Quản lý cộng đồng", "Thiết kế", "Chụp ảnh", "Dựng video", "Meta Business Suite", "Figma · Photoshop · Illustrator", "CapCut · Canva · Lightroom", "Làm việc với xưởng & đối tác", "GitHub"]
};
