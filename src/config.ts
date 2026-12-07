export const siteConfig = {
  name: "MaxonXie(谢仲天)",
  shortName: "Maxon",
  title: "Operating Systems Engineer — Linux Kernel, Distributions & RISC-V",
  description:
    "MaxonXie(谢仲天) — operating systems engineer, OpenCloudOS TOC, Circle Linux Co-Founder & Maintainer, building RISC-V Agent CPU base software.",
  accentColor: "#1d4ed8",
  social: {
    email: "james@cclinux.org",
    linkedin: "",
    twitter: "https://twitter.com/tiantia42026783",
    github: "https://github.com/maxonxie",
  },
  ui: {
    hello: "Hello! 👋",
    im: "I'm",
    about: "About",
    projects: "Projects",
    experience: "Experience",
    education: "Education",
    interests: "Interests",
    copyright: "All rights reserved.",
    langLabel: "中文",
    langHref: "/zh/",
  },
  aboutMe:
    "Operating systems engineer with two decades across the full OS stack — from the Linux kernel (Loongson) through desktop and server distributions to RISC-V base software. OpenCloudOS TOC, former Tencent OS community lead, and Co-Founder & Maintainer of Circle Linux. Professional work spans Linux server OS kernels and distributions (TencentOS Server, OpenCloudOS, Circle Linux), AIOS / AgenticOS, and multi-arch bring-up on Loongson, SW64, Hygon, Kunpeng and RISC-V. Currently building base software (UEFI firmware and OS ecosystem) for RISC-V Agent CPUs. Embodied AI, robotics and LLM infra are personal interests I've pursued in my spare time since 2025.",
  skills: [
    "Linux Kernel",
    "RISC-V",
    "UEFI / EDK2",
    "Device Drivers",
    "RPM Packaging",
    "Distro Release Engineering",
    "AOSP / Android-x86",
    "C / Assembly",
    "Python / Shell",
    "vLLM / SGLang",
    "LLM Infra",
    "信创 / OS 安全可靠",
  ],
  interests: [
    "Basketball — played as a guard in my younger days",
    "Billiards (8-ball) — can clear the table within ~3 shots",
    "Swimming — freestyle & breaststroke",
    "Hiking — Mount Taibai (Qinling's main peak), Beijing Fenghuangling & Meili Snow Mountain (Yunnan)",
    "Farming & gardening — hometown in rural Baoji, Shaanxi grows Red Fuji & Qinguan apples and Dahongpao Sichuan pepper; now tend an uncultivated plot in Beijing (green beans, cucumbers, tomatoes, chives, bok choy, watermelon) and weed & water with my kid on weekends",
  ],
  projects: [
    {
      name: "Circle Linux",
      description:
        "Co-Founder & Maintainer of an enterprise-grade, production-ready Linux distribution. Grown into a key CentOS-alternative community alongside Rocky Linux and AlmaLinux. Led multi-arch bring-up across x86_64, aarch64, IBM s390x and ppc64le.",
      link: "https://www.cclinux.org",
      skills: ["Linux", "RPM", "Distro", "x86_64 / aarch64", "s390x / ppc64le"],
    },
    {
      name: "OpenCloudOS",
      description:
        "TOC / Maintainer of a cloud-native operating system. Led Infrastructure, Release and RISC-V SIG; brought OpenCloudOS Stream to RISC-V platforms (SOPHGO SG2042, 超睿 DP1000), and added 进迭时空 K3 + QEMU 10 support in Stream 23 (May 2026).",
      link: "https://opencloudos.org/",
      skills: ["Linux", "Cloud OS"],
    },
    {
      name: "如意社区 (RISC-V Ruyi Community)",
      description:
        "Co-founder and one of the early organizers of the RISC-V Ruyi community (2025); led the Infrastructure working group.",
      link: "https://code.ruyicommunity.cn/risc-verse/wg-infrastructure/releng",
      skills: ["RISC-V", "Community"],
    },
    {
      name: "TencentOS Server",
      description:
        "Maintainer of a server operating system; drove TS3 / TS4 releases across Hygon, Kunpeng, Loongson, SW64 and RISC-V.",
      link: "https://www.tencentcloud.com/zh/products/ts",
      skills: ["Linux", "Server OS"],
    },
    {
      name: "OpenAnolis (Anolis OS)",
      description:
        "Led Anolis OS 7 R&D while at UOS — a server OS for the OpenAnolis community.",
      link: "https://openanolis.cn/anolisos/7",
      skills: ["Linux", "Server OS"],
    },
    {
      name: "OpenThos",
      description:
        "Android-x86 based desktop OS, built in collaboration with Tsinghua University's Prof. Chen Yu and Peking University's Prof. Jing Qi.",
      link: "https://github.com/openthos",
      skills: ["Android-x86", "AOSP"],
    },
    {
      name: "Embodied AI & LLM Infra",
      description:
        "Personal research since 2025 — reproduced microduck (embodied AI) from scratch and released open-source models; hands-on with DeepSpeed, Megatron-LM, NVIDIA Dynamo; active in the LMCache, xPU-IO, SGLang and vLLM communities.",
      link: "https://github.com/orgs/Open-Robotic/repositories",
      skills: ["Embodied AI", "LLM Infra", "Training", "Inference"],
    },
  ],
  experience: [
    {
      company: "恒一纪元 (Hengyi Jiyuan)",
      title: "RISC-V Agent CPU Base Software",
      dateRange: "2026.10 – Present",
      link: "https://www.hengyijiyuan.com/",
      bullets: [
        "UEFI firmware and OS software ecosystem for RISC-V Agent CPUs, including Linux kernel, GCC, LLVM, edk2, edk2-platforms, OpenSBI",
        "Also studying chip microarchitecture theory, deepening the knowledge foundation — following the open-source <a href='https://github.com/OpenXiangShan/XiangShan' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>XiangShan Kunminghu V3</a> RISC-V core (Beijing Institute of Open Source Chip) and Tsinghua Prof. He Hu's <a href='https://github.com/THU-DSP-LAB/ventus-gpgpu' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>Chengying (Ventus) GPGPU</a>",
      ],
    },
    {
      company: "Tencent",
      title: "OS Community R&D Lead",
      dateRange: "2022.01 – 2026.09",
      bullets: [
        "Led OpenCloudOS & TencentOS Server R&D (TS3/TS4, OC8/OC9) across Hygon, Kunpeng, Loongson, SW64 and RISC-V",
        "Drove AIOS: GPU driver & AI SDK for NVIDIA, AMD, 海光, 昇腾, 沐曦, 寒武纪; vLLM/SGLang/KasanaLLM; DeepSeek 3FS integration",
        "Led Packages-Agent: LLM-driven OS maintenance (CVE, PR analysis, merge & test)",
        "Drove the CodeBuddy joint adaptation on TencentOS Server & OpenCloudOS — listed in CodeBuddy's Trusted By",
        "Led OS 安全可靠 and MIIT OS standards — <a href='https://www.itsec.gov.cn/aqkkcp/cpgg/202509/t20250912_235645.html' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>TencentOS Server V4</a>、<a href='https://www.itsec.gov.cn/aqkkcp/cpgg/202405/t20240520_172866.html' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>V3</a>（Ⅰ级）、<a href='https://std.samr.gov.cn/gb/search/gbDetailed?id=5F6AFB193E7E7748E06397BE0A0A0B47' target='_blank' rel='noopener noreferrer' style='color:#1d4ed8;text-decoration:underline'>GB/T 25656-2026</a> 起草人",
        "Started RISC-V work with SOPHGO in late 2023; co-founded the RISC-V Ruyi community (2025) with 超睿, 奕斯伟, 蓝芯算力, 进迭时空, 中兴微电子, 达摩院 and 中科院软件所",
      ],
    },
    {
      company: "Circle Linux",
      title: "Co-Founder",
      dateRange: "2021 – Present",
      bullets: [
        "Built an enterprise-grade Linux distribution from scratch",
        "Grew it into a key CentOS-alternative community",
      ],
    },
    {
      company: "万里红科技 (Wanlihong)",
      title: "OS Engineer",
      dateRange: "2019 – 2021",
      bullets: [
        "OriginOS on Intel, 兆芯, 海光, 飞腾 and Loongson platforms",
        "信创 certification across x86_64 / aarch64 / mips64el",
      ],
    },
    {
      company: "北京原点操作系统 (Origin OS)",
      title: "Early Founding Team Member",
      dateRange: "2019 (6 months)",
      bullets: [
        "Co-founded an operating-system startup (OriginOS)",
        "Acquired by 万里红 (Wanlihong) after about 6 months",
      ],
    },
    {
      company: "超卓科技 (Chaozhuo, startup)",
      title: "PhoenixOS / Android OS Engineer",
      dateRange: "2017.12 – 2019",
      bullets: [
        "PhoenixOS (Android desktop OS) — kernel drivers and peripheral (BT/WiFi) compatibility",
        "Built a PhoenixOS-based second desktop for Mate phones",
        "Powered the Smartisan TNT large-screen product",
        "Phoenix One — an Android gaming box on the Qualcomm Snapdragon 660 (SDM660) platform; feature porting + exFAT/NTFS support",
        "LineageOS porting to AOSP",
      ],
    },
    {
      company: "一铭软件 (emindsoft)",
      title: "OS Engineer",
      dateRange: "2015.08 – 2017.12",
      bullets: [
        "SW64 Linux desktop distribution; Loongson (MIPS) server OS — kernel/gcc/glibc/binutils backports",
        "OpenThos (Android-x86 desktop OS) with Tsinghua & Peking University teams",
        "Led Java Web copyright-management system (JeeSite)",
      ],
    },
    {
      company: "中标软件 / 麒麟 (NeoKylin)",
      title: "Server Kernel Engineer",
      dateRange: "2014.08 – 2015.08",
      bullets: [
        "Kernel bug fixes, git repo management, release integration",
        "Loongson kernel maintenance",
      ],
    },
  ],
  education: [
    {
      school: "西北工业大学明德学院",
      degree: "B.S. in Electronic Information Engineering",
      dateRange: "",
      achievements: [
        "Analog & digital circuits, PCB design",
        "51 MCU, STM32, ARM single-board embedded development",
      ],
    },
    {
      school: "Professional Training",
      degree: "Networking & Linux",
      dateRange: "",
      achievements: [
        "Cisco CCNP / CCIE courses",
        "RHCE (Red Hat) courses",
        "Linux + Android embedded development (Samsung S5PC100)",
      ],
    },
  ],
};
