// 网站内容。双语文本按 [英文, 中文] 填写。论文按年份从新到旧排列。
// 首页精选填写论文 id，题录、期刊和链接从 papers 自动读取。
const lab = {
  featured: ["light", "swimmer", "gel"],
  contact: "zhouxuemao@gxstnu.edu.cn",
  lecturers: [
    ["Fei Yang", "杨非"],
    ["Beirong Liang", "梁倍荣"],
    ["Yaqin Wei", "韦雅琴"]
  ],
  // 得到学生同意后添加。留空时不显示对应栏目，格式见 README。
  undergraduates: [],
  theses: [],
  // 作品按以下顺序展示，路径相对于 assets/。没有缩略图时可省略 thumb。
  photography: [
    {
      file: "photography/portobello-01.webp", thumb: "photography/portobello-01-sm.webp",
      caption: ["Portobello Beach, Edinburgh", "爱丁堡 · Portobello 海滩"],
      alt: ["Two people dig in the sand beside a wooden boat at the water’s edge.", "海浪轻拍沙滩，两个人在木船旁挖沙。"]
    },
    {
      file: "photography/portobello-02.webp", thumb: "photography/portobello-02-sm.webp",
      caption: ["Portobello Beach, Edinburgh", "爱丁堡 · Portobello 海滩"],
      alt: ["Golden lights along the seafront reflect in the water beneath a deep blue sky.", "深蓝的夜空下，沿岸灯火在水面映出一道道金色倒影。"]
    },
    {
      file: "photography/portobello-03.webp", thumb: "photography/portobello-03-sm.webp",
      caption: ["Portobello Beach, Edinburgh", "爱丁堡 · Portobello 海滩"],
      alt: ["Two figures stand on the wet sand in the reflection of the setting sun.", "落日映在潮湿的沙滩上，远处有两个人影。"]
    },
    {
      file: "photography/botanic-garden-01.webp", thumb: "photography/botanic-garden-01-sm.webp",
      caption: ["Royal Botanic Garden Edinburgh", "爱丁堡植物园"],
      alt: ["Branches covered in white blossoms stretch across a bright blue sky.", "开满白花的枝条伸向蓝天。"]
    },
    {
      file: "photography/botanic-garden-02.webp", thumb: "photography/botanic-garden-02-sm.webp",
      caption: ["Royal Botanic Garden Edinburgh", "爱丁堡植物园"],
      alt: ["Fallen leaves in shades of purple, red, yellow and green cover the ground.", "紫红、金黄和青绿的落叶交叠在一起，铺满地面。"]
    },
    {
      file: "photography/botanic-garden-03.webp", thumb: "photography/botanic-garden-03-sm.webp",
      caption: ["Royal Botanic Garden Edinburgh", "爱丁堡植物园"],
      alt: ["An empty wooden bench on a snowy lawn between rust-colored and green trees.", "薄雪覆盖草地，一张木长椅坐落在红褐色和绿色的树丛之间。"]
    },
    {
      file: "photography/tibet-01.webp", thumb: "photography/tibet-01-sm.webp",
      caption: ["Tibet", "西藏"],
      alt: ["Tiny figures gather by a lake below red mountain ridges and pink clouds.", "粉色云朵下，山脊被阳光染红，湖岸边站着小小的人影。"]
    },
    {
      file: "photography/tibet-02.webp", thumb: "photography/tibet-02-sm.webp",
      caption: ["Tibet", "西藏"],
      alt: ["Light catches a snow-covered summit above a dark ridge and a deep blue lake.", "阳光照亮远处的雪峰，山脊下是一片深蓝的湖水。"]
    },
    {
      file: "photography/liuzhou-01.webp", thumb: "photography/liuzhou-01-sm.webp",
      caption: ["Liuzhou", "柳州"],
      alt: ["An illuminated bridge spans the river below a skyline of hills and buildings at sunset.", "晚霞映红江面，桥灯亮起，远处是山峰与楼宇的剪影。"]
    }
  ],
  // 按课题组提供的项目清单列出。结题后将 completed 改为 true。
  funding: [
    {
      number: "桂科AD23026008", completed: true,
      project: ["Dynamics of pair correlations in Janus colloidal motors", "双面神胶体马达的对相关行为动力学机制研究"],
      wrapBefore: "对相关",
      agency: ["Department of Science and Technology of Guangxi Zhuang Autonomous Region", "广西壮族自治区科学技术厅"],
      program: ["Special Research Program for Young Innovators", "青年创新人才科研专项"]
    },
    {
      number: "2024GXNSFAA010215", completed: false,
      project: ["Mechanisms of light-controlled self-assembly of active colloids in two dimensions", "活性胶体光控二维自组装机制研究"],
      wrapBefore: "二维",
      agency: ["Department of Science and Technology of Guangxi Zhuang Autonomous Region", "广西壮族自治区科学技术厅"],
      program: ["General Program of the Natural Science Foundation of Guangxi", "广西自然科学基金面上项目"]
    },
    {
      number: "12464027", completed: false,
      project: ["How surface properties regulate the collective behavior of chemically driven active colloids", "表面性质对化学驱动活性胶体集群行为的调控机制研究"],
      wrapBefore: "集群行为",
      agency: ["National Natural Science Foundation of China", "国家自然科学基金委员会"],
      program: ["Fund for Less Developed Regions", "地区科学基金项目"]
    }
  ],
  groupPhotos: [
    {year: 2026, file: "group-2026.webp"},
    {year: 2023, file: "group-2023.jpg"}
  ],
  topics: [
    {
      id: "optics", name: ["Quantitative microscopy and optical control", "定量显微与光控"],
      filter: ["Microscopy & control", "定量显微与光控"],
      intro: ["How can a microscope both measure and control a particle’s motion?",
        "如何用显微镜同时测量和控制粒子的运动？"],
      text: ["We track the position and orientation of individual Janus particles frame by frame. This tells us whether a particle moves in the direction it faces. By projecting patterns of light onto the sample, we can activate particles in selected regions and measure how their paths change.",
        "我们从显微图像中逐帧识别 Janus 粒子的位置和取向，比较它的朝向与实际运动方向。把光图案投到样品上，还可以只激活特定区域内的粒子，测量它们的轨迹如何随光照变化。"]
    },
    {
      id: "active", name: ["Active colloids", "活性胶体"],
      intro: ["Why do active colloids move? Why do they move together? How can we control them?",
        "活性胶体为什么会自己运动？为什么会一起运动？我们如何控制它们？"],
      text: ["We study how active particles propel themselves, how they interact, and how these interactions give rise to collective behavior. By tailoring the shape and surface properties of active colloids and applying light or magnetic fields, we can control the motion of individual particles and entire swarms.",
        "我们研究活性粒子的自驱动机制、粒子之间的相互作用，以及这些相互作用如何产生集群行为。通过设计活性胶体的形貌和表面性质，结合光场、磁场等调控手段，我们可以控制单个粒子的运动和整个集群的行为。"],
      movie: "salt"
    },
    {
      id: "gels", name: ["Colloidal gels", "胶体凝胶"],
      intro: ["How does a particle network hold its weight, and when does it collapse?",
        "粒子网络如何支撑自身重量，又会在什么时候坍塌？"],
      text: ["Polymers in a suspension can make colloidal particles attract one another and form a network. We use confocal microscopy to count each particle’s neighbors and fluorescence imaging to follow the larger structures that move as a gel collapses under gravity.",
        "加入聚合物可以让悬浮液中的胶体粒子相互吸引，形成网络。我们用共聚焦显微镜统计每个粒子的近邻数，再用荧光显微镜观察凝胶在重力下坍塌时更大尺度的结构变化。"]
    }
  ],
  papers: [
    {
      id: "light", topic: "optics", year: 2026, journal: "Applied Optics", citation: "65, 12559–12568",
      title: "Tiered structured-light implementations for colloidal experiments on inverted microscopes",
      authors: "Fei Yang, Huiyue Liang, Beirong Liang, Xuemao Zhou",
      doi: "10.1364/AO.617944",
      heading: ["Writing with light and particles", "用光让粒子排成字母"],
      summary: ["A projected pattern guides hematite nanoparticles into letters. The same setup assembles particles into bands just 2 µm wide.",
        "将字母图案投到样品上，赤铁矿纳米粒子逐渐在受光区域拼出 GKS。同一套装置还能让粒子形成约 2 微米宽的条带。"],
      image: "light.webp", alt: ["Illustration of the optical path and projected patterns", "结构光投影光路与样品面图案示意图"],
      movie: "gks-full.mp4",
      caption: ["Hematite nanoparticles adhere to the coverslip in the illuminated regions. The grayscale recording shows elapsed experimental time and a 20 µm scale bar.",
        "赤铁矿纳米粒子在受光区域黏附于盖玻片上。灰度原片保留了实验时间和 20 微米标尺。"]
    },
    {
      id: "swimmer", topic: "active", year: 2025, journal: "Advanced Functional Materials", citation: "35, 2504218",
      title: "Remotely Programmable Multicolor-Emitting Microswimmer with Switchable Propulsion Modes",
      authors: "Salah Eddine Ghellab, Mahmoud Al-salihi, Xuemao Zhou, Lijie Lei, Daoguang Yan",
      doi: "10.1002/adfm.202504218",
      heading: ["A microswimmer that switches direction", "用光切换微游动体的推进方向"],
      summary: ["Switching ultraviolet light on and off changes which end of the swimmer leads. Repeated switches produce a zigzag path.",
        "开关紫外光，微游动体就会改变向前推进的一端。反复切换光照，便能观察到锯齿状的运动轨迹。"],
      image: "track.svg", alt: ["Illustrated path traced from the swimmer’s orientation marker", "根据视频中的取向标记绘制的微游动体轨迹示意图"],
      movie: "swimmer.mp4",
      caption: ["The red mark indicates the swimmer’s orientation. Watch how the direction of motion changes relative to the marked end.",
        "红色标记指示微游动体的取向。注意观察运动方向相对标记端的变化。"]
    },
    {
      id: "machines", topic: "active", year: 2023, journal: "Soft Matter", citation: "19, 9505–9510",
      title: "Active self-assembly of colloidal machines with passive rotational parts via coordination of phoresis and osmosis",
      authors: "Nan Yu, Zameer Hussain Shah, Majid Basharat, Shuo Wang, Xuemao Zhou, Guanhua Lin, Scott A. Edwards, Mingcheng Yang, Yongxiang Gao",
      doi: "10.1039/D3SM01451G"
    },
    {
      id: "orientation", topic: "optics", year: 2023, journal: "IEEE INCOFT", citation: "1–5",
      title: "Identifying the Orientation of Active Janus Colloids in Dilute Limit",
      authors: "Xuemao Zhou", doi: "10.1109/INCOFT60753.2023.10425399"
    },
    {
      id: "gel", topic: "gels", year: 2023, journal: "Journal of Colloid and Interface Science", short: "J. Colloid Interface Sci.", citation: "631, 155–164",
      title: "High salinity effects on the depletion attraction in colloid-polymer mixtures",
      authors: "Xuemao Zhou, Lijie Lei, Yongqi Zeng, Xikun Lu, Feng Liang, Libang Zhang, Guanhua Lin",
      doi: "10.1016/j.jcis.2022.10.164",
      heading: ["How salt weakens particle attraction", "盐为何削弱粒子间的吸引力"],
      summary: ["In a colloid–polymer mixture, adding salt shrinks the polymer coils and weakens the attraction they induce between particles.",
        "在研究的胶体与聚合物混合体系中，加盐会使聚合物线团收缩，进而削弱粒子间的耗尽吸引。"],
      image: "gel.webp", alt: ["Reconstruction of a colloidal gel with particles colored by coordination number", "按配位数着色的胶体凝胶三维重构图"],
      caption: ["Reconstructed gel network. Darker red particles have more nearest neighbors. The color scale indicates coordination number, from 0 to more than 6.",
        "胶体凝胶网络重构图。颜色越深，粒子的近邻越多。右侧色阶表示配位数，从 0 到大于 6。"]
    },
    {
      id: "cargo", topic: "active", year: 2023, journal: "Small", citation: "19, 2204260",
      title: "Cell-Mimic Directional Cargo Transportation in a Visible-Light-Activated Colloidal Motor/Lipid Tube System",
      authors: "Salah Eddine Ghellab, Xinyuan Zhang, Yicheng Yang, Shuo Wang, Majid Basharat, Xuemao Zhou, Lijie Lei, Ye Zhou, Yufeng Wang, Hui Fang, Yongxiang Gao",
      doi: "10.1002/smll.202204260"
    },
    {
      id: "velocity", topic: "active", year: 2022, journal: "Frontiers in Chemistry", citation: "10, 973961",
      title: "Estimating the velocity of chemically-driven Janus colloids considering the anisotropic concentration field",
      authors: "Lijie Lei, Rong Cheng, Yuxiu Zhou, Tiezhu Yang, Beirong Liang, Shuo Wang, Xinyuan Zhang, Guanhua Lin, Xuemao Zhou",
      doi: "10.3389/fchem.2022.973961"
    },
    {
      id: "salt", topic: "active", year: 2021, journal: "Physical Review Letters", citation: "127, 168001",
      title: "Ionic Effects in Ionic Diffusiophoresis in Chemically Driven Active Colloids",
      authors: "Xuemao Zhou, Shuo Wang, Longbin Xian, Zameer Hussain Shah, Yurou Li, Guanhua Lin, Yongxiang Gao",
      doi: "10.1103/PhysRevLett.127.168001",
      heading: ["Ions and propulsion reversal", "离子与推进方向的反转"],
      movie: "salt.mp4",
      caption: ["The four panels compare Janus particles in deionized water and at three concentrations of TMAH. Compare the direction of motion with the orientation of the dark cap.",
        "四个视野分别展示去离子水和三种四甲基氢氧化铵（TMAH）浓度下的 Janus 粒子。对比粒子的运动方向与深色端的朝向。"]
    },
    {
      id: "snowman", topic: "active", year: 2020, journal: "Chemical Communications", citation: "56, 15301–15304",
      title: "Highly efficient chemically-driven micromotors with controlled snowman-like morphology",
      authors: "Zameer Hussain Shah, Shuo Wang, Longbin Xian, Xuemao Zhou, Yi Chen, Guanhua Lin, Yongxiang Gao",
      doi: "10.1039/D0CC06812H"
    },
    {
      id: "collapse", topic: "gels", year: 2018, journal: "PhD thesis", citation: "University of Edinburgh",
      title: "The Onset of Gravitational Collapse of Colloidal Gels: An Optical Microscopy Study",
      authors: "Xuemao Zhou", url: "https://era.ed.ac.uk/items/40067630-16c3-4d7d-b27b-5729b60a96ca"
    }
  ]
};
