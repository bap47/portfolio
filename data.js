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
    { value: "1,7 triệu+", label: "lượt xem trên các kênh đã phụ trách" },
    { value: "1.900+", label: "nội dung đã sản xuất (bài, Reels, Story, video)" },
    { value: "5", label: "nền tảng: Facebook, Instagram, TikTok, LinkedIn, Website" }
  ],

  /* Mỗi công việc là 1 section riêng (giống SNDQ): Phần 1 nội dung thật, Phần 2 số liệu. */
  featured: [
    {
      id: "sndq",
      channels: [{net: "Instagram", label: "@sndq_app", url: "https://www.instagram.com/sndq_app/"}],
      name: "SNDQ",
      role: "Social Media (full-time)",
      period: "03/2026 – nay",
      tint: "#E9EEFB", ink: "#2346C9",
      context: "Nền tảng phần mềm quản lý tòa nhà cho khách hàng B2B tại Bỉ. Xây dựng và triển khai nội dung LinkedIn, Facebook và Instagram.",
      videos: [
        "https://www.instagram.com/reel/DeuNoFepr5c/",
        "https://www.instagram.com/reel/DW9QYjXDcK0/",
        "https://www.instagram.com/reel/DcJeLIpJHZu/",
        "https://www.instagram.com/reel/DYztY-VP8hd/",
        "https://www.instagram.com/reel/DV329E1Fa0n/",
        "https://www.instagram.com/reel/DdEo-uWJYJN/",
        "https://www.instagram.com/reel/DZxf3LGp2IA/",
        "https://www.instagram.com/reel/DWRlgXtJml2/",
        "https://www.instagram.com/reel/DVgxZJRDf0K/",
        "https://www.instagram.com/reel/De18AvYp8yZ/",
        "https://www.instagram.com/reel/DeUdnzbpGBJ/",
        "https://www.instagram.com/reel/Daf2KIqDPu6/"
      ],
      posts: [
        "https://www.instagram.com/p/DVWeH_bDd73/",
        "https://www.instagram.com/p/DbqklW8js6Y/",
        "https://www.instagram.com/p/DbJGP9SDzyi/",
        "https://www.instagram.com/p/DZITIzHgab6/"
      ],
      result: "Lượt xem Instagram tăng 146%, Facebook tăng 63% (100% organic); tỉ lệ tương tác LinkedIn tăng từ 11,1% lên 12,9%.",
      grid: ["https://www.instagram.com/p/DVWeH_bDd73/", "https://www.instagram.com/p/DbqklW8js6Y/", "https://www.instagram.com/p/DbJGP9SDzyi/", "https://www.instagram.com/p/DZITIzHgab6/", "https://www.instagram.com/p/DVl9BuimNtm/", "https://www.instagram.com/p/DWCKCzEGAE_/", "https://www.instagram.com/p/DYfGWuAj-tM/", "https://www.instagram.com/p/DZSmTlDHMhp/", "https://www.instagram.com/p/DXZoU0kAe6q/"],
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
      channels: [{net: "TikTok", label: "@truefituniform", url: "https://www.tiktok.com/@truefituniform"}, {net: "Instagram", label: "@truefituniform", url: "https://www.instagram.com/truefituniform/"}],
      name: "TrueFit Uniform",
      role: "Social Media · Freelance",
      period: "10/2025 – nay",
      tint: "#FFF1E8", ink: "#F26522",
      context: "Doanh nghiệp sản xuất đồng phục và quà tặng doanh nghiệp. Xây hệ thống kênh số từ đầu: Facebook, Instagram, TikTok, bộ nhận diện hình ảnh và website (tự phát triển, quản lý tên miền, triển khai qua GitHub).",
      videos: [
        "https://www.tiktok.com/@truefituniform/video/7688739680833047829",
        "https://www.tiktok.com/@truefituniform/video/7689066958939032853",
        "https://www.tiktok.com/@truefituniform/video/7703804113712205077",
        "https://www.tiktok.com/@truefituniform/video/7715054340431482164",
        "https://www.tiktok.com/@truefituniform/video/7693549156660432149",
        "https://www.tiktok.com/@truefituniform/video/7697261501542878485",
        "https://www.tiktok.com/@truefituniform/video/7690606065456893205",
        "https://www.tiktok.com/@truefituniform/video/7692070607768734997",
        "https://www.tiktok.com/@truefituniform/video/7702089139436440852",
        "https://www.tiktok.com/@truefituniform/video/7695287148844469525",
        "https://www.tiktok.com/@truefituniform/video/7710611729755131157",
        "https://www.tiktok.com/@truefituniform/video/7706162794214755604",
        "https://www.tiktok.com/@truefituniform/video/7708985267973180693",
        "https://www.tiktok.com/@truefituniform/video/7690906762962062613",
        "https://www.tiktok.com/@truefituniform/video/7691301687981591828",
        "https://www.tiktok.com/@truefituniform/video/7692747087129218325",
        "https://www.tiktok.com/@truefituniform/video/7720587023815429382",
        "https://www.tiktok.com/@truefituniform/video/7713210811086310677",
        "https://www.tiktok.com/@truefituniform/video/7689431893321829652",
        "https://www.tiktok.com/@truefituniform/video/7716883117637668116",
        "https://www.tiktok.com/@truefituniform/video/7694253300090227989",
        "https://www.tiktok.com/@truefituniform/video/7719488984895786260",
        "https://www.tiktok.com/@truefituniform/video/7722493182369418548",
        "https://www.tiktok.com/@truefituniform/video/7722901717699939590",
        "https://www.tiktok.com/@truefituniform/video/7689841609055145236",
        "https://www.tiktok.com/@truefituniform/video/7722897700919807252"
      ],
      posts: [
        "https://www.instagram.com/p/DcI_PAODSos/",
        "https://www.instagram.com/p/Da2nDIgCdKD/",
        "https://www.instagram.com/p/DgwgQSjkj5s/",
        "https://www.instagram.com/p/Df7IB-YFOWk/"
      ],
      result: "Xây kênh từ con số 0: 103.144 lượt xem Facebook, 28 đơn hàng cho 19 khách hàng doanh nghiệp như JBL, PGI, Techcombank.",
      grid: ["https://www.instagram.com/p/DgH5_CokkH2/", "https://www.instagram.com/p/Df7IB-YFOWk/", "https://www.instagram.com/p/DhFtCorEi5O/", "https://www.instagram.com/p/DgxGrr_EloQ/", "https://www.instagram.com/p/DgwgQSjkj5s/", "https://www.instagram.com/p/Da2nDIgCdKD/", "https://www.instagram.com/p/DcI_PAODSos/", "https://www.instagram.com/p/De6qnicFPi3/", "https://www.instagram.com/p/DegNQHHFOI7/"],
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
        { src: "assets/truefit-tt.jpg", label: "TikTok Studio" }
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
      channels: [{net: "Instagram", label: "@hotelmktwo", url: "https://www.instagram.com/hotelmktwo/"}],
      name: "MK Two Hotel",
      role: "Fanpage khách sạn · Freelance",
      period: "11/2024 – nay",
      tint: "#F4EEE3", ink: "#8A5A12",
      context: "Khách sạn. Quản lý fanpage và toàn bộ quy trình sản xuất nội dung: thiết kế, chụp ảnh, dựng video.",
      videos: [
        "https://www.instagram.com/reel/DTxdXnslGlV/",
        "https://www.instagram.com/reel/DTiEvrAj5OD/",
        "https://www.instagram.com/reel/DR7EpFFjw_d/",
        "https://www.instagram.com/reel/DSPjwWdj4Tk/",
        "https://www.instagram.com/reel/DKrZjNFSthe/",
        "https://www.instagram.com/reel/DResGMDkU7U/",
        "https://www.instagram.com/reel/DRR0BEJkRUA/",
        "https://www.instagram.com/reel/DOgFz7gj2I9/"
      ],
      posts: [
        "https://www.instagram.com/p/DIeBQatSlYX/",
        "https://www.instagram.com/p/DEhvzAlvbLa/",
        "https://www.instagram.com/p/DItZMd1S7k_/"
      ],
      result: "206.602 lượt xem Facebook (88% organic), 61.523 lượt xem Reels và 3.795 người theo dõi mới.",
      grid: ["https://www.instagram.com/p/DWjB2vwD4mt/", "https://www.instagram.com/p/DQy6lKwj1pc/", "https://www.instagram.com/p/DSAV5Fzj6lv/", "https://www.instagram.com/p/DSFR_VmAW6-/", "https://www.instagram.com/p/DSMbOrrEcCF/", "https://www.instagram.com/p/DIEEIcny_oI/", "https://www.instagram.com/p/DS7i9Ykj9dk/", "https://www.instagram.com/p/DZSONzBgAnc/", "https://www.instagram.com/p/DacFbiEsA56/"],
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
      channels: [{net: "TikTok", label: "@gridifydotio", url: "https://www.tiktok.com/@gridifydotio"}, {net: "Instagram", label: "@gridifydotio", url: "https://www.instagram.com/gridifydotio/"}],
      name: "Gridify",
      role: "Facebook · Instagram · TikTok",
      period: "12/2024 – 12/2025",
      tint: "#FDEDED", ink: "#E3262F",
      context: "Nền tảng tạo website không cần lập trình, hướng đến doanh nghiệp nhỏ. Xây dựng chiến lược nội dung cho Facebook, Instagram và TikTok.",
      videos: [
        "https://www.tiktok.com/@gridifydotio/video/7526173983251909895",
        "https://www.tiktok.com/@gridifydotio/video/7524325695728667912",
        "https://www.tiktok.com/@gridifydotio/video/7535722561192168712",
        "https://www.tiktok.com/@gridifydotio/video/7551834988371660048",
        "https://www.tiktok.com/@gridifydotio/video/7562029920013110548",
        "https://www.tiktok.com/@gridifydotio/video/7545363682629307668",
        "https://www.tiktok.com/@gridifydotio/video/7521406618219662599",
        "https://www.tiktok.com/@gridifydotio/video/7544538426679315733",
        "https://www.tiktok.com/@gridifydotio/video/7561374864334982420",
        "https://www.tiktok.com/@gridifydotio/video/7547565257040858389",
        "https://www.tiktok.com/@gridifydotio/video/7520241668272950536",
        "https://www.tiktok.com/@gridifydotio/video/7541270090185018642",
        "https://www.tiktok.com/@gridifydotio/video/7558418372849896724",
        "https://www.tiktok.com/@gridifydotio/video/7565858677454900500",
        "https://www.tiktok.com/@gridifydotio/video/7570290424884006165",
        "https://www.tiktok.com/@gridifydotio/video/7518330025934966034",
        "https://www.tiktok.com/@gridifydotio/video/7529176712941374738",
        "https://www.tiktok.com/@gridifydotio/video/7517674973259975944",
        "https://www.tiktok.com/@gridifydotio/video/7532459775276240146",
        "https://www.tiktok.com/@gridifydotio/video/7540676334800899345",
        "https://www.tiktok.com/@gridifydotio/video/7525460511475977479",
        "https://www.tiktok.com/@gridifydotio/video/7554396976498969876",
        "https://www.tiktok.com/@gridifydotio/video/7546613286662458645",
        "https://www.tiktok.com/@gridifydotio/video/7539914763950755092",
        "https://www.tiktok.com/@gridifydotio/video/7546379789611945236",
        "https://www.tiktok.com/@gridifydotio/video/7557581569481805077",
        "https://www.tiktok.com/@gridifydotio/video/7548804888893885714",
        "https://www.tiktok.com/@gridifydotio/video/7559205419877469461",
        "https://www.tiktok.com/@gridifydotio/video/7590023941964647701",
        "https://www.tiktok.com/@gridifydotio/video/7587413757060549909",
        "https://www.tiktok.com/@gridifydotio/video/7583297766965775636",
        "https://www.tiktok.com/@gridifydotio/video/7579303225485020437",
        "https://www.tiktok.com/@gridifydotio/video/7574786456540007701"
      ],
      posts: [
        "https://www.tiktok.com/@gridifydotio/photo/7564724144315600148",
        "https://www.instagram.com/p/DDuM83KB_4Y/",
        "https://www.instagram.com/p/DDmT6i-Jgcg/",
        "https://www.instagram.com/p/DD9xbHjyPt1/"
      ],
      result: "Lượng nội dung Facebook tăng gấp 2,1 lần; hơn 150.000 lượt xem Facebook + Instagram và 28.174 lượt xem TikTok.",
      grid: ["https://www.instagram.com/p/DDuM83KB_4Y/", "https://www.instagram.com/p/DDmT6i-Jgcg/", "https://www.instagram.com/p/DD9xbHjyPt1/", "https://www.instagram.com/p/DFFoPaVyzqE/", "https://www.instagram.com/p/DECyyqDyr9T/", "https://www.instagram.com/p/DDzPoj3ytJc/", "https://www.instagram.com/p/DFDOdZAS2AK/", "https://www.instagram.com/p/DE-eoXDyKAR/", "https://www.instagram.com/p/DE49DSSyMaC/"],
      square: true,
      caption: "",
      kpis: [
        { value: "123.314", label: "lượt xem Facebook", note: "145 nội dung" },
        { value: "×2,1", label: "lượng nội dung Facebook", note: "145 so với 69 kỳ trước" },
        { value: "30.065", label: "lượt xem Instagram", note: "bài 25.447 + story 4.618" },
        { value: "28.174", label: "lượt xem TikTok", note: "49 nội dung (36 video + 13 bài ảnh) · 1.140 lượt thích" }
      ],
      shots: [
        { src: "assets/gridify-fb.jpg", label: "Facebook · 01/12/2024 – 31/12/2025" },
        { src: "assets/gridify-tt.jpg", label: "TikTok Studio" }
      ],
      did: [
        "Xây chiến lược nội dung cho 3 nền tảng: Facebook, Instagram, TikTok",
        "Tăng gấp đôi lượng nội dung Facebook so với kỳ trước",
        "Làm cả video và bài ảnh (carousel) trên TikTok"
      ]
    },
    {
      id: "vmb",
      channels: [{net: "TikTok", label: "@vietnammarchingband", url: "https://www.tiktok.com/@vietnammarchingband"}],
      name: "Vietnam Marching Band",
      role: "TikTok · 2 series hướng dẫn kỹ thuật",
      period: "2022 – 02/2026",
      tint: "#FDECEC", ink: "#B42318",
      context: "Xây dựng 2 series Drumline và Color Guard trên TikTok; video cao nhất đạt 208,8K lượt xem.",
      media: [
        "https://www.tiktok.com/@vietnammarchingband/video/7350314463637097729",
        "https://www.tiktok.com/@vietnammarchingband/video/7344571352185179399",
        "https://www.tiktok.com/@vietnammarchingband/video/7523093722775473416",
        "https://www.tiktok.com/@vietnammarchingband/video/7519531557443390738",
        "https://www.tiktok.com/@vietnammarchingband/video/7518581993601273096",
        "https://www.tiktok.com/@vietnammarchingband/video/7523908626138909959",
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
        { src: "assets/vnmb-drum.jpg?v=2", label: "Series Drumline – Warm Up (14 video)" },
        { src: "assets/vnmb-colorguard2.jpg", label: "Series Color Guard – Basic Technique (7 video)" }
      ],
      did: [
        "Xây dựng series hướng dẫn kỹ thuật Drumline",
        "Xây dựng series hướng dẫn kỹ thuật Color Guard"
      ]
    },
    {
      id: "vmbteams",
      channels: [{net: "Facebook", label: "Phan Chu Trinh", url: "https://www.facebook.com/PhanChuTrinhKidsMarchingBand"}, {net: "Facebook", label: "Tô Vĩnh Diện", url: "https://www.facebook.com/profile.php?id=100079944211792"}, {net: "Facebook", label: "Hiệp Tân", url: "https://www.facebook.com/HiepTanKidsMarchingBand"}, {net: "Facebook", label: "Chánh Hưng", url: "https://www.facebook.com/chanhhungmarchingband"}],
      name: "Đội thành viên Vietnam Marching Band",
      role: "Thiết kế logo · Quản lý team social",
      period: "11/2023 – 11/2025",
      tint: "#EEF0FB", ink: "#3730A3",
      context: "Thiết kế logo nhận diện cho 4 đội Marching Band thành viên của Vietnam Marching Band, đồng thời quản lý các bạn phụ trách team làm social cho từng đội.",
      videos: [],
      result: "",
      cover: "assets/team-logos.jpg",
      caption: "",
      kpis: [
        { value: "4", label: "đội thành viên", note: "Phan Chu Trinh · Tô Vĩnh Diện · Hiệp Tân · Chánh Hưng" },
        { value: "4", label: "bộ logo nhận diện", note: "11/2023 – 11/2025" }
      ],
      shots: [
        { src: "assets/team-pct-logo.jpg", label: "Phan Chu Trinh Kids Marching Band · T11/2023" },
        { src: "assets/team-tvd-logo.jpg", label: "Tô Vĩnh Diện Kids Marching Band · T10/2024" },
        { src: "assets/team-hieptan-logo.jpg", label: "Hiệp Tân Kids Marching Band · T9/2025" },
        { src: "assets/team-ch-logo.jpg", label: "Chánh Hưng Marching Band · T11/2025" }
      ],
      did: [
        "Thiết kế logo nhận diện cho từng đội",
        "Quản lý các bạn phụ trách team làm social của các đội"
      ]
    },
    {
      id: "elite",
      channels: [{net: "TikTok", label: "@elite_nghethuattuso0", url: "https://www.tiktok.com/@elite_nghethuattuso0"}],
      name: "Elite Arts Vietnam",
      role: "TikTok Content Intern",
      period: "04/2025 – 06/2025",
      tint: "#E8F4F8", ink: "#0E6A85",
      context: "Trung tâm nghệ thuật. Xây kênh TikTok mới từ đầu trong thời gian kiến tập.",
      media: [
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7504993513071725842",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7493020326775868679",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7490929684885081362",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7491170591190371591",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7502007867709459720",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7491299235384560903",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7498225614906821896",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7500053088141643016",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7495751006307847442",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7494995638799699218",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7499823527835553031",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7497581245493153031",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7497869736169131271",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7493757675226926354",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7501552377821023495",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7496122144233966855",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7494143854417923336",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7494639125241285906",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7492039730649959687",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7493525555011243282",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7502395939710110984",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7497121805799279880",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7498605141969423624",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7495719137080020231",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7496492668286012679",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7498781487995669778",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7496865350886182151",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7501684880443542792",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7497243458390756615",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7501286009556978952",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7505319046942821650",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7504272462650051847",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7491917752949591303",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7499471657900215570",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7495376319795006738",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7491656608125226247",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7500584218846792978",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7503512426948709640#wide",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7503043319753198856",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7502779924265258248",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7491552105740750098",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7493156196094971144",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7492774102751644936",
        "https://www.tiktok.com/@elite_nghethuattuso0/video/7492400363576839432"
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
      id: "cothuytinhchau",
      channels: [{net: "Facebook", label: "Cờ Thuỷ Tinh Châu", url: "https://www.facebook.com/CoThuyTinhChau"}],
      name: "Cờ Thuỷ Tinh Châu",
      role: "Dựng clip TikTok · Freelance",
      period: "06/2025 – 08/2025",
      tint: "#F8ECEE", ink: "#8B1E2D",
      context: "Dựng clip ngắn cho Cờ Thuỷ Tinh Châu, chủ yếu từ footage có sẵn.",
      videos: [
        "https://www.facebook.com/reel/1794125388123380/",
        "https://www.facebook.com/reel/1279674980605360/",
        "https://www.facebook.com/reel/706388015473877/#wide"
      ],
      result: "",
      caption: "",
      kpis: [
        { value: "3", label: "clip tiêu biểu", note: "dựng từ footage có sẵn" },
        { value: "2 tháng", label: "cộng tác", note: "06/2025 – 08/2025" }
      ],
      shots: [],
      did: [
        "Nhận footage có sẵn, chọn cảnh và dựng thành clip ngắn"
      ]
    },
    {
      id: "vietnamesemb",
      channels: [{net: "Facebook", label: "Vietnamese Marching Band", url: "https://www.facebook.com/vietnamesemarchingband"}],
      name: "Vietnamese Marching Band",
      role: "Fanpage Facebook xây từ đầu",
      period: "03/2025 – 06/2025",
      tint: "#EAF6EE", ink: "#1E8E4E",
      context: "Xây dựng bộ nhận diện và fanpage từ con số 0 trong 4 tháng.",
      videos: [
        "https://www.facebook.com/reel/2078517035904259/#wide",
        "https://www.facebook.com/reel/1188495385611624/",
        "https://www.facebook.com/reel/1272644681532781/",
        "https://www.facebook.com/reel/1709818869889682/#wide",
        "https://www.facebook.com/reel/555626473837455/#wide",
        "https://www.facebook.com/reel/1179112960366255/",
        "https://www.facebook.com/reel/1594417461187302/#wide",
        "https://www.facebook.com/reel/1202325648040708/",
        "https://www.facebook.com/reel/1004107657831569/#wide",
        "https://www.facebook.com/reel/1615920389120290/",
        "https://www.facebook.com/reel/2682245818832022/",
        "https://www.facebook.com/reel/715576904463674/",
        "https://www.facebook.com/reel/1208635564266721/",
        "https://www.facebook.com/reel/1546622922672113/"
      ],
      result: "15.739 lượt xem (100% organic) và 196 người theo dõi mới sau 4 tháng.",
      grid: ["assets/vnmb-p1.jpg", "assets/vnmb-p2.jpg", "assets/vnmb-p3.jpg", "assets/vnmb-p4.jpg", "assets/vnmb-p5.jpg", "assets/vnmb-p6.jpg", "assets/vnmb-p7.jpg", "assets/vnmb-p8.jpg", "assets/vnmb-p9.jpg"],
      square: true,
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
      channels: [{net: "Instagram", label: "@yournal_hello", url: "https://www.instagram.com/yournal_hello/"}],
      name: "Yournal",
      role: "Facebook · Instagram",
      period: "10/2024 – 06/2025",
      tint: "#FFF1E6", ink: "#E8590C",
      context: "Ứng dụng viết nhật ký. Xây dựng fanpage từ đầu.",
      videos: [
        "https://www.instagram.com/reel/DCeM8MCyGie/",
        "https://www.instagram.com/reel/DCoiOs2y2XH/",
        "https://www.instagram.com/reel/DCCUYATy-tc/",
        "https://www.instagram.com/reel/DByfkIgS821/",
        "https://www.instagram.com/reel/DDhFopZyxAx/",
        "https://www.instagram.com/reel/DC9IJ1uylle/",
        "https://www.instagram.com/reel/DBqm3HHy1KT/",
        "https://www.instagram.com/reel/DDZYwvBS_or/",
        "https://www.instagram.com/reel/DFFoZe0SB1L/",
        "https://www.instagram.com/reel/DF-P4rsSVFZ/",
        "https://www.instagram.com/reel/DEXHi53S4GY/",
        "https://www.instagram.com/reel/DGQdaGbyC_O/",
        "https://www.instagram.com/reel/DF2sf30y81e/"
      ],
      posts: [
        "https://www.instagram.com/p/DB6Hk2UypoT/",
        "https://www.instagram.com/p/DDHb888ycbp/",
        "https://www.instagram.com/p/DDPDc5xSc9j/"
      ],
      result: "Hơn 21.000 lượt xem organic; lượng nội dung tăng gấp 10 lần.",
      grid: ["https://www.instagram.com/p/DB6Hk2UypoT/", "https://www.instagram.com/p/DDHb888ycbp/", "https://www.instagram.com/p/DDPDc5xSc9j/", "https://www.instagram.com/p/DB3s0B7STJP/", "https://www.instagram.com/p/DDuBOVpygCT/", "https://www.instagram.com/p/DC1a39ZSzy-/", "https://www.instagram.com/p/DCjfeBZSaiI/", "https://www.instagram.com/p/DCJp3WIyRSA/", "https://www.instagram.com/p/DBv6XnBShUF/"],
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
      channels: [{net: "TikTok", label: "@tohekechuyennuocnam", url: "https://www.tiktok.com/@tohekechuyennuocnam"}, {net: "Instagram", label: "@tohekechuyennuocnam", url: "https://www.instagram.com/tohekechuyennuocnam/"}],
      name: "ẨN. Performance & Exhibition",
      role: "Sự kiện văn hóa gây quỹ · Facebook, Instagram",
      period: "06/2024 – 09/2024",
      tint: "#F3EEFC", ink: "#6D28D9",
      context: "Sự kiện văn hóa gây quỹ. Viết đề xuất dự án và xây kênh từ đầu.",
      videos: [
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7384107201201310993",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7390645373980658945",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7389907063645801744",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7398864332378901776",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7392621951216340240",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7398543818657778961#wide",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7398540722493738261#wide",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7389064412855864593",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7390083691264937232",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7389636816879635729",
        "https://www.tiktok.com/@tohekechuyennuocnam/video/7383650535464832257"
      ],
      result: "Hơn 48.000 lượt xem Instagram, góp phần gây quỹ 115 triệu đồng với hơn 200 khách tham dự.",
      grid: ["https://www.instagram.com/p/C-VFFJZvgTE/", "https://www.instagram.com/p/C-P74qUP182/", "https://www.instagram.com/p/C-NVcgwPmQe/", "https://www.instagram.com/p/C9ljTsEPHnv/", "https://www.instagram.com/p/C9NAtwjzPT5/", "https://www.instagram.com/p/C9TikLTzAfL/", "https://www.instagram.com/p/C9Pwb-Kzwrj/", "https://www.instagram.com/p/C9KwWPPPf2P/", "https://www.instagram.com/p/C-Cl3WQvw8O/", "https://www.instagram.com/p/C-FuteJPYh1/"],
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
    },
    {
      id: "pinkhat",
      channels: [{net: "TikTok", label: "@bcnvietnam", url: "https://www.tiktok.com/@bcnvietnam"}, {net: "Facebook", label: "BCN Việt Nam", url: "https://www.facebook.com/bcnvietnam"}],
      name: "Pink Hat Day – Pink Run 2026",
      role: "Cộng tác viên nội dung · Ngày hội Nón Hồng",
      period: "10/2026 – 11/2026",
      tint: "#FDEEF4", ink: "#D6336C",
      context: "Ngày hội Nón Hồng – Pink Run 2026 của Mạng Lưới Ung Thư Vú Việt Nam (BCNV). Cộng tác viên nội dung: biên tập và cập nhật hoạt động sự kiện trên TikTok và Facebook.",
      videos: [
        "https://www.tiktok.com/@bcnvietnam/video/7703060402191518994",
        "https://www.tiktok.com/@bcnvietnam/video/7703462957493062930",
        "https://www.tiktok.com/@bcnvietnam/video/7702684685855608084",
        "https://www.tiktok.com/@bcnvietnam/video/7702961714811374868",
        "https://www.tiktok.com/@bcnvietnam/video/7702973217417301256",
        "https://www.tiktok.com/@bcnvietnam/video/7702661870536215814",
        "https://www.facebook.com/reel/1672981241198777/"
      ],
      result: "6 clip TikTok đạt hơn 15.000 lượt xem chỉ trong 3 ngày sự kiện (31/10 – 02/11/2026); clip cao nhất 4.078 lượt xem.",
      cover: "assets/pinkrun-team.jpg",
      caption: "",
      kpis: [
        { value: "15.287", label: "lượt xem TikTok", note: "6 clip · 31/10 – 02/11/2026" },
        { value: "4.078", label: "lượt xem clip cao nhất", note: "" },
        { value: "7", label: "clip đã biên tập", note: "6 TikTok + 1 reel Facebook" },
        { value: "3 ngày", label: "cập nhật liên tục", note: "trong suốt sự kiện" }
      ],
      shots: [],
      did: [
        "Nhận source hình và video, xử lý và biên tập thành nội dung đăng tải",
        "Ghi nhận, quay các hoạt động tại sự kiện, biên tập và cập nhật liên tục"
      ]
    },
    {
      id: "bosch",
      channels: [{net: "TikTok", label: "@boschvietnam", url: "https://www.tiktok.com/@boschvietnam"}],
      name: "Bosch × Chú Thỏ Da LAB",
      role: "Quay & dựng clip ngắn · Freelance",
      period: "10/2026",
      tint: "#EAF4FB", ink: "#007BC0",
      context: "Dự án clip ngắn cho Bosch Việt Nam, hợp tác cùng Chú Thỏ Da LAB. Quay và dựng 5 clip ngắn, đăng trên Facebook, Instagram, TikTok và Threads.",
      videos: [
        "https://www.tiktok.com/@boschvietnam/video/7712421830534925588",
        "https://www.tiktok.com/@boschvietnam/video/7711303087721303314",
        "https://www.tiktok.com/@boschvietnam/video/7711300331501604104",
        "https://www.tiktok.com/@boschvietnam/video/7709861296832908565",
        "https://www.tiktok.com/@boschvietnam/video/7710108589049810182"
      ],
      result: "5 clip đạt tổng hơn 1,45 triệu lượt xem trên TikTok Bosch Việt Nam; clip cao nhất 339.000 lượt xem.",
      cover: "assets/bosch-cover.jpg",
      caption: "",
      kpis: [
        { value: "1.451.100", label: "lượt xem TikTok", note: "5 clip · đăng 19/11 – 26/11/2026" },
        { value: "339.000", label: "lượt xem clip cao nhất", note: "clip máy khoan GSB 183-LI" },
        { value: "4.289", label: "lượt thích", note: "364 bình luận · 139 chia sẻ" },
        { value: "4", label: "nền tảng đăng tải", note: "Facebook · Instagram · TikTok · Threads" }
      ],
      shots: [],
      did: [
        "Quay toàn bộ cảnh quay cho 5 clip ngắn",
        "Dựng và hoàn thiện clip theo định dạng dọc cho mạng xã hội"
      ]
    },
    {
      id: "giftet",
      channels: [{net: "Facebook", label: "Giỏ Quà Tết", url: "https://www.facebook.com/quatetgiasinam2027"}],
      name: "Giỏ quà Tết",
      role: "Facebook · chiến dịch Tết 2026",
      period: "01/2026 – 02/2026",
      tint: "#FBEAEA", ink: "#C8102E",
      context: "Chiến dịch bán giỏ quà Tết, hướng đến khách sỉ và doanh nghiệp, kết hợp quảng cáo.",
      videos: [
        "https://www.facebook.com/reel/1208985184659617/",
        "https://www.facebook.com/reel/793030570472322/",
        "https://www.facebook.com/reel/1415788813258206/",
        "https://www.facebook.com/reel/1219895573586471/",
        "https://www.facebook.com/reel/1448333746879349/",
        "https://www.facebook.com/reel/1896273310983938/",
        "https://www.facebook.com/reel/2163386494397713/",
        "https://www.facebook.com/reel/916533400745797/"
      ],
      result: "36.444 lượt xem và 563 lượt nhấp link trong mùa Tết 2026.",
      grid: ["assets/giftet-a1.jpg", "assets/giftet-a2.jpg", "assets/giftet-a3.jpg", "assets/giftet-a4.jpg", "assets/giftet-a5.jpg", "assets/giftet-a6.jpg", "assets/giftet-a7.jpg", "assets/giftet-a8.jpg", "assets/giftet-a9.jpg"],
      square: true,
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
    }
  ],

  about: "Làm social media và viết content tiếng Việt cho nhiều lĩnh vực, từ B2B (phần mềm, đồng phục doanh nghiệp) tới khách sạn, nghệ thuật và giáo dục. Có thể tự làm trọn một kênh: lên kế hoạch, viết, thiết kế, chụp ảnh, dựng video và đọc số liệu để tối ưu.",
  skills: ["Chiến lược nội dung", "Copywriting tiếng Việt", "Content B2B", "Quản lý cộng đồng", "Thiết kế", "Chụp ảnh", "Dựng video", "Meta Business Suite", "Figma · Photoshop · Illustrator", "CapCut · Canva · Lightroom", "Làm việc với xưởng & đối tác", "GitHub"]
};
