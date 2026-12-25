/* ==========================================================================
   IF Creative — V6 Micro-Decode Hero + 24-Work Simplified Museum Waterfall + Apple Spotlight
   ========================================================================== */
(() => {
  'use strict';

  // Hero DOM
  const heroView = document.getElementById('heroView');
  const frescoMotionBg = document.getElementById('frescoMotionBg');
  const frescoBgVideo = document.getElementById('frescoBgVideo');
  const stageCard = document.getElementById('stageCard');
  const heroStage = document.getElementById('heroStage');
  const decodeCanvas = document.getElementById('decodeCanvas');
  const fxCanvas = document.getElementById('fxCanvas');
  const handLeftEl = document.getElementById('handLeft');
  const handRightEl = document.getElementById('handRight');
  const anchorLeftEl = document.getElementById('anchorLeft');
  const anchorRightEl = document.getElementById('anchorRight');
  const btnStart = document.getElementById('btnStart');
  const orbEls = [
    document.getElementById('orb0'),
    document.getElementById('orb1'),
    document.getElementById('orb2'),
    document.getElementById('orb3')
  ];

  // Portal & Gallery DOM
  const portalVeil = document.getElementById('portalVeil');
  const galleryView = document.getElementById('galleryView');
  const galleryScroll = document.getElementById('galleryScroll');
  const velvetLeftEl = document.getElementById('velvetLeft');
  const velvetRightEl = document.getElementById('velvetRight');
  const curtainLeftCanvas = document.getElementById('curtainLeftCanvas');
  const curtainRightCanvas = document.getElementById('curtainRightCanvas');
  const crowdCanvas = document.getElementById('crowdCanvas');
  const galleryDomeBanner = document.getElementById('galleryDomeBanner');
  const domeSkyCanvas = document.getElementById('domeSkyCanvas');
  const domeArchImg = document.getElementById('domeArchImg');
  const domeLightCanvas = document.getElementById('domeLightCanvas');
  const salonWall = document.getElementById('salonWall');
  const btnBackHero = document.getElementById('btnBackHero');

  // Click Close-Up Spotlight & Apple Editorial Panel DOM
  const hoverSpotlight = document.getElementById('hoverSpotlight');
  const spBackdrop = document.getElementById('spBackdrop');
  const spStage = document.getElementById('spStage');
  const spFrameBox = document.getElementById('spFrameBox');
  const spArtAperture = document.getElementById('spArtAperture');
  const spImage = document.getElementById('spImage');
  const spFrameOverlay = document.getElementById('spFrameOverlay');
  const spEyebrow = document.getElementById('spEyebrow');
  const spTitle = document.getElementById('spTitle');
  const spSubtitle = document.getElementById('spSubtitle');
  const spDesc = document.getElementById('spDesc');
  const spDate = document.getElementById('spDate');
  const spCategory = document.getElementById('spCategory');
  const spCraft = document.getElementById('spCraft');
  const spTags = document.getElementById('spTags');
  const spHint = document.getElementById('spHint');
  const spEditBtn = document.getElementById('spEditBtn');
  const spClose = document.getElementById('spClose');
  const spPrev = document.getElementById('spPrev');
  const spNext = document.getElementById('spNext');
  const galleryCountLabel = document.getElementById('galleryCountLabel');
  const gallerySearchInput = document.getElementById('gallerySearchInput');
  const gallerySearchClear = document.getElementById('gallerySearchClear');
  const galleryEmptyState = document.getElementById('galleryEmptyState');
  const galleryEmptyText = document.getElementById('galleryEmptyText');
  const galleryEmptyReset = document.getElementById('galleryEmptyReset');

  // Blank Frame Editor & Cover Uploader Modal DOM
  const editorModal = document.getElementById('editorModal');
  const edBackdrop = document.getElementById('edBackdrop');
  const edEyebrow = document.getElementById('edEyebrow');
  const edHeading = document.getElementById('edHeading');
  const edClose = document.getElementById('edClose');
  const edForm = document.getElementById('edForm');
  const edDropzone = document.getElementById('edDropzone');
  const edPreviewFrame = document.getElementById('edPreviewFrame');
  const edPreviewAperture = document.getElementById('edPreviewAperture');
  const edPreviewImg = document.getElementById('edPreviewImg');
  const edPreviewEmpty = document.getElementById('edPreviewEmpty');
  const edPreviewOverlay = document.getElementById('edPreviewOverlay');
  const edFileInput = document.getElementById('edFileInput');
  const edPickBtn = document.getElementById('edPickBtn');
  const edClearCoverBtn = document.getElementById('edClearCoverBtn');
  const edCoverUrl = document.getElementById('edCoverUrl');
  const edTitle = document.getElementById('edTitle');
  const edSubtitle = document.getElementById('edSubtitle');
  const edDate = document.getElementById('edDate');
  const edCategory = document.getElementById('edCategory');
  const edFrameKey = document.getElementById('edFrameKey');
  const edDesc = document.getElementById('edDesc');
  const edTags = document.getElementById('edTags');
  const edResetSlotBtn = document.getElementById('edResetSlotBtn');
  const edCancelBtn = document.getElementById('edCancelBtn');
  const galleryToast = document.getElementById('galleryToast');

  const ORB_SPECS = [
    { id: 0, arcX: 0.398, arcY: 0.256, sizeRatio: 0.054, minPx: 42, maxPx: 80,  phase: 0.0, amp: 4.5 },
    { id: 1, arcX: 0.464, arcY: 0.178, sizeRatio: 0.069, minPx: 52, maxPx: 102, phase: 1.5, amp: 5.2 },
    { id: 2, arcX: 0.556, arcY: 0.172, sizeRatio: 0.089, minPx: 68, maxPx: 132, phase: 2.8, amp: 5.8 },
    { id: 3, arcX: 0.622, arcY: 0.256, sizeRatio: 0.063, minPx: 48, maxPx: 94,  phase: 4.2, amp: 4.5 }
  ];

  // =========================================================================
  // 12 CRISP SIMPLIFIED MUSEUM FRAMES (Zero JPEG blur, 45-deg mitered joinery)
  // =========================================================================
  const FRAMES = {
    brassLand:      { src: './assets/frames/simp-brass-land.png',       w: 1080, h: 810,  l: 8.70,  r: 8.70,  t: 11.60, b: 11.60, craft: '拉丝古董金框' },
    walnutWide:     { src: './assets/frames/simp-walnut-wide.png',      w: 1120, h: 700,  l: 4.64,  r: 4.64,  t: 7.43,  b: 7.43,  craft: '胡桃木金线框' },
    oakMatSq:       { src: './assets/frames/simp-oak-mat-sq.png',       w: 960,  h: 960,  l: 11.25, r: 11.25, t: 11.25, b: 11.25, craft: '白橡木卡纸框' },
    obsidianMat:    { src: './assets/frames/simp-obsidian-mat-port.png',w: 900,  h: 1125, l: 11.33, r: 11.33, t: 9.07,  b: 9.07,  craft: '黑曜石卡纸框' },
    flutedGold:     { src: './assets/frames/simp-fluted-gold-port.png', w: 900,  h: 1125, l: 6.67,  r: 6.67,  t: 5.33,  b: 5.33,  craft: '香槟金细槽框' },
    beadedBrass:    { src: './assets/frames/simp-beaded-brass-tall.png',w: 840,  h: 1260, l: 6.43,  r: 6.43,  t: 4.29,  b: 4.29,  craft: '简约珠边金框' },
    ivoryCove:      { src: './assets/frames/simp-ivory-cove-port.png',  w: 900,  h: 1125, l: 6.22,  r: 6.22,  t: 4.98,  b: 4.98,  craft: '象牙凹槽金线' },
    bronzeStepSq:   { src: './assets/frames/simp-bronze-step-sq.png',   w: 960,  h: 960,  l: 5.63,  r: 5.63,  t: 5.63,  b: 5.63,  craft: '烟熏古铜梯框' },
    blackGoldTall:  { src: './assets/frames/simp-black-gold-tall.png',  w: 840,  h: 1260, l: 12.14, r: 12.14, t: 8.10,  b: 8.10,  craft: '黑金双层卡纸' },
    oakSlimLand:    { src: './assets/frames/simp-oak-slim-land.png',    w: 1080, h: 810,  l: 3.89,  r: 3.89,  t: 5.19,  b: 5.19,  craft: '原木极简细框' },
    champagneMat:   { src: './assets/frames/simp-champagne-mat-tall.png',w: 840, h: 1260, l: 11.19, r: 11.19, t: 7.46,  b: 7.46,  craft: '缎面香槟卡纸' },
    heritageGold:   { src: './assets/frames/simp-heritage-gold-port.png',w: 640, h: 741,  l: 18.50, r: 18.80, t: 15.20, b: 16.00, craft: '精修典藏金框' }
  };

  // =========================================================================
  // 24 CURATED EXHIBITS FROM BINSPACE IMAGE ARCHIVE (4-Column Waterfall)
  // =========================================================================
  const EXHIBITS = [
    // --- COL 0 (Outer Left — 6 works, starts below upper left velvet arch) ---
    {
      id: 0, col: 0, order: 2, frameKey: 'brassLand', sizeClass: '',
      title: '极地重型越野概念', subtitle: 'Polar Expedition Rig',
      date: '2026 年 11 月', category: '工业概念视觉',
      cover: './assets/gallery/bin-03.jpg',
      tags: ['工业设计', '概念载具', '硬核科幻'],
      desc: '蓝白高识别度涂装与全地形重型底盘在极地雪原中建立强烈体量对比，通过冷冽大气透视强化未来科考载具的工程真实感。'
    },
    {
      id: 1, col: 0, order: 5, frameKey: 'blackGoldTall', sizeClass: '',
      title: 'Nike 暗调运动墨镜大片', subtitle: 'Shadow Pace · Editorial',
      date: '2026 年 09 月', category: '品牌人物摄影',
      cover: './assets/gallery/bin-07.jpg',
      tags: ['Nike', '人物摄影', '暗调光影'],
      desc: '以高反差单侧硬光雕琢面部轮廓与流线运动镜片反光，将克制沉静的专注气息浓缩进极简肖像构图。'
    },
    {
      id: 2, col: 0, order: 8, frameKey: 'bronzeStepSq', sizeClass: 'is-compact',
      title: '银灰复古宽体概念跑车', subtitle: 'Silver GT Prototype',
      date: '2026 年 07 月', category: '3D 载具视觉',
      cover: './assets/gallery/bin-05.jpg',
      tags: ['汽车设计', '3D 渲染', '极简工业'],
      desc: '融合七十年代宽体赛车比例与当代拉丝液态银漆面，在纯白棚拍无影环境中纯粹呈现机械曲面张力。'
    },
    {
      id: 3, col: 0, order: 11, frameKey: 'ivoryCove', sizeClass: '',
      title: '白色护目镜机能风肖像', subtitle: 'Alpine Technical Study',
      date: '2026 年 04 月', category: '机能时尚摄影',
      cover: './assets/gallery/bin-10.jpg',
      tags: ['机能风', '高寒装备', '极简黑白'],
      desc: '哑光黑冲锋廓形与纯白针织面罩形成鲜明结构层次，以低温自然光定格先锋机能服饰的雕塑质感。'
    },
    {
      id: 4, col: 0, order: 14, frameKey: 'champagneMat', sizeClass: '',
      title: 'Still Young 橙黑工业识别', subtitle: 'Industrial Identity System',
      date: '2025 年 11 月', category: '品牌视觉全案',
      cover: './assets/gallery/bin-20.jpg',
      tags: ['视觉识别', '工业仓储', '橙黑美学'],
      desc: '从工业周转箱编号系统与金属推车结构汲取灵感，以高饱和安全橙搭配冷静灰白网格重塑街头品牌辨识度。'
    },
    {
      id: 5, col: 0, order: 17, frameKey: 'oakSlimLand', sizeClass: '',
      title: '橙色弹力绳与金属环', subtitle: 'Tension Study · Vol. 04',
      date: '2025 年 07 月', category: '3D 材质实验',
      cover: './assets/gallery/bin-19.jpg',
      tags: ['3D 材质', '力学构图', '极简静物'],
      desc: '围绕编织尼龙弹力绳与CNC精雕阳极金属环的张力平衡展开，通过克制留白让物理质感本身成为画面主角。'
    },

    // --- COL 1 (Inner Left — 6 works, starts cleanly at top) ---
    {
      id: 6, col: 1, order: 0, frameKey: 'flutedGold', sizeClass: '',
      title: 'Nike 绿茵光影足球', subtitle: 'Pitch Geometry',
      date: '2026 年 12 月', category: '运动商业摄影',
      cover: './assets/gallery/bin-06.jpg',
      tags: ['Nike', '几何光影', '户外摄影'],
      desc: '午后斜阳在中圈白线与深翠草坪上切出锐利阴影，以俯视几何构图礼赞竞技场开球瞬间的静谧力量。'
    },
    {
      id: 7, col: 1, order: 3, frameKey: 'walnutWide', sizeClass: '',
      title: '电视头机器人风格化场景', subtitle: 'Retro-Bot Narrative',
      date: '2026 年 10 月', category: '3D 电影感场景',
      cover: './assets/gallery/bin-11.jpg',
      tags: ['风格化 3D', '叙事分镜', '赛博复古'],
      desc: '将复古显像管角色置入高对比冷暖补光剧场中，融合手绘笔触材质与电影广角镜头语言构建荒诞趣味世界观。'
    },
    {
      id: 8, col: 1, order: 6, frameKey: 'obsidianMat', sizeClass: '',
      title: 'Louis Vuitton 橙色俯拍网球场', subtitle: 'Court Monogram',
      date: '2026 年 08 月', category: '奢品创意视觉',
      cover: './assets/gallery/bin-14.jpg',
      tags: ['奢侈品', '上帝视角', '红土色彩'],
      desc: '以经典红土网球场为画布嵌入品牌暗纹图腾，借助垂直航拍视角将优雅运动瞬间化作当代平面艺术挂毯。'
    },
    {
      id: 9, col: 1, order: 9, frameKey: 'oakMatSq', sizeClass: 'is-compact',
      title: 'LV × NBA 联名篮球架装置', subtitle: 'Court Sculpture 3D',
      date: '2026 年 05 月', category: '3D 联名空间',
      cover: './assets/gallery/bin-17.webp',
      tags: ['跨界联名', '空间装置', 'CGI 渲染'],
      desc: '打破街头篮球场与高级时装工坊的边界，在洁净画廊光线下重构极具收藏属性的三维联名雕塑装置。'
    },
    {
      id: 10, col: 1, order: 12, frameKey: 'beadedBrass', sizeClass: '',
      title: '蓝光暗调黑色篮球静物', subtitle: 'Nocturne Leather',
      date: '2026 年 01 月', category: '静物光影摄影',
      cover: './assets/gallery/bin-08.jpg',
      tags: ['静物摄影', '深蓝轮廓光', '材质肌理'],
      desc: '以深邃钴蓝轮廓光轻扫磨砂黑色球面颗粒，在克制的低照度层次里呈现近乎雕塑般的现代运动器物美学。'
    },
    {
      id: 11, col: 1, order: 15, frameKey: 'bronzeStepSq', sizeClass: '',
      title: 'Nike 透明真空袋概念', subtitle: 'Vacuum Archive · 01',
      date: '2025 年 09 月', category: '产品概念艺术',
      cover: './assets/gallery/bin-23.jpg',
      tags: ['Nike', '包装实验', '波普概念'],
      desc: '将立体黑曜石 Swoosh 封存于带条码标签的真空塑封袋中，以档案标本般的幽默视角解构潮流符号价值。'
    },

    // --- COL 2 (Inner Right — 6 works, starts cleanly at top) ---
    {
      id: 12, col: 2, order: 1, frameKey: 'obsidianMat', sizeClass: '',
      title: '银色金属眼镜冷调肖像', subtitle: 'Chrome Gaze',
      date: '2026 年 12 月', category: '未来感时尚大片',
      cover: './assets/gallery/bin-09.jpg',
      tags: ['未来时尚', '液态镜面', '高调棚拍'],
      desc: '高纯度白光与镜面液态银眼镜构成极具穿透力的视觉焦点，对称手势强化冷静、先锋的当代未来主义气质。'
    },
    {
      id: 13, col: 2, order: 4, frameKey: 'heritageGold', sizeClass: '',
      title: 'Craig Green 雕塑感机能马甲', subtitle: 'Kinetic Armor',
      date: '2026 年 10 月', category: '先锋时装视觉',
      cover: './assets/gallery/bin-16.jpg',
      tags: ['先锋时装', '结构雕塑', '中性色调'],
      desc: '模压护甲轮廓与建筑褶皱结构交错叠合，在柔和暖灰光影下展现出介于工业盔甲与高级成衣之间的雕塑张力。'
    },
    {
      id: 14, col: 2, order: 7, frameKey: 'walnutWide', sizeClass: '',
      title: 'Nike 金属徽章与橙色丝带', subtitle: 'Medal & Kinetic Ribbon',
      date: '2026 年 07 月', category: '品牌 3D 动效静帧',
      cover: './assets/gallery/bin-22.jpg',
      tags: ['Nike', '3D 金属', '丝带动力学'],
      desc: '精工拉丝纪念章与高饱和橙色织带在空中轻盈缠绕，捕捉动态流体模拟中最具仪式感的定格瞬间。'
    },
    {
      id: 15, col: 2, order: 10, frameKey: 'ivoryCove', sizeClass: '',
      title: 'Nike Move To Zero 环保海报', subtitle: 'Refresh Your Old Gear',
      date: '2026 年 03 月', category: '整合平面排版',
      cover: './assets/gallery/bin-01.jpg',
      tags: ['Nike', '可持续设计', '杂志排版'],
      desc: '将再生颗粒跑鞋特写、低角度动感人像与经典衬线排版有机编排，清晰传递循环再生的现代环保主张。'
    },
    {
      id: 16, col: 2, order: 13, frameKey: 'blackGoldTall', sizeClass: '',
      title: 'NOMAD 户外登山扣海报', subtitle: 'Alpine Hardware',
      date: '2025 年 12 月', category: '户外品牌视觉',
      cover: './assets/gallery/bin-21.jpg',
      tags: ['户外美学', '精工金属', '平面海报'],
      desc: '阳极氧化朱红登山扣悬垂于冷蓝雪山岩壁之前，以极简中心构图与高反差字标彰显专业户外装备的可靠感。'
    },
    {
      id: 17, col: 2, order: 16, frameKey: 'brassLand', sizeClass: '',
      title: '赛博机械臂与全息人像', subtitle: 'Cybernetic Halo',
      date: '2025 年 08 月', category: '科幻概念插画',
      cover: './assets/gallery/bin-12.jpg',
      tags: ['赛博朋克', '概念艺术', '全息光效'],
      desc: '精密机械臂环绕半透明全息数据薄膜，在冷暖光束交汇处探讨人体感性与智能机械共生的未来美学。'
    },

    // --- COL 3 (Outer Right — 6 works, starts below upper right velvet arch) ---
    {
      id: 18, col: 3, order: 2, frameKey: 'oakSlimLand', sizeClass: '',
      title: '极地蓝白模块化科考车', subtitle: 'Modular Arctic Rover',
      date: '2026 年 11 月', category: '工业造型设计',
      cover: './assets/gallery/bin-04.jpg',
      tags: ['模块化设计', '载具概念', '硬表面'],
      desc: '六轮独立悬挂搭配可替换太阳能舱体模块，以精准的等轴测透视与细腻做旧贴图展示完整工业设定。'
    },
    {
      id: 19, col: 3, order: 5, frameKey: 'flutedGold', sizeClass: '',
      title: 'Nike 暗调街头篮球场俯拍', subtitle: 'Midnight Arena',
      date: '2026 年 08 月', category: '空间航拍摄影',
      cover: './assets/gallery/bin-13.jpg',
      tags: ['Nike', '球场空间', '夜景灯光'],
      desc: '环形桁架射灯照亮暗夜球场木纹中心，高机位对称视角将城市街头赛场转化为充满戏剧张力的光影剧场。'
    },
    {
      id: 20, col: 3, order: 8, frameKey: 'oakMatSq', sizeClass: 'is-compact',
      title: '白色针织头套与雪镜', subtitle: 'Monochrome Snow',
      date: '2026 年 06 月', category: '极简时尚人像',
      cover: './assets/gallery/bin-18.jpg',
      tags: ['极简冬装', '质感对比', '冷调人像'],
      desc: '粗针毛线织物纹理、蓬松哑光羽绒与深邃墨镜镜片在同一纯白色系中层层递进，诠释克制而锋利的冰雪摩登感。'
    },
    {
      id: 21, col: 3, order: 11, frameKey: 'heritageGold', sizeClass: '',
      title: 'Lucky Bite 3D 红金毒蛇海报', subtitle: 'Crimson Serpent · 3D',
      date: '2026 年 02 月', category: '商业 3D 海报',
      cover: './assets/gallery/bin-02.jpg',
      tags: ['3D 视觉', '红金质感', '商业主视觉'],
      desc: '盘绕筹码与玉质元素的炽红金属毒蛇在暗红聚光中蓄势待发，融合华丽戏剧光影与高完成度商业排版。'
    },
    {
      id: 22, col: 3, order: 14, frameKey: 'champagneMat', sizeClass: '',
      title: 'ArcMatrix 渐变光球视觉', subtitle: 'Luminous Gradient',
      date: '2025 年 10 月', category: '数字艺术实验',
      cover: './assets/gallery/bin-24.jpg',
      tags: ['数字视觉', '弥散光感', '色彩构成'],
      desc: '两枚电光紫蓝柔焦球体在纯白虚空中轻盈相切，通过极细腻的光学弥散梯度营造失重般的前沿数字氛围。'
    },
    {
      id: 23, col: 3, order: 17, frameKey: 'obsidianMat', sizeClass: '',
      title: '冰蓝流体纹饰发光球体', subtitle: 'Cryo Fluid Sphere',
      date: '2025 年 06 月', category: '3D 流体视觉',
      cover: './assets/gallery/bin-15.jpg',
      tags: ['流体模拟', '玻璃质感', '极简白底'],
      desc: '晶莹釉面球体内封存着冰川蓝流体波纹，在极简留白画布中央释放出清冽、通透的当代数字雕塑气息。'
    },

    // --- 10 ADDITIONAL BLANK EDITABLE MUSEUM FRAMES (Slots 25 - 34) ---
    // Distributed 2 / 3 / 3 / 2 across Cols 0..3 to balance outer column stagger cleanly!
    {
      id: 24, col: 0, order: 18, frameKey: 'flutedGold', sizeClass: '', isBlankDefault: true, slotNumber: 25,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 25, col: 1, order: 19, frameKey: 'obsidianMat', sizeClass: '', isBlankDefault: true, slotNumber: 26,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 26, col: 2, order: 19, frameKey: 'beadedBrass', sizeClass: '', isBlankDefault: true, slotNumber: 27,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 27, col: 3, order: 18, frameKey: 'walnutWide', sizeClass: '', isBlankDefault: true, slotNumber: 28,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 28, col: 0, order: 20, frameKey: 'oakMatSq', sizeClass: 'is-compact', isBlankDefault: true, slotNumber: 29,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 29, col: 1, order: 21, frameKey: 'brassLand', sizeClass: '', isBlankDefault: true, slotNumber: 30,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 30, col: 2, order: 21, frameKey: 'oakSlimLand', sizeClass: '', isBlankDefault: true, slotNumber: 31,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 31, col: 3, order: 20, frameKey: 'bronzeStepSq', sizeClass: 'is-compact', isBlankDefault: true, slotNumber: 32,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 32, col: 1, order: 22, frameKey: 'ivoryCove', sizeClass: '', isBlankDefault: true, slotNumber: 33,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    },
    {
      id: 33, col: 2, order: 22, frameKey: 'champagneMat', sizeClass: '', isBlankDefault: true, slotNumber: 34,
      title: '', subtitle: '', date: '', category: '', cover: '', tags: [], desc: ''
    }
  ];

  // Snapshot original defaults so any slot can be cleanly reset back to blank / original
  const DEFAULT_EXHIBITS = EXHIBITS.map((item) => ({ ...item, tags: [...item.tags] }));
  const customIds = new Set();

  function isExhibitFilled(item) {
    if (!item) return false;
    return Boolean(item.cover || (item.title && item.title.trim().length > 0));
  }

  // =========================================================================
  // INDEXEDDB PERSISTENCE FOR CUSTOM UPLOADED COVERS & PROJECT EDITS
  // =========================================================================
  const DB_NAME = 'if-creative-gallery-db';
  const DB_STORE = 'exhibits';

  function openExhibitDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) { resolve(null); return; }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadSavedOverrides() {
    try {
      const db = await openExhibitDB();
      if (!db) return;
      const rows = await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      for (const row of rows) {
        const target = EXHIBITS.find((e) => e.id === row.id);
        if (target) {
          Object.assign(target, {
            frameKey: FRAMES[row.frameKey] ? row.frameKey : target.frameKey,
            title: row.title || '',
            subtitle: row.subtitle || '',
            date: row.date || '',
            category: row.category || '',
            cover: row.cover || '',
            desc: row.desc || '',
            tags: Array.isArray(row.tags) ? row.tags : []
          });
          customIds.add(target.id);
          refreshExhibitNode(target.id);
        }
      }
      updateGalleryCounter();
    } catch (_) {}
  }

  async function saveExhibitOverride(item) {
    customIds.add(item.id);
    try {
      const db = await openExhibitDB();
      if (!db) return;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).put({
          id: item.id,
          frameKey: item.frameKey,
          title: item.title,
          subtitle: item.subtitle,
          date: item.date,
          category: item.category,
          cover: item.cover,
          desc: item.desc,
          tags: item.tags
        });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  }

  async function deleteExhibitOverride(id) {
    customIds.delete(id);
    try {
      const db = await openExhibitDB();
      if (!db) return;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!galleryToast) return;
    galleryToast.textContent = msg;
    galleryToast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => galleryToast.classList.remove('is-visible'), 2800);
  }

  let searchQuery = '';

  function matchesSearch(item, q) {
    if (!q) return true;
    const f = FRAMES[item.frameKey] || FRAMES.obsidianMat;
    const filled = isExhibitFilled(item);
    const slotNum = String(item.slotNumber || (item.id + 1)).padStart(2, '0');
    const haystack = [
      item.title,
      item.subtitle,
      item.category,
      item.date,
      item.desc,
      (item.tags || []).join(' '),
      f.craft,
      `slot ${slotNum}`,
      `#${slotNum}`,
      filled ? '' : '空白 可编辑 上传 封面 empty blank'
    ].join(' ').toLowerCase();
    return q.split(/\s+/).every((tok) => haystack.includes(tok));
  }

  function updateGalleryCounter(matchCount = null) {
    if (!galleryCountLabel) return;
    const q = searchQuery.trim();
    if (q) {
      const n = matchCount !== null ? matchCount : EXHIBITS.filter((e) => matchesSearch(e, q.toLowerCase())).length;
      galleryCountLabel.textContent = `匹配 ${n} 个画框`;
      return;
    }
    const filledCount = EXHIBITS.filter(isExhibitFilled).length;
    const blankCount = EXHIBITS.length - filledCount;
    galleryCountLabel.textContent = blankCount > 0
      ? `${filledCount} Works + ${blankCount} Editable`
      : `${filledCount} Works`;
  }

  // =========================================================================
  // Subtle Web Audio API Harmonic Chime
  // =========================================================================
  let audioCtx = null;
  function getAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, duration = 0.22, gainPeak = 0.034, type = 'sine', delay = 0) {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.012, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  function playAirDropStartSound() { playTone(587.33, 0.24, 0.032, 'sine', 0); playTone(880, 0.30, 0.028, 'sine', 0.07); }
  function playOrbPopSound(i) { playTone([659.25, 783.99, 987.77, 1174.66][i % 4], 0.20, 0.028, 'sine', 0); }
  function playOrbReceiveSound(i) { playTone([880, 1046.5, 1174.66, 1318.51][i % 4], 0.24, 0.034, 'triangle', 0); }
  function playPortalChord() {
    playTone(392.0, 0.52, 0.024, 'sine', 0);
    playTone(587.33, 0.62, 0.022, 'sine', 0.12);
    playTone(783.99, 0.78, 0.020, 'sine', 0.26);
  }
  function playTouchSparkSound() {
    playTone(1046.5, 0.42, 0.026, 'sine', 0);
    playTone(1318.51, 0.52, 0.020, 'triangle', 0.04);
    playTone(1567.98, 0.64, 0.016, 'sine', 0.09);
  }

  // =========================================================================
  // HERO MICRO-SCALE "IF CREATIVE" DENSE CHARACTER DECODE TRAIL ENGINE
  // Ultra-fine hairline microprint following mouse inside white card with
  // cyclic character decoding loop & lingering calligraphic residual wake!
  // =========================================================================
  const TARGET_TOKEN = 'IF CREATIVE ';
  const DECODE_GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ/:+·-<>#';
  const CELL_W = 5.0;  // Ultra-dense horizontal pitch (px)
  const CELL_H = 6.6;  // Ultra-dense vertical pitch (px)
  const BRUSH_RADIUS = 64;

  const decodeField = {
    w: 0, h: 0, dpr: 1,
    cols: 0, rows: 0,
    energy: new Float32Array(0),
    scramble: new Float32Array(0),
    seed: new Float32Array(0),
    activeCount: 0,
    pointerInside: false,
    mx: -999, my: -999,
    prevMx: -999, prevMy: -999,
    lastMoveAt: 0,
    lastFrameAt: performance.now()
  };

  function initDecodeGrid() {
    const rect = stageCard.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    decodeField.w = Math.max(1, rect.width);
    decodeField.h = Math.max(1, rect.height);
    decodeField.dpr = dpr;
    decodeCanvas.width = Math.max(1, Math.floor(decodeField.w * dpr));
    decodeCanvas.height = Math.max(1, Math.floor(decodeField.h * dpr));

    const cols = Math.ceil(decodeField.w / CELL_W);
    const rows = Math.ceil(decodeField.h / CELL_H);
    const total = cols * rows;

    if (cols !== decodeField.cols || rows !== decodeField.rows) {
      decodeField.cols = cols;
      decodeField.rows = rows;
      decodeField.energy = new Float32Array(total);
      decodeField.scramble = new Float32Array(total);
      decodeField.seed = new Float32Array(total);
      // Fast deterministic hash per cell for organic edge scatter & decode cadence
      let s = 133791;
      for (let i = 0; i < total; i++) {
        s = (s * 1664525 + 1013904223) >>> 0;
        decodeField.seed[i] = s / 4294967296;
      }
      decodeField.activeCount = 0;
    }
  }

  function energizeDecodeBrush(cx, cy, radius, intensity = 1.0) {
    const { cols, rows, energy, scramble, seed } = decodeField;
    if (!cols || !rows) return;
    const cMin = Math.max(0, Math.floor((cx - radius) / CELL_W));
    const cMax = Math.min(cols - 1, Math.ceil((cx + radius) / CELL_W));
    const rMin = Math.max(0, Math.floor((cy - radius) / CELL_H));
    const rMax = Math.min(rows - 1, Math.ceil((cy + radius) / CELL_H));
    const invR = 1 / radius;

    for (let r = rMin; r <= rMax; r++) {
      const py = (r + 0.5) * CELL_H;
      const dy = py - cy;
      const rowOff = r * cols;
      for (let c = cMin; c <= cMax; c++) {
        const px = (c + 0.5) * CELL_W;
        const dx = px - cx;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > radius) continue;

        const idx = rowOff + c;
        const nd = dist * invR;
        // Organic feathery outer rim so the wake looks like fine engraved micro-data dust
        const rimNoise = seed[idx] * 0.28;
        if (nd > 0.72 + rimNoise) continue;

        const falloff = Math.pow(Math.max(0, 1 - nd), 1.32) * intensity;
        const prevE = energy[idx];
        if (falloff > prevE) {
          if (prevE <= 0.012) decodeField.activeCount++;
          energy[idx] = Math.min(1, falloff);
        }
        // Trigger rapid decode-scramble loop when freshly awakened or passing core
        if (prevE < 0.22 || (nd < 0.35 && scramble[idx] < 0.04)) {
          scramble[idx] = 0.14 + seed[idx] * 0.26;
        }
      }
    }
  }

  function handleHeroPointerMove(clientX, clientY) {
    if (state.view !== 'hero') return;
    const rect = stageCard.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
      const now = performance.now();
      if (!decodeField.pointerInside) {
        decodeField.prevMx = x;
        decodeField.prevMy = y;
      }
      decodeField.pointerInside = true;
      decodeField.mx = x;
      decodeField.my = y;
      decodeField.lastMoveAt = now;

      // Interpolate segments so fast mouse sweeps leave an unbroken calligraphic trail
      const dx = x - decodeField.prevMx;
      const dy = y - decodeField.prevMy;
      const segDist = Math.sqrt(dx * dx + dy * dy);
      const steps = Math.max(1, Math.min(28, Math.ceil(segDist / 8)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        energizeDecodeBrush(
          decodeField.prevMx + dx * t,
          decodeField.prevMy + dy * t,
          BRUSH_RADIUS,
          1.0
        );
      }
      decodeField.prevMx = x;
      decodeField.prevMy = y;
    } else {
      decodeField.pointerInside = false;
    }
  }

  function renderDecodeTrail(now) {
    const dt = Math.min(0.05, Math.max(0.004, (now - decodeField.lastFrameAt) * 0.001));
    decodeField.lastFrameAt = now;

    // Gentle live cyclic decode pulse around resting cursor inside the white card
    if (decodeField.pointerInside && state.view === 'hero' && (now - decodeField.lastMoveAt) < 4200) {
      energizeDecodeBrush(decodeField.mx, decodeField.my, BRUSH_RADIUS * 0.78, 0.86);
    }

    const ctx = decodeCanvas.getContext('2d');
    const { w, h, dpr, cols, rows, energy, scramble, seed } = decodeField;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (decodeField.activeCount <= 0) return;

    // Ultra-fine hairline microprint ("0.5px stroke weight" dense IF CREATIVE matrix)
    ctx.font = '300 5.6px "JetBrains Mono", "SF Mono", Consolas, ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    const glyphTick = Math.floor(now * 0.024); // ~42ms cyclic scramble cadence
    const waveTime = now * 0.0082;
    let alive = 0;

    for (let r = 0; r < rows; r++) {
      const py = (r + 0.5) * CELL_H;
      const rowOff = r * cols;
      const rowTokenShift = (r * 5) % TARGET_TOKEN.length;

      for (let c = 0; c < cols; c++) {
        const idx = rowOff + c;
        let e = energy[idx];
        if (e <= 0.012) continue;

        // Lingering residual decay (~2.3 - 3.2 seconds trail persistence)
        e -= dt * (0.30 + seed[idx] * 0.16);
        if (e <= 0.012) {
          energy[idx] = 0;
          scramble[idx] = 0;
          continue;
        }
        energy[idx] = e;
        alive++;

        let sc = scramble[idx];
        if (sc > 0) {
          sc = Math.max(0, sc - dt);
          scramble[idx] = sc;
        }

        const targetChar = TARGET_TOKEN[(c + rowTokenShift) % TARGET_TOKEN.length];
        // Continuous cyclic decode wave pulsing through active + trailing cells
        const cyclicWave = Math.sin(waveTime - c * 0.24 - r * 0.16 + seed[idx] * 6.283);
        const isDecoding = (sc > 0) || (e > 0.26 && cyclicWave > 0.86) || (e < 0.17 && cyclicWave > 0.68);

        let ch = targetChar;
        if (isDecoding) {
          // Skip blank spaces on low energy so word rhythm stays crisp
          if (targetChar === ' ' && e < 0.48) continue;
          const gIdx = (glyphTick + c * 7 + r * 13 + Math.floor(seed[idx] * 37)) % DECODE_GLYPHS.length;
          ch = DECODE_GLYPHS[gIdx];
        } else if (targetChar === ' ') {
          continue;
        }

        // Crisp hairline ink opacity curve
        const alpha = Math.min(0.84, Math.pow(e, 0.82) * (isDecoding ? 0.56 : 0.78));
        ctx.fillStyle = isDecoding
          ? `rgba(68, 72, 82, ${alpha.toFixed(3)})`
          : `rgba(14, 14, 18, ${alpha.toFixed(3)})`;
        ctx.fillText(ch, (c + 0.5) * CELL_W, py);
      }
    }

    decodeField.activeCount = alive;
  }

  // =========================================================================
  // Core AirDrop & Living HD Hands State Machine
  // =========================================================================
  const state = {
    view: 'hero',
    mode: 'intro',
    holder: 'left',
    direction: 'L2R',
    isInteractiveAudio: false,

    leftX: 0, leftTargetX: 0, leftScaleX: 1, leftTargetScaleX: 1, leftRot: 0, leftTargetRot: 0, leftRecoilX: 0,
    rightX: 0, rightTargetX: 0, rightScaleX: 1, rightTargetScaleX: 1, rightRot: 0, rightTargetRot: 0, rightRecoilX: 0,

    mouseNX: 0, mouseNY: 0,
    dragSide: null, dragStartX: 0, dragTriggered: false,

    orbTasks: [], waves: [], particles: [],
    beamAlpha: 0, beamTargetAlpha: 0
  };

  const orbState = ORB_SPECS.map(() => ({ x: 0, y: 0, size: 80, scale: 0, opacity: 0, rot: 0, zIndex: 18 }));

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutBack(t) { const c1 = 1.65, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function getAnchorPoint(side) {
    const stageRect = heroStage.getBoundingClientRect();
    const el = side === 'left' ? anchorLeftEl : anchorRightEl;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5 - stageRect.left, y: r.top + r.height * 0.5 - stageRect.top };
  }

  function getOrbArcSlot(i) {
    const rect = heroStage.getBoundingClientRect();
    const cardRect = stageCard.getBoundingClientRect();
    const spec = ORB_SPECS[i];
    const size = clamp(cardRect.width * spec.sizeRatio, spec.minPx, spec.maxPx);
    return { x: rect.width * spec.arcX, y: rect.height * spec.arcY, size };
  }

  function updateSenderCue() {
    const canCueLeft = state.mode !== 'dropping' && (state.mode === 'arc' || state.holder === 'left');
    const canCueRight = state.mode !== 'dropping' && state.holder === 'right';
    handLeftEl.classList.toggle('is-ready-sender', canCueLeft);
    handRightEl.classList.toggle('is-ready-sender', canCueRight);
  }

  function spawnWave(x, y, color = 'rgba(30, 41, 59, 0.28)', maxR = 122, duration = 840) {
    state.waves.push({ x, y, color, maxR, start: performance.now(), duration });
  }

  function spawnParticles(x, y, count = 11, dirX = 1, tint = 'silver') {
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 + (dirX >= 0 ? -0.35 : Math.PI + 0.35);
      const speed = 1.0 + Math.random() * 2.5;
      state.particles.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - Math.random() * 0.8,
        r: 1.4 + Math.random() * 2.3, alpha: 0.65 + Math.random() * 0.25, life: 0, maxLife: 420 + Math.random() * 420, tint
      });
    }
  }

  function runIntroReveal() {
    state.mode = 'intro';
    state.holder = 'left';
    const now = performance.now();
    const startPt = getAnchorPoint('left');

    state.leftTargetX = 8; state.leftTargetScaleX = 1.02; state.leftTargetRot = -1.0;
    handLeftEl.classList.add('is-sending');
    spawnWave(startPt.x, startPt.y, 'rgba(30, 41, 59, 0.24)', 94, 860);

    state.orbTasks = ORB_SPECS.map((_, i) => {
      const slot = getOrbArcSlot(i);
      return {
        orbIdx: i, kind: 'intro', startTime: now + 240 + i * 240, duration: 780,
        fromX: startPt.x, fromY: startPt.y,
        ctrlX: lerp(startPt.x, slot.x, 0.45), ctrlY: Math.min(startPt.y, slot.y) - 46,
        popped: false, done: false
      };
    });

    setTimeout(() => {
      if (state.mode === 'intro') {
        state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
        handLeftEl.classList.remove('is-sending');
      }
    }, 1480);
  }

  function startAirDrop(fromSide, userInitiated = true) {
    if (state.view !== 'hero' || state.mode === 'dropping') return;
    if (userInitiated) state.isInteractiveAudio = true;

    const toSide = fromSide === 'left' ? 'right' : 'left';
    state.direction = fromSide === 'left' ? 'L2R' : 'R2L';
    state.mode = 'dropping';

    const stageW = heroStage.getBoundingClientRect().width;
    const approachPx = clamp(stageW * 0.015, 12, 22);
    state.leftTargetX = approachPx; state.leftTargetScaleX = 1.055; state.leftTargetRot = -2.2;
    state.rightTargetX = -approachPx; state.rightTargetScaleX = 1.055; state.rightTargetRot = 2.2;

    const senderEl = fromSide === 'left' ? handLeftEl : handRightEl;
    const receiverEl = toSide === 'left' ? handLeftEl : handRightEl;
    senderEl.classList.add('is-sending');
    receiverEl.classList.remove('is-sending');
    receiverEl.classList.add('is-receiving');
    state.beamTargetAlpha = 1;
    updateSenderCue();

    if (state.isInteractiveAudio) playAirDropStartSound();

    const p0 = getAnchorPoint(fromSide);
    spawnWave(p0.x, p0.y, 'rgba(30, 64, 175, 0.34)', 128, 900);
    setTimeout(() => {
      if (state.view !== 'hero') return;
      const p1 = getAnchorPoint(fromSide);
      spawnWave(p1.x, p1.y, 'rgba(56, 189, 248, 0.28)', 152, 920);
    }, 180);

    orbState.forEach((o) => { o.scale = 0; o.opacity = 0; });

    const order = fromSide === 'left' ? [0, 1, 2, 3] : [3, 2, 1, 0];
    const now = performance.now();
    state.orbTasks = order.map((orbIdx, seqIndex) => ({
      orbIdx, seqIndex, kind: 'drop', fromSide, toSide,
      startTime: now + 300 + seqIndex * 460, duration: 1260,
      popped: false, landed: false, done: false
    }));
  }

  function bindHandInteraction(handEl, side) {
    let pointerId = null, moved = false;

    handEl.addEventListener('pointerdown', (e) => {
      if (state.view !== 'hero' || state.mode === 'dropping') return;
      pointerId = e.pointerId; moved = false;
      state.dragSide = side; state.dragStartX = e.clientX; state.dragTriggered = false;
      handEl.classList.add('is-dragging');
      handEl.setPointerCapture(pointerId);
    });

    handEl.addEventListener('pointermove', (e) => {
      if (pointerId !== e.pointerId || state.dragSide !== side) return;
      const rawDx = e.clientX - state.dragStartX;
      if (Math.abs(rawDx) > 6) moved = true;

      const rawInward = side === 'left' ? clamp(rawDx, -10, 88) : clamp(rawDx, -88, 10);
      const frac = clamp(Math.abs(rawInward) / 88, 0, 1);
      const shiftPx = (side === 'left' ? 1 : -1) * Math.min(Math.abs(rawInward) * 0.24, 20);

      if (side === 'left') {
        state.leftTargetX = rawInward >= 0 ? shiftPx : rawInward * 0.3;
        state.leftTargetScaleX = rawInward >= 0 ? 1 + frac * 0.068 : 1;
        state.leftTargetRot = rawInward >= 0 ? -frac * 2.6 : 0;
      } else {
        state.rightTargetX = rawInward <= 0 ? shiftPx : rawInward * 0.3;
        state.rightTargetScaleX = rawInward <= 0 ? 1 + frac * 0.068 : 1;
        state.rightTargetRot = rawInward <= 0 ? frac * 2.6 : 0;
      }

      const proximity = Math.abs(rawInward) / 54;
      handEl.classList.toggle('is-near', proximity > 0.45);
      const otherEl = side === 'left' ? handRightEl : handLeftEl;
      otherEl.classList.toggle('is-near', proximity > 0.65);

      if (proximity >= 1.0 && !state.dragTriggered) {
        state.dragTriggered = true;
        handEl.classList.remove('is-dragging', 'is-near');
        otherEl.classList.remove('is-near');
        try { handEl.releasePointerCapture(pointerId); } catch (_) {}
        pointerId = null; state.dragSide = null;
        startAirDrop(side, true);
      }
    });

    const endDrag = (e) => {
      if (pointerId !== e.pointerId) return;
      try { handEl.releasePointerCapture(pointerId); } catch (_) {}
      pointerId = null;
      handEl.classList.remove('is-dragging', 'is-near');
      handLeftEl.classList.remove('is-near');
      handRightEl.classList.remove('is-near');

      if (!state.dragTriggered) {
        if (!moved) startAirDrop(side, true);
        else {
          state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
          state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
        }
      }
      state.dragSide = null;
    };

    handEl.addEventListener('pointerup', endDrag);
    handEl.addEventListener('pointercancel', endDrag);
    handEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startAirDrop(side, true); }
    });
  }

  bindHandInteraction(handLeftEl, 'left');
  bindHandInteraction(handRightEl, 'right');

  orbEls.forEach((el, idx) => {
    el.addEventListener('click', () => {
      if (state.view === 'hero' && state.mode === 'arc') {
        const pt = orbState[idx];
        spawnWave(pt.x, pt.y, 'rgba(30, 41, 59, 0.28)', 72, 600);
        state.isInteractiveAudio = true;
        playOrbPopSound(idx);
        startAirDrop(state.holder, true);
      }
    });
  });

  let lastClientX = 0;
  let lastClientY = 0;
  window.addEventListener('pointermove', (e) => {
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    state.mouseNX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    state.mouseNY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    handleHeroPointerMove(e.clientX, e.clientY);
  });

  window.addEventListener('pointerleave', () => {
    decodeField.pointerInside = false;
  });

  // =========================================================================
  // SEAMLESS ARCHITECTURAL PORTAL PUSH-IN -> CREATION OF ADAM TOUCH -> GALLERY
  // =========================================================================
  let touchAssetsWarmed = false;
  function warmTouchHandAssets() {
    if (touchAssetsWarmed) return;
    touchAssetsWarmed = true;
    ['./assets/touch-hand-left.png', './assets/touch-hand-right.png'].forEach((src) => {
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
      if (typeof im.decode === 'function') im.decode().catch(() => {});
    });
  }

  function resetPortalTouchClasses() {
    portalVeil.classList.remove('show-touch', 'is-touching', 'is-spark', 'is-releasing', 'show-wordmark');
  }

  function enterGallery() {
    if (state.view !== 'hero') return;
    state.view = 'transitioning';
    state.isInteractiveAudio = true;
    decodeField.pointerInside = false;
    warmTouchHandAssets();
    playPortalChord();

    state.leftTargetX = -260; state.leftTargetRot = 4;
    state.rightTargetX = 260; state.rightTargetRot = -4;
    heroView.classList.add('is-portal-open');

    // Phase 0: Reveal crisp white portal veil + separated Renaissance hands
    setTimeout(() => {
      resetPortalTouchClasses();
      portalVeil.classList.add('is-active', 'show-touch');
      void portalVeil.offsetWidth;
      // Phase 1: Both hands glide inward toward fingertip contact
      requestAnimationFrame(() => {
        portalVeil.classList.add('is-touching', 'show-wordmark');
      });
    }, 220);

    // Phase 2: Exact fingertip touch + golden museum spark bloom
    setTimeout(() => {
      portalVeil.classList.add('is-spark');
      if (state.isInteractiveAudio) playTouchSparkSound();
    }, 980);

    // Phase 3: Prepare Gallery underneath, gently release hands & dissolve veil
    setTimeout(() => {
      heroView.classList.add('is-hidden');
      heroView.classList.remove('is-portal-open');
      pauseFrescoVideo();
      galleryView.classList.add('is-open');
      galleryView.setAttribute('aria-hidden', 'false');
      galleryScroll.scrollTop = 0;
      galleryEnteredAt = performance.now();
      resizeGalleryCanvases();
      staggerRevealSalonPieces();

      portalVeil.classList.add('is-releasing');
      portalVeil.classList.remove('show-wordmark');
      setTimeout(() => {
        portalVeil.classList.remove('is-active');
        setTimeout(resetPortalTouchClasses, 380);
      }, 180);
    }, 1480);

    setTimeout(() => {
      state.view = 'gallery';
    }, 1980);
  }

  function returnToHero() {
    if (state.view !== 'gallery') return;
    state.view = 'transitioning';
    closeEditorModal();
    closeSpotlight(true);
    if (searchQuery) {
      searchQuery = '';
      if (gallerySearchInput) gallerySearchInput.value = '';
      if (gallerySearchClear) gallerySearchClear.hidden = true;
      buildSalonWall(false);
    }
    playPortalChord();

    resetPortalTouchClasses();
    portalVeil.classList.add('is-active');

    setTimeout(() => {
      galleryView.classList.remove('is-open');
      galleryView.setAttribute('aria-hidden', 'true');
      document.querySelectorAll('.salon-piece').forEach((el) => el.classList.remove('is-revealed'));

      state.leftX = -140; state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
      state.rightX = 140; state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
      heroView.classList.add('is-portal-open');
      heroView.classList.remove('is-hidden');

      requestAnimationFrame(() => {
        portalVeil.classList.remove('is-active');
        heroView.classList.remove('is-portal-open');
        if (!frescoVideoInitialized) initFrescoVideo();
        else playFrescoVideo();
      });
    }, 340);

    setTimeout(() => {
      resizeHeroCanvases();
      state.view = 'hero';
      runIntroReveal();
    }, 960);
  }

  btnStart.addEventListener('click', enterGallery);
  btnBackHero.addEventListener('click', returnToHero);

  // =========================================================================
  // BUILD 4-COLUMN WIDE-SPACED 34-FRAME MUSEUM WATERFALL (24 Works + 10 Editable)
  // Hover -> crisp subtle frame zoom feedback | Click -> Apple Spotlight OR Editor!
  // =========================================================================
  const pieceElsById = new Map();

  function renderExhibitButtonContent(btn, item) {
    const f = FRAMES[item.frameKey] || FRAMES.obsidianMat;
    const filled = isExhibitFilled(item);
    btn.style.aspectRatio = `${f.w} / ${f.h}`;

    if (filled) {
      btn.setAttribute('aria-label', `${item.title || '未命名作品'}${item.date ? ' — ' + item.date : ''}`);
      const safeTitle = (item.title || '未命名作品').replace(/"/g, '&quot;');
      const coverMarkup = item.cover
        ? `<img src="${item.cover}" alt="${safeTitle}" loading="${item.order < 8 ? 'eager' : 'lazy'}" decoding="async" />`
        : `<div class="blank-canvas-cue"><span class="blank-slot-code">TEXT ONLY</span><span class="blank-slot-label">${safeTitle}</span></div>`;
      btn.innerHTML = `
        <div class="art-aperture${item.cover ? '' : ' is-empty'}" style="left:${f.l}%;right:${f.r}%;top:${f.t}%;bottom:${f.b}%;">
          ${coverMarkup}
        </div>
        <img class="frame-png" src="${f.src}" alt="" aria-hidden="true" draggable="false" />
      `;
    } else {
      const slotCode = String(item.slotNumber || (item.id + 1)).padStart(2, '0');
      btn.setAttribute('aria-label', `空白画框 #${slotCode} — 点击编辑并上传项目封面与内容`);
      btn.innerHTML = `
        <div class="art-aperture is-empty" style="left:${f.l}%;right:${f.r}%;top:${f.t}%;bottom:${f.b}%;">
          <div class="blank-canvas-cue">
            <span class="blank-plus-ring" aria-hidden="true">+</span>
            <span class="blank-slot-code">SLOT ${slotCode}</span>
            <span class="blank-slot-label">点击编辑 · 上传封面</span>
          </div>
        </div>
        <img class="frame-png" src="${f.src}" alt="" aria-hidden="true" draggable="false" />
      `;
    }
  }

  function refreshExhibitNode(id) {
    const entry = pieceElsById.get(id);
    const item = EXHIBITS.find((e) => e.id === id);
    if (!entry || !item) return;
    renderExhibitButtonContent(entry.btn, item);
  }

  function buildSalonWall(instantReveal = false) {
    salonWall.innerHTML = '';
    pieceElsById.clear();

    const cols = [0, 1, 2, 3].map((ci) => {
      const c = document.createElement('div');
      c.className = (ci === 0 || ci === 3) ? 'salon-col salon-col-outer' : 'salon-col';
      salonWall.appendChild(c);
      return c;
    });

    const q = searchQuery.trim().toLowerCase();
    const list = q ? EXHIBITS.filter((item) => matchesSearch(item, q)) : EXHIBITS;

    if (galleryEmptyState) {
      const isEmpty = list.length === 0;
      galleryEmptyState.hidden = !isEmpty;
      if (isEmpty && galleryEmptyText) {
        galleryEmptyText.textContent = `未找到与「${searchQuery.trim()}」匹配的画框作品`;
      }
    }

    // When filtering down to a few matches, center them cleanly inside the inner arch columns (1 & 2) first!
    const colOrderForFilter = list.length <= 2 ? [1, 2] : [1, 2, 0, 3];

    list.forEach((item, idx) => {
      const fig = document.createElement('figure');
      fig.className = `salon-piece ${item.sizeClass || ''}${instantReveal ? ' is-revealed' : ''}`.trim();
      fig.dataset.order = String(q ? idx : item.order);
      fig.dataset.id = String(item.id);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ornate-frame-btn';
      renderExhibitButtonContent(btn, item);

      // Click-only interaction:
      // - Filled frame -> opens Apple Spotlight Close-Up & Project Details!
      // - Blank frame  -> opens Project Editor & Cover Uploader Modal!
      btn.addEventListener('click', () => {
        if (state.view !== 'gallery') return;
        const currentItem = EXHIBITS.find((e) => e.id === item.id);
        if (isExhibitFilled(currentItem)) {
          openSpotlight(currentItem.id, btn);
        } else {
          openEditorModal(currentItem.id);
        }
      });

      fig.appendChild(btn);
      const targetCol = q ? colOrderForFilter[idx % colOrderForFilter.length] : item.col;
      cols[targetCol].appendChild(fig);
      pieceElsById.set(item.id, { fig, btn });
    });

    updateGalleryCounter(list.length);
  }

  function applyGallerySearch(val) {
    searchQuery = val || '';
    if (gallerySearchClear) gallerySearchClear.hidden = searchQuery.trim().length === 0;
    buildSalonWall(true);
    galleryScroll.scrollTop = 0;
  }

  if (gallerySearchInput) {
    gallerySearchInput.addEventListener('input', (e) => applyGallerySearch(e.target.value));
    gallerySearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        if (searchQuery) {
          gallerySearchInput.value = '';
          applyGallerySearch('');
        } else {
          gallerySearchInput.blur();
        }
      }
    });
  }

  if (gallerySearchClear) {
    gallerySearchClear.addEventListener('click', () => {
      gallerySearchInput.value = '';
      applyGallerySearch('');
      gallerySearchInput.focus();
    });
  }

  if (galleryEmptyReset) {
    galleryEmptyReset.addEventListener('click', () => {
      gallerySearchInput.value = '';
      applyGallerySearch('');
      gallerySearchInput.focus();
    });
  }

  function staggerRevealSalonPieces() {
    const pieces = salonWall.querySelectorAll('.salon-piece');
    pieces.forEach((el) => {
      const ord = Number(el.dataset.order || 0);
      setTimeout(() => el.classList.add('is-revealed'), 110 + Math.min(ord, 14) * 44);
    });
  }

  // =========================================================================
  // CLICK-ONLY APPLE SPOTLIGHT CLOSE-UP & EDITORIAL PROJECT PANEL
  // =========================================================================
  const spState = {
    open: false,
    activeId: 0,
    sourceFig: null
  };

  function getFilledExhibits() {
    const q = searchQuery.trim().toLowerCase();
    return EXHIBITS.filter((item) => isExhibitFilled(item) && (!q || matchesSearch(item, q)));
  }

  function populateSpotlight(id, animateFlip = false, sourceBtn = null) {
    const filledList = getFilledExhibits();
    if (!filledList.length) {
      closeSpotlight(true);
      return;
    }
    const item = filledList.find((e) => e.id === id) || filledList[0];
    spState.activeId = item.id;

    const f = FRAMES[item.frameKey] || FRAMES.obsidianMat;
    const ratio = f.w / f.h;

    const isNarrow = window.innerWidth <= 820;
    const maxH = Math.min(window.innerHeight * (isNarrow ? 0.48 : 0.76), 660);
    const maxW = Math.min(window.innerWidth * (isNarrow ? 0.84 : 0.46), 560);
    let boxW = maxW;
    let boxH = boxW / ratio;
    if (boxH > maxH) {
      boxH = maxH;
      boxW = boxH * ratio;
    }

    spFrameBox.style.width = `${Math.round(boxW)}px`;
    spFrameBox.style.height = `${Math.round(boxH)}px`;
    spArtAperture.style.left = `${f.l}%`;
    spArtAperture.style.right = `${f.r}%`;
    spArtAperture.style.top = `${f.t}%`;
    spArtAperture.style.bottom = `${f.b}%`;
    spFrameOverlay.src = f.src;

    if (item.cover) {
      spImage.hidden = false;
      spImage.src = item.cover;
      spImage.alt = item.title || '作品封面';
    } else {
      spImage.hidden = true;
      spImage.removeAttribute('src');
    }

    const displayDate = item.date || '2026 年 12 月';
    const displayCat = item.category || '创意项目';
    spEyebrow.textContent = `${displayDate} · ${displayCat}`;
    spTitle.textContent = item.title || '未命名作品';
    spSubtitle.textContent = item.subtitle || '';
    spSubtitle.style.display = item.subtitle ? '' : 'none';
    spDesc.textContent = item.desc || '暂无项目简介，可点击下方「编辑项目」补充内容。';
    spDate.textContent = displayDate;
    spCategory.textContent = displayCat;
    spCraft.textContent = f.craft;
    spTags.innerHTML = (item.tags && item.tags.length ? item.tags : ['IF Creative'])
      .map((t) => `<span class="apple-tag">${t}</span>`)
      .join('');
    spHint.textContent = '使用 ← / → 切换 · 点击空白处关闭';

    if (spState.sourceFig) spState.sourceFig.classList.remove('is-spotlight-source');
    const entry = pieceElsById.get(item.id);
    spState.sourceFig = entry ? entry.fig : null;
    if (spState.sourceFig) spState.sourceFig.classList.add('is-spotlight-source');

    if (animateFlip && sourceBtn) {
      const fromR = sourceBtn.getBoundingClientRect();
      const toR = spFrameBox.getBoundingClientRect();
      if (toR.width > 10 && toR.height > 10) {
        const dx = (fromR.left + fromR.width * 0.5) - (toR.left + toR.width * 0.5);
        const dy = (fromR.top + fromR.height * 0.5) - (toR.top + toR.height * 0.5);
        const sx = clamp(fromR.width / toR.width, 0.25, 1.0);
        const sy = clamp(fromR.height / toR.height, 0.25, 1.0);

        spFrameBox.style.transition = 'none';
        spFrameBox.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        void spFrameBox.offsetWidth;
        spFrameBox.style.transition = 'transform 0.52s cubic-bezier(0.16, 1, 0.3, 1)';
        spFrameBox.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
      }
    } else {
      spFrameBox.style.transition = 'transform 0.38s cubic-bezier(0.16, 1, 0.3, 1)';
      spFrameBox.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
    }
  }

  function stepSpotlight(delta) {
    const filledList = getFilledExhibits();
    if (!filledList.length) return;
    const curPos = filledList.findIndex((e) => e.id === spState.activeId);
    const nextIdx = ((curPos < 0 ? 0 : curPos) + delta + filledList.length) % filledList.length;
    populateSpotlight(filledList[nextIdx].id, false, null);
  }

  function syncGalleryModalClass() {
    if (galleryView) {
      galleryView.classList.toggle('is-modal-open', Boolean(spState.open || edState.open));
    }
  }

  function openSpotlight(id, sourceBtn) {
    spState.open = true;
    hoverSpotlight.classList.add('is-open');
    hoverSpotlight.setAttribute('aria-hidden', 'false');
    hoverSpotlight.setAttribute('aria-modal', 'true');
    syncGalleryModalClass();
    populateSpotlight(id, Boolean(sourceBtn), sourceBtn);
  }

  function closeSpotlight(instant = false) {
    if (!spState.open) return;
    spState.open = false;

    if (!instant && spState.sourceFig) {
      const btn = spState.sourceFig.querySelector('.ornate-frame-btn');
      if (btn) {
        const toR = btn.getBoundingClientRect();
        const curR = spFrameBox.getBoundingClientRect();
        if (curR.width > 10 && toR.width > 10) {
          const dx = (toR.left + toR.width * 0.5) - (curR.left + curR.width * 0.5);
          const dy = (toR.top + toR.height * 0.5) - (curR.top + curR.height * 0.5);
          const sx = clamp(toR.width / curR.width, 0.25, 1.0);
          const sy = clamp(toR.height / curR.height, 0.25, 1.0);
          spFrameBox.style.transition = 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)';
          spFrameBox.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        }
      }
    }

    hoverSpotlight.classList.remove('is-open');
    hoverSpotlight.setAttribute('aria-hidden', 'true');
    syncGalleryModalClass();
    if (spState.sourceFig) {
      const figRef = spState.sourceFig;
      setTimeout(() => figRef.classList.remove('is-spotlight-source'), instant ? 0 : 120);
      spState.sourceFig = null;
    }
  }

  spBackdrop.addEventListener('click', () => closeSpotlight(false));
  spClose.addEventListener('click', () => closeSpotlight(false));
  spPrev.addEventListener('click', () => stepSpotlight(-1));
  spNext.addEventListener('click', () => stepSpotlight(1));
  spEditBtn.addEventListener('click', () => {
    const idToEdit = spState.activeId;
    closeSpotlight(true);
    openEditorModal(idToEdit);
  });

  // =========================================================================
  // BLANK FRAME PROJECT EDITOR & LOCAL COVER UPLOADER MODAL
  // =========================================================================
  const edState = {
    open: false,
    editingId: null,
    draftCover: ''
  };

  function populateFrameSelect() {
    if (!edFrameKey) return;
    edFrameKey.innerHTML = Object.entries(FRAMES)
      .map(([key, f]) => `<option value="${key}">${f.craft}</option>`)
      .join('');
  }

  function updateEditorPreview() {
    const f = FRAMES[edFrameKey.value] || FRAMES.obsidianMat;
    const ratio = f.w / f.h;
    const maxW = 248;
    const maxH = 264;
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    edPreviewFrame.style.width = `${Math.round(w)}px`;
    edPreviewFrame.style.height = `${Math.round(h)}px`;
    edPreviewAperture.style.left = `${f.l}%`;
    edPreviewAperture.style.right = `${f.r}%`;
    edPreviewAperture.style.top = `${f.t}%`;
    edPreviewAperture.style.bottom = `${f.b}%`;
    edPreviewOverlay.src = f.src;

    const hasCover = Boolean(edState.draftCover);
    if (hasCover) {
      edPreviewImg.src = edState.draftCover;
      edPreviewImg.hidden = false;
      edPreviewEmpty.hidden = true;
      edClearCoverBtn.hidden = false;
    } else {
      edPreviewImg.removeAttribute('src');
      edPreviewImg.hidden = true;
      edPreviewEmpty.hidden = false;
      edClearCoverBtn.hidden = true;
    }
  }

  function readAndCompressImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('请选择有效的图片文件'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('读取图片失败'));
      reader.onload = () => {
        const rawUrl = String(reader.result || '');
        if (file.type === 'image/gif' || file.size < 220 * 1024) {
          resolve(rawUrl);
          return;
        }
        const img = new Image();
        img.onerror = () => resolve(rawUrl);
        img.onload = () => {
          const maxDim = 1400;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const nw = Math.max(1, Math.round(img.width * scale));
          const nh = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = nw;
          canvas.height = nh;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, nw, nh);
          ctx.drawImage(img, 0, 0, nw, nh);
          resolve(canvas.toDataURL('image/jpeg', 0.88));
        };
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleCoverFileSelected(file) {
    if (!file) return;
    try {
      const dataUrl = await readAndCompressImageFile(file);
      edState.draftCover = dataUrl;
      edCoverUrl.value = '';
      // Auto-fill clean filename as default title when empty so uploading feels instant
      if (!edTitle.value.trim() && file.name) {
        edTitle.value = file.name.replace(/\.[^.]+$/, '').slice(0, 48);
      }
      updateEditorPreview();
      showToast('已载入封面预览');
    } catch (err) {
      showToast(err.message || '图片处理失败，请重试');
    }
  }

  function openEditorModal(id) {
    const item = EXHIBITS.find((e) => e.id === id);
    if (!item) return;
    edState.open = true;
    edState.editingId = id;
    edState.draftCover = item.cover || '';

    const slotLabel = String(item.slotNumber || (item.id + 1)).padStart(2, '0');
    const isBlank = !isExhibitFilled(item);
    edEyebrow.textContent = item.isBlankDefault ? `EDITABLE FRAME · SLOT ${slotLabel}` : `CURATED ARCHIVE · FRAME ${slotLabel}`;
    edHeading.textContent = isBlank ? `上传画框 #${slotLabel} 作品` : `编辑画框 #${slotLabel} 项目内容`;

    edTitle.value = item.title || '';
    edSubtitle.value = item.subtitle || '';
    edDate.value = item.date || '2026 年 12 月';
    edCategory.value = item.category || '';
    edFrameKey.value = FRAMES[item.frameKey] ? item.frameKey : 'obsidianMat';
    edDesc.value = item.desc || '';
    edTags.value = (item.tags || []).join(', ');
    edCoverUrl.value = (item.cover && /^https?:\/\//i.test(item.cover)) ? item.cover : '';
    edFileInput.value = '';

    // Show reset button for custom-edited frames or filled blank slots
    const canReset = customIds.has(id) || (item.isBlankDefault && !isBlank);
    edResetSlotBtn.hidden = !canReset;
    edResetSlotBtn.textContent = item.isBlankDefault ? '清空恢复空白' : '恢复默认作品';

    updateEditorPreview();
    editorModal.classList.add('is-open');
    editorModal.setAttribute('aria-hidden', 'false');
    syncGalleryModalClass();
    setTimeout(() => edTitle.focus(), 80);
  }

  function closeEditorModal() {
    if (!edState.open) return;
    edState.open = false;
    edState.editingId = null;
    editorModal.classList.remove('is-open');
    editorModal.setAttribute('aria-hidden', 'true');
    syncGalleryModalClass();
  }

  edFrameKey.addEventListener('change', updateEditorPreview);
  edPickBtn.addEventListener('click', () => edFileInput.click());
  edDropzone.addEventListener('click', () => edFileInput.click());
  edDropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); edFileInput.click(); }
  });
  edFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleCoverFileSelected(file);
  });

  ['dragenter', 'dragover'].forEach((ev) => {
    edDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      edDropzone.classList.add('is-dragover');
    });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    edDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      edDropzone.classList.remove('is-dragover');
    });
  });
  edDropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleCoverFileSelected(file);
  });

  edClearCoverBtn.addEventListener('click', () => {
    edState.draftCover = '';
    edCoverUrl.value = '';
    edFileInput.value = '';
    updateEditorPreview();
  });

  edCoverUrl.addEventListener('change', () => {
    const url = edCoverUrl.value.trim();
    if (url && /^https?:\/\//i.test(url)) {
      edState.draftCover = url;
      updateEditorPreview();
    }
  });

  edBackdrop.addEventListener('click', closeEditorModal);
  edClose.addEventListener('click', closeEditorModal);
  edCancelBtn.addEventListener('click', closeEditorModal);

  edResetSlotBtn.addEventListener('click', async () => {
    const id = edState.editingId;
    const item = EXHIBITS.find((e) => e.id === id);
    const orig = DEFAULT_EXHIBITS.find((e) => e.id === id);
    if (!item || !orig) return;

    Object.assign(item, { ...orig, tags: [...orig.tags] });
    await deleteExhibitOverride(id);
    refreshExhibitNode(id);
    updateGalleryCounter();
    closeEditorModal();
    showToast(item.isBlankDefault ? '已恢复为空白画框' : '已恢复默认展品');
  });

  edForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = edState.editingId;
    const item = EXHIBITS.find((x) => x.id === id);
    if (!item) return;

    const title = edTitle.value.trim();
    if (!title) {
      edTitle.focus();
      showToast('请填写项目名称');
      return;
    }

    const urlInput = edCoverUrl.value.trim();
    const finalCover = edState.draftCover || (/^https?:\/\//i.test(urlInput) ? urlInput : '');
    const parsedTags = edTags.value
      .split(/[,，、\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 6);

    item.title = title;
    item.subtitle = edSubtitle.value.trim();
    item.date = edDate.value.trim() || '2026 年 12 月';
    item.category = edCategory.value.trim() || '视觉创意';
    item.frameKey = FRAMES[edFrameKey.value] ? edFrameKey.value : item.frameKey;
    item.desc = edDesc.value.trim();
    item.tags = parsedTags.length ? parsedTags : ['IF Creative'];
    item.cover = finalCover;

    await saveExhibitOverride(item);
    refreshExhibitNode(id);
    updateGalleryCounter();
    const slotNum = String(item.slotNumber || (item.id + 1)).padStart(2, '0');
    closeEditorModal();
    showToast(`画框 #${slotNum} 已保存上墙，点击即可查看详情`);
  });

  window.addEventListener('keydown', (e) => {
    if (edState.open) {
      if (e.key === 'Escape') closeEditorModal();
      return;
    }
    if (spState.open) {
      if (e.key === 'Escape') closeSpotlight(false);
      else if (e.key === 'ArrowLeft') stepSpotlight(-1);
      else if (e.key === 'ArrowRight') stepSpotlight(1);
      return;
    }
    if (state.view === 'gallery') {
      const isTyping = document.activeElement === gallerySearchInput;
      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        if (gallerySearchInput) gallerySearchInput.focus();
      } else if (e.key === 'Escape' && !isTyping) {
        if (searchQuery) {
          if (gallerySearchInput) gallerySearchInput.value = '';
          applyGallerySearch('');
        } else {
          returnToHero();
        }
      }
    }
  });

  // =========================================================================
  // PROGRESSIVE NON-BLOCKING HERO BACKGROUND VIDEO LIFECYCLE
  // Paints instant frame-0 poster first, streams lightweight faststart MP4
  // asynchronously, pauses automatically in gallery or hidden tabs.
  // =========================================================================
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveDataEnabled = Boolean(navigator.connection && navigator.connection.saveData);
  let frescoVideoInitialized = false;

  function playFrescoVideo() {
    if (!frescoBgVideo || !frescoVideoInitialized || prefersReducedMotion || saveDataEnabled) return;
    if (document.hidden || state.view === 'gallery') return;
    const p = frescoBgVideo.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }

  function pauseFrescoVideo() {
    if (!frescoBgVideo || frescoBgVideo.paused) return;
    try { frescoBgVideo.pause(); } catch (_) {}
  }

  function initFrescoVideo() {
    if (!frescoBgVideo || frescoVideoInitialized || prefersReducedMotion || saveDataEnabled) return;
    frescoVideoInitialized = true;
    frescoBgVideo.muted = true;
    frescoBgVideo.defaultMuted = true;
    frescoBgVideo.playsInline = true;

    const markPlaying = () => {
      if (frescoBgVideo.readyState >= 2) {
        frescoBgVideo.classList.add('is-playing');
      }
    };
    frescoBgVideo.addEventListener('playing', markPlaying);
    frescoBgVideo.addEventListener('canplay', () => {
      playFrescoVideo();
      markPlaying();
    });
    frescoBgVideo.addEventListener('error', () => {
      frescoBgVideo.classList.remove('is-playing');
    });

    // Attach source asynchronously after first interactive paint so hero assets load first
    frescoBgVideo.preload = 'auto';
    frescoBgVideo.src = './assets/fresco-bg.mp4';
    frescoBgVideo.load();
    playFrescoVideo();

    // Gentle fallback unlock if a strict mobile browser defers muted autoplay until touch
    window.addEventListener('pointerdown', () => {
      if (state.view === 'hero' && frescoBgVideo.paused) playFrescoVideo();
    }, { once: true, passive: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseFrescoVideo();
    else if (state.view === 'hero') playFrescoVideo();
  });

  // =========================================================================
  // GALLERY CINEMA ENGINE 1: LIVING DAY-TO-NIGHT DOME SKY, SUNBEAMS & METEORS
  // =========================================================================
  let galleryEnteredAt = performance.now();
  let forcedSkyPhase = null; // Optional inspection override (null = live 30s cycle)
  const SKY_CYCLE_SEC = 30.0;

  const domeStars = Array.from({ length: 130 }, (_, i) => {
    const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
    const s3 = Math.sin(i * 419.2 + 97.1) * 43758.5453;
    return {
      x: (s1 - Math.floor(s1)),
      y: (s2 - Math.floor(s2)) * 0.92,
      r: 0.55 + (s3 - Math.floor(s3)) * 1.15,
      twinkleSpeed: 1.6 + (i % 7) * 0.55,
      phase: i * 1.37
    };
  });

  const domeClouds = Array.from({ length: 7 }, (_, i) => ({
    x: (i * 0.17 + 0.08) % 1.25 - 0.12,
    y: 0.12 + (i % 4) * 0.17,
    w: 165 + (i % 3) * 75,
    h: 46 + (i % 3) * 20,
    speed: 0.008 + (i % 4) * 0.0032,
    alpha: 0.24 + (i % 3) * 0.08
  }));

  const domeDustMotes = Array.from({ length: 34 }, (_, i) => ({
    x: 0.22 + ((i * 0.071) % 0.56),
    y: ((i * 0.137) % 0.88),
    vx: 0.004 + (i % 5) * 0.0014,
    vy: 0.011 + (i % 4) * 0.004,
    r: 0.9 + (i % 4) * 0.45,
    phase: i * 0.91
  }));

  const domeMeteors = [];
  let nextMeteorAt = 0;

  function mixRgb(a, b, t) {
    return [
      Math.round(lerp(a[0], b[0], t)),
      Math.round(lerp(a[1], b[1], t)),
      Math.round(lerp(a[2], b[2], t))
    ];
  }

  function rgbStr(c, alpha = 1) {
    return alpha >= 0.999 ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${alpha.toFixed(3)})`;
  }

  function evalSkyPalette(phase) {
    // 0.00..0.38 Day | 0.38..0.52 Golden Sunset | 0.52..0.86 Starry Midnight | 0.86..1.00 Dawn
    const DAY_TOP    = [44, 114, 212],  DAY_BOT    = [182, 224, 254];
    const SUNSET_TOP = [54, 58, 128],   SUNSET_BOT = [242, 152, 108];
    const NIGHT_TOP  = [6, 12, 34],     NIGHT_BOT  = [22, 36, 78];
    const DAWN_TOP   = [66, 92, 158],   DAWN_BOT   = [236, 186, 166];

    let top, bot, sunStrength, warmTint, nightStrength;
    if (phase < 0.38) {
      const k = phase / 0.38;
      top = DAY_TOP; bot = DAY_BOT;
      sunStrength = 0.86 + Math.sin(k * Math.PI) * 0.14;
      warmTint = k > 0.72 ? (k - 0.72) / 0.28 * 0.35 : 0;
      nightStrength = 0;
    } else if (phase < 0.52) {
      const k = (phase - 0.38) / 0.14;
      if (k < 0.55) {
        const u = easeInOutCubic(k / 0.55);
        top = mixRgb(DAY_TOP, SUNSET_TOP, u);
        bot = mixRgb(DAY_BOT, SUNSET_BOT, u);
        sunStrength = lerp(0.86, 0.62, u);
        warmTint = lerp(0.35, 1.0, u);
        nightStrength = u * 0.25;
      } else {
        const u = easeInOutCubic((k - 0.55) / 0.45);
        top = mixRgb(SUNSET_TOP, NIGHT_TOP, u);
        bot = mixRgb(SUNSET_BOT, NIGHT_BOT, u);
        sunStrength = lerp(0.62, 0.0, u);
        warmTint = lerp(1.0, 0.0, u);
        nightStrength = lerp(0.25, 1.0, u);
      }
    } else if (phase < 0.86) {
      top = NIGHT_TOP; bot = NIGHT_BOT;
      sunStrength = 0;
      warmTint = 0;
      nightStrength = 1.0;
    } else {
      const k = (phase - 0.86) / 0.14;
      if (k < 0.5) {
        const u = easeInOutCubic(k / 0.5);
        top = mixRgb(NIGHT_TOP, DAWN_TOP, u);
        bot = mixRgb(NIGHT_BOT, DAWN_BOT, u);
        sunStrength = u * 0.45;
        warmTint = u * 0.65;
        nightStrength = 1.0 - u * 0.85;
      } else {
        const u = easeInOutCubic((k - 0.5) / 0.5);
        top = mixRgb(DAWN_TOP, DAY_TOP, u);
        bot = mixRgb(DAWN_BOT, DAY_BOT, u);
        sunStrength = lerp(0.45, 0.86, u);
        warmTint = lerp(0.65, 0.0, u);
        nightStrength = lerp(0.15, 0.0, u);
      }
    }
    return { top, bot, sunStrength, warmTint, nightStrength };
  }

  let domeLastAt = performance.now();
  function renderDomeAtmosphere(now) {
    if (!domeSkyCanvas || !domeLightCanvas || !galleryDomeBanner) return;
    const rect = galleryDomeBanner.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const dt = Math.min(0.05, Math.max(0.004, (now - domeLastAt) * 0.001));
    domeLastAt = now;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = rect.width, h = rect.height;
    const tw = Math.floor(w * dpr), th = Math.floor(h * dpr);
    if (domeSkyCanvas.width !== tw || domeSkyCanvas.height !== th) {
      domeSkyCanvas.width = tw; domeSkyCanvas.height = th;
      domeLightCanvas.width = tw; domeLightCanvas.height = th;
    }

    const elapsedSec = (now - galleryEnteredAt) * 0.001;
    // Start gracefully in radiant late-morning sunlight (0.06), cycle smoothly through day -> sunset -> starry night -> dawn!
    const phase = forcedSkyPhase !== null
      ? ((forcedSkyPhase % 1) + 1) % 1
      : ((0.06 + elapsedSec / SKY_CYCLE_SEC) % 1);
    const pal = evalSkyPalette(phase);

    // Sync subtle atmospheric stonework tone on dome architecture (white frame wall below stays 100% pure #ffffff!)
    if (domeArchImg) {
      const stoneBright = lerp(1.04, 0.78, pal.nightStrength) + pal.warmTint * 0.03;
      const stoneSat = lerp(1.02, 0.88, pal.nightStrength) + pal.warmTint * 0.14;
      domeArchImg.style.filter = `brightness(${stoneBright.toFixed(3)}) saturate(${stoneSat.toFixed(3)})`;
    }

    // ---- 1. SKY CANVAS (Behind transparent glass dome panes) ----
    const sctx = domeSkyCanvas.getContext('2d');
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const skyGrad = sctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, rgbStr(pal.top));
    skyGrad.addColorStop(0.75, rgbStr(pal.bot));
    skyGrad.addColorStop(1, rgbStr(pal.bot));
    sctx.fillStyle = skyGrad;
    sctx.fillRect(0, 0, w, h);

    // Warm sun / horizon glow disc gliding behind dome during daytime & sunset
    if (pal.sunStrength > 0.02) {
      const sunX = w * (0.40 + phase * 0.42);
      const sunY = h * (0.18 + Math.sin(phase * Math.PI * 1.6) * 0.12);
      const sunR = Math.max(w, h) * 0.34;
      const sunColor = pal.warmTint > 0.3
        ? `rgba(255, 212, 148, ${(0.55 * pal.sunStrength).toFixed(3)})`
        : `rgba(255, 250, 232, ${(0.48 * pal.sunStrength).toFixed(3)})`;
      const sg = sctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR);
      sg.addColorStop(0, sunColor);
      sg.addColorStop(0.42, `rgba(255, 240, 206, ${(0.18 * pal.sunStrength).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(255, 240, 206, 0)');
      sctx.fillStyle = sg;
      sctx.fillRect(0, 0, w, h);
    }

    // Soft painterly drifting clouds during daytime & sunset
    const cloudVis = Math.max(0.08, 1.0 - pal.nightStrength * 0.88);
    for (const c of domeClouds) {
      c.x += c.speed * dt;
      if (c.x > 1.18) c.x = -0.20;
      const cx = c.x * w;
      const cy = c.y * h;
      const cloudRgb = pal.warmTint > 0.2
        ? mixRgb([255, 255, 255], [255, 216, 186], pal.warmTint)
        : (pal.nightStrength > 0.5 ? [48, 66, 112] : [255, 255, 255]);
      const cg = sctx.createRadialGradient(cx, cy, c.h * 0.1, cx, cy, c.w * 0.62);
      cg.addColorStop(0, rgbStr(cloudRgb, c.alpha * cloudVis));
      cg.addColorStop(0.55, rgbStr(cloudRgb, c.alpha * 0.42 * cloudVis));
      cg.addColorStop(1, rgbStr(cloudRgb, 0));
      sctx.save();
      sctx.scale(1, c.h / c.w);
      sctx.fillStyle = cg;
      sctx.beginPath();
      sctx.arc(cx, cy * (c.w / c.h), c.w * 0.62, 0, Math.PI * 2);
      sctx.fill();
      sctx.restore();
    }

    // Nighttime crisp twinkling stars + delicate micro shooting stars (微小的流星划过)
    if (pal.nightStrength > 0.08) {
      const t = now * 0.001;
      // Subtle ethereal Milky Way band across open dome oculus
      sctx.save();
      const mw = sctx.createLinearGradient(w * 0.25, 0, w * 0.72, h * 0.75);
      mw.addColorStop(0, 'rgba(130, 165, 245, 0)');
      mw.addColorStop(0.5, `rgba(155, 190, 255, ${(0.085 * pal.nightStrength).toFixed(3)})`);
      mw.addColorStop(1, 'rgba(130, 165, 245, 0)');
      sctx.fillStyle = mw;
      sctx.fillRect(0, 0, w, h);
      sctx.restore();

      for (const st of domeStars) {
        const twk = 0.42 + 0.58 * Math.sin(t * st.twinkleSpeed + st.phase);
        const sa = pal.nightStrength * twk * 0.92;
        const sx = st.x * w;
        const sy = st.y * h;
        sctx.fillStyle = `rgba(232, 242, 255, ${sa.toFixed(3)})`;
        sctx.beginPath();
        sctx.arc(sx, sy, st.r, 0, Math.PI * 2);
        sctx.fill();
      }

      // Spawn refined tiny shooting stars across the circular skylight area (x in 0.30..0.72, y in 0.06..0.52)
      if (pal.nightStrength > 0.45 && now >= nextMeteorAt) {
        const goRight = Math.random() > 0.38;
        const startX = w * (0.31 + Math.random() * 0.38);
        const startY = h * (0.06 + Math.random() * 0.34);
        const len = 46 + Math.random() * 48;
        const angle = goRight ? (0.42 + Math.random() * 0.32) : (Math.PI - 0.42 - Math.random() * 0.32);
        const travel = 95 + Math.random() * 115;
        domeMeteors.push({
          x: startX, y: startY,
          dx: Math.cos(angle) * travel,
          dy: Math.sin(angle) * travel,
          tailLen: len,
          start: now,
          dur: 620 + Math.random() * 420
        });
        nextMeteorAt = now + (forcedSkyPhase !== null ? 900 : (1350 + Math.random() * 1550));
      }

      for (let i = domeMeteors.length - 1; i >= 0; i--) {
        const m = domeMeteors[i];
        const p = (now - m.start) / m.dur;
        if (p >= 1) { domeMeteors.splice(i, 1); continue; }
        const headX = m.x + m.dx * p;
        const headY = m.y + m.dy * p;
        const mag = Math.hypot(m.dx, m.dy) || 1;
        const ux = m.dx / mag, uy = m.dy / mag;
        const tailScale = Math.sin(p * Math.PI);
        const tailX = headX - ux * m.tailLen * tailScale;
        const tailY = headY - uy * m.tailLen * tailScale;
        const alpha = Math.sin(p * Math.PI) * pal.nightStrength;

        const mg = sctx.createLinearGradient(headX, headY, tailX, tailY);
        mg.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * alpha).toFixed(3)})`);
        mg.addColorStop(0.28, `rgba(202, 228, 255, ${(0.55 * alpha).toFixed(3)})`);
        mg.addColorStop(1, 'rgba(180, 210, 255, 0)');
        sctx.save();
        sctx.strokeStyle = mg;
        sctx.lineWidth = 1.25;
        sctx.lineCap = 'round';
        sctx.beginPath();
        sctx.moveTo(headX, headY);
        sctx.lineTo(tailX, tailY);
        sctx.stroke();

        // Delicate tiny starhead spark
        sctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        sctx.beginPath();
        sctx.arc(headX, headY, 1.35, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
    } else if (domeMeteors.length) {
      domeMeteors.length = 0;
    }

    // ---- 2. DYNAMIC VOLUMETRIC SUNLIGHT RAYS CANVAS (In front of glass dome) ----
    const lctx = domeLightCanvas.getContext('2d');
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lctx.clearRect(0, 0, w, h);

    const tSec = now * 0.001;
    if (pal.sunStrength > 0.02) {
      lctx.save();
      lctx.globalCompositeOperation = 'screen';
      const rayRgb = mixRgb([255, 246, 222], [255, 206, 146], pal.warmTint);

      // 5 dynamic diagonal Tyndall sunbeams pouring through the dome glass panes into the gallery!
      const rayOriginX = w * (0.48 + Math.sin(tSec * 0.22) * 0.06);
      const rayOriginY = -h * 0.06;
      const rays = [
        { off: -0.11, spread: 0.085, lean: -0.15, phase: 0.0, amp: 0.16 },
        { off: -0.04, spread: 0.105, lean: -0.07, phase: 1.4, amp: 0.21 },
        { off:  0.03, spread: 0.115, lean:  0.02, phase: 2.7, amp: 0.23 },
        { off:  0.10, spread: 0.095, lean:  0.11, phase: 4.1, amp: 0.18 },
        { off:  0.16, spread: 0.075, lean:  0.18, phase: 5.3, amp: 0.13 }
      ];

      for (const ray of rays) {
        const sway = Math.sin(tSec * 0.45 + ray.phase) * 0.025;
        const breathe = 0.68 + 0.32 * Math.sin(tSec * 0.72 + ray.phase * 1.3);
        const peakA = ray.amp * pal.sunStrength * breathe;

        const x0 = rayOriginX + w * (ray.off + sway * 0.4);
        const topHalf = w * ray.spread * 0.28;
        const botX = x0 + w * (ray.lean + sway);
        const botHalf = w * ray.spread * 0.92;

        const rg = lctx.createLinearGradient(x0, rayOriginY, botX, h * 0.98);
        rg.addColorStop(0, rgbStr(rayRgb, peakA * 0.75));
        rg.addColorStop(0.45, rgbStr(rayRgb, peakA));
        rg.addColorStop(0.82, rgbStr(rayRgb, peakA * 0.36));
        rg.addColorStop(1, rgbStr(rayRgb, 0));

        lctx.fillStyle = rg;
        lctx.beginPath();
        lctx.moveTo(x0 - topHalf, rayOriginY);
        lctx.lineTo(x0 + topHalf, rayOriginY);
        lctx.lineTo(botX + botHalf, h * 1.02);
        lctx.lineTo(botX - botHalf, h * 1.02);
        lctx.closePath();
        lctx.fill();
      }

      // Tiny sunlit floating golden dust motes dancing inside the dome sunlight shafts
      for (const dm of domeDustMotes) {
        dm.x += dm.vx * dt;
        dm.y += dm.vy * dt;
        if (dm.y > 0.92) { dm.y = 0.06; dm.x = 0.26 + Math.random() * 0.48; }
        if (dm.x > 0.78) dm.x = 0.24;
        const shimmer = 0.35 + 0.65 * Math.sin(tSec * 2.4 + dm.phase);
        const da = shimmer * pal.sunStrength * 0.62;
        const mx = dm.x * w, my = dm.y * h;
        const dg = lctx.createRadialGradient(mx, my, 0, mx, my, dm.r * 3.0);
        dg.addColorStop(0, rgbStr(rayRgb, da));
        dg.addColorStop(1, rgbStr(rayRgb, 0));
        lctx.fillStyle = dg;
        lctx.beginPath();
        lctx.arc(mx, my, dm.r * 3.0, 0, Math.PI * 2);
        lctx.fill();
      }
      lctx.restore();
    } else if (pal.nightStrength > 0.2) {
      // Subtle serene moonlight bloom down from oculus at night
      const mg = lctx.createRadialGradient(w * 0.5, h * 0.26, 10, w * 0.5, h * 0.38, w * 0.32);
      mg.addColorStop(0, `rgba(176, 206, 255, ${(0.12 * pal.nightStrength).toFixed(3)})`);
      mg.addColorStop(1, 'rgba(176, 206, 255, 0)');
      lctx.fillStyle = mg;
      lctx.fillRect(0, 0, w, h);
    }
  }

  // Expose helper for live visual verification of Day vs Night+Meteors phases
  window.__setGallerySkyPhase = (p) => {
    forcedSkyPhase = (p === null || p === undefined) ? null : Number(p);
    if (forcedSkyPhase !== null && forcedSkyPhase > 0.52 && forcedSkyPhase < 0.86) {
      nextMeteorAt = 0; // Trigger a visible micro-meteor immediately when previewing night
    }
  };

  // =========================================================================
  // GALLERY CINEMA ENGINE 2: GPU WEBGL2 REAL SOFT-CLOTH SILK-VELVET CURTAINS
  // 32x64 vertex cloth mesh with pinned cornice + outer wall + cinched petite knot,
  // multi-harmonic travelling breeze waves & real-time moving fold specular lighting!
  // =========================================================================
  const CLOTH_VS = `#version 300 es
    precision highp float;
    in vec2 aPos; // u in [0,1], v in [0,1] (v=0 top, v=1 bottom)
    uniform float uTime;
    uniform float uSide;  // -1.0 left, +1.0 right
    uniform float uDraft; // gentle pointer air current
    uniform float uImgRatioW; // fraction of canvas width occupied by unstretched curtain image (~0.855)
    out vec2 vUv;
    out float vSlope;

    void main() {
      float u = aPos.x;
      float v = aPos.y;
      vUv = vec2(u, v);

      // free = 0 along pinned outer wall edge, 1 along free inner gold-piped drape & skirt
      float freeEdge = (uSide < 0.0) ? u : (1.0 - u);

      float pinTop   = smoothstep(0.0, 0.13, v);
      float pinOuter = smoothstep(0.0, 0.22, freeEdge);
      // Cinched cleanly at petite tieback knot around v = 0.435
      float waistCinch = 1.0 - 0.80 * exp(-pow((v - 0.435) / 0.082, 2.0));
      // Supple lower skirt catches fuller soft waves toward free bottom hem
      float hemGain = 0.54 + 1.18 * pow(max(0.0, v - 0.44) / 0.56, 1.22);
      float phaseShift = (uSide < 0.0) ? 0.0 : 2.15;

      // Multi-harmonic travelling silk breeze waves flowing down the folds
      float t = uTime;
      float a1 = v * 6.2 - t * 1.42 + freeEdge * 2.1 + phaseShift;
      float a2 = v * 11.4 - t * 2.18 + freeEdge * 3.7 + phaseShift * 1.6;
      float a3 = v * 17.6 - t * 2.95 - freeEdge * 2.4 + phaseShift * 0.7;

      float rawWave = sin(a1) + 0.44 * sin(a2) + 0.20 * sin(a3);
      float dWave   = cos(a1) * 0.62 + 0.44 * cos(a2) * 0.85 + 0.20 * cos(a3) * 0.75;

      // Subtle pendulum sway specifically around the hanging petite gold tassel (v ~ 0.44..0.60)
      float tasselZone = exp(-pow((v - 0.52) / 0.085, 2.0)) * smoothstep(0.22, 0.55, freeEdge);
      float tasselSway = sin(t * 1.42 - 0.85 + phaseShift) * 0.34 * tasselZone;

      float env = pinTop * pinOuter * waistCinch * hemGain * (1.0 + uDraft * 0.55);
      float dispX = (rawWave * 0.044 * env + tasselSway * 0.022) * (-uSide);
      float dispY = -abs(rawWave) * 0.0045 * env;

      // Map image cleanly flush to outer edge with ~14.5% inner wave-bleed room (ZERO clipping!)
      float baseX = (uSide < 0.0) ? (u * uImgRatioW) : (1.0 - uImgRatioW + u * uImgRatioW);
      float px = (baseX + dispX) * 2.0 - 1.0;
      float py = 1.0 - (v + dispY) * 2.0;

      vSlope = dWave * env;
      gl_Position = vec4(px, py, 0.0, 1.0);
    }
  `;

  const CLOTH_FS = `#version 300 es
    precision highp float;
    uniform sampler2D uTex;
    in vec2 vUv;
    in float vSlope;
    out vec4 fragColor;

    void main() {
      vec4 col = texture(uTex, vUv);
      if (col.a < 0.004) discard;
      // Dynamic traveling silk-velvet fold sheen: crests catch warm light, troughs deepen smoothly!
      float sheen = 1.0 + clamp(vSlope, -1.2, 1.2) * 0.135;
      vec3 lit = clamp(col.rgb * sheen, 0.0, 1.0);
      fragColor = vec4(lit * col.a, col.a);
    }
  `;

  function createClothCurtain(canvas, srcUrl, side) {
    if (!canvas) return null;
    const ctrl = {
      canvas, side, img: null, ready: false,
      gl: null, prog: null, vao: null, idxCount: 0, tex: null,
      uTime: null, uSide: null, uDraft: null, uImgRatioW: null,
      draft: 0, draftTarget: 0,
      use2D: false
    };

    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true });
    if (gl) {
      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      };
      const vs = compile(gl.VERTEX_SHADER, CLOTH_VS);
      const fs = compile(gl.FRAGMENT_SHADER, CLOTH_FS);
      if (vs && fs) {
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          const cols = 32, rows = 64;
          const verts = new Float32Array((cols + 1) * (rows + 1) * 2);
          let vi = 0;
          for (let r = 0; r <= rows; r++) {
            const v = r / rows;
            for (let c = 0; c <= cols; c++) {
              verts[vi++] = c / cols;
              verts[vi++] = v;
            }
          }
          const indices = new Uint16Array(cols * rows * 6);
          let ii = 0;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const a = r * (cols + 1) + c;
              const b = a + 1;
              const d = a + (cols + 1);
              const e = d + 1;
              indices[ii++] = a; indices[ii++] = d; indices[ii++] = b;
              indices[ii++] = b; indices[ii++] = d; indices[ii++] = e;
            }
          }

          const vao = gl.createVertexArray();
          gl.bindVertexArray(vao);
          const vbo = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
          const aLoc = gl.getAttribLocation(prog, 'aPos');
          gl.enableVertexAttribArray(aLoc);
          gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

          const ebo = gl.createBuffer();
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
          gl.bindVertexArray(null);

          ctrl.gl = gl;
          ctrl.prog = prog;
          ctrl.vao = vao;
          ctrl.idxCount = indices.length;
          ctrl.uTime = gl.getUniformLocation(prog, 'uTime');
          ctrl.uSide = gl.getUniformLocation(prog, 'uSide');
          ctrl.uDraft = gl.getUniformLocation(prog, 'uDraft');
          ctrl.uImgRatioW = gl.getUniformLocation(prog, 'uImgRatioW');
        }
      }
    }
    if (!ctrl.gl) ctrl.use2D = true;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      ctrl.img = img;
      if (ctrl.gl) {
        const g = ctrl.gl;
        const tex = g.createTexture();
        g.bindTexture(g.TEXTURE_2D, tex);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
        ctrl.tex = tex;
      }
      ctrl.ready = true;
      resizeClothCurtains();
    };
    img.src = srcUrl;
    return ctrl;
  }

  const clothLeft = createClothCurtain(curtainLeftCanvas, './assets/curtain-velvet-left.png?v=20261225v2', -1.0);
  const clothRight = createClothCurtain(curtainRightCanvas, './assets/curtain-velvet-right.png?v=20261225v2', 1.0);

  function resizeClothCurtains() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [clothLeft, clothRight]) {
      if (!c || !c.canvas) continue;
      const r = c.canvas.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      const pw = Math.floor(r.width * dpr);
      const ph = Math.floor(r.height * dpr);
      if (c.canvas.width !== pw || c.canvas.height !== ph) {
        c.canvas.width = pw;
        c.canvas.height = ph;
      }
    }
  }

  function renderSingleCloth(c, now) {
    if (!c || !c.ready || !c.img) return;
    const cw = c.canvas.width, ch = c.canvas.height;
    if (cw < 4 || ch < 4) return;

    // Gentle pointer proximity draft boost
    const nearEdge = c.side < 0 ? (state.mouseNX < -0.58) : (state.mouseNX > 0.58);
    c.draftTarget = nearEdge ? 0.65 : 0.0;
    c.draft = lerp(c.draft, c.draftTarget, 0.04);

    const imgAspect = c.img.naturalWidth / Math.max(1, c.img.naturalHeight);
    const canvasAspect = cw / ch;
    const imgRatioW = clamp(imgAspect / canvasAspect, 0.55, 0.92);
    const t = now * 0.001;

    if (c.gl && c.tex) {
      const gl = c.gl;
      gl.viewport(0, 0, cw, ch);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(c.prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, c.tex);
      gl.uniform1f(c.uTime, t);
      gl.uniform1f(c.uSide, c.side);
      gl.uniform1f(c.uDraft, c.draft);
      gl.uniform1f(c.uImgRatioW, imgRatioW);
      gl.bindVertexArray(c.vao);
      gl.drawElements(gl.TRIANGLES, c.idxCount, gl.UNSIGNED_SHORT, 0);
      gl.bindVertexArray(null);
      return;
    }

    // Crisp 2D sliced cloth-wave fallback if WebGL2 unavailable
    const ctx = c.canvas.getContext('2d');
    ctx.clearRect(0, 0, cw, ch);
    const slices = 72;
    const drawW = cw * imgRatioW;
    const baseX = c.side < 0 ? 0 : (cw - drawW);
    const phaseShift = c.side < 0 ? 0 : 2.15;
    for (let s = 0; s < slices; s++) {
      const v = s / slices;
      const sy = (s / slices) * c.img.naturalHeight;
      const sh = Math.ceil(c.img.naturalHeight / slices) + 1;
      const dy = (s / slices) * ch;
      const dh = Math.ceil(ch / slices) + 1;
      const pinTop = clamp(v / 0.14, 0, 1);
      const waist = 1 - 0.78 * Math.exp(-Math.pow((v - 0.435) / 0.082, 2));
      const hem = 0.54 + 1.15 * Math.pow(Math.max(0, v - 0.44) / 0.56, 1.2);
      const wave = (Math.sin(v * 6.2 - t * 1.42 + phaseShift) + 0.42 * Math.sin(v * 11.4 - t * 2.18 + phaseShift)) * pinTop * waist * hem;
      const shiftX = wave * cw * 0.032 * (-c.side);
      ctx.drawImage(c.img, 0, sy, c.img.naturalWidth, sh, baseX + shiftX, dy, drawW, dh);
    }
  }

  // =========================================================================
  // GALLERY CINEMA ENGINE 3: CLOSE-UP FOREGROUND MUSEUM CROWD SILHOUETTES (DOF)
  // Articulated realistic gallery visitors in 3 optical depth-of-field planes:
  // - Mid-close contemplative viewers pausing & gently turning head to admire works
  // - Near-foreground unhurried strolling & pausing visitors
  // - Ultra-close shallow-DOF bokeh foreground passersby (85mm f/1.4 cinema look)
  // =========================================================================
  const crowdVisitors = [
    // Plane 0: Mid-close viewers (blur 1.5px, alpha 0.64) — mostly admiring with occasional stroll
    { plane: 0, x: 0.20, dir:  1, state: 'admire', timer: 7.5, speed: 0.017, scale: 0.78, hair: 'bun',    shoulderW: 1.00, walkPh: 0.2, gazeYaw:  0.14, gazeTarget:  0.14, gazeTimer: 2.8, phone: false },
    { plane: 0, x: 0.44, dir: -1, state: 'admire', timer: 10.2,speed: 0.016, scale: 0.82, hair: 'short',  shoulderW: 1.14, walkPh: 1.9, gazeYaw: -0.10, gazeTarget: -0.10, gazeTimer: 3.6, phone: true  },
    { plane: 0, x: 0.69, dir: -1, state: 'stroll', timer: 5.0, speed: 0.019, scale: 0.76, hair: 'bob',    shoulderW: 0.96, walkPh: 3.1, gazeYaw: -0.18, gazeTarget: -0.18, gazeTimer: 2.2, phone: false },
    { plane: 0, x: 0.83, dir: -1, state: 'admire', timer: 8.8, speed: 0.016, scale: 0.80, hair: 'wavy',   shoulderW: 1.06, walkPh: 4.5, gazeYaw: -0.08, gazeTarget: -0.08, gazeTimer: 4.0, phone: false },
    // Plane 1: Near-foreground strolling & pausing close-up visitors (blur 3.8px, alpha 0.78)
    { plane: 1, x: 0.14, dir:  1, state: 'stroll', timer: 6.4, speed: 0.025, scale: 1.06, hair: 'short',  shoulderW: 1.16, walkPh: 0.8, gazeYaw:  0.16, gazeTarget:  0.16, gazeTimer: 2.4, phone: false },
    { plane: 1, x: 0.56, dir: -1, state: 'admire', timer: 6.8, speed: 0.023, scale: 1.02, hair: 'long',   shoulderW: 0.98, walkPh: 2.6, gazeYaw:  0.06, gazeTarget:  0.06, gazeTimer: 3.1, phone: false },
    { plane: 1, x: 0.88, dir: -1, state: 'stroll', timer: 8.0, speed: 0.027, scale: 1.08, hair: 'cap',    shoulderW: 1.12, walkPh: 5.1, gazeYaw: -0.20, gazeTarget: -0.20, gazeTimer: 2.0, phone: false },
    // Plane 2: Ultra-close cinema bokeh passersby gliding slowly across extreme foreground (blur 7.6px, alpha 0.48)
    { plane: 2, x: 0.31, dir:  1, state: 'stroll', timer: 99,  speed: 0.022, scale: 1.46, hair: 'short',  shoulderW: 1.18, walkPh: 1.2, gazeYaw:  0.12, gazeTarget:  0.12, gazeTimer: 5.0, phone: false }
  ];

  const CROWD_PLANES = [
    { blur: 2.2, alpha: 0.58, baseRaise: 0.54 },
    { blur: 4.4, alpha: 0.74, baseRaise: 0.68 },
    { blur: 8.6, alpha: 0.44, baseRaise: 0.84 }
  ];

  function drawVisitorSilhouette(ctx, cx, bottomY, unitH, v, now) {
    const t = now * 0.001;
    const isWalking = v.state === 'stroll';
    const walkBob = isWalking ? Math.abs(Math.sin(v.walkPh)) * unitH * 0.036 : Math.sin(t * 1.45 + v.walkPh) * unitH * 0.009;
    const swayRot = isWalking ? Math.sin(v.walkPh) * 0.026 : Math.sin(t * 0.85 + v.walkPh) * 0.008;

    const headR = unitH * 0.185;
    const shoulderW = unitH * 0.52 * v.shoulderW;
    const headCy = bottomY - unitH * 0.76 - walkBob;
    const neckTopY = headCy + headR * 0.72;
    const shoulderY = headCy + headR * 1.42;

    ctx.save();
    ctx.translate(cx, bottomY);
    ctx.rotate(swayRot);
    ctx.translate(-cx, -bottomY);

    // 1. Tailored Coat / Jacket Shoulders & Upper Torso
    ctx.beginPath();
    ctx.moveTo(cx - shoulderW * 1.08, bottomY + 18);
    ctx.bezierCurveTo(
      cx - shoulderW * 1.04, shoulderY + unitH * 0.16,
      cx - shoulderW * 0.86, shoulderY + unitH * 0.01,
      cx - shoulderW * 0.42, shoulderY - unitH * 0.03
    );
    // Left neck slope
    ctx.quadraticCurveTo(cx - headR * 0.46, shoulderY - unitH * 0.05, cx - headR * 0.38, neckTopY);
    ctx.lineTo(cx + headR * 0.38, neckTopY);
    // Right neck slope
    ctx.quadraticCurveTo(cx + headR * 0.46, shoulderY - unitH * 0.05, cx + shoulderW * 0.42, shoulderY - unitH * 0.03);
    ctx.bezierCurveTo(
      cx + shoulderW * 0.86, shoulderY + unitH * 0.01,
      cx + shoulderW * 1.04, shoulderY + unitH * 0.16,
      cx + shoulderW * 1.08, bottomY + 18
    );
    ctx.closePath();
    ctx.fill();

    // Optional subtle raised forearm + phone silhouette for an admiring viewer snapping a photo
    if (v.phone && !isWalking) {
      const lift = 0.5 + 0.5 * Math.sin(t * 0.55 + 0.4);
      if (lift > 0.35) {
        const px = cx + shoulderW * 0.58;
        const py = shoulderY - unitH * (0.14 + lift * 0.08);
        ctx.beginPath();
        ctx.moveTo(cx + shoulderW * 0.68, bottomY + 10);
        ctx.quadraticCurveTo(cx + shoulderW * 0.86, shoulderY + unitH * 0.08, px + headR * 0.18, py + headR * 0.55);
        ctx.lineTo(px - headR * 0.12, py + headR * 0.55);
        ctx.quadraticCurveTo(cx + shoulderW * 0.55, shoulderY + unitH * 0.14, cx + shoulderW * 0.38, bottomY + 10);
        ctx.closePath();
        ctx.fill();
        // Tiny vertical smartphone held up
        ctx.beginPath();
        ctx.roundRect(px - headR * 0.22, py - headR * 0.42, headR * 0.44, headR * 0.78, 2.5);
        ctx.fill();
      }
    }

    // 2. Natural Articulated Head & Distinct Museum-Visitor Hairstyle
    const hx = cx + v.gazeYaw * headR * 0.55;
    const hy = headCy;
    ctx.beginPath();
    ctx.ellipse(hx, hy, headR * 0.86, headR * 1.02, v.gazeYaw * 0.28, 0, Math.PI * 2);
    ctx.fill();

    if (v.hair === 'bun') {
      // Sleek high/back chignon bun
      const bx = hx - v.gazeYaw * headR * 0.95;
      const by = hy - headR * 0.62;
      ctx.beginPath();
      ctx.arc(bx, by, headR * 0.42, 0, Math.PI * 2);
      ctx.fill();
    } else if (v.hair === 'bob') {
      // Clean architectural French bob curve framing jaw
      ctx.beginPath();
      ctx.moveTo(hx - headR * 0.96, hy + headR * 0.52);
      ctx.bezierCurveTo(hx - headR * 1.08, hy - headR * 0.98, hx + headR * 1.08, hy - headR * 0.98, hx + headR * 0.96, hy + headR * 0.52);
      ctx.quadraticCurveTo(hx, hy + headR * 0.78, hx - headR * 0.96, hy + headR * 0.52);
      ctx.fill();
    } else if (v.hair === 'long' || v.hair === 'wavy') {
      // Soft flowing shoulder-length hair silhouette
      const drop = v.hair === 'long' ? headR * 1.65 : headR * 1.18;
      ctx.beginPath();
      ctx.moveTo(hx - headR * 0.95, hy - headR * 0.1);
      ctx.bezierCurveTo(hx - headR * 1.12, hy - headR * 1.18, hx + headR * 1.12, hy - headR * 1.18, hx + headR * 0.95, hy - headR * 0.1);
      ctx.bezierCurveTo(hx + headR * 1.12, hy + drop * 0.55, hx + headR * 0.92, hy + drop, hx + headR * 0.52, hy + drop * 1.04);
      ctx.lineTo(hx - headR * 0.52, hy + drop * 1.04);
      ctx.bezierCurveTo(hx - headR * 0.92, hy + drop, hx - headR * 1.12, hy + drop * 0.55, hx - headR * 0.95, hy - headR * 0.1);
      ctx.closePath();
      ctx.fill();
    } else if (v.hair === 'cap') {
      // Minimalist curator cap brim angled toward gaze direction
      const brimDir = v.dir >= 0 ? 1 : -1;
      ctx.beginPath();
      ctx.ellipse(hx + brimDir * headR * 0.34, hy - headR * 0.42, headR * 0.95, headR * 0.36, brimDir * -0.14, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  let crowdLastAt = performance.now();
  function renderCrowd(now) {
    if (!crowdCanvas) return;
    const rect = crowdCanvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const dt = Math.min(0.05, Math.max(0.004, (now - crowdLastAt) * 0.001));
    crowdLastAt = now;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = rect.width, h = rect.height;
    const pw = Math.floor(w * dpr), ph = Math.floor(h * dpr);
    if (crowdCanvas.width !== pw || crowdCanvas.height !== ph) {
      crowdCanvas.width = pw;
      crowdCanvas.height = ph;
    }

    // Update visitor state machines (admiring <-> leisurely strolling)
    for (const v of crowdVisitors) {
      v.timer -= dt;
      v.gazeTimer -= dt;
      if (v.gazeTimer <= 0) {
        v.gazeTimer = 2.0 + Math.random() * 3.4;
        v.gazeTarget = v.state === 'stroll'
          ? v.dir * (0.14 + Math.random() * 0.14)
          : (Math.random() - 0.5) * 0.44;
      }
      v.gazeYaw = lerp(v.gazeYaw, v.gazeTarget, Math.min(1, dt * 2.4));

      if (v.plane === 2) {
        // Ultra-close bokeh foreground passerby slowly glides continuously across lens with generous off-screen interval
        v.x += v.dir * v.speed * dt;
        v.walkPh += dt * 3.8;
        if (v.x > 1.38) { v.x = -0.32; v.dir = 1; }
        else if (v.x < -0.38) { v.x = 1.32; v.dir = -1; }
        continue;
      }

      if (v.state === 'stroll') {
        v.x += v.dir * v.speed * dt;
        v.walkPh += dt * (4.6 + v.plane * 0.5);
        // Keep mid-ground visitors wandering organically across gallery width, wrap foreground walkers cleanly off-edge
        if (v.plane === 0) {
          if (v.x < 0.14) { v.x = 0.14; v.dir = 1; }
          if (v.x > 0.86) { v.x = 0.86; v.dir = -1; }
        } else {
          if (v.x > 1.18) { v.x = -0.16; v.dir = 1; }
          if (v.x < -0.18) { v.x = 1.16; v.dir = -1; }
        }
        if (v.timer <= 0 && v.x > 0.14 && v.x < 0.86) {
          v.state = 'admire';
          v.timer = 5.5 + Math.random() * 7.5;
        }
      } else {
        // Standing admiring exhibit
        if (v.timer <= 0) {
          v.state = 'stroll';
          v.timer = 3.8 + Math.random() * 5.2;
          if (v.x < 0.25) v.dir = 1;
          else if (v.x > 0.75) v.dir = -1;
          else v.dir = Math.random() > 0.5 ? 1 : -1;
        }
      }
    }

    const ctx = crowdCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Draw back-to-front across 3 shallow-DOF optical planes
    for (let pi = 0; pi < CROWD_PLANES.length; pi++) {
      const plane = CROWD_PLANES[pi];
      ctx.save();
      ctx.filter = `blur(${plane.blur}px)`;
      ctx.fillStyle = `rgba(10, 10, 13, ${plane.alpha})`;
      for (const v of crowdVisitors) {
        if (v.plane !== pi) continue;
        const unitH = h * plane.baseRaise * (0.94 + (v.scale - 0.8) * 0.16);
        drawVisitorSilhouette(ctx, v.x * w, h + 10, unitH, v, now);
      }
      ctx.restore();
    }

    // Ultra-subtle bottom edge atmospheric grounding feather
    const bg = ctx.createLinearGradient(0, h - 22, 0, h);
    bg.addColorStop(0, 'rgba(10, 10, 13, 0)');
    bg.addColorStop(1, 'rgba(10, 10, 13, 0.24)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, h - 22, w, 22);
  }

  function resizeGalleryCanvases() {
    resizeClothCurtains();
    // Dome & crowd canvases auto-fit their bounding boxes on render
  }

  // =========================================================================
  // FX CANVAS & MAIN 60FPS ANIMATION LOOP
  // =========================================================================
  function resizeHeroCanvases() {
    initDecodeGrid();
    const r = heroStage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.max(1, Math.floor(r.width * dpr));
    fxCanvas.height = Math.max(1, Math.floor(r.height * dpr));
  }

  function renderFx(now) {
    const r = heroStage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ctx = fxCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, r.width, r.height);

    state.beamAlpha = lerp(state.beamAlpha, state.beamTargetAlpha, 0.08);
    if (state.beamAlpha > 0.01) {
      const pL = getAnchorPoint('left'), pR = getAnchorPoint('right');
      const midX = (pL.x + pR.x) * 0.5;
      const midY = Math.min(pL.y, pR.y) - r.height * 0.18;
      const grad = ctx.createLinearGradient(pL.x, pL.y, pR.x, pR.y);
      grad.addColorStop(0, `rgba(20, 24, 34, ${(0.04 * state.beamAlpha).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(72, 130, 198, ${(0.24 * state.beamAlpha).toFixed(3)})`);
      grad.addColorStop(1, `rgba(20, 24, 34, ${(0.04 * state.beamAlpha).toFixed(3)})`);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y);
      ctx.quadraticCurveTo(midX, midY, pR.x, pR.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 8]);
      ctx.lineDashOffset = (state.direction === 'L2R' ? -1 : 1) * (now * 0.042);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = state.waves.length - 1; i >= 0; i--) {
      const w = state.waves[i], p = (now - w.start) / w.duration;
      if (p >= 1) { state.waves.splice(i, 1); continue; }
      const radius = 10 + easeOutCubic(p) * w.maxR;
      const alpha = (1 - p) * (1 - p);
      ctx.save();
      ctx.beginPath();
      ctx.arc(w.x, w.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = w.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = Math.max(0.9, 2.6 * (1 - p));
      ctx.stroke();
      ctx.restore();
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life += 16.6;
      if (pt.life >= pt.maxLife) { state.particles.splice(i, 1); continue; }
      pt.x += pt.vx; pt.y += pt.vy; pt.vx *= 0.96; pt.vy *= 0.96;
      const a = (1 - pt.life / pt.maxLife) * pt.alpha;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.tint === 'warm' ? `rgba(165, 138, 108, ${a.toFixed(3)})` : `rgba(82, 128, 185, ${a.toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }
  }

  function tick(now) {
    if (state.view === 'hero' || state.view === 'transitioning') {
      // 1. Subtle GPU-composited floating motion kept ultra-gentle so corner cherub & IF CREATIVE never clip
      if (!prefersReducedMotion) {
        const ft = now * 0.001;
        const bgPanX = Math.sin(ft * 0.42) * 3.4 - state.mouseNX * 2.6;
        const bgPanY = Math.sin(ft * 0.84) * 2.4 - state.mouseNY * 2.0;
        const bgScale = 1.008 + Math.sin(ft * 0.52) * 0.004;
        const bgRot = Math.sin(ft * 0.34) * 0.12;
        frescoMotionBg.style.transform =
          `translate3d(${bgPanX.toFixed(2)}px, ${bgPanY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)}) rotate(${bgRot.toFixed(3)}deg)`;
      }

      // 2. Micro-scale "IF CREATIVE" mouse decode trail inside white card
      renderDecodeTrail(now);

      // 3. Living HD Hands organic micro-motion
      const breatheY_L = Math.sin(now * 0.00145) * 4.2 + Math.sin(now * 0.00072) * 1.6;
      const swayX_L    = Math.cos(now * 0.00095) * 2.2;
      const tiltR_L    = Math.sin(now * 0.00115 + 0.6) * 0.8;

      const breatheY_R = Math.sin(now * 0.00138 + 2.1) * 4.0 + Math.cos(now * 0.00068) * 1.6;
      const swayX_R    = Math.cos(now * 0.00092 + 1.8) * 2.2;
      const tiltR_R    = Math.sin(now * 0.00108 + 2.6) * 0.8;

      state.leftRecoilX = lerp(state.leftRecoilX, 0, 0.14);
      state.rightRecoilX = lerp(state.rightRecoilX, 0, 0.14);
      state.leftX = lerp(state.leftX, state.leftTargetX, 0.105);
      state.leftScaleX = lerp(state.leftScaleX, state.leftTargetScaleX, 0.105);
      state.leftRot = lerp(state.leftRot, state.leftTargetRot, 0.105);
      state.rightX = lerp(state.rightX, state.rightTargetX, 0.105);
      state.rightScaleX = lerp(state.rightScaleX, state.rightTargetScaleX, 0.105);
      state.rightRot = lerp(state.rightRot, state.rightTargetRot, 0.105);

      const pX = state.mouseNX * 3.5, pY = state.mouseNY * 2.6;
      handLeftEl.style.transform =
        `translate3d(${(state.leftX + state.leftRecoilX + swayX_L + pX * 0.4).toFixed(2)}px, ${(breatheY_L + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.leftScaleX.toFixed(4)}) rotate(${(state.leftRot + tiltR_L).toFixed(2)}deg)`;
      handRightEl.style.transform =
        `translate3d(${(state.rightX + state.rightRecoilX + swayX_R + pX * 0.4).toFixed(2)}px, ${(breatheY_R + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.rightScaleX.toFixed(4)}) rotate(${(state.rightRot + tiltR_R).toFixed(2)}deg)`;

      // 4. Orbs AirDrop & Floating Physics
      if (state.view === 'transitioning') {
        for (let i = 0; i < orbState.length; i++) {
          orbState[i].y -= 2.4;
          orbState[i].opacity = lerp(orbState[i].opacity, 0, 0.16);
          orbState[i].scale = lerp(orbState[i].scale, 0.72, 0.12);
        }
      } else if (state.mode === 'intro') {
        let allDone = true;
        for (const task of state.orbTasks) {
          const slot = getOrbArcSlot(task.orbIdx), o = orbState[task.orbIdx];
          o.size = slot.size;
          if (now < task.startTime) { allDone = false; o.opacity = 0; o.scale = 0.08; o.x = task.fromX; o.y = task.fromY; continue; }
          if (!task.popped) {
            task.popped = true;
            const pt = getAnchorPoint('left');
            spawnWave(pt.x, pt.y, 'rgba(30, 41, 59, 0.22)', 62, 540);
            spawnParticles(pt.x, pt.y, 7, 1, 'silver');
          }
          const rawT = clamp((now - task.startTime) / task.duration, 0, 1);
          const t = easeOutCubic(rawT), u = 1 - t;
          o.x = u * u * task.fromX + 2 * u * t * task.ctrlX + t * t * slot.x;
          o.y = u * u * task.fromY + 2 * u * t * task.ctrlY + t * t * slot.y;
          o.scale = easeOutBack(clamp(rawT * 1.15, 0, 1));
          o.opacity = clamp(rawT * 3.2, 0, 1);
          o.rot = (1 - t) * -16;
          if (rawT < 1) allDone = false; else task.done = true;
        }
        if (allDone) { state.mode = 'arc'; updateSenderCue(); }
      } else if (state.mode === 'arc') {
        for (let i = 0; i < ORB_SPECS.length; i++) {
          const spec = ORB_SPECS[i], slot = getOrbArcSlot(i), o = orbState[i];
          const floatY = Math.sin(now * 0.0019 + spec.phase) * spec.amp;
          const floatX = Math.cos(now * 0.0013 + spec.phase) * (spec.amp * 0.36);
          const depth = 0.7 + i * 0.26;
          o.size = slot.size;
          o.x = slot.x + floatX + state.mouseNX * 6.5 * depth;
          o.y = slot.y + floatY + state.mouseNY * 4.5 * depth;
          o.scale = lerp(o.scale, 1, 0.14);
          o.opacity = lerp(o.opacity, 1, 0.14);
          o.rot = Math.sin(now * 0.0013 + spec.phase) * 3.0;
        }
      } else if (state.mode === 'dropping') {
        const fromSide = state.direction === 'L2R' ? 'left' : 'right';
        const toSide = fromSide === 'left' ? 'right' : 'left';
        const startPt = getAnchorPoint(fromSide), endPt = getAnchorPoint(toSide);
        const dirSign = fromSide === 'left' ? 1 : -1;
        const stageRect = heroStage.getBoundingClientRect();

        let allFinished = true;
        for (const task of state.orbTasks) {
          const slot = getOrbArcSlot(task.orbIdx), o = orbState[task.orbIdx];
          o.size = slot.size;
          if (now < task.startTime) { allFinished = false; o.opacity = 0; o.scale = 0.08; o.x = startPt.x; o.y = startPt.y; continue; }
          if (!task.popped) {
            task.popped = true;
            if (fromSide === 'left') state.leftRecoilX = -6; else state.rightRecoilX = 6;
            spawnWave(startPt.x, startPt.y, 'rgba(30, 64, 175, 0.34)', 84, 600);
            spawnParticles(startPt.x, startPt.y, 11, dirSign, 'silver');
            if (state.isInteractiveAudio) playOrbPopSound(task.seqIndex);
          }

          const rawT = clamp((now - task.startTime) / task.duration, 0, 1);
          const t = easeInOutCubic(rawT);
          const peakX = slot.x, peakY = slot.y + stageRect.height * 0.012;
          let bx, by;
          if (t <= 0.52) {
            const st = t / 0.52, u = 1 - st;
            const cX = lerp(startPt.x, peakX, 0.4), cY = Math.min(startPt.y, peakY) - stageRect.height * 0.034;
            bx = u * u * startPt.x + 2 * u * st * cX + st * st * peakX;
            by = u * u * startPt.y + 2 * u * st * cY + st * st * peakY;
          } else {
            const st = (t - 0.52) / 0.48, u = 1 - st;
            const cX = lerp(peakX, endPt.x, 0.6), cY = Math.min(endPt.y, peakY) - stageRect.height * 0.034;
            bx = u * u * peakX + 2 * u * st * cX + st * st * endPt.x;
            by = u * u * peakY + 2 * u * st * cY + st * st * endPt.y;
          }
          o.x = bx; o.y = by;
          if (rawT < 0.24) {
            const st = rawT / 0.24;
            o.scale = lerp(0.12, 1.04, easeOutBack(st)); o.opacity = clamp(st * 2.2, 0, 1);
          } else if (rawT > 0.78) {
            const st = (rawT - 0.78) / 0.22;
            o.scale = lerp(1.0, 0.14, easeInOutCubic(st)); o.opacity = clamp(1 - st * 1.15, 0, 1);
          } else {
            o.scale = 1.0 + Math.sin(((rawT - 0.24) / 0.54) * Math.PI) * 0.08; o.opacity = 1;
          }
          o.rot = dirSign * (rawT * 26 - 13);
          o.zIndex = 19 + task.seqIndex;

          if (rawT >= 1 && !task.landed) {
            task.landed = true; task.done = true;
            if (toSide === 'right') state.rightRecoilX = 8; else state.leftRecoilX = -8;
            spawnWave(endPt.x, endPt.y, 'rgba(30, 64, 175, 0.36)', 100, 680);
            spawnParticles(endPt.x, endPt.y, 13, -dirSign, 'warm');
            if (state.isInteractiveAudio) playOrbReceiveSound(task.seqIndex);
          }
          if (rawT < 1) allFinished = false;
        }
        if (allFinished) {
          state.mode = 'docked'; state.holder = toSide; state.beamTargetAlpha = 0;
          state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
          state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
          handLeftEl.classList.remove('is-sending', 'is-receiving');
          handRightEl.classList.remove('is-sending', 'is-receiving');
          const finalEnd = getAnchorPoint(toSide);
          spawnWave(finalEnd.x, finalEnd.y, 'rgba(30, 41, 59, 0.3)', 138, 900);
          updateSenderCue();
        }
      } else if (state.mode === 'docked') {
        const pt = getAnchorPoint(state.holder);
        for (let i = 0; i < ORB_SPECS.length; i++) {
          orbState[i].x = pt.x; orbState[i].y = pt.y; orbState[i].scale = 0.08; orbState[i].opacity = 0;
        }
      }

      for (let i = 0; i < orbEls.length; i++) {
        const el = orbEls[i], o = orbState[i];
        el.style.width = `${o.size.toFixed(1)}px`;
        el.style.height = `${o.size.toFixed(1)}px`;
        el.style.opacity = o.opacity.toFixed(3);
        el.style.zIndex = String(o.zIndex);
        el.style.pointerEvents = o.opacity > 0.5 && state.view === 'hero' ? 'auto' : 'none';
        el.style.transform =
          `translate3d(${(o.x - o.size * 0.5).toFixed(2)}px, ${(o.y - o.size * 0.5).toFixed(2)}px, 0) scale(${o.scale.toFixed(4)}) rotate(${o.rot.toFixed(2)}deg)`;
      }
      renderFx(now);
    }

    // GALLERY VIEW: Living Baroque Dome Sky/Sunbeams/Meteors + GPU WebGL2 Soft-Cloth Curtains + DOF Crowd!
    if (state.view === 'gallery' || (galleryView && galleryView.classList.contains('is-open'))) {
      renderDomeAtmosphere(now);
      renderSingleCloth(clothLeft, now);
      renderSingleCloth(clothRight, now);
      renderCrowd(now);
    }

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  window.addEventListener('resize', () => {
    resizeHeroCanvases();
    resizeGalleryCanvases();
    if (spState.open) populateSpotlight(spState.activeId, false, null);
    if (edState.open) updateEditorPreview();
  });

  populateFrameSelect();
  buildSalonWall();
  loadSavedOverrides();
  resizeHeroCanvases();

  const boot = () => {
    resizeHeroCanvases();
    runIntroReveal();
    requestAnimationFrame(tick);
    // Start progressive video streaming right after hero paint so interactive stage is never blocked
    requestAnimationFrame(() => setTimeout(() => {
      if (state.view === 'hero') initFrescoVideo();
      // Quietly pre-decode the Creation of Adam transition hands after hero settles
      setTimeout(warmTouchHandAssets, 420);
    }, 60));
  };

  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot, { once: true });
})();
