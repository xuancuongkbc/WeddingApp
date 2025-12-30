
/**
 * WEDDING ASSET HUB - "THƯ MỤC" QUẢN LÝ TÀI NGUYÊN
 * Bạn chỉ cần thay link ảnh/nhạc tại đây.
 */

export const ASSETS = {
  // 1. NHẠC NỀN
  audio: "https://drive.google.com/uc?export=download&id=1EOhLJTe27xoCFU897nqJQu684CAqvj-O",
  audioReference: "https://soundcloud.com/l-xu-n-c-ng-124900007/thanh-xua-n-cu-a-chu-ng-ta-mv",
  songName: "Thanh Xuân Của Chúng Ta",

  // 2. ẢNH ĐẠI DIỆN CHÍNH (Hero Image)
  hero: "https://i.postimg.cc/sDp3nKr6/Generated_Image_December_29_2025_12_35AM.jpg",

  // 3. THƯ MỤC ẢNH CÂU CHUYỆN (Sử dụng ảnh thực tế từ danh sách bạn gửi)
  story: {
    chapter1: [
      "https://i.postimg.cc/NMYv4Tjs/IMG_0015.jpg",
      "https://i.postimg.cc/VNXcn4mw/IMG_0421.jpg",
    ],
    chapter2: [
      "https://i.postimg.cc/4yxkCgtK/z7382475898869_f87228ba90bff5ec1eac8421e875258a.jpg",
      "https://i.postimg.cc/j2S0Vbfm/z7382473345388_c1d20e7226b6637ee2e4835e8d186d70.jpg",
    ],
    chapter3: [
      "https://i.postimg.cc/LsjMLv2K/IMG_0168.jpg",
      "https://i.postimg.cc/cHZGmYLW/IMG_0159.jpg",
    ],
  },

  // 4. THƯ MỤC ALBUM (25 ảnh thực tế)
  album: [
    { url: "https://i.postimg.cc/ZYF0DT4J/DSC01391.jpg" },
    { url: "https://i.postimg.cc/59qjkxbb/DSC01441.jpg" },
    { url: "https://i.postimg.cc/h4bh3Scn/DSC01484.jpg" },
    { url: "https://i.postimg.cc/Kcr4sZxG/DSC01529.jpg" },
    { url: "https://i.postimg.cc/vHYTJpZH/DSC01545.jpg" },
    { url: "https://i.postimg.cc/7YHhFpZh/DSC01591.jpg" },
    { url: "https://i.postimg.cc/VLfvx3kd/DSC01603.jpg" },
    { url: "https://i.postimg.cc/Yqr05JC4/DSC01640.jpg" },
    { url: "https://i.postimg.cc/fTzyG6R7/DSC01695.jpg" },
    { url: "https://i.postimg.cc/PrSJT2CZ/DSC01704.jpg" },
    { url: "https://i.postimg.cc/zXxv80yk/DSC01790.jpg" },
    { url: "https://i.postimg.cc/Dyx0nBSQ/DSC01804.jpg" },
    { url: "https://i.postimg.cc/SNgRkDnd/DSC01984.jpg" },
    { url: "https://i.postimg.cc/vH0Tb342/DSC02083.jpg" },
    { url: "https://i.postimg.cc/y8WddcRf/DSC02096.jpg" },
    { url: "https://i.postimg.cc/FH1RR3Sw/DSC02098.jpg" },
    { url: "https://i.postimg.cc/qvgRRynH/DSC02118.jpg" },
    { url: "https://i.postimg.cc/kgD44K8m/DSC02208.jpg" },
    { url: "https://i.postimg.cc/T3SPW1qV/DSC02250.jpg" },
    { url: "https://i.postimg.cc/SKMxL4Dt/DSC02319.jpg" },
    { url: "https://i.postimg.cc/XvCYKWsS/DSC02349.jpg" },
    { url: "https://i.postimg.cc/YSWCN7bT/DSC02408.jpg" },
    { url: "https://i.postimg.cc/k5bgNCf1/DSC02532.jpg" },
    { url: "https://i.postimg.cc/bJfN3558/DSC02648.jpg" },
    { url: "https://i.postimg.cc/Pxnr27Rc/DSC02756_(1).jpg" }
  ]
};

export const WEDDING_DATA = {
  names: {
    groom: "Xuân Cường",
    bride: "Phức Phạm",
    shortGroom: "Cường",
    shortBride: "Phức",
  },
  event: {
    date: "2026-01-10",
    displayDate: "10 . 01 . 2026",
    time: "11:30",
    location: "Nhà Hàng Hiền Lương",
    address: "MPQX+PPV, Đường tỉnh 76, Thái Hòa, Ứng Hòa, Hà Nội",
    mapUrl: "https://maps.app.goo.gl/Y2CUWpP1N2cQLCdf6",
    rsvpDeadline: "01.01.2026",
  },
  media: {
    heroImage: ASSETS.hero,
    audioUrl: ASSETS.audio,
  },
  story: {
    title: "Chương Hạnh Phúc",
    intro: `Một đời này, ta sẽ có mấy lần mười năm!\n\n Vậy mà chúng tớ – từ hai kẻ từng ghét nhau, tưởng chừng hoàn toàn trái ngược về mọi mặt – lại có thể đồng hành cùng nhau. Có lẽ điểm chung duy nhất là cả hai đều sống chậm, nên những khác biệt kia vô tình lại hòa vào cùng một nhịp điệu.`,
    parts: [
      {
        title: "Khởi đầu của Định mệnh",
        description: `Chúng tớ gặp nhau khi cả hai mới đôi mươi, ánh mắt ban đầu còn đầy thù địch. Vậy mà chỉ nhờ một chuyến xe buýt, chúng tớ lại được kéo về bến yêu thương.`,
        images: ASSETS.story.chapter1
      },
      {
        title: "Vượt qua thử thách",
        description: `Mười năm – một hành trình của tuổi trẻ, của thanh xuân và nhiệt huyết, xen lẫn cả sự sốc nổi và thiếu thấu đáo, đã khiến chúng mình không ít lần bị thương. Có lúc tưởng chừng mỗi người một ngả, nhưng rồi hai tâm hồn vừa mạnh mẽ vừa mơ mộng lại chậm rãi đi cùng nhau, để rồi va vào nhau trên quãng đường dài. Trên hành trình ấy không có hoa thơm trái ngọt, chỉ có hương cỏ dại – nhẹ nhàng, giản đơn nhưng thênh thang và tươi mát, giống như tình cảm của chúng tớ vậy.`,
        images: ASSETS.story.chapter2
      },
      {
        title: "Lời hứa Trăm năm",
        description: `Cuộc đời nhiều méo mó, chúng mình hy vọng đi qua sóng gió, bấp bênh… rồi mọi thứ sẽ lại vuông tròn.`,
        images: ASSETS.story.chapter3
      }
    ]
  },
  timeline: [
    { time: '10:30', title: 'Đón khách', desc: 'Chào mừng quý khách đến dự tiệc', icon: 'camera' },
    { time: '11:00', title: 'Lễ Thành Hôn', desc: 'Nghi thức lễ cưới chính thức', icon: 'clock' },
    { time: '11:30', title: 'Khai tiệc', desc: 'Mời quý khách dùng bữa thân mật', icon: 'wine' },
    { time: '12:30', title: 'Chúc mừng', desc: 'Giao lưu và chụp ảnh kỷ niệm', icon: 'music' },
  ],
  album: ASSETS.album
};
