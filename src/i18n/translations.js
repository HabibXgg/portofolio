const translations = {
  en: {
    nav: {
      home: "START",
      about: "PLAYER",
      skills: "INVENTORY",
      experience: "QUEST LOG",
      projects: "TROPHIES",
      contact: "BOSS FIGHT",
    },
    hero: {
      greeting: "PLAYER 1 READY",
      name: "IRAWAN HABIB YULIANTO",
      roles: [
        "FULL STACK DEVELOPER",
        "WEB DEVELOPER",
        "BACKEND DEVELOPER",
        "FRONTEND DEVELOPER",
      ],
      subtitle: "FULL STACK WEB DEVELOPER",
      description:
        "A passionate web developer with expertise in building modern, scalable web applications. Computer Engineering graduate from Diponegoro University.",
      cta_projects: "START GAME",
      cta_contact: "HIGH SCORES",
      copyright: "© 2026 IHY STUDIOS",
      pressStart: "▶ PRESS START",
    },
    about: {
      title: "CHARACTER SELECT",
      subtitle: "STAGE 1",
      bio: `A Computer Engineering graduate from Diponegoro University with a strong passion for web development. Specializing in building robust, scalable, and user-friendly web applications using modern technologies.

With hands-on experience across the full development stack — from crafting responsive frontends with React, Next.js, and Vue.js, to building powerful backends with Laravel, Express.js, and Node.js.

Always eager to learn new technologies and tackle challenging quests.`,
      stats: {
        experience: "EXP YEARS",
        projects: "QUESTS DONE",
        technologies: "SKILLS",
      },
      charInfo: {
        name: "NAME",
        class: "CLASS",
        guild: "GUILD",
        classValue: "Full Stack Developer",
        guildValue: "Diponegoro University",
        level: "LV",
      },
    },
    skills: {
      title: "INVENTORY",
      subtitle: "STAGE 2",
      categories: {
        frontend: "⚔️ WEAPONS",
        backend: "🛡️ ARMOR",
        database: "🧪 POTIONS",
        tools: "🔧 TOOLS",
      },
      categoryDesc: {
        frontend: "Frontend Arsenal",
        backend: "Backend Defense",
        database: "Data Storage",
        tools: "Dev Equipment",
      },
    },
    experience: {
      title: "QUEST LOG",
      subtitle: "STAGE 3",
      jobs: [
        {
          title: "IT STAFF",
          company: "PT. Tri Usaha Sejahtera Pratama (TRUST)",
          type: "CONTRACT & INTERNSHIP",
          period: "NOV 2025 — PRESENT",
          location: "Sragen, Central Java · On-site",
          description: [
            "Developed a PWA for daily production report management",
            "Designed system for manager role to monitor production data",
            "Used Laravel + PHP for backend, Vue.js for frontend",
            "Implemented MySQL as primary database",
          ],
          tags: ["Laravel", "PHP", "Vue.js", "MySQL", "PWA"],
          stage: "STAGE 3-1",
          status: "IN PROGRESS",
        },
        {
          title: "FULL-STACK DEVELOPER",
          company: "PT Rekayasa Agromarin Indonesia",
          type: "INTERNSHIP",
          period: "JUL 2024 — JUL 2025",
          location: "Riau Islands · Remote",
          description: [
            "Developed admin panel for Web Dokter Ikan app",
            "Used Express.js for backend, Next.js for frontend",
            "Implemented MySQL database management system",
            "Built integrated web applications at scale",
          ],
          tags: ["Next.js", "Express.js", "MySQL", "Node.js"],
          stage: "STAGE 3-2",
          status: "COMPLETED",
        },
        {
          title: "BACK END DEVELOPER",
          company: "CV. Arshaka Jaya Kreasindo",
          type: "INTERNSHIP",
          period: "DEC 2023 — FEB 2024",
          location: "Semarang, Central Java · Hybrid",
          description: [
            "Developed backend for tourism reservation admin panel",
            "Built and managed admin backend using Laravel + MySQL",
            "Ensured smooth API integration with frontend team",
            "Gained strong experience in backend workflows",
          ],
          tags: ["Laravel", "MySQL", "REST API", "PHP"],
          stage: "STAGE 3-3",
          status: "COMPLETED",
        },
      ],
    },
    projects: {
      title: "TROPHY ROOM",
      subtitle: "STAGE 4",
      viewCode: "VIEW SOURCE",
      items: [
        {
          title: "PRODUCTION REPORT PWA",
          description:
            "A Progressive Web Application for daily production report management. Features real-time monitoring, production data management, and responsive design.",
          tags: ["Vue.js", "Laravel", "PHP", "MySQL", "PWA"],
          github: "https://github.com/HabibXgg",
          xp: "5000",
        },
        {
          title: "WEB DOKTER IKAN",
          description:
            "Comprehensive admin panel for the Web Dokter Ikan application. Fish health monitoring, diagnosis management, and role-based access control.",
          tags: ["Next.js", "Express.js", "MySQL", "Node.js"],
          github: "https://github.com/HabibXgg",
          xp: "4500",
        },
        {
          title: "TOURISM RESERVATION",
          description:
            "Backend system for a tourism reservation website admin panel. Reservation management, API integration, and robust admin dashboard.",
          tags: ["Laravel", "MySQL", "REST API", "PHP"],
          github: "https://github.com/HabibXgg",
          xp: "4000",
        },
      ],
    },
    contact: {
      title: "BOSS FIGHT",
      subtitle: "FINAL STAGE",
      description:
        "You've reached the final boss! Send a message to defeat it and unlock collaboration mode.",
      form: {
        name: "HERO NAME",
        email: "HERO EMAIL",
        message: "BATTLE CRY",
        send: "⚔️ ATTACK!",
      },
      menu: {
        fight: "FIGHT",
        magic: "MAGIC",
        item: "ITEM",
        run: "RUN",
      },
      info: {
        phone: "PHONE",
        email: "EMAIL",
      },
    },
    footer: {
      gameOver: "THANK YOU FOR PLAYING!",
      credits: "DEVELOPED BY",
      name: "IRAWAN HABIB YULIANTO",
      continueText: "CONTINUE?",
      rights: "ALL RIGHTS RESERVED",
    },
  },
  id: {
    nav: {
      home: "MULAI",
      about: "PEMAIN",
      skills: "INVENTORI",
      experience: "LOG MISI",
      projects: "TROFI",
      contact: "BOSS FIGHT",
    },
    hero: {
      greeting: "PEMAIN 1 SIAP",
      name: "IRAWAN HABIB YULIANTO",
      roles: [
        "FULL STACK DEVELOPER",
        "WEB DEVELOPER",
        "BACKEND DEVELOPER",
        "FRONTEND DEVELOPER",
      ],
      subtitle: "FULL STACK WEB DEVELOPER",
      description:
        "Seorang web developer yang bersemangat dengan keahlian membangun aplikasi web modern dan scalable. Lulusan Teknik Komputer Universitas Diponegoro.",
      cta_projects: "MULAI MAIN",
      cta_contact: "SKOR TINGGI",
      copyright: "© 2026 IHY STUDIOS",
      pressStart: "▶ TEKAN MULAI",
    },
    about: {
      title: "PILIH KARAKTER",
      subtitle: "STAGE 1",
      bio: `Lulusan Teknik Komputer dari Universitas Diponegoro dengan semangat tinggi di bidang pengembangan web. Mengkhususkan diri dalam membangun aplikasi web yang kokoh, scalable, dan ramah pengguna.

Dengan pengalaman langsung di seluruh development stack — dari frontend responsif dengan React, Next.js, dan Vue.js, hingga backend powerful dengan Laravel, Express.js, dan Node.js.

Selalu bersemangat mempelajari teknologi baru dan menyelesaikan tantangan-tantangan yang kompleks.`,
      stats: {
        experience: "THN EXP",
        projects: "MISI SELESAI",
        technologies: "KEAHLIAN",
      },
      charInfo: {
        name: "NAMA",
        class: "KELAS",
        guild: "GUILD",
        classValue: "Full Stack Developer",
        guildValue: "Universitas Diponegoro",
        level: "LV",
      },
    },
    skills: {
      title: "INVENTORI",
      subtitle: "STAGE 2",
      categories: {
        frontend: "⚔️ SENJATA",
        backend: "🛡️ ARMOR",
        database: "🧪 RAMUAN",
        tools: "🔧 PERALATAN",
      },
      categoryDesc: {
        frontend: "Arsenal Frontend",
        backend: "Pertahanan Backend",
        database: "Penyimpanan Data",
        tools: "Perlengkapan Dev",
      },
    },
    experience: {
      title: "LOG MISI",
      subtitle: "STAGE 3",
      jobs: [
        {
          title: "IT STAFF",
          company: "PT. Tri Usaha Sejahtera Pratama (TRUST)",
          type: "KONTRAK & MAGANG",
          period: "NOV 2025 — SEKARANG",
          location: "Sragen, Jawa Tengah · On-site",
          description: [
            "Mengembangkan PWA untuk manajemen laporan produksi harian",
            "Merancang sistem untuk peran manajer memantau data produksi",
            "Menggunakan Laravel + PHP untuk backend, Vue.js untuk frontend",
            "Mengimplementasikan MySQL sebagai database utama",
          ],
          tags: ["Laravel", "PHP", "Vue.js", "MySQL", "PWA"],
          stage: "STAGE 3-1",
          status: "BERLANGSUNG",
        },
        {
          title: "FULL-STACK DEVELOPER",
          company: "PT Rekayasa Agromarin Indonesia",
          type: "MAGANG",
          period: "JUL 2024 — JUL 2025",
          location: "Kepulauan Riau · Remote",
          description: [
            "Mengembangkan panel admin untuk aplikasi Web Dokter Ikan",
            "Menggunakan Express.js untuk backend, Next.js untuk frontend",
            "Mengimplementasikan sistem manajemen database MySQL",
            "Membangun aplikasi web terintegrasi secara scalable",
          ],
          tags: ["Next.js", "Express.js", "MySQL", "Node.js"],
          stage: "STAGE 3-2",
          status: "SELESAI",
        },
        {
          title: "BACK END DEVELOPER",
          company: "CV. Arshaka Jaya Kreasindo",
          type: "MAGANG",
          period: "DES 2023 — FEB 2024",
          location: "Semarang, Jawa Tengah · Hybrid",
          description: [
            "Mengembangkan backend untuk panel admin reservasi wisata",
            "Membangun dan mengelola backend admin dengan Laravel + MySQL",
            "Memastikan integrasi API yang lancar dengan tim frontend",
            "Mendapatkan pengalaman kuat dalam alur kerja backend",
          ],
          tags: ["Laravel", "MySQL", "REST API", "PHP"],
          stage: "STAGE 3-3",
          status: "SELESAI",
        },
      ],
    },
    projects: {
      title: "RUANG TROFI",
      subtitle: "STAGE 4",
      viewCode: "LIHAT KODE",
      items: [
        {
          title: "PRODUCTION REPORT PWA",
          description:
            "Progressive Web Application untuk manajemen laporan produksi harian. Dilengkapi monitoring real-time, manajemen data produksi, dan desain responsif.",
          tags: ["Vue.js", "Laravel", "PHP", "MySQL", "PWA"],
          github: "https://github.com/HabibXgg",
          xp: "5000",
        },
        {
          title: "WEB DOKTER IKAN",
          description:
            "Panel admin komprehensif untuk aplikasi Web Dokter Ikan. Monitoring kesehatan ikan, manajemen diagnosis, dan kontrol akses berbasis peran.",
          tags: ["Next.js", "Express.js", "MySQL", "Node.js"],
          github: "https://github.com/HabibXgg",
          xp: "4500",
        },
        {
          title: "SISTEM RESERVASI WISATA",
          description:
            "Sistem backend untuk panel admin website reservasi wisata. Manajemen reservasi, integrasi API, dan dashboard admin yang kokoh.",
          tags: ["Laravel", "MySQL", "REST API", "PHP"],
          github: "https://github.com/HabibXgg",
          xp: "4000",
        },
      ],
    },
    contact: {
      title: "BOSS FIGHT",
      subtitle: "STAGE AKHIR",
      description:
        "Kamu telah mencapai boss akhir! Kirim pesan untuk mengalahkannya dan membuka mode kolaborasi.",
      form: {
        name: "NAMA HERO",
        email: "EMAIL HERO",
        message: "SERUAN PERANG",
        send: "⚔️ SERANG!",
      },
      menu: {
        fight: "SERANG",
        magic: "SIHIR",
        item: "ITEM",
        run: "LARI",
      },
      info: {
        phone: "TELEPON",
        email: "EMAIL",
      },
    },
    footer: {
      gameOver: "TERIMA KASIH SUDAH BERMAIN!",
      credits: "DIKEMBANGKAN OLEH",
      name: "IRAWAN HABIB YULIANTO",
      continueText: "LANJUTKAN?",
      rights: "HAK CIPTA DILINDUNGI",
    },
  },
};

export default translations;
