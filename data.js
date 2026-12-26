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

  /* Mỗi công việc là 1 section riêng (giống SNDQ): Phần 1 nội dung thật, Phần 2 số liệu. */
  featured: [
    {
      id: "sndq",
      name: "SNDQ",
      role: "Social Media (full-time)",
      period: "03/2026 – nay",
      tint: "#E9EEFB", ink: "#2346C9",
      context: "Nền tảng phần mềm quản lý tòa nhà cho khách hàng B2B tại Bỉ. Mình xây dựng và triển khai nội dung LinkedIn, Facebook và Instagram.",
      videos: [
        "https://www.instagram.com/reel/DeuNoFepr5c/",
        "https://www.instagram.com/reel/DW9QYjXDcK0/",
        "https://www.instagram.com/reel/DcJeLIpJHZu/"
      ],
      posts: [
        "https://www.instagram.com/p/DVWeH_bDd73/",
        "https://www.instagram.com/p/DbqklW8js6Y/",
        "https://www.instagram.com/p/DbJGP9SDzyi/",
        "https://www.instagram.com/p/DZITIzHgab6/"
      ],
      result: "Lượt xem Instagram tăng 146%, Facebook tăng 63% (100% organic); tỉ lệ tương tác LinkedIn tăng từ 11,1% lên 12,9%.",
      grid: ["https://www.instagram.com/p/DVWeH_bDd73/", "https://www.instagram.com/p/DbqklW8js6Y/", "https://www.instagram.com/p/DbJGP9SDzyi/", "https://www.instagram.com/p/DZITIzHgab6/", "https://www.instagram.com/p/DVl9BuimNtm/", "https://www.instagram.com/p/DWCKCzEGAE_/", "https://www.instagram.com/p/DeuNoFepr5c/", "https://www.instagram.com/p/DW9QYjXDcK0/", "https://www.instagram.com/p/DcJeLIpJHZu/"],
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
      videos: [
        "https://www.tiktok.com/@truefituniform/video/7688739680833047829",
        "https://www.tiktok.com/@truefituniform/video/7703804113712205077",
        "https://www.instagram.com/reel/Dd3kbENiMQh/",
        "https://www.instagram.com/reel/DfPQd0mznvM/"
      ],
      posts: [
        "https://www.instagram.com/p/DcI_PAODSos/",
        "https://www.instagram.com/p/Da2nDIgCdKD/",
        "https://www.instagram.com/p/DgwgQSjkj5s/",
        "https://www.instagram.com/p/Df7IB-YFOWk/"
      ],
      result: "Xây kênh từ con số 0: 103.144 lượt xem Facebook, 28 đơn hàng cho 19 khách hàng doanh nghiệp như JBL, PGI, Techcombank.",
      grid: ["https://www.instagram.com/p/DgH5_CokkH2/", "https://www.instagram.com/p/Dg9-qsQTYuZ/", "https://www.instagram.com/p/Df7IB-YFOWk/", "https://www.instagram.com/p/DhIR1vATG7s/", "https://www.instagram.com/p/DhFtCorEi5O/", "https://www.instagram.com/p/DgxGrr_EloQ/", "https://www.instagram.com/p/DgwgQSjkj5s/", "https://www.instagram.com/p/DgrzIPHz0OH/", "https://www.instagram.com/p/Da2nDIgCdKD/"],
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
    },
    {
      id: "mktwo",
      name: "MK Two Hotel",
      role: "Fanpage khách sạn · Freelance",
      period: "11/2024 – nay",
      tint: "#F4EEE3", ink: "#8A5A12",
      context: "Khách sạn. Mình quản lý fanpage và toàn bộ quy trình sản xuất nội dung: thiết kế, chụp ảnh, dựng video.",
      videos: [
        "https://www.instagram.com/reel/DDPEJ7SynFc/",
        "https://www.instagram.com/reel/DEzwR8-Pk4F/",
        "https://www.instagram.com/reel/DDhHHi5Pg-Z/",
        "https://www.instagram.com/reel/DcD31uKEsuq/"
      ],
      posts: [
        "https://www.instagram.com/p/DIeBQatSlYX/",
        "https://www.instagram.com/p/DEhvzAlvbLa/",
        "https://www.instagram.com/p/DItZMd1S7k_/"
      ],
      result: "206.602 lượt xem Facebook (88% organic), 61.523 lượt xem Reels và 3.795 người theo dõi mới.",
      grid: ["https://www.instagram.com/p/DIeBQatSlYX/", "https://www.instagram.com/p/DEhvzAlvbLa/", "https://www.instagram.com/p/DItZMd1S7k_/", "https://www.instagram.com/p/DDPEJ7SynFc/", "https://www.instagram.com/p/DEzwR8-Pk4F/", "https://www.instagram.com/p/DDhHHi5Pg-Z/", "https://www.instagram.com/p/DcD31uKEsuq/", "https://www.instagram.com/p/DDbyy2qyFVd/", "https://www.instagram.com/p/DGCvgXeP7AZ/"],
      caption: "",
      kpis: [
        { value: "206.602", label: "lượt xem Facebook", note: "88% organic" },
        { value: "61.523", label: "lượt xem Reels", note: "" },
        { value: "369", label: "nội dung", note: "bài, Reels, Story" },
        { value: "3.795", label: "lượt theo dõi mới", note: "" }
      ],
      shots: [
        { src: "assets/mktwo-fb.jpg", label: "Facebook · 01/11/2024 – 13/12/2026" },
        { src: "assets/mktwo-reels.jpg", label: "Reels" }
      ],
      did: [
        "Quản lý fanpage khách sạn",
        "Thiết kế hình ảnh, chụp ảnh và dựng video Reels",
        "Phụ trách toàn bộ quy trình sản xuất nội dung"
      ]
    },
    {
      id: "gridify",
      name: "Gridify (Synx Media)",
      role: "Facebook · Instagram · TikTok",
      period: "12/2024 – 12/2025",
      tint: "#E6F4EE", ink: "#127A52",
      context: "Nền tảng tạo website không cần lập trình, hướng đến doanh nghiệp nhỏ. Mình làm chiến lược nội dung cho Facebook, Instagram và TikTok.",
      videos: [
        "https://www.tiktok.com/@gridifydotio/video/7533678557235629320",
        "https://www.instagram.com/reel/DDrnsNxyqzs/",
        "https://www.instagram.com/reel/DDe6u9iJ8q6/",
        "https://www.instagram.com/reel/DMAe7ATp6H4/"
      ],
      posts: [
        "https://www.tiktok.com/@gridifydotio/photo/7564724144315600148",
        "https://www.instagram.com/p/DDuM83KB_4Y/",
        "https://www.instagram.com/p/DDmT6i-Jgcg/",
        "https://www.instagram.com/p/DD9xbHjyPt1/"
      ],
      result: "Lượng nội dung Facebook tăng gấp 2,1 lần; hơn 150.000 lượt xem Facebook + Instagram và 28.174 lượt xem TikTok.",
      grid: ["https://www.instagram.com/p/DDuM83KB_4Y/", "https://www.instagram.com/p/DDmT6i-Jgcg/", "https://www.instagram.com/p/DD9xbHjyPt1/", "https://www.instagram.com/p/DFFoPaVyzqE/", "https://www.instagram.com/p/DECyyqDyr9T/", "https://www.instagram.com/p/DDzPoj3ytJc/", "https://www.instagram.com/p/DDrnsNxyqzs/", "https://www.instagram.com/p/DDe6u9iJ8q6/", "https://www.instagram.com/p/DMAe7ATp6H4/"],
      caption: "",
      kpis: [
        { value: "123.314", label: "lượt xem Facebook", note: "145 nội dung" },
        { value: "×2,1", label: "lượng nội dung Facebook", note: "145 so với 69 kỳ trước" },
        { value: "30.065", label: "lượt xem Instagram", note: "bài 25.447 + story 4.618" },
        { value: "28.174", label: "lượt xem TikTok", note: "49 nội dung (36 video + 13 bài ảnh) · 1.140 lượt thích" }
      ],
      shots: [
        { src: "assets/gridify-fb.jpg", label: "Facebook · 01/12/2024 – 31/12/2025" },
        { src: "assets/gridify-tt.jpg", label: "TikTok Studio" },
        { src: "assets/gridify-ig.jpg", label: "Instagram · thông tin chi tiết bài" }
      ],
      did: [
        "Xây chiến lược nội dung cho 3 nền tảng: Facebook, Instagram, TikTok",
        "Tăng gấp đôi lượng nội dung Facebook so với kỳ trước",
        "Làm cả video và bài ảnh (carousel) trên TikTok"
      ]
    },
    {
      id: "giftet",
      name: "Giỏ quà Tết",
      role: "Facebook · chiến dịch Tết 2026",
      period: "01/2026 – 02/2026",
      tint: "#FCEFD9", ink: "#A15C00",
      context: "Chiến dịch bán giỏ quà Tết, hướng đến khách sỉ và doanh nghiệp, kết hợp quảng cáo.",
      media: [],
      result: "36.444 lượt xem và 563 lượt nhấp link trong mùa Tết 2026.",
      caption: "",
      kpis: [
        { value: "36.444", label: "lượt xem", note: "" },
        { value: "13.494", label: "người xem", note: "" },
        { value: "563", label: "lượt nhấp link", note: "" },
        { value: "21", label: "nội dung", note: "đăng trong mùa Tết 2026" }
      ],
      shots: [{ src: "assets/giftet-fb.jpg", label: "Facebook · 01/11/2025 – 31/03/2026" }],
      did: [
        "Viết nội dung bán hàng cho mùa Tết, hướng đến khách sỉ và doanh nghiệp",
        "Kết hợp nội dung với quảng cáo để kéo lượt nhấp link"
      ]
    },
    {
      id: "vmb",
      name: "Vietnam Marching Band",
      role: "TikTok · 2 series hướng dẫn kỹ thuật",
      period: "2022 – 02/2026",
      tint: "#FDECEC", ink: "#B42318",
      context: "Mình xây dựng 2 series Drumline và Color Guard trên TikTok; video cao nhất đạt 208,8K lượt xem.",
      media: [
        "https://www.tiktok.com/@vietnammarchingband/video/7321218399969824002",
        "https://www.tiktok.com/@vietnammarchingband/video/7527276674799504647"
      ],
      result: "Hơn 1 triệu lượt xem, 26.156 lượt thích; video cao nhất đạt 208,8K lượt xem.",
      caption: "",
      kpis: [
        { value: "1 triệu+", label: "lượt xem", note: "21 video" },
        { value: "26.156", label: "lượt thích", note: "" },
        { value: "208,8K", label: "lượt xem video cao nhất", note: "" },
        { value: "6.600+", label: "follower kênh", note: "" }
      ],
      shots: [
        { src: "assets/vnmb-tt.jpg", label: "Trang TikTok @vietnammarchingband" },
        { src: "assets/vnmb-drum.jpg", label: "Series Drumline – Warm Up (14 video)" }
      ],
      did: [
        "Xây dựng series hướng dẫn kỹ thuật Drumline",
        "Xây dựng series hướng dẫn kỹ thuật Color Guard"
      ]
    },
    {
      id: "elite",
      name: "Elite Arts Vietnam",
      role: "TikTok Content Intern",
      period: "04/2025 – 06/2025",
      tint: "#E8F4F8", ink: "#0E6A85",
      context: "Trung tâm nghệ thuật. Mình xây kênh TikTok mới từ đầu trong thời gian kiến tập.",
      media: [
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7493156196094971144",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7492400363576839432",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7492774102751644936"
      ],
      result: "35.825 lượt xem và 1.708 lượt thích từ 51 nội dung trong 6 tuần.",
      caption: "",
      kpis: [
        { value: "35.825", label: "lượt xem", note: "" },
        { value: "1.708", label: "lượt thích", note: "255 lượt chia sẻ" },
        { value: "51", label: "nội dung", note: "trong 6 tuần" },
        { value: "7", label: "video trên 1.000 view", note: "" }
      ],
      shots: [{ src: "assets/elite-tt.jpg", label: "Trang TikTok @elite_nghethuattuso0" }],
      did: [
        "Xây kênh TikTok mới từ đầu",
        "Sản xuất 51 nội dung trong 6 tuần"
      ]
    },
    {
      id: "vietnamesemb",
      name: "Vietnamese Marching Band",
      role: "Fanpage Facebook xây từ đầu",
      period: "03/2025 – 06/2025",
      tint: "#EEF0FB", ink: "#3B4CB8",
      context: "Mình xây dựng bộ nhận diện và fanpage từ con số 0 trong 4 tháng.",
      media: [],
      result: "15.739 lượt xem (100% organic) và 196 người theo dõi mới sau 4 tháng.",
      caption: "",
      kpis: [
        { value: "15.739", label: "lượt xem", note: "100% organic" },
        { value: "1.355", label: "tương tác", note: "" },
        { value: "196", label: "lượt theo dõi mới", note: "" },
        { value: "22", label: "nội dung", note: "15 Reels" }
      ],
      shots: [{ src: "assets/vmb-fb.jpg", label: "Facebook · 01/03 – 30/06/2025" }],
      did: [
        "Xây dựng bộ nhận diện hình ảnh",
        "Xây fanpage từ con số 0, chủ yếu bằng Reels"
      ]
    },
    {
      id: "yournal",
      name: "Yournal",
      role: "Facebook · Instagram",
      period: "10/2024 – 06/2025",
      tint: "#F1ECFA", ink: "#6941C6",
      context: "Ứng dụng viết nhật ký. Mình xây dựng fanpage từ đầu.",
      videos: [
        "https://www.instagram.com/reel/DCeM8MCyGie/",
        "https://www.instagram.com/reel/DCoiOs2y2XH/",
        "https://www.instagram.com/reel/DDZYwvBS_or/"
      ],
      posts: [
        "https://www.instagram.com/p/DB6Hk2UypoT/",
        "https://www.instagram.com/p/DDHb888ycbp/",
        "https://www.instagram.com/p/DDPDc5xSc9j/"
      ],
      result: "Hơn 21.000 lượt xem organic; lượng nội dung tăng gấp 10 lần.",
      grid: ["https://www.instagram.com/p/DB6Hk2UypoT/", "https://www.instagram.com/p/DDHb888ycbp/", "https://www.instagram.com/p/DDPDc5xSc9j/", "https://www.instagram.com/p/DB3s0B7STJP/", "https://www.instagram.com/p/DDuBOVpygCT/", "https://www.instagram.com/p/DC1a39ZSzy-/", "https://www.instagram.com/p/DCeM8MCyGie/", "https://www.instagram.com/p/DCoiOs2y2XH/", "https://www.instagram.com/p/DDZYwvBS_or/"],
      caption: "",
      kpis: [
        { value: "21.000+", label: "lượt xem organic", note: "FB 9.021 + IG 12.098" },
        { value: "1.080", label: "tương tác Facebook", note: "" },
        { value: "×10", label: "lượng nội dung", note: "" },
        { value: "74", label: "bài Instagram", note: "" }
      ],
      shots: [{ src: "assets/yournal-fb.jpg", label: "Facebook · 01/10/2024 – 30/06/2025" }],
      did: [
        "Xây dựng fanpage từ đầu cho ứng dụng",
        "Tăng lượng nội dung gấp 10 lần"
      ]
    },
    {
      id: "an",
      name: "ẨN. Performance & Exhibition",
      role: "Sự kiện văn hóa gây quỹ · Facebook, Instagram",
      period: "06/2024 – 09/2024",
      tint: "#F3F3F1", ink: "#3D3D3A",
      context: "Sự kiện văn hóa gây quỹ. Mình viết đề xuất dự án và xây kênh từ đầu.",
      media: [],
      result: "Hơn 48.000 lượt xem Instagram, góp phần gây quỹ 115 triệu đồng với hơn 200 khách tham dự.",
      caption: "",
      kpis: [
        { value: "48.000+", label: "lượt xem Instagram", note: "" },
        { value: "1.800+", label: "follower Facebook", note: "" },
        { value: "100+", label: "nội dung", note: "trong 2 tháng" },
        { value: "115 triệu", label: "đồng gây quỹ", note: "200+ khách tham dự" }
      ],
      shots: [],
      did: [
        "Viết đề xuất dự án",
        "Xây kênh Facebook, Instagram từ đầu",
        "Góp phần thu hút hơn 200 khách tham dự"
      ]
    }
  ],

  about: "Mình làm social media và viết content tiếng Việt, từ B2B (phần mềm, đồng phục doanh nghiệp) tới khách sạn, nghệ thuật và giáo dục. Mình thích tự tay làm trọn một kênh: lên kế hoạch, viết, thiết kế, chụp ảnh, dựng video, rồi đọc số liệu để làm tốt hơn.",
  skills: ["Chiến lược nội dung", "Copywriting tiếng Việt", "Content B2B", "Quản lý cộng đồng", "Thiết kế", "Chụp ảnh", "Dựng video", "Meta Business Suite", "Figma · Photoshop · Illustrator", "CapCut · Canva · Lightroom", "Làm việc với xưởng & đối tác", "GitHub"]
};
