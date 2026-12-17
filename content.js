// 从这里开始布置你的生咖。每一项都有可直接试玩的示例。
// 改文字时保留引号、逗号和方括号。换照片可以直接用同名 JPG 覆盖 photos/ 里的插画。
// 如果上传 PNG 或 WebP，把下面对应的 src 改成实际文件名（含扩展名）。
window.CONTENT = {
  name: 'xf',                   // 寿星昵称，会出现在房间里的招牌和信封上
  cafe: '图图赞助',              // 生咖店名
  palette: 'hachiware',         // 房间配色：hachiware 蓝白小八，也可换 mintchoco、lavender、mintcore
  date: 'TODAY ONLY',           // 横幅上的日期或短句，例如 06.18

  bgm: {
    src: './audio/bossa-antigua.mp3',
    title: 'Bossa Antigua',
    artist: 'Kevin MacLeod',
    source: 'https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1700069',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    volume: 0.58,               // 0 为静音，1 为最大音量
  },

  photos: {
    hero:   { src: 'photos/hero.jpg',    hint: '窗前相框 · 竖图' },
    banner: { src: 'photos/banner.jpg',  hint: '左墙横幅中的照片 · 竖图' },
    hachi:  { src: 'assets/hachiware-reference.jpg', hint: '小八参考图 · 装饰横幅' },
    c1: { src: 'photos/card-01.jpg', hint: '特典小卡 01 · 竖图' },
    c2: { src: 'photos/card-02.jpg', hint: '特典小卡 02 · 竖图' },
    c3: { src: 'photos/card-03.jpg', hint: '特典小卡 03 · 竖图' },
    c4: { src: 'photos/card-04.jpg', hint: '特典小卡 04 · 竖图' },
    c5: { src: 'photos/card-05.jpg', hint: '特典小卡 05 · 竖图' },
    f1: { src: 'photos/film-01.jpg', hint: '回忆胶卷 01 · 横图' },
    f2: { src: 'photos/film-02.jpg', hint: '回忆胶卷 02 · 横图' },
    f3: { src: 'photos/film-03.jpg', hint: '回忆胶卷 03 · 横图' },
    f4: { src: 'photos/film-04.jpg', hint: '回忆胶卷 04 · 横图' },
    f5: { src: 'photos/film-05.jpg', hint: '回忆胶卷 05 · 横图' },
    f6: { src: 'photos/film-06.jpg', hint: '回忆胶卷 06 · 横图' },
  },

  wish: {
    line: '蜡烛点好了，许个愿吧。',
    after: '愿望收好啦。切蛋糕咯！',
  },
  angel: {
    title: '来，给今天的寿星拍一张。',
    caption: '生日这天，靠窗的位置',     // 洗出来的拍立得下方的小字
  },

  // photo 对应上面的照片编号，text 印在卡背。可用 \n 换行。
  cards: [
    { photo: 'c1', no: '01', text: '公主衣橱' },
    { photo: 'c2', no: '02', text: '纯白记忆' },
    { photo: 'c3', no: '03', text: '带刺玫瑰' },
    { photo: 'c4', no: '04', text: '天使诱惑' },
    { photo: 'c5', no: '05', text: 'SSR级魅魔' },
  ],

  // 每颗扭蛋刮开后会露出一张券。标题和描述宜短，手机上也能一眼读完。
  coupons: [
    { icon: '🍰', title: '加一块券', desc: '今天喜欢哪块蛋糕，就多切一块。' },
    { icon: '🍀', title: '好运券', desc: '愿你每次出门，都刚好赶上绿灯。' },
    { icon: '☕', title: '慢半拍券', desc: '找个没约人的下午，坐到咖啡喝完。' },
  ],

  // 一行是一格，按拉出顺序排。date 和 text 都可以留空；last 是卷尾的寄语。
  film: {
    frames: [
      { photo: 'f1', date: '', text: '最熟悉的陌生人' },
      { photo: 'f2', date: '', text: '在桔子的那几天…' },
      { photo: 'f3', date: '', text: '你陪我拍姐妹写真' },
      { photo: 'f4', date: '', text: '人生第一次蹦迪^^' },
      { photo: 'f5', date: '', text: '那个温暖的午后' },
      { photo: 'f6', date: '', text: '我们的第一个万圣节' },
    ],
    last: '下次见面，我们再拍一卷吧。',
  },

  // 每一条会贴成一张便签。想配声音，就把录音放进 audio/ 并填好 audio 路径。
  // guestbookSignature 是访客在本机新贴便签时使用的默认署名。
  guestbookSignature: '今天的寿星',
  guestbook: [
    { from: '靠窗那桌', text: '生日快乐！我来得早，把晒得到太阳的位置留给你了。', audio: '' },
    { from: '散步搭子', text: '新的一岁也一起出门晃晃吧。没想好去哪里，就从楼下往左走。', audio: '' },
    { from: '值班店员', text: '你的蛋糕到了。点几支蜡烛、切多大一块，今天你说了算。', audio: '' },
    { from: '晚班邮差', text: '这一封准时送到。信封里装着什么，得请寿星自己拆。', audio: '' },
  ],

  // body 里的一句话或一小段各占一行；from 是落款，date 可留空。
  letter: {
    to: '给今天的寿星，',
    body: [
      '想来想去，还是想跟你坐下来吃块蛋糕。就开了这间小店，靠窗的位置特地给你留着。',
      '很高兴能赶上你的这一个生日。下次见面，再补上一个结结实实的拥抱。',
    ],
    from: '爱你的图图',
    date: '',
  },
  finale: '生日快乐。走之前，把最后一块蛋糕也带上吧。',
};
