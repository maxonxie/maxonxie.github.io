export const siteConfig = {
  name: "MaxonXie(谢仲天)",
  shortName: "仲天",
  title: "操作系统工程师 — Linux 内核、发行版与 RISC-V",
  description:
    "MaxonXie(谢仲天) — 操作系统工程师，OpenCloudOS TOC、Circle Linux 联合创始人兼维护者，从事 RISC-V Agent CPU 基础软件研发。",
  accentColor: "#1d4ed8",
  social: {
    email: "james@cclinux.org",
    linkedin: "",
    twitter: "https://twitter.com/tiantia42026783",
    github: "https://github.com/maxonxie",
  },
  ui: {
    hello: "你好！👋",
    im: "我是",
    about: "关于我",
    projects: "项目",
    experience: "工作经历",
    education: "教育背景",
    interests: "兴趣爱好",
    copyright: "保留所有权利。",
    langLabel: "EN",
    langHref: "/",
  },
  aboutMe:
    "拥有二十年操作系统全栈经验 — 从 Linux 内核（龙芯）到桌面与服务器发行版，再到 RISC-V 基础软件。OpenCloudOS TOC 成员、原腾讯 OS 社区负责人、Circle Linux 联合创始人兼维护者。职业经历覆盖 Linux 服务器操作系统内核与发行版（TencentOS Server、OpenCloudOS、Circle Linux）、AIOS / AgenticOS，以及龙芯、SW64、海光、鲲鹏与 RISC-V 多架构移植。目前在为 RISC-V Agent CPU 研发基础软件（UEFI 固件与 OS 生态）。具身智能、机器人与大模型基础设施是 2025 年起我在业余时间持续投入的兴趣方向。",
  skills: [
    "Linux 内核",
    "RISC-V",
    "UEFI / EDK2",
    "设备驱动",
    "RPM 打包",
    "发行版发布工程",
    "AOSP / Android-x86",
    "C / 汇编",
    "Python / Shell",
    "vLLM / SGLang",
    "大模型基础设施",
    "信创 / OS 安全可靠",
  ],
  interests: [
    "篮球 — 年轻时打后卫",
    "台球（8 球）— 差不多三杆内能清台",
    "游泳 — 自由泳与蛙泳",
    "徒步 — 太白山（秦岭主峰）、北京凤凰岭与云南梅里雪山",
    "种菜园艺 — 老家在陕西宝鸡农村，盛产红富士与秦冠苹果、大红袍花椒；如今在北京打理一块荒地（豆角、黄瓜、西红柿、韭菜、小白菜、西瓜），周末带孩子除草浇水",
  ],
  projects: [
    {
      name: "Circle Linux",
      description:
        "企业级、生产可用的 Linux 发行版的联合创始人兼维护者。已成长为与 Rocky Linux、AlmaLinux 并驾齐驱的 CentOS 替代社区。主导 x86_64、aarch64、IBM s390x 与 ppc64le 多架构移植。",
      link: "https://www.cclinux.org",
      skills: ["Linux", "RPM", "Distro", "x86_64 / aarch64", "s390x / ppc64le"],
    },
    {
      name: "OpenCloudOS",
      description:
        "云原生操作系统 TOC / 维护者。负责基础设施、发布与 RISC-V SIG；将 OpenCloudOS Stream 移植到 RISC-V 平台（算能 SG2042、超睿 DP1000），并在 Stream 23（2026 年 5 月）加入进迭时空 K3 与 QEMU 10 支持。",
      link: "https://opencloudos.org/",
      skills: ["Linux", "云操作系统"],
    },
    {
      name: "如意社区 (RISC-V Ruyi Community)",
      description:
        "RISC-V 如意社区（2025）联合发起人、早期组织者之一；负责基础设施工作组。",
      link: "https://code.ruyicommunity.cn/risc-verse/wg-infrastructure/releng",
      skills: ["RISC-V", "社区"],
    },
    {
      name: "TencentOS Server",
      description:
        "服务器操作系统维护者；主导 TS3 / TS4 在海光、鲲鹏、龙芯、SW64 与 RISC-V 上的发布。",
      link: "https://www.tencentcloud.com/zh/products/ts",
      skills: ["Linux", "服务器操作系统"],
    },
    {
      name: "OpenAnolis (Anolis OS)",
      description:
        "在 UOS 期间主导 Anolis OS 7 研发 — OpenAnolis 社区的服务器操作系统。",
      link: "https://openanolis.cn/anolisos/7",
      skills: ["Linux", "服务器操作系统"],
    },
    {
      name: "OpenThos",
      description:
        "基于 Android-x86 的桌面操作系统，与清华大学陈渝教授、北京大学荆琦教授团队合作研发。",
      link: "https://github.com/openthos",
      skills: ["Android-x86", "AOSP"],
    },
    {
      name: "具身智能与大模型基础设施",
      description:
        "2025 年起的个人研究 — 从零复现 microduck（具身智能）并开源模型；动手实践 DeepSpeed、Megatron-LM、NVIDIA Dynamo；活跃于 LMCache、xPU-IO、SGLang 与 vLLM 社区。",
      link: "https://github.com/orgs/Open-Robotic/repositories",
      skills: ["具身智能", "大模型基础设施", "训练", "推理"],
    },
  ],
  experience: [
    {
      company: "恒一纪元 (Hengyi Jiyuan)",
      title: "RISC-V Agent CPU 基础软件",
      dateRange: "2026.10 – 至今",
      link: "https://www.hengyijiyuan.com/",
      bullets: [
        "RISC-V Agent CPU 的 UEFI 固件与操作系统软件生态，包括 Linux kernel、GCC、LLVM、edk2、edk2-platforms、OpenSBI",
        "同时学习芯片微架构理论，知识结构下沉 — 关注开源 <a href='https://github.com/OpenXiangShan/XiangShan' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>香山昆明湖 V3</a> RISC-V 核（北京开源芯片研究院）与清华何虎教授的 <a href='https://github.com/THU-DSP-LAB/ventus-gpgpu' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>乘影（Ventus）GPGPU</a>",
      ],
    },
    {
      company: "Tencent",
      title: "OS 社区研发负责人",
      dateRange: "2022.01 – 2026.09",
      bullets: [
        "主导 OpenCloudOS 与 TencentOS Server 研发（TS3/TS4、OC8/OC9），覆盖海光、鲲鹏、龙芯、SW64 与 RISC-V",
        "推动 AIOS：面向 NVIDIA、AMD、海光、昇腾、沐曦、寒武纪的 GPU 驱动与 AI SDK；vLLM/SGLang/KasanaLLM；DeepSeek 3FS 集成",
        "主导 Packages-Agent：以大模型驱动的操作系统维护（CVE、PR 分析、合并与测试）",
        "推动 CodeBuddy 在 TencentOS Server 与 OpenCloudOS 上的联合适配 — 已列入 CodeBuddy 的 Trusted By",
        "主导OS 安全可靠与工信部操作系统标准 — <a href='https://www.itsec.gov.cn/aqkkcp/cpgg/202509/t20250912_235645.html' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>TencentOS Server V4</a>、<a href='https://www.itsec.gov.cn/aqkkcp/cpgg/202405/t20240520_172866.html' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>V3</a>（Ⅰ级）、<a href='https://std.samr.gov.cn/gb/search/gbDetailed?id=5F6AFB193E7E7748E06397BE0A0A0B47' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>GB/T 25656-2026</a> 起草人",
        "2023 年底与算能启动 RISC-V 合作；2025 年联合超睿、奕斯伟、蓝芯算力、进迭时空、中兴微电子、达摩院与中科院软件所共同发起 RISC-V 如意社区",
      ],
    },
    {
      company: "Circle Linux",
      title: "联合创始人",
      dateRange: "2021 – 至今",
      bullets: [
        "从零打造企业级 Linux 发行版",
        "发展为重要 CentOS 替代社区",
      ],
    },
    {
      company: "万里红科技 (Wanlihong)",
      title: "操作系统工程师",
      dateRange: "2019 – 2021",
      bullets: [
        "原点 OS（OriginOS）在 Intel、兆芯、海光、飞腾与龙芯平台上的移植",
        "信创认证，覆盖 x86_64 / aarch64 / mips64el",
      ],
    },
    {
      company: "北京原点操作系统 (Origin OS)",
      title: "早期创业团队成员",
      dateRange: "2019（6 个月）",
      bullets: [
        "联合创办操作系统创业公司（原点 OS）",
        "约 6 个月后被万里红收购",
      ],
    },
    {
      company: "超卓科技（创业公司）",
      title: "PhoenixOS / Android 操作系统工程师",
      dateRange: "2017.12 – 2019",
      bullets: [
        "PhoenixOS（Android 桌面操作系统）— 内核驱动与蓝牙/WiFi 外设兼容",
        "基于 PhoenixOS 为 Mate 手机打造第二桌面",
        "支撑锤子 TNT 大屏产品",
        "Phoenix One — 基于高通骁龙 660（SDM660）平台的 Android 游戏盒子；特性移植 + exFAT/NTFS 支持",
        "LineageOS 移植到 AOSP",
      ],
    },
    {
      company: "一铭软件 (emindsoft)",
      title: "操作系统工程师",
      dateRange: "2015.08 – 2017.12",
      bullets: [
        "SW64 Linux 桌面发行版；龙芯（MIPS）服务器操作系统 — 内核/gcc/glibc/binutils 回移",
        "与清华、北大团队合作 OpenThos（Android-x86 桌面操作系统）",
        "主导 Java Web 版权管理系统（JeeSite）",
      ],
    },
    {
      company: "中标软件 / 麒麟 (NeoKylin)",
      title: "服务器内核工程师",
      dateRange: "2014.08 – 2015.08",
      bullets: [
        "内核缺陷修复、git 仓库管理、发布集成",
        "龙芯内核维护",
      ],
    },
  ],
  education: [
    {
      school: "西北工业大学明德学院",
      degree: "电子信息工程 学士",
      dateRange: "",
      achievements: [
        "模拟电路、数字电路、PCB 设计",
        "51 单片机、STM32、ARM 单板嵌入式开发",
      ],
    },
    {
      school: "职业培训",
      degree: "网络与 Linux",
      dateRange: "",
      achievements: [
        "Cisco CCNP / CCIE 课程",
        "RHCE（Red Hat）课程",
        "Linux + Android 嵌入式开发（三星 S5PC100）",
      ],
    },
  ],
};
