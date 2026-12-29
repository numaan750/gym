export const localeCodes = [
  "us",
  "uk",
  "de",
  "fr",
  "ru",
  "cn",
  "br",
  "jp",
  "mx",
  "vn",
  "it",
  "sa",
];

export const localeSettings = {
  us: {
    htmlLang: "en-US",
    openGraphLocale: "en_US",
    currency: "USD",
    countryName: "United States",
  },
  uk: {
    htmlLang: "en-GB",
    openGraphLocale: "en_GB",
    currency: "GBP",
    countryName: "United Kingdom",
  },
  de: {
    htmlLang: "de-DE",
    openGraphLocale: "de_DE",
    currency: "EUR",
    countryName: "Deutschland",
  },
  fr: {
    htmlLang: "fr-FR",
    openGraphLocale: "fr_FR",
    currency: "EUR",
    countryName: "France",
  },
  ru: {
    htmlLang: "ru-RU",
    openGraphLocale: "ru_RU",
    currency: "RUB",
    countryName: "Россия",
  },
  cn: {
    htmlLang: "zh-CN",
    openGraphLocale: "zh_CN",
    currency: "CNY",
    countryName: "中国",
  },
  br: {
    htmlLang: "pt-BR",
    openGraphLocale: "pt_BR",
    currency: "BRL",
    countryName: "Brasil",
  },
  jp: {
    htmlLang: "ja-JP",
    openGraphLocale: "ja_JP",
    currency: "JPY",
    countryName: "日本",
  },
  mx: {
    htmlLang: "es-MX",
    openGraphLocale: "es_MX",
    currency: "MXN",
    countryName: "México",
  },
  vn: {
    htmlLang: "vi-VN",
    openGraphLocale: "vi_VN",
    currency: "VND",
    countryName: "Việt Nam",
  },
  it: {
    htmlLang: "it-IT",
    openGraphLocale: "it_IT",
    currency: "EUR",
    countryName: "Italia",
  },
  sa: {
    htmlLang: "ar-SA",
    openGraphLocale: "ar_SA",
    currency: "SAR",
    countryName: "المملكة العربية السعودية",
    direction: "rtl",
  },
};

const us = {
  metadata: {
    title: "Workout Planner – Build a Routine You’ll Love | LiftPlan",
    description:
      "Use LiftPlan’s Workout Planner to build a weekly routine for home or the gym, track your progress, and stay consistent. Download LiftPlan on iPhone today.",
    imageAlt: "LiftPlan workout planner app screens on iPhone",
  },
  appDescription:
    "Use the LiftPlan Workout Planner to build a weekly routine around your goals, train at home or in the gym, and track every session.",
  navigation: {
    home: "Home",
    about: "About",
    workouts: "Workouts",
    progress: "Progress",
    features: "Features",
    blog: "Blog",
    contact: "Contact",
    download: "DOWNLOAD APP",
    downloadAria: "Download the LiftPlan app from the Apple App Store",
    logoAlt: "LiftPlan",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    mobileMenu: "Mobile navigation",
  },
  footer: {
    downloadButton: "DOWNLOAD APP",
    downloadTitle: "Download LiftPlan App",
    downloadDescription:
      "Perfect for every fitness journey—create personalized workout plans, build muscle, and track your daily activity.",
    links: {
      home: "Home",
      blog: "Blog",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      health: "Health Disclaimer",
      cookies: "Cookie Policy",
      contact: "Contact Us",
    },
    copyright: "© 2026 LiftPlan. Built with",
    copyrightSuffix: "by Devsrank Pvt. Ltd.",
    rights: "All rights reserved",
    logoAlt: "LiftPlan Logo",
    downloadAria: "Download the LiftPlan app from the Apple App Store",
  },
  hero: {
    badge: "HOME & GYM TRAINING",
    titleFirst: "Workout",
    titleSecond: "Planner",
    description:
      "Use the LiftPlan Workout Planner to build a weekly routine around your goals, train at home or in the gym, and track every session.",
    button: "Build My Plan",
    buttonAria: "Build my plan with LiftPlan on the App Store",
    imageAlt: "Athlete training with battle ropes",
  },
  planner: {
    introTitle: "What Is a Workout Planner?",
    schemaName: "How to plan and track workouts with LiftPlan",
    intro:
      "A workout planner is a tool for deciding when to train and which exercises to do each day. LiftPlan combines your weekly schedule with a workout log so you can compare what you planned with what you actually did.",
    stepsTitle: "How It Works",
    steps: [
      {
        title: "Choose your goal",
        text: "Tell LiftPlan your experience level and what you want to work on, such as building muscle or improving endurance.",
      },
      {
        title: "Plan your week",
        text: "Pick the days you can train. For example, you could plan a full-body gym session on Tuesday and a bodyweight workout at home on Saturday.",
      },
      {
        title: "Track each workout",
        text: "Log each session in LiftPlan. At the end of the week, check your workout history to see which days worked best for you.",
      },
    ],
  },
  routines: {
    title: "Weekly Workout Routines",
    description:
      "A workout split groups exercises by training day. Compare full-body routines with splits that focus on different muscle groups.",
    items: [
      {
        title: "Full Body",
        text: "Train several muscle groups in one session.",
        alt: "Full Body workout",
        image: "/home-images/FULL-BODY.png",
        iconSvg: "/home-images/FULL-BODY.svg",
        isSide: true,
      },
      {
        title: "Bro Split",
        text: "Focus on one muscle group per session.",
        alt: "Bro Split workout",
        image: "/home-images/BRO-SPLIT.png",
        IconName: "dumbbell",
      },
      {
        title: "Arnold Split",
        text: "Pair chest and back exercises on the same day.",
        alt: "Arnold Split workout",
        image: "/home-images/ARNOLD-SPLIT.png",
        IconName: "weightLifting",
      },
      {
        title: "Push Pull",
        text: "Separate pushing and pulling exercises.",
        alt: "Push Pull workout",
        image: "/home-images/PUSH-PULL.png",
        IconName: "biceps",
      },
      {
        title: "Upper Lower",
        text: "Alternate upper-body and lower-body days.",
        alt: "Upper Lower workout",
        image: "/home-images/UPPER-LOWER.png",
        IconName: "running",
        isSide: true,
      },
    ],
  },
  features: {
    title: "Workout Planner Features",
    description:
      "Plan your training sessions and keep track of daily activity between workouts.",
    items: [
      {
        title: "Personalized Workout Plans",
        text: "Choose a goal and experience level to get a personalized workout plan that fits the time you have each week.",
        alt: "Personalized workout plan",
        image: "/home-images/PERSONALIZED-PLANS.png",
      },
      {
        title: "Muscle Builder",
        text: "Find strength training exercises by muscle group so you can plan what to work on in your next gym session.",
        alt: "Muscle builder feature",
        image: "/home-images/STEP-COUNTER.png",
      },
      {
        title: "Step Counter",
        text: "See how far you walk and how many steps you take each day, including days between workouts.",
        alt: "Daily step counter",
        image: "/home-images/BMI-CALCULATOR.png",
      },
      {
        title: "BMI Calculator",
        text: "Enter your height and weight to calculate your body mass index (BMI) alongside your other measurements.",
        alt: "BMI calculator",
        image: "/home-images/MUSCLE-BUILDER.png",
      },
    ],
  },
  goals: {
    title: "Workout Plans by Goal",
    description:
      "Choose the goal that matters most to you right now, from building muscle to improving endurance.",
    items: [
      { title: "Weight Loss", image: "/home-images/WEIGHT-LOSE.png", icon: "fire" },
      { title: "Muscle Gain", image: "/home-images/MUSCLE-GAIN.png", icon: "biceps" },
      { title: "Body Toning", image: "/home-images/BODY-TONING.png", icon: "dumbbell" },
      { title: "Endurance", image: "/home-images/ENDURANCE.png", icon: "bolt" },
    ],
  },
  progress: {
    title: "See Your Progress",
    description:
      "Track your workouts, performance and fitness milestones with detailed insights",
    trackTitle: "Track Performance",
    imageAlt: "Shoulder, back, belly and thigh progress points",
    stats: [
      "Workout History",
      "Performance Stats",
      "Body Measurements",
      "Achievement & Milestones",
    ],
  },
  explore: {
    title: "Home and Gym Workouts",
    description: "Find a way to train that fits your space, equipment, and goals.",
    appStoreAria: "Open LiftPlan App Store listing for",
    items: [
      {
        label: "No Equipment",
        title: "Bodyweight training",
        text: "Train anywhere with moves that use your own body weight to build strength and control.",
        alt: "Bodyweight training",
        image: "/home-images/Bodyweight-training.png",
      },
      {
        label: "Gym Equipment",
        title: "Gym strength",
        text: "Build a routine around dumbbells, barbells, or machines and work toward lifting more over time.",
        alt: "Gym strength training",
        image: "/home-images/Gym-strength.png",
      },
      {
        label: "Cardio & Circuits",
        title: "Conditioning",
        text: "Mix short bursts of effort with recovery to build stamina for longer sessions.",
        alt: "Cardio and conditioning workout",
        image: "/home-images/Conditioning.png",
      },
    ],
  },
  about: {
    title: "About Us",
    description:
      "We’re on a mission to make fitness simpler, smarter, and accessible to everyone, empowering you to build healthy habits and achieve your personal fitness goals.",
    quote:
      "“At Workout Planner, we believe fitness should be simple, personalized, and accessible to everyone. Our mission is to empower individuals to take control of their health, build confidence, and achieve their fitness goals without unnecessary complexity.”",
    imageAlts: [
      "Athlete doing cable fly",
      "Athlete lifting a dumbbell",
      "Athlete standing at sunset",
    ],
  },
  download: {
    title: "Build Your First Workout Plan",
    description:
      "Download LiftPlan on your iPhone, choose your goal, and plan your first week of training.",
    button: "Download on the App Store",
    buttonAria: "Download the LiftPlan app from the Apple App Store",
    note: "Free to download on iPhone.",
    imageAlt: "LiftPlan app screens",
  },
  reviews: {
    title: "Users Feedback",
    description: "See how workout planner is helping people reach their fitness goal.",
    ratingLabel: "Rated {rating} out of 5",
    items: [
      {
        rating: 5,
        name: "Jessica Miller",
        text: "I love how simple and organized everything is. The step counter and personalized workouts keep me motivated to stay active throughout the day. Highly Recommended!",
      },
      {
        rating: 5,
        name: "Michael Anderson",
        text: "This app has completely changed the way I work out. The personalized plans make it easy to stay consistent, and I love tracking my progress every day.",
        featured: true,
      },
      {
        rating: 5,
        name: "Daniel Wilson",
        text: "The muscle builder feature is fantastic! I can focus on specific muscle groups and follow structured workouts without having to plan everything myself.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Find answers about planning your first week, choosing exercises and tracking your workouts in LiftPlan.",
    imageAlt: "Athlete doing dumbbell curls",
    items: [
      {
        question: "How do I make a weekly workout plan as a beginner?",
        answer:
          "Start with the days you can consistently set aside. For example, if Tuesday and Saturday are open, choose the beginner level in LiftPlan and plan a full-body routine for each day.",
      },
      {
        question: "Can I plan home workouts without equipment?",
        answer:
          "Yes. Choose bodyweight exercises for your home routine. You can put together a session with movements like squats, push-ups and planks.",
      },
      {
        question: "What is the difference between a workout planner and a workout tracker?",
        answer:
          "A planner shows what you intend to do next. A tracker records the sessions you completed. LiftPlan lets you do both in one app.",
      },
      {
        question: "How can I organize a gym routine by muscle group?",
        answer:
          "Choose a workout split that suits your schedule. An upper/lower split separates upper-body sessions from leg days. A push/pull split groups exercises by movement.",
      },
      {
        question: "How do I check my progress in LiftPlan?",
        answer:
          "Open your workout history to compare completed sessions across weeks. You can also review performance stats, body measurements and milestones.",
      },
    ],
  },
  contact: {
    title: "Contact Us",
    description: "Get help with LiftPlan, share feedback, or ask about partnerships.",
    badge: "LIFTPLAN SUPPORT",
    detailsTitle: "What can we help with?",
    detailsDescription: "Add a few details so the team can understand your request.",
    emailLabel: "Email Address",
    locationLabel: "Location",
    phoneLabel: "Phone Number",
    email: "hello@devsrank.com",
    location: "Faisalabad, Pakistan",
    phone: "+92 (300) 1234 968",
    form: {
      loadingForm: "Contact form loading…",
      title: "Send us a message",
      firstName: "First name",
      firstNamePlaceholder: "Enter your name",
      lastName: "Last name",
      lastNamePlaceholder: "Enter your last name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      subject: "Subject",
      subjectPlaceholder: "Enter your subject...",
      phone: "Phone number",
      phonePlaceholder: "000000000",
      message: "Message",
      messagePlaceholder: "Tell us how we can help",
      security: "Security check",
      loadingCaptcha: "Loading code...",
      unavailableCaptcha: "Code unavailable",
      captchaLabel: "Enter the 6 characters shown above",
      captchaAlt: "CAPTCHA code",
      captchaPlaceholder: "Example: aB3xY7",
      refreshCaptcha: "Refresh CAPTCHA code",
      newCode: "New code",
      submissionReceived: "Submission received",
      successTitle: "Message sent",
      successBody: "Thank you for contacting LiftPlan.",
      sending: "Sending...",
      send: "Send Message",
      captchaLoadError: "CAPTCHA could not be loaded. Please try again.",
      sendError: "Your message could not be sent. Please try again.",
    },
  },
};

function mapStrings(value, transform) {
  if (typeof value === "string") return transform(value);
  if (Array.isArray(value)) return value.map((item) => mapStrings(item, transform));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        mapStrings(item, transform),
      ]),
    );
  }
  return value;
}

const uk = mapStrings(us, (value) => {
  if (value.startsWith("/home-images/")) return value;
  return value
    .replace(/\bpersonalized\b/gi, (word) =>
      word[0] === word[0].toUpperCase() ? "Personalised" : "personalised",
    )
    .replace(/\bpersonalize\b/gi, "personalise")
    .replace(/\bpersonalizing\b/gi, "personalising")
    .replace(/\borganize\b/gi, "organise")
    .replace(/\borganized\b/gi, "organised")
    .replace(/\borganizing\b/gi, "organising")
    .replace(/\bprogram\b/gi, "programme")
    .replace(/\bcenter\b/gi, "centre")
    .replace(/\bfavorite\b/gi, "favourite");
});
uk.metadata = {
  ...uk.metadata,
  title: "Workout Planner – Build a Routine You’ll Love | LiftPlan",
  description:
    "Use LiftPlan’s Workout Planner to build a weekly routine for home or the gym, track your progress, and stay consistent. Download LiftPlan on iPhone today.",
};
uk.navigation = { ...uk.navigation, workouts: "Training" };
uk.footer = {
  ...uk.footer,
  downloadDescription:
    "Perfect for every fitness journey—create personalised workout plans, build muscle, and track your daily activity.",
};

const de = {
  metadata: {
    title: "Trainingsplaner – Erstelle deinen Trainingsplan | LiftPlan",
    description:
      "Erstelle mit dem Trainingsplaner von LiftPlan einen Wochenplan für zu Hause oder das Fitnessstudio, verfolge deine Fortschritte und bleib am Ball. Lade LiftPlan für dein iPhone herunter.",
    imageAlt: "Bildschirme der LiftPlan-Trainingsplaner-App auf einem iPhone",
  },
  appDescription:
    "Erstelle mit dem LiftPlan-Trainingsplaner einen Wochenplan passend zu deinen Zielen, trainiere zu Hause oder im Fitnessstudio und protokolliere jedes Training.",
  navigation: {
    home: "Startseite",
    about: "Über uns",
    workouts: "Training",
    progress: "Fortschritt",
    features: "Funktionen",
    blog: "Blog",
    contact: "Kontakt",
    download: "APP LADEN",
    downloadAria: "LiftPlan im Apple App Store herunterladen",
    logoAlt: "LiftPlan",
    openMenu: "Navigationsmenü öffnen",
    closeMenu: "Navigationsmenü schließen",
    mobileMenu: "Mobile Navigation",
  },
  footer: {
    downloadButton: "APP LADEN",
    downloadTitle: "LiftPlan-App herunterladen",
    downloadDescription:
      "Für jedes Fitnessziel: Erstelle persönliche Trainingspläne, baue Muskeln auf und behalte deine tägliche Aktivität im Blick.",
    links: {
      home: "Startseite",
      blog: "Blog",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      health: "Gesundheitshinweis",
      cookies: "Cookie-Richtlinie",
      contact: "Kontakt",
    },
    copyright: "© 2026 LiftPlan. Erstellt mit",
    copyrightSuffix: "von Devsrank Pvt. Ltd.",
    rights: "Alle Rechte vorbehalten",
    logoAlt: "LiftPlan-Logo",
    downloadAria: "LiftPlan im Apple App Store herunterladen",
  },
  hero: {
    badge: "TRAINING ZU HAUSE & IM FITNESSSTUDIO",
    titleFirst: "Trainings",
    titleSecond: "planer",
    description:
      "Erstelle mit dem LiftPlan-Trainingsplaner einen Wochenplan passend zu deinen Zielen, trainiere zu Hause oder im Fitnessstudio und protokolliere jedes Training.",
    button: "Plan erstellen",
    buttonAria: "Mit LiftPlan im App Store meinen Trainingsplan erstellen",
    imageAlt: "Athlet beim Training mit Battle Ropes",
  },
  planner: {
    introTitle: "Was ist ein Trainingsplaner?",
    schemaName: "So planst und protokollierst du dein Training mit LiftPlan",
    intro:
      "Mit einem Trainingsplaner legst du fest, wann du trainierst und welche Übungen du an den einzelnen Tagen machst. LiftPlan verbindet deinen Wochenplan mit einem Trainingstagebuch. So kannst du vergleichen, was du geplant und tatsächlich gemacht hast.",
    stepsTitle: "So funktioniert es",
    steps: [
      {
        title: "Wähle dein Ziel",
        text: "Teile LiftPlan deine Trainingserfahrung und dein Ziel mit, zum Beispiel Muskelaufbau oder mehr Ausdauer.",
      },
      {
        title: "Plane deine Woche",
        text: "Wähle die Tage aus, an denen du trainieren kannst. Plane zum Beispiel für Dienstag ein Ganzkörpertraining im Fitnessstudio und für Samstag ein Training mit dem eigenen Körpergewicht zu Hause.",
      },
      {
        title: "Protokolliere jedes Training",
        text: "Halte jede Einheit in LiftPlan fest. Vergleiche am Ende der Woche deine Trainingsübersicht und finde heraus, welche Tage für dich am besten funktioniert haben.",
      },
    ],
  },
  routines: {
    title: "Trainingspläne für jede Woche",
    description:
      "Ein Trainingssplit verteilt Übungen auf verschiedene Trainingstage. Vergleiche Ganzkörpertraining mit Plänen, die einzelne Muskelgruppen in den Mittelpunkt stellen.",
    items: [
      {
        title: "Ganzkörper",
        text: "Trainiere mehrere Muskelgruppen in einer Einheit.",
        alt: "Ganzkörpertraining",
        image: "/home-images/FULL-BODY.png",
        iconSvg: "/home-images/FULL-BODY.svg",
        isSide: true,
      },
      {
        title: "Bro-Split",
        text: "Konzentriere dich pro Training auf eine Muskelgruppe.",
        alt: "Bro-Split-Training",
        image: "/home-images/BRO-SPLIT.png",
        IconName: "dumbbell",
      },
      {
        title: "Arnold-Split",
        text: "Kombiniere Brust- und Rückenübungen am selben Tag.",
        alt: "Arnold-Split-Training",
        image: "/home-images/ARNOLD-SPLIT.png",
        IconName: "weightLifting",
      },
      {
        title: "Push-Pull",
        text: "Teile Druck- und Zugübungen auf verschiedene Trainingstage auf.",
        alt: "Push-Pull-Training",
        image: "/home-images/PUSH-PULL.png",
        IconName: "biceps",
      },
      {
        title: "Oberkörper-Unterkörper",
        text: "Wechsle zwischen Oberkörper- und Unterkörpertagen.",
        alt: "Oberkörper- und Unterkörpertraining",
        image: "/home-images/UPPER-LOWER.png",
        IconName: "running",
        isSide: true,
      },
    ],
  },
  features: {
    title: "Funktionen des Trainingsplaners",
    description:
      "Plane deine Trainingseinheiten und behalte deine tägliche Aktivität zwischen den Workouts im Blick.",
    items: [
      {
        title: "Persönliche Trainingspläne",
        text: "Wähle ein Ziel und dein Erfahrungsniveau aus, um einen Trainingsplan zu erhalten, der zu deiner verfügbaren Zeit passt.",
        alt: "Persönlicher Trainingsplan",
        image: "/home-images/PERSONALIZED-PLANS.png",
      },
      {
        title: "Muskelaufbau",
        text: "Finde Kraftübungen nach Muskelgruppe und plane, woran du bei deinem nächsten Training im Fitnessstudio arbeiten möchtest.",
        alt: "Funktion für Muskelaufbau",
        image: "/home-images/STEP-COUNTER.png",
      },
      {
        title: "Schrittzähler",
        text: "Sieh, wie weit du jeden Tag gehst und wie viele Schritte du machst – auch an trainingsfreien Tagen.",
        alt: "Täglicher Schrittzähler",
        image: "/home-images/BMI-CALCULATOR.png",
      },
      {
        title: "BMI-Rechner",
        text: "Gib deine Größe und dein Gewicht ein, um deinen Body-Mass-Index (BMI) zusammen mit weiteren Messwerten zu berechnen.",
        alt: "BMI-Rechner",
        image: "/home-images/MUSCLE-BUILDER.png",
      },
    ],
  },
  goals: {
    title: "Trainingspläne nach Ziel",
    description:
      "Wähle dein aktuelles Ziel – vom Muskelaufbau bis zur Verbesserung deiner Ausdauer.",
    items: [
      { title: "Abnehmen", image: "/home-images/WEIGHT-LOSE.png", icon: "fire" },
      { title: "Muskeln aufbauen", image: "/home-images/MUSCLE-GAIN.png", icon: "biceps" },
      { title: "Körper straffen", image: "/home-images/BODY-TONING.png", icon: "dumbbell" },
      { title: "Ausdauer", image: "/home-images/ENDURANCE.png", icon: "bolt" },
    ],
  },
  progress: {
    title: "Sieh deine Fortschritte",
    description:
      "Verfolge deine Trainings, deine Leistung und deine Fitnessziele mit detaillierten Einblicken.",
    trackTitle: "Leistung verfolgen",
    imageAlt: "Fortschrittspunkte für Schultern, Rücken, Bauch und Oberschenkel",
    stats: [
      "Trainingsverlauf",
      "Leistungsstatistiken",
      "Körpermaße",
      "Erfolge und Meilensteine",
    ],
  },
  explore: {
    title: "Training zu Hause und im Fitnessstudio",
    description:
      "Finde ein Training, das zu deinem Platz, deiner Ausrüstung und deinen Zielen passt.",
    appStoreAria: "LiftPlan im App Store ansehen für",
    items: [
      {
        label: "Ohne Ausrüstung",
        title: "Training mit dem eigenen Körpergewicht",
        text: "Trainiere überall mit Übungen, bei denen du dein eigenes Körpergewicht für mehr Kraft und Kontrolle nutzt.",
        alt: "Training mit dem eigenen Körpergewicht",
        image: "/home-images/Bodyweight-training.png",
      },
      {
        label: "Fitnessgeräte",
        title: "Krafttraining im Fitnessstudio",
        text: "Plane mit Kurzhanteln, Langhanteln oder Geräten und steigere nach und nach deine Kraft.",
        alt: "Krafttraining im Fitnessstudio",
        image: "/home-images/Gym-strength.png",
      },
      {
        label: "Cardio und Zirkeltraining",
        title: "Kondition",
        text: "Kombiniere kurze Belastungsphasen mit Erholung, um deine Ausdauer für längere Einheiten zu verbessern.",
        alt: "Cardio- und Konditionstraining",
        image: "/home-images/Conditioning.png",
      },
    ],
  },
  about: {
    title: "Über uns",
    description:
      "Wir möchten Fitness einfacher, intelligenter und für alle zugänglich machen. So kannst du gesunde Gewohnheiten entwickeln und deine persönlichen Fitnessziele erreichen.",
    quote:
      "„Wir bei Workout Planner finden, dass Fitness einfach, persönlich und für alle zugänglich sein sollte. Unsere Mission ist es, Menschen dabei zu unterstützen, ihre Gesundheit selbst in die Hand zu nehmen, Selbstvertrauen aufzubauen und ihre Fitnessziele ohne unnötige Komplexität zu erreichen.“",
    imageAlts: [
      "Athlet beim Kabelzug für die Brust",
      "Athlet beim Hanteltraining",
      "Athlet vor einem Sonnenuntergang",
    ],
  },
  download: {
    title: "Erstelle deinen ersten Trainingsplan",
    description:
      "Lade LiftPlan auf dein iPhone, wähle dein Ziel und plane deine erste Trainingswoche.",
    button: "Im App Store laden",
    buttonAria: "LiftPlan im Apple App Store herunterladen",
    note: "Kostenlos für das iPhone verfügbar.",
    imageAlt: "Bildschirme der LiftPlan-App",
  },
  reviews: {
    title: "Das sagen unsere Nutzer",
    description:
      "Erfahre, wie LiftPlan Menschen dabei hilft, ihre Fitnessziele zu erreichen.",
    ratingLabel: "{rating} von 5 Sternen",
    items: [
      {
        rating: 5,
        name: "Jessica Miller",
        text: "Ich finde toll, wie einfach und übersichtlich alles ist. Der Schrittzähler und die persönlichen Trainings motivieren mich, den ganzen Tag aktiv zu bleiben. Sehr empfehlenswert!",
      },
      {
        rating: 5,
        name: "Michael Anderson",
        text: "Diese App hat mein Training komplett verändert. Mit den persönlichen Plänen bleibe ich leichter am Ball und kann meine Fortschritte jeden Tag verfolgen.",
        featured: true,
      },
      {
        rating: 5,
        name: "Daniel Wilson",
        text: "Die Funktion für Muskelaufbau ist großartig! Ich kann mich auf einzelne Muskelgruppen konzentrieren und strukturiert trainieren, ohne alles selbst planen zu müssen.",
      },
    ],
  },
  faq: {
    title: "Häufig gestellte Fragen",
    description:
      "Hier findest du Antworten zur Planung deiner ersten Trainingswoche, zur Übungsauswahl und zur Trainingsübersicht in LiftPlan.",
    imageAlt: "Athlet beim Bizepscurl mit Kurzhanteln",
    items: [
      {
        question: "Wie erstelle ich als Anfänger einen Wochenplan?",
        answer:
          "Beginne mit den Tagen, an denen du regelmäßig Zeit hast. Wenn du zum Beispiel dienstags und samstags trainieren kannst, wähle in LiftPlan das Anfängerniveau und plane für beide Tage ein Ganzkörpertraining.",
      },
      {
        question: "Kann ich zu Hause ohne Ausrüstung trainieren?",
        answer:
          "Ja. Wähle für dein Training zu Hause Übungen mit dem eigenen Körpergewicht. Kniebeugen, Liegestütze und Planks eignen sich zum Beispiel für eine Einheit.",
      },
      {
        question: "Was ist der Unterschied zwischen Trainingsplaner und Trainingstagebuch?",
        answer:
          "Ein Trainingsplaner zeigt dir, was du als Nächstes vorhast. In einem Trainingstagebuch hältst du fest, was du tatsächlich gemacht hast. Mit LiftPlan kannst du beides in einer App erledigen.",
      },
      {
        question: "Wie teile ich mein Training nach Muskelgruppen auf?",
        answer:
          "Wähle einen Trainingssplit, der zu deinem Zeitplan passt. Bei einem Oberkörper-Unterkörper-Split wechseln sich Oberkörpertraining und Beintage ab. Ein Push-Pull-Split ordnet Übungen nach Bewegungsrichtung.",
      },
      {
        question: "Wie kann ich meine Fortschritte in LiftPlan prüfen?",
        answer:
          "Vergleiche in deinem Trainingsverlauf die absolvierten Einheiten verschiedener Wochen. Außerdem kannst du Leistungswerte, Körpermaße und Meilensteine ansehen.",
      },
    ],
  },
  contact: {
    title: "Kontakt",
    description:
      "Erhalte Hilfe zu LiftPlan, teile dein Feedback oder stelle Fragen zu Partnerschaften.",
    badge: "LIFTPLAN-SUPPORT",
    detailsTitle: "Wie können wir dir helfen?",
    detailsDescription:
      "Schreib ein paar Details dazu, damit unser Team deine Anfrage besser versteht.",
    emailLabel: "E-Mail-Adresse",
    locationLabel: "Standort",
    phoneLabel: "Telefonnummer",
    email: "hello@devsrank.com",
    location: "Faisalabad, Pakistan",
    phone: "+92 (300) 1234 968",
    form: {
      loadingForm: "Kontaktformular wird geladen …",
      title: "Schreib uns eine Nachricht",
      firstName: "Vorname",
      firstNamePlaceholder: "Vorname eingeben",
      lastName: "Nachname",
      lastNamePlaceholder: "Nachname eingeben",
      email: "E-Mail",
      emailPlaceholder: "du@beispiel.de",
      subject: "Betreff",
      subjectPlaceholder: "Betreff eingeben …",
      phone: "Telefonnummer",
      phonePlaceholder: "000000000",
      message: "Nachricht",
      messagePlaceholder: "Wie können wir dir helfen?",
      security: "Sicherheitsprüfung",
      loadingCaptcha: "Code wird geladen …",
      unavailableCaptcha: "Code nicht verfügbar",
      captchaLabel: "Gib die 6 Zeichen von oben ein",
      captchaAlt: "CAPTCHA-Code",
      captchaPlaceholder: "Beispiel: aB3xY7",
      refreshCaptcha: "CAPTCHA-Code aktualisieren",
      newCode: "Neuer Code",
      submissionReceived: "Nachricht erhalten",
      successTitle: "Nachricht gesendet",
      successBody: "Vielen Dank für deine Nachricht an LiftPlan.",
      sending: "Wird gesendet …",
      send: "Nachricht senden",
      captchaLoadError: "CAPTCHA konnte nicht geladen werden. Bitte versuche es erneut.",
      sendError: "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es erneut.",
    },
  },
};

const unchangedCopyStrings = new Set([
  "LiftPlan",
  "dumbbell",
  "weightLifting",
  "biceps",
  "running",
  "fire",
  "bolt",
  "Jessica Miller",
  "Michael Anderson",
  "Daniel Wilson",
  "hello@devsrank.com",
  "Faisalabad, Pakistan",
  "+92 (300) 1234 968",
  "000000000",
]);

function createLocalizedCopy(locale, translations) {
  const missing = new Set();
  const copy = mapStrings(us, (value) => {
    if (Object.prototype.hasOwnProperty.call(translations, value)) {
      return translations[value];
    }

    if (unchangedCopyStrings.has(value) || value.startsWith("/home-images/")) {
      return value;
    }

    missing.add(value);
    return value;
  });

  if (missing.size > 0) {
    throw new Error(
      `Missing ${locale} homepage translations: ${[...missing].join(" | ")}`,
    );
  }

  return copy;
}

const fr = createLocalizedCopy("French", {
  "Workout Planner – Build a Routine You’ll Love | LiftPlan":
    "Planificateur d’entraînement – Créez un programme qui vous plaît | LiftPlan",
  "Use LiftPlan’s Workout Planner to build a weekly routine for home or the gym, track your progress, and stay consistent. Download LiftPlan on iPhone today.":
    "Utilisez le planificateur d’entraînement LiftPlan pour créer un programme hebdomadaire à la maison ou en salle, suivre vos progrès et garder le rythme. Téléchargez LiftPlan sur iPhone dès aujourd’hui.",
  "LiftPlan workout planner app screens on iPhone":
    "Écrans de l’application de planification d’entraînement LiftPlan sur iPhone",
  "Use the LiftPlan Workout Planner to build a weekly routine around your goals, train at home or in the gym, and track every session.":
    "Utilisez le planificateur d’entraînement LiftPlan pour créer un programme hebdomadaire adapté à vos objectifs, vous entraîner à la maison ou en salle et suivre chaque séance.",
  Home: "Accueil",
  About: "À propos",
  Workouts: "Entraînements",
  Progress: "Progrès",
  Features: "Fonctionnalités",
  Blog: "Blog",
  Contact: "Contact",
  "DOWNLOAD APP": "TÉLÉCHARGER L’APPLICATION",
  "Download the LiftPlan app from the Apple App Store":
    "Télécharger l’application LiftPlan sur l’App Store d’Apple",
  "Open navigation menu": "Ouvrir le menu de navigation",
  "Close navigation menu": "Fermer le menu de navigation",
  "Mobile navigation": "Navigation mobile",
  "Download LiftPlan App": "Télécharger l’application LiftPlan",
  "Perfect for every fitness journey—create personalized workout plans, build muscle, and track your daily activity.":
    "Pour chaque parcours sportif : créez des programmes personnalisés, développez vos muscles et suivez votre activité quotidienne.",
  "Privacy Policy": "Politique de confidentialité",
  "Terms & Conditions": "Conditions générales d’utilisation",
  "Health Disclaimer": "Avertissement relatif à la santé",
  "Cookie Policy": "Politique relative aux cookies",
  "Contact Us": "Nous contacter",
  "© 2026 LiftPlan. Built with": "© 2026 LiftPlan. Créé avec",
  "by Devsrank Pvt. Ltd.": "par Devsrank Pvt. Ltd.",
  "All rights reserved": "Tous droits réservés",
  "LiftPlan Logo": "Logo LiftPlan",
  "HOME & GYM TRAINING": "ENTRAÎNEMENT À LA MAISON ET EN SALLE",
  Workout: "Planificateur",
  Planner: "d’entraînement",
  "Build My Plan": "Créer mon programme",
  "Build my plan with LiftPlan on the App Store":
    "Créer mon programme avec LiftPlan sur l’App Store",
  "Athlete training with battle ropes":
    "Athlète s’entraînant avec des cordes ondulatoires",
  "What Is a Workout Planner?": "Qu’est-ce qu’un planificateur d’entraînement ?",
  "A workout planner is a tool for deciding when to train and which exercises to do each day. LiftPlan combines your weekly schedule with a workout log so you can compare what you planned with what you actually did.":
    "Un planificateur d’entraînement vous aide à choisir vos jours d’entraînement et les exercices à faire. LiftPlan associe votre planning hebdomadaire à un journal d’entraînement pour comparer vos séances prévues à celles que vous avez réellement effectuées.",
  "How It Works": "Comment ça marche",
  "How to plan and track workouts with LiftPlan":
    "Comment planifier et suivre vos entraînements avec LiftPlan",
  "Choose your goal": "Choisissez votre objectif",
  "Tell LiftPlan your experience level and what you want to work on, such as building muscle or improving endurance.":
    "Indiquez à LiftPlan votre niveau d’expérience et votre objectif, par exemple développer vos muscles ou améliorer votre endurance.",
  "Plan your week": "Planifiez votre semaine",
  "Pick the days you can train. For example, you could plan a full-body gym session on Tuesday and a bodyweight workout at home on Saturday.":
    "Choisissez les jours où vous pouvez vous entraîner. Vous pouvez, par exemple, prévoir une séance complète en salle le mardi et un entraînement au poids du corps à la maison le samedi.",
  "Track each workout": "Suivez chaque entraînement",
  "Log each session in LiftPlan. At the end of the week, check your workout history to see which days worked best for you.":
    "Enregistrez chaque séance dans LiftPlan. À la fin de la semaine, consultez votre historique pour voir quels jours vous conviennent le mieux.",
  "Weekly Workout Routines": "Programmes d’entraînement hebdomadaires",
  "A workout split groups exercises by training day. Compare full-body routines with splits that focus on different muscle groups.":
    "Un programme répartit les exercices selon les jours d’entraînement. Comparez les séances pour tout le corps aux programmes ciblant différents groupes musculaires.",
  "Full Body": "Corps entier",
  "Train several muscle groups in one session.":
    "Faites travailler plusieurs groupes musculaires au cours d’une même séance.",
  "Full Body workout": "Entraînement pour tout le corps",
  "Bro Split": "Programme par groupe musculaire",
  "Focus on one muscle group per session.":
    "Concentrez-vous sur un groupe musculaire par séance.",
  "Bro Split workout": "Entraînement ciblant un groupe musculaire",
  "Arnold Split": "Programme Arnold",
  "Pair chest and back exercises on the same day.":
    "Travaillez les pectoraux et le dos le même jour.",
  "Arnold Split workout": "Entraînement selon le programme Arnold",
  "Push Pull": "Poussée et tirage",
  "Separate pushing and pulling exercises.":
    "Séparez les exercices de poussée et de tirage.",
  "Push Pull workout": "Entraînement en poussée et tirage",
  "Upper Lower": "Haut et bas du corps",
  "Alternate upper-body and lower-body days.":
    "Alternez les journées consacrées au haut et au bas du corps.",
  "Upper Lower workout": "Entraînement haut et bas du corps",
  "Workout Planner Features": "Fonctionnalités du planificateur d’entraînement",
  "Plan your training sessions and keep track of daily activity between workouts.":
    "Planifiez vos séances et suivez votre activité quotidienne entre les entraînements.",
  "Personalized Workout Plans": "Programmes d’entraînement personnalisés",
  "Choose a goal and experience level to get a personalized workout plan that fits the time you have each week.":
    "Choisissez un objectif et votre niveau d’expérience pour obtenir un programme adapté au temps dont vous disposez chaque semaine.",
  "Personalized workout plan": "Programme d’entraînement personnalisé",
  "Muscle Builder": "Développement musculaire",
  "Find strength training exercises by muscle group so you can plan what to work on in your next gym session.":
    "Trouvez des exercices de renforcement par groupe musculaire pour préparer votre prochaine séance en salle.",
  "Muscle builder feature": "Fonctionnalité de développement musculaire",
  "Step Counter": "Compteur de pas",
  "See how far you walk and how many steps you take each day, including days between workouts.":
    "Consultez la distance parcourue et le nombre de pas effectués chaque jour, y compris les jours sans entraînement.",
  "Daily step counter": "Compteur de pas quotidien",
  "BMI Calculator": "Calculateur d’IMC",
  "Enter your height and weight to calculate your body mass index (BMI) alongside your other measurements.":
    "Saisissez votre taille et votre poids pour calculer votre indice de masse corporelle (IMC) et consulter vos autres mesures.",
  "BMI calculator": "Calculateur d’IMC",
  "Workout Plans by Goal": "Programmes selon votre objectif",
  "Choose the goal that matters most to you right now, from building muscle to improving endurance.":
    "Choisissez votre objectif du moment, du développement musculaire à l’amélioration de l’endurance.",
  "Weight Loss": "Perte de poids",
  "Muscle Gain": "Prise de muscle",
  "Body Toning": "Tonification du corps",
  Endurance: "Endurance",
  "See Your Progress": "Suivez vos progrès",
  "Track your workouts, performance and fitness milestones with detailed insights":
    "Suivez vos entraînements, vos performances et vos étapes clés grâce à des analyses détaillées.",
  "Track Performance": "Suivre les performances",
  "Shoulder, back, belly and thigh progress points":
    "Repères de progression des épaules, du dos, du ventre et des cuisses",
  "Workout History": "Historique des entraînements",
  "Performance Stats": "Statistiques de performance",
  "Body Measurements": "Mensurations",
  "Achievement & Milestones": "Réussites et étapes clés",
  "Home and Gym Workouts": "Entraînements à la maison et en salle",
  "Find a way to train that fits your space, equipment, and goals.":
    "Trouvez un entraînement adapté à votre espace, à votre équipement et à vos objectifs.",
  "Open LiftPlan App Store listing for":
    "Ouvrir la page LiftPlan sur l’App Store pour",
  "No Equipment": "Sans équipement",
  "Bodyweight training": "Entraînement au poids du corps",
  "Train anywhere with moves that use your own body weight to build strength and control.":
    "Entraînez-vous partout avec des exercices au poids du corps pour développer votre force et votre maîtrise.",
  "Gym Equipment": "Équipement de salle",
  "Gym strength": "Renforcement musculaire en salle",
  "Build a routine around dumbbells, barbells, or machines and work toward lifting more over time.":
    "Créez un programme avec des haltères, des barres ou des machines et augmentez progressivement vos charges.",
  "Gym strength training": "Renforcement musculaire en salle",
  "Cardio & Circuits": "Cardio et circuits",
  Conditioning: "Condition physique",
  "Mix short bursts of effort with recovery to build stamina for longer sessions.":
    "Alternez de courtes périodes d’effort et de récupération pour développer votre endurance.",
  "Cardio and conditioning workout": "Entraînement cardio et condition physique",
  "About Us": "À propos de nous",
  "We’re on a mission to make fitness simpler, smarter, and accessible to everyone, empowering you to build healthy habits and achieve your personal fitness goals.":
    "Nous voulons rendre le fitness plus simple, plus intelligent et accessible à tous, afin de vous aider à adopter de bonnes habitudes et à atteindre vos objectifs personnels.",
  "“At Workout Planner, we believe fitness should be simple, personalized, and accessible to everyone. Our mission is to empower individuals to take control of their health, build confidence, and achieve their fitness goals without unnecessary complexity.”":
    "« Chez Workout Planner, nous pensons que le fitness doit être simple, personnalisé et accessible à tous. Notre mission est de vous aider à prendre soin de votre santé, à gagner en confiance et à atteindre vos objectifs sans complexité inutile. »",
  "Athlete doing cable fly": "Athlète réalisant un écarté à la poulie",
  "Athlete lifting a dumbbell": "Athlète soulevant un haltère",
  "Athlete standing at sunset": "Athlète debout au coucher du soleil",
  "Build Your First Workout Plan": "Créez votre premier programme",
  "Download LiftPlan on your iPhone, choose your goal, and plan your first week of training.":
    "Téléchargez LiftPlan sur votre iPhone, choisissez votre objectif et planifiez votre première semaine d’entraînement.",
  "Download on the App Store": "Télécharger sur l’App Store",
  "Free to download on iPhone.": "Téléchargement gratuit sur iPhone.",
  "LiftPlan app screens": "Écrans de l’application LiftPlan",
  "Users Feedback": "Avis des utilisateurs",
  "See how workout planner is helping people reach their fitness goal.":
    "Découvrez comment LiftPlan aide chacun à atteindre ses objectifs sportifs.",
  "Rated {rating} out of 5": "Note : {rating} sur 5",
  "I love how simple and organized everything is. The step counter and personalized workouts keep me motivated to stay active throughout the day. Highly Recommended!":
    "J’adore la simplicité et la clarté de l’application. Le compteur de pas et les entraînements personnalisés me motivent à rester active toute la journée. Je la recommande vivement !",
  "This app has completely changed the way I work out. The personalized plans make it easy to stay consistent, and I love tracking my progress every day.":
    "Cette application a complètement changé ma façon de m’entraîner. Les programmes personnalisés m’aident à garder le rythme et j’adore suivre mes progrès chaque jour.",
  "The muscle builder feature is fantastic! I can focus on specific muscle groups and follow structured workouts without having to plan everything myself.":
    "La fonctionnalité de développement musculaire est fantastique ! Je peux cibler certains groupes musculaires et suivre des séances structurées sans tout planifier moi-même.",
  "Frequently Asked Questions": "Questions fréquentes",
  "Find answers about planning your first week, choosing exercises and tracking your workouts in LiftPlan.":
    "Trouvez des réponses pour planifier votre première semaine, choisir vos exercices et suivre vos entraînements dans LiftPlan.",
  "Athlete doing dumbbell curls": "Athlète réalisant des curls avec haltères",
  "How do I make a weekly workout plan as a beginner?":
    "Comment créer un programme hebdomadaire quand on débute ?",
  "Start with the days you can consistently set aside. For example, if Tuesday and Saturday are open, choose the beginner level in LiftPlan and plan a full-body routine for each day.":
    "Commencez par choisir les jours que vous pouvez réserver régulièrement. Par exemple, si vous êtes disponible le mardi et le samedi, sélectionnez le niveau débutant dans LiftPlan et prévoyez une séance pour tout le corps chaque jour.",
  "Can I plan home workouts without equipment?":
    "Puis-je planifier des entraînements à la maison sans équipement ?",
  "Yes. Choose bodyweight exercises for your home routine. You can put together a session with movements like squats, push-ups and planks.":
    "Oui. Choisissez des exercices au poids du corps pour vos séances à la maison. Vous pouvez composer une séance avec des squats, des pompes et des planches.",
  "What is the difference between a workout planner and a workout tracker?":
    "Quelle est la différence entre un planificateur et un suivi d’entraînement ?",
  "A planner shows what you intend to do next. A tracker records the sessions you completed. LiftPlan lets you do both in one app.":
    "Un planificateur indique ce que vous prévoyez de faire. Un outil de suivi enregistre les séances terminées. LiftPlan réunit les deux dans une seule application.",
  "How can I organize a gym routine by muscle group?":
    "Comment organiser un programme en salle par groupe musculaire ?",
  "Choose a workout split that suits your schedule. An upper/lower split separates upper-body sessions from leg days. A push/pull split groups exercises by movement.":
    "Choisissez un programme adapté à votre emploi du temps. Un programme haut/bas du corps sépare les séances du haut du corps des journées dédiées aux jambes. Un programme poussée/tirage regroupe les exercices selon le mouvement.",
  "How do I check my progress in LiftPlan?":
    "Comment consulter mes progrès dans LiftPlan ?",
  "Open your workout history to compare completed sessions across weeks. You can also review performance stats, body measurements and milestones.":
    "Consultez votre historique d’entraînement pour comparer les séances réalisées au fil des semaines. Vous pouvez aussi examiner vos statistiques, vos mensurations et vos étapes clés.",
  "Get help with LiftPlan, share feedback, or ask about partnerships.":
    "Obtenez de l’aide sur LiftPlan, partagez vos commentaires ou posez vos questions sur les partenariats.",
  "LIFTPLAN SUPPORT": "ASSISTANCE LIFTPLAN",
  "What can we help with?": "Comment pouvons-nous vous aider ?",
  "Add a few details so the team can understand your request.":
    "Ajoutez quelques détails pour aider notre équipe à comprendre votre demande.",
  "Email Address": "Adresse e-mail",
  Location: "Localisation",
  "Phone Number": "Numéro de téléphone",
  "Contact form loading…": "Chargement du formulaire de contact…",
  "Send us a message": "Envoyez-nous un message",
  "First name": "Prénom",
  "Enter your name": "Saisissez votre prénom",
  "Last name": "Nom",
  "Enter your last name": "Saisissez votre nom",
  Email: "E-mail",
  "you@example.com": "vous@exemple.fr",
  Subject: "Objet",
  "Enter your subject...": "Saisissez l’objet de votre message…",
  "Phone number": "Numéro de téléphone",
  Message: "Message",
  "Tell us how we can help": "Expliquez-nous comment nous pouvons vous aider",
  "Security check": "Vérification de sécurité",
  "Loading code...": "Chargement du code…",
  "Code unavailable": "Code indisponible",
  "Enter the 6 characters shown above":
    "Saisissez les 6 caractères affichés ci-dessus",
  "CAPTCHA code": "Code CAPTCHA",
  "Example: aB3xY7": "Exemple : aB3xY7",
  "Refresh CAPTCHA code": "Actualiser le code CAPTCHA",
  "New code": "Nouveau code",
  "Submission received": "Message reçu",
  "Message sent": "Message envoyé",
  "Thank you for contacting LiftPlan.":
    "Merci d’avoir contacté LiftPlan.",
  "Sending...": "Envoi en cours…",
  "Send Message": "Envoyer le message",
  "CAPTCHA could not be loaded. Please try again.":
    "Le CAPTCHA n’a pas pu être chargé. Veuillez réessayer.",
  "Your message could not be sent. Please try again.":
    "Votre message n’a pas pu être envoyé. Veuillez réessayer.",
});

const ru = createLocalizedCopy("Russian", {
  "Workout Planner – Build a Routine You’ll Love | LiftPlan":
    "Планировщик тренировок — создайте удобный план | LiftPlan",
  "Use LiftPlan’s Workout Planner to build a weekly routine for home or the gym, track your progress, and stay consistent. Download LiftPlan on iPhone today.":
    "Составьте в планировщике LiftPlan недельную программу для дома или зала, следите за прогрессом и тренируйтесь регулярно. Скачайте LiftPlan на iPhone уже сегодня.",
  "LiftPlan workout planner app screens on iPhone":
    "Экраны приложения LiftPlan для планирования тренировок на iPhone",
  "Use the LiftPlan Workout Planner to build a weekly routine around your goals, train at home or in the gym, and track every session.":
    "Составьте в планировщике LiftPlan недельную программу под свои цели, тренируйтесь дома или в зале и записывайте каждое занятие.",
  Home: "Главная",
  About: "О нас",
  Workouts: "Тренировки",
  Progress: "Прогресс",
  Features: "Возможности",
  Blog: "Блог",
  Contact: "Контакты",
  "DOWNLOAD APP": "СКАЧАТЬ ПРИЛОЖЕНИЕ",
  "Download the LiftPlan app from the Apple App Store":
    "Скачать приложение LiftPlan в App Store",
  "Open navigation menu": "Открыть меню навигации",
  "Close navigation menu": "Закрыть меню навигации",
  "Mobile navigation": "Мобильная навигация",
  "Download LiftPlan App": "Скачайте приложение LiftPlan",
  "Perfect for every fitness journey—create personalized workout plans, build muscle, and track your daily activity.":
    "Для любых фитнес-целей: создавайте персональные планы тренировок, развивайте мышцы и следите за ежедневной активностью.",
  "Privacy Policy": "Политика конфиденциальности",
  "Terms & Conditions": "Условия использования",
  "Health Disclaimer": "Отказ от ответственности за здоровье",
  "Cookie Policy": "Политика использования cookie",
  "Contact Us": "Связаться с нами",
  "© 2026 LiftPlan. Built with": "© 2026 LiftPlan. Создано с",
  "by Devsrank Pvt. Ltd.": "любовью Devsrank Pvt. Ltd.",
  "All rights reserved": "Все права защищены",
  "LiftPlan Logo": "Логотип LiftPlan",
  "HOME & GYM TRAINING": "ТРЕНИРОВКИ ДОМА И В ЗАЛЕ",
  Workout: "Планировщик",
  Planner: "тренировок",
  "Build My Plan": "Составить план",
  "Build my plan with LiftPlan on the App Store":
    "Составить план в LiftPlan в App Store",
  "Athlete training with battle ropes":
    "Спортсмен тренируется с канатами",
  "What Is a Workout Planner?": "Что такое планировщик тренировок?",
  "A workout planner is a tool for deciding when to train and which exercises to do each day. LiftPlan combines your weekly schedule with a workout log so you can compare what you planned with what you actually did.":
    "Планировщик тренировок помогает выбрать дни занятий и упражнения на каждый день. LiftPlan объединяет недельное расписание и журнал тренировок, чтобы вы могли сравнить запланированные занятия с фактическими.",
  "How It Works": "Как это работает",
  "How to plan and track workouts with LiftPlan":
    "Как планировать тренировки и следить за прогрессом в LiftPlan",
  "Choose your goal": "Выберите цель",
  "Tell LiftPlan your experience level and what you want to work on, such as building muscle or improving endurance.":
    "Укажите свой уровень подготовки и цель — например, набор мышечной массы или развитие выносливости.",
  "Plan your week": "Составьте план на неделю",
  "Pick the days you can train. For example, you could plan a full-body gym session on Tuesday and a bodyweight workout at home on Saturday.":
    "Выберите дни для тренировок. Например, запланируйте тренировку на все тело в зале во вторник и занятие с собственным весом дома в субботу.",
  "Track each workout": "Записывайте каждую тренировку",
  "Log each session in LiftPlan. At the end of the week, check your workout history to see which days worked best for you.":
    "Записывайте каждое занятие в LiftPlan. В конце недели просмотрите историю тренировок и определите, какие дни подходят вам лучше всего.",
  "Weekly Workout Routines": "Недельные программы тренировок",
  "A workout split groups exercises by training day. Compare full-body routines with splits that focus on different muscle groups.":
    "Сплит распределяет упражнения по дням тренировок. Сравните программу на все тело с планами, которые фокусируются на разных группах мышц.",
  "Full Body": "Все тело",
  "Train several muscle groups in one session.":
    "Тренируйте несколько групп мышц за одно занятие.",
  "Full Body workout": "Тренировка на все тело",
  "Bro Split": "Сплит по группам мышц",
  "Focus on one muscle group per session.":
    "Уделяйте внимание одной группе мышц за тренировку.",
  "Bro Split workout": "Тренировка по сплиту на группы мышц",
  "Arnold Split": "Сплит Арнольда",
  "Pair chest and back exercises on the same day.":
    "Выполняйте упражнения на грудь и спину в один день.",
  "Arnold Split workout": "Тренировка по сплиту Арнольда",
  "Push Pull": "Жим и тяга",
  "Separate pushing and pulling exercises.":
    "Разделите упражнения на жимовые и тяговые.",
  "Push Pull workout": "Тренировка по схеме «жим и тяга»",
  "Upper Lower": "Верх и низ тела",
  "Alternate upper-body and lower-body days.":
    "Чередуйте дни тренировок верхней и нижней частей тела.",
  "Upper Lower workout": "Тренировка верхней и нижней частей тела",
  "Workout Planner Features": "Возможности планировщика тренировок",
  "Plan your training sessions and keep track of daily activity between workouts.":
    "Планируйте занятия и следите за ежедневной активностью между тренировками.",
  "Personalized Workout Plans": "Персональные планы тренировок",
  "Choose a goal and experience level to get a personalized workout plan that fits the time you have each week.":
    "Выберите цель и уровень подготовки, чтобы получить персональный план с учётом времени, которым вы располагаете каждую неделю.",
  "Personalized workout plan": "Персональный план тренировок",
  "Muscle Builder": "Развитие мышц",
  "Find strength training exercises by muscle group so you can plan what to work on in your next gym session.":
    "Подберите силовые упражнения по группам мышц и спланируйте следующую тренировку в зале.",
  "Muscle builder feature": "Функция для развития мышц",
  "Step Counter": "Шагомер",
  "See how far you walk and how many steps you take each day, including days between workouts.":
    "Узнавайте, какое расстояние вы проходите и сколько шагов делаете каждый день, в том числе в дни отдыха.",
  "Daily step counter": "Ежедневный шагомер",
  "BMI Calculator": "Калькулятор ИМТ",
  "Enter your height and weight to calculate your body mass index (BMI) alongside your other measurements.":
    "Укажите рост и вес, чтобы рассчитать индекс массы тела (ИМТ) и просмотреть другие показатели.",
  "BMI calculator": "Калькулятор ИМТ",
  "Workout Plans by Goal": "Планы тренировок по целям",
  "Choose the goal that matters most to you right now, from building muscle to improving endurance.":
    "Выберите актуальную цель — от набора мышечной массы до развития выносливости.",
  "Weight Loss": "Снижение веса",
  "Muscle Gain": "Набор мышечной массы",
  "Body Toning": "Тонус тела",
  Endurance: "Выносливость",
  "See Your Progress": "Следите за прогрессом",
  "Track your workouts, performance and fitness milestones with detailed insights":
    "Отслеживайте тренировки, результаты и важные достижения с помощью подробной статистики.",
  "Track Performance": "Отслеживание результатов",
  "Shoulder, back, belly and thigh progress points":
    "Точки отслеживания прогресса плеч, спины, живота и бёдер",
  "Workout History": "История тренировок",
  "Performance Stats": "Статистика результатов",
  "Body Measurements": "Параметры тела",
  "Achievement & Milestones": "Достижения и цели",
  "Home and Gym Workouts": "Тренировки дома и в зале",
  "Find a way to train that fits your space, equipment, and goals.":
    "Выберите тренировку с учётом доступного пространства, оборудования и целей.",
  "Open LiftPlan App Store listing for":
    "Открыть страницу LiftPlan в App Store для цели",
  "No Equipment": "Без оборудования",
  "Bodyweight training": "Тренировки с собственным весом",
  "Train anywhere with moves that use your own body weight to build strength and control.":
    "Тренируйтесь где угодно с упражнениями на собственном весе, чтобы развить силу и контроль.",
  "Gym Equipment": "Оборудование для зала",
  "Gym strength": "Силовые тренировки в зале",
  "Build a routine around dumbbells, barbells, or machines and work toward lifting more over time.":
    "Составьте программу с гантелями, штангой или тренажёрами и постепенно увеличивайте рабочий вес.",
  "Gym strength training": "Силовые тренировки в зале",
  "Cardio & Circuits": "Кардио и круговые тренировки",
  Conditioning: "Физическая подготовка",
  "Mix short bursts of effort with recovery to build stamina for longer sessions.":
    "Чередуйте короткие интенсивные нагрузки с отдыхом, чтобы повысить выносливость.",
  "Cardio and conditioning workout": "Кардио-тренировка для развития выносливости",
  "About Us": "О нас",
  "We’re on a mission to make fitness simpler, smarter, and accessible to everyone, empowering you to build healthy habits and achieve your personal fitness goals.":
    "Наша цель — сделать фитнес проще, эффективнее и доступнее для каждого, помогая формировать здоровые привычки и достигать личных целей.",
  "“At Workout Planner, we believe fitness should be simple, personalized, and accessible to everyone. Our mission is to empower individuals to take control of their health, build confidence, and achieve their fitness goals without unnecessary complexity.”":
    "«Мы в Workout Planner считаем, что фитнес должен быть простым, индивидуальным и доступным каждому. Наша миссия — помочь людям заботиться о здоровье, становиться увереннее и достигать фитнес-целей без лишних сложностей».",
  "Athlete doing cable fly": "Спортсмен выполняет сведения рук в кроссовере",
  "Athlete lifting a dumbbell": "Спортсмен поднимает гантель",
  "Athlete standing at sunset": "Спортсмен на фоне заката",
  "Build Your First Workout Plan": "Составьте свой первый план тренировок",
  "Download LiftPlan on your iPhone, choose your goal, and plan your first week of training.":
    "Скачайте LiftPlan на iPhone, выберите цель и составьте план тренировок на первую неделю.",
  "Download on the App Store": "Скачать в App Store",
  "Free to download on iPhone.": "Бесплатно для iPhone.",
  "LiftPlan app screens": "Экраны приложения LiftPlan",
  "Users Feedback": "Отзывы пользователей",
  "See how workout planner is helping people reach their fitness goal.":
    "Узнайте, как LiftPlan помогает людям достигать фитнес-целей.",
  "Rated {rating} out of 5": "Оценка: {rating} из 5",
  "I love how simple and organized everything is. The step counter and personalized workouts keep me motivated to stay active throughout the day. Highly Recommended!":
    "Мне нравится, как всё просто и понятно. Шагомер и персональные тренировки помогают мне сохранять активность в течение дня. Очень рекомендую!",
  "This app has completely changed the way I work out. The personalized plans make it easy to stay consistent, and I love tracking my progress every day.":
    "Это приложение полностью изменило мои тренировки. Персональные планы помогают заниматься регулярно, а ещё мне нравится каждый день следить за прогрессом.",
  "The muscle builder feature is fantastic! I can focus on specific muscle groups and follow structured workouts without having to plan everything myself.":
    "Функция развития мышц просто отличная! Я могу сосредоточиться на отдельных группах мышц и следовать плану, не составляя его самостоятельно.",
  "Frequently Asked Questions": "Часто задаваемые вопросы",
  "Find answers about planning your first week, choosing exercises and tracking your workouts in LiftPlan.":
    "Ответы на вопросы о планировании первой недели, выборе упражнений и отслеживании тренировок в LiftPlan.",
  "Athlete doing dumbbell curls": "Спортсмен выполняет сгибания рук с гантелями",
  "How do I make a weekly workout plan as a beginner?":
    "Как новичку составить план тренировок на неделю?",
  "Start with the days you can consistently set aside. For example, if Tuesday and Saturday are open, choose the beginner level in LiftPlan and plan a full-body routine for each day.":
    "Начните с дней, которые можете регулярно выделять для тренировок. Например, если вы свободны во вторник и субботу, выберите в LiftPlan начальный уровень и запланируйте на каждый день тренировку на все тело.",
  "Can I plan home workouts without equipment?":
    "Можно ли планировать домашние тренировки без оборудования?",
  "Yes. Choose bodyweight exercises for your home routine. You can put together a session with movements like squats, push-ups and planks.":
    "Да. Добавьте в домашнюю программу упражнения с собственным весом: например, приседания, отжимания и планку.",
  "What is the difference between a workout planner and a workout tracker?":
    "Чем планировщик тренировок отличается от трекера?",
  "A planner shows what you intend to do next. A tracker records the sessions you completed. LiftPlan lets you do both in one app.":
    "Планировщик показывает, что вы собираетесь делать, а трекер записывает уже выполненные занятия. LiftPlan объединяет обе функции в одном приложении.",
  "How can I organize a gym routine by muscle group?":
    "Как составить программу тренировок в зале по группам мышц?",
  "Choose a workout split that suits your schedule. An upper/lower split separates upper-body sessions from leg days. A push/pull split groups exercises by movement.":
    "Выберите сплит, который подходит вашему расписанию. При сплите «верх/низ» тренировки верхней части тела чередуются с днями ног, а сплит «жим/тяга» группирует упражнения по типу движения.",
  "How do I check my progress in LiftPlan?":
    "Как проверить прогресс в LiftPlan?",
  "Open your workout history to compare completed sessions across weeks. You can also review performance stats, body measurements and milestones.":
    "Откройте историю тренировок, чтобы сравнить занятия за разные недели. Также можно просматривать статистику результатов, параметры тела и достижения.",
  "Get help with LiftPlan, share feedback, or ask about partnerships.":
    "Получите помощь по LiftPlan, поделитесь отзывом или задайте вопрос о сотрудничестве.",
  "LIFTPLAN SUPPORT": "ПОДДЕРЖКА LIFTPLAN",
  "What can we help with?": "Чем мы можем помочь?",
  "Add a few details so the team can understand your request.":
    "Добавьте несколько деталей, чтобы команда могла разобраться в вашем запросе.",
  "Email Address": "Адрес электронной почты",
  Location: "Местоположение",
  "Phone Number": "Номер телефона",
  "Contact form loading…": "Загрузка формы обратной связи…",
  "Send us a message": "Напишите нам",
  "First name": "Имя",
  "Enter your name": "Введите имя",
  "Last name": "Фамилия",
  "Enter your last name": "Введите фамилию",
  Email: "Электронная почта",
  "you@example.com": "name@example.com",
  Subject: "Тема",
  "Enter your subject...": "Введите тему сообщения...",
  "Phone number": "Номер телефона",
  Message: "Сообщение",
  "Tell us how we can help": "Расскажите, чем мы можем помочь",
  "Security check": "Проверка безопасности",
  "Loading code...": "Загрузка кода...",
  "Code unavailable": "Код недоступен",
  "Enter the 6 characters shown above": "Введите 6 символов с изображения",
  "CAPTCHA code": "Код CAPTCHA",
  "Example: aB3xY7": "Например: aB3xY7",
  "Refresh CAPTCHA code": "Обновить код CAPTCHA",
  "New code": "Новый код",
  "Submission received": "Сообщение получено",
  "Message sent": "Сообщение отправлено",
  "Thank you for contacting LiftPlan.": "Спасибо, что написали в LiftPlan.",
  "Sending...": "Отправка...",
  "Send Message": "Отправить сообщение",
  "CAPTCHA could not be loaded. Please try again.":
    "Не удалось загрузить CAPTCHA. Попробуйте ещё раз.",
  "Your message could not be sent. Please try again.":
    "Не удалось отправить сообщение. Попробуйте ещё раз.",
});

const cn = createLocalizedCopy("Simplified Chinese", {
  "Workout Planner – Build a Routine You’ll Love | LiftPlan":
    "训练计划助手——制定适合自己的训练计划 | LiftPlan",
  "Use LiftPlan’s Workout Planner to build a weekly routine for home or the gym, track your progress, and stay consistent. Download LiftPlan on iPhone today.":
    "使用 LiftPlan 训练计划助手制定每周训练安排，无论在家还是健身房都能记录进度、坚持训练。立即在 iPhone 上下载 LiftPlan。",
  "LiftPlan workout planner app screens on iPhone":
    "iPhone 上的 LiftPlan 训练计划应用界面",
  "Use the LiftPlan Workout Planner to build a weekly routine around your goals, train at home or in the gym, and track every session.":
    "使用 LiftPlan 训练计划助手，根据目标制定每周计划，在家或健身房训练，并记录每次训练。",
  Home: "首页",
  About: "关于我们",
  Workouts: "训练计划",
  Progress: "训练进度",
  Features: "功能",
  Blog: "博客",
  Contact: "联系",
  "DOWNLOAD APP": "下载应用",
  "Download the LiftPlan app from the Apple App Store":
    "从 Apple App Store 下载 LiftPlan 应用",
  "Open navigation menu": "打开导航菜单",
  "Close navigation menu": "关闭导航菜单",
  "Mobile navigation": "移动端导航",
  "Download LiftPlan App": "下载 LiftPlan 应用",
  "Perfect for every fitness journey—create personalized workout plans, build muscle, and track your daily activity.":
    "适合不同阶段的健身目标：制定个性化训练计划、增强肌肉，并记录每日活动。",
  "Privacy Policy": "隐私政策",
  "Terms & Conditions": "条款与条件",
  "Health Disclaimer": "健康免责声明",
  "Cookie Policy": "Cookie 政策",
  "Contact Us": "联系我们",
  "© 2026 LiftPlan. Built with": "© 2026 LiftPlan。用心打造",
  "by Devsrank Pvt. Ltd.": "Devsrank Pvt. Ltd.",
  "All rights reserved": "版权所有",
  "LiftPlan Logo": "LiftPlan 标志",
  "HOME & GYM TRAINING": "居家与健身房训练",
  Workout: "训练",
  Planner: "计划",
  "Build My Plan": "制定我的计划",
  "Build my plan with LiftPlan on the App Store":
    "在 App Store 使用 LiftPlan 制定训练计划",
  "Athlete training with battle ropes": "运动员使用战绳训练",
  "What Is a Workout Planner?": "什么是训练计划助手？",
  "A workout planner is a tool for deciding when to train and which exercises to do each day. LiftPlan combines your weekly schedule with a workout log so you can compare what you planned with what you actually did.":
    "训练计划助手可以帮助你安排训练时间和每日练习内容。LiftPlan 将每周计划与训练记录结合起来，方便你对比计划与实际完成的训练。",
  "How It Works": "使用方法",
  "How to plan and track workouts with LiftPlan":
    "如何使用 LiftPlan 规划并记录训练",
  "Choose your goal": "选择你的目标",
  "Tell LiftPlan your experience level and what you want to work on, such as building muscle or improving endurance.":
    "告诉 LiftPlan 你的训练经验和目标，例如增强肌肉或提高耐力。",
  "Plan your week": "规划本周训练",
  "Pick the days you can train. For example, you could plan a full-body gym session on Tuesday and a bodyweight workout at home on Saturday.":
    "选择可以训练的日期。例如，可以安排周二在健身房进行全身训练，周六在家进行自重训练。",
  "Track each workout": "记录每次训练",
  "Log each session in LiftPlan. At the end of the week, check your workout history to see which days worked best for you.":
    "在 LiftPlan 中记录每次训练。每周结束时查看训练历史，了解哪些训练日最适合你。",
  "Weekly Workout Routines": "每周训练计划",
  "A workout split groups exercises by training day. Compare full-body routines with splits that focus on different muscle groups.":
    "分化训练会按训练日安排不同练习。你可以比较全身训练与针对不同肌群的训练计划。",
  "Full Body": "全身训练",
  "Train several muscle groups in one session.": "一次训练多个肌群。",
  "Full Body workout": "全身训练",
  "Bro Split": "分肌群训练",
  "Focus on one muscle group per session.": "每次训练专注于一个肌群。",
  "Bro Split workout": "分肌群训练",
  "Arnold Split": "阿诺德分化训练",
  "Pair chest and back exercises on the same day.": "在同一天安排胸部和背部训练。",
  "Arnold Split workout": "阿诺德分化训练",
  "Push Pull": "推拉训练",
  "Separate pushing and pulling exercises.": "将推类和拉类动作分开安排。",
  "Push Pull workout": "推拉训练",
  "Upper Lower": "上肢与下肢",
  "Alternate upper-body and lower-body days.": "交替安排上肢和下肢训练日。",
  "Upper Lower workout": "上肢与下肢训练",
  "Workout Planner Features": "训练计划助手功能",
  "Plan your training sessions and keep track of daily activity between workouts.":
    "规划训练安排，并记录训练间隔日的日常活动。",
  "Personalized Workout Plans": "个性化训练计划",
  "Choose a goal and experience level to get a personalized workout plan that fits the time you have each week.":
    "选择目标和经验水平，获取符合每周可训练时间的个性化计划。",
  "Personalized workout plan": "个性化训练计划",
  "Muscle Builder": "肌肉训练",
  "Find strength training exercises by muscle group so you can plan what to work on in your next gym session.":
    "按肌群查找力量训练动作，为下一次健身房训练做好安排。",
  "Muscle builder feature": "肌肉训练功能",
  "Step Counter": "计步器",
  "See how far you walk and how many steps you take each day, including days between workouts.":
    "查看每天的步数和行走距离，包括训练间隔日的数据。",
  "Daily step counter": "每日计步器",
  "BMI Calculator": "BMI 计算器",
  "Enter your height and weight to calculate your body mass index (BMI) alongside your other measurements.":
    "输入身高和体重，计算身体质量指数（BMI），并查看其他身体数据。",
  "BMI calculator": "BMI 计算器",
  "Workout Plans by Goal": "按目标选择训练计划",
  "Choose the goal that matters most to you right now, from building muscle to improving endurance.":
    "选择当前最重要的目标，从增强肌肉到提高耐力。",
  "Weight Loss": "减重",
  "Muscle Gain": "增肌",
  "Body Toning": "塑形",
  Endurance: "耐力",
  "See Your Progress": "查看训练进度",
  "Track your workouts, performance and fitness milestones with detailed insights":
    "通过详细数据记录训练、表现和健身里程碑。",
  "Track Performance": "追踪训练表现",
  "Shoulder, back, belly and thigh progress points": "肩部、背部、腹部和大腿的进度指标",
  "Workout History": "训练历史",
  "Performance Stats": "训练表现统计",
  "Body Measurements": "身体测量数据",
  "Achievement & Milestones": "成就与里程碑",
  "Home and Gym Workouts": "居家与健身房训练",
  "Find a way to train that fits your space, equipment, and goals.":
    "选择适合你的空间、器材和目标的训练方式。",
  "Open LiftPlan App Store listing for": "在 App Store 查看 LiftPlan：",
  "No Equipment": "无需器材",
  "Bodyweight training": "自重训练",
  "Train anywhere with moves that use your own body weight to build strength and control.":
    "通过利用自身体重的动作随时随地训练，增强力量与控制力。",
  "Gym Equipment": "健身器材",
  "Gym strength": "健身房力量训练",
  "Build a routine around dumbbells, barbells, or machines and work toward lifting more over time.":
    "使用哑铃、杠铃或器械制定计划，并逐步提升训练重量。",
  "Gym strength training": "健身房力量训练",
  "Cardio & Circuits": "有氧与循环训练",
  Conditioning: "体能训练",
  "Mix short bursts of effort with recovery to build stamina for longer sessions.":
    "交替进行短时高强度训练与恢复，提升持续训练的耐力。",
  "Cardio and conditioning workout": "有氧与体能训练",
  "About Us": "关于我们",
  "We’re on a mission to make fitness simpler, smarter, and accessible to everyone, empowering you to build healthy habits and achieve your personal fitness goals.":
    "我们的使命是让健身更简单、更科学，并让每个人都能参与其中，帮助你养成健康习惯并实现个人健身目标。",
  "“At Workout Planner, we believe fitness should be simple, personalized, and accessible to everyone. Our mission is to empower individuals to take control of their health, build confidence, and achieve their fitness goals without unnecessary complexity.”":
    "“Workout Planner 相信，健身应当简单、个性化并且人人可及。我们的使命是帮助每个人掌握自己的健康、建立信心，并轻松实现健身目标。”",
  "Athlete doing cable fly": "运动员进行绳索夹胸训练",
  "Athlete lifting a dumbbell": "运动员举起哑铃",
  "Athlete standing at sunset": "日落时分的运动员",
  "Build Your First Workout Plan": "制定你的第一个训练计划",
  "Download LiftPlan on your iPhone, choose your goal, and plan your first week of training.":
    "在 iPhone 上下载 LiftPlan，选择目标并规划第一周训练。",
  "Download on the App Store": "前往 App Store 下载",
  "Free to download on iPhone.": "可在 iPhone 上免费下载。",
  "LiftPlan app screens": "LiftPlan 应用界面",
  "Users Feedback": "用户评价",
  "See how workout planner is helping people reach their fitness goal.":
    "了解 LiftPlan 如何帮助用户实现健身目标。",
  "Rated {rating} out of 5": "评分：{rating}/5",
  "I love how simple and organized everything is. The step counter and personalized workouts keep me motivated to stay active throughout the day. Highly Recommended!":
    "我很喜欢这款应用简洁清晰的设计。计步器和个性化训练让我一整天都保持运动动力。非常推荐！",
  "This app has completely changed the way I work out. The personalized plans make it easy to stay consistent, and I love tracking my progress every day.":
    "这款应用彻底改变了我的训练方式。个性化计划让我更容易坚持，我也很喜欢每天记录自己的进步。",
  "The muscle builder feature is fantastic! I can focus on specific muscle groups and follow structured workouts without having to plan everything myself.":
    "肌肉训练功能非常棒！我可以专注于特定肌群，按照系统计划训练，不必自己安排所有内容。",
  "Frequently Asked Questions": "常见问题",
  "Find answers about planning your first week, choosing exercises and tracking your workouts in LiftPlan.":
    "了解如何规划第一周训练、选择动作以及使用 LiftPlan 记录训练。",
  "Athlete doing dumbbell curls": "运动员进行哑铃弯举",
  "How do I make a weekly workout plan as a beginner?": "新手如何制定每周训练计划？",
  "Start with the days you can consistently set aside. For example, if Tuesday and Saturday are open, choose the beginner level in LiftPlan and plan a full-body routine for each day.":
    "先选择你能稳定安排训练的日期。例如，如果周二和周六有空，可以在 LiftPlan 中选择入门级别，并为这两天安排全身训练。",
  "Can I plan home workouts without equipment?": "可以计划无器材的居家训练吗？",
  "Yes. Choose bodyweight exercises for your home routine. You can put together a session with movements like squats, push-ups and planks.":
    "可以。为居家计划选择自重动作，例如深蹲、俯卧撑和平板支撑。",
  "What is the difference between a workout planner and a workout tracker?":
    "训练计划助手和训练记录工具有什么区别？",
  "A planner shows what you intend to do next. A tracker records the sessions you completed. LiftPlan lets you do both in one app.":
    "计划助手展示接下来打算做什么，记录工具则保存已完成的训练。LiftPlan 在一个应用中同时提供这两种功能。",
  "How can I organize a gym routine by muscle group?": "如何按肌群安排健身房训练？",
  "Choose a workout split that suits your schedule. An upper/lower split separates upper-body sessions from leg days. A push/pull split groups exercises by movement.":
    "选择适合自己时间安排的分化计划。上肢/下肢计划会分别安排上肢训练和腿部训练；推/拉计划则按动作类型分组。",
  "How do I check my progress in LiftPlan?": "如何在 LiftPlan 中查看训练进度？",
  "Open your workout history to compare completed sessions across weeks. You can also review performance stats, body measurements and milestones.":
    "打开训练历史，对比不同周完成的训练。你还可以查看训练统计、身体测量数据和里程碑。",
  "Get help with LiftPlan, share feedback, or ask about partnerships.":
    "获取 LiftPlan 使用帮助、分享反馈或咨询合作事宜。",
  "LIFTPLAN SUPPORT": "LIFTPLAN 客服支持",
  "What can we help with?": "我们可以为你提供什么帮助？",
  "Add a few details so the team can understand your request.":
    "请补充一些信息，帮助团队了解你的需求。",
  "Email Address": "电子邮箱",
  Location: "所在地",
  "Phone Number": "电话号码",
  "Contact form loading…": "正在加载联系表单…",
  "Send us a message": "给我们留言",
  "First name": "名字",
  "Enter your name": "请输入名字",
  "Last name": "姓氏",
  "Enter your last name": "请输入姓氏",
  Email: "电子邮箱",
  "you@example.com": "name@example.com",
  Subject: "主题",
  "Enter your subject...": "请输入主题…",
  "Phone number": "电话号码",
  Message: "留言",
  "Tell us how we can help": "请告诉我们如何为你提供帮助",
  "Security check": "安全验证",
  "Loading code...": "正在加载验证码…",
  "Code unavailable": "验证码不可用",
  "Enter the 6 characters shown above": "请输入上方显示的 6 个字符",
  "CAPTCHA code": "验证码",
  "Example: aB3xY7": "例如：aB3xY7",
  "Refresh CAPTCHA code": "刷新验证码",
  "New code": "新验证码",
  "Submission received": "已收到提交内容",
  "Message sent": "消息已发送",
  "Thank you for contacting LiftPlan.": "感谢你联系 LiftPlan。",
  "Sending...": "正在发送…",
  "Send Message": "发送消息",
  "CAPTCHA could not be loaded. Please try again.":
    "无法加载验证码，请重试。",
  "Your message could not be sent. Please try again.":
    "消息发送失败，请重试。",
});

const brJpMxTranslations = {
  "Workout Planner – Build a Routine You’ll Love | LiftPlan": {
    br: "Planejador de Treinos – Crie uma rotina que você vai adorar | LiftPlan",
    jp: "ワークアウトプランナー – 理想のトレーニング習慣を作ろう | LiftPlan",
    mx: "Planificador de entrenamiento – Crea una rutina que te encantará | LiftPlan",
  },
  "Use LiftPlan’s Workout Planner to build a weekly routine for home or the gym, track your progress, and stay consistent. Download LiftPlan on iPhone today.":
    {
      br: "Use o Planejador de Treinos LiftPlan para montar uma rotina semanal para casa ou academia, acompanhar seu progresso e manter a constância. Baixe o LiftPlan no iPhone hoje.",
      jp: "LiftPlanのワークアウトプランナーで、自宅やジムでの週間メニューを作成し、進捗を記録してトレーニングを継続しましょう。今すぐiPhoneにLiftPlanをダウンロード。",
      mx: "Usa el planificador de entrenamiento LiftPlan para crear una rutina semanal en casa o en el gimnasio, seguir tu progreso y mantener la constancia. Descarga LiftPlan en iPhone hoy.",
    },
  "LiftPlan workout planner app screens on iPhone": {
    br: "Telas do aplicativo de planejamento de treinos LiftPlan no iPhone",
    jp: "iPhone版LiftPlanトレーニングプランアプリの画面",
    mx: "Pantallas de la app de planificación de entrenamientos LiftPlan en iPhone",
  },
  "Use the LiftPlan Workout Planner to build a weekly routine around your goals, train at home or in the gym, and track every session.":
    {
      br: "Use o Planejador de Treinos LiftPlan para criar uma rotina semanal de acordo com seus objetivos, treinar em casa ou na academia e registrar cada sessão.",
      jp: "LiftPlanのワークアウトプランナーで目標に合わせた週間メニューを作成し、自宅やジムでトレーニングして、毎回のセッションを記録しましょう。",
      mx: "Usa el planificador de entrenamiento LiftPlan para crear una rutina semanal según tus objetivos, entrenar en casa o en el gimnasio y registrar cada sesión.",
    },
  Home: { br: "Início", jp: "ホーム", mx: "Inicio" },
  About: { br: "Sobre", jp: "LiftPlanについて", mx: "Acerca de" },
  Workouts: { br: "Treinos", jp: "トレーニング", mx: "Entrenamientos" },
  Progress: { br: "Progresso", jp: "進捗", mx: "Progreso" },
  Features: { br: "Recursos", jp: "機能", mx: "Funciones" },
  Blog: { br: "Blog", jp: "ブログ", mx: "Blog" },
  Contact: { br: "Contato", jp: "お問い合わせ", mx: "Contacto" },
  "DOWNLOAD APP": {
    br: "BAIXAR APP",
    jp: "アプリをダウンロード",
    mx: "DESCARGAR APP",
  },
  "Download the LiftPlan app from the Apple App Store": {
    br: "Baixe o aplicativo LiftPlan na App Store da Apple",
    jp: "Apple App StoreからLiftPlanアプリをダウンロード",
    mx: "Descarga la app LiftPlan desde Apple App Store",
  },
  "Open navigation menu": {
    br: "Abrir menu de navegação",
    jp: "ナビゲーションメニューを開く",
    mx: "Abrir menú de navegación",
  },
  "Close navigation menu": {
    br: "Fechar menu de navegação",
    jp: "ナビゲーションメニューを閉じる",
    mx: "Cerrar menú de navegación",
  },
  "Mobile navigation": {
    br: "Navegação para dispositivos móveis",
    jp: "モバイルナビゲーション",
    mx: "Navegación móvil",
  },
  "Download LiftPlan App": {
    br: "Baixe o aplicativo LiftPlan",
    jp: "LiftPlanアプリをダウンロード",
    mx: "Descarga la app LiftPlan",
  },
  "Perfect for every fitness journey—create personalized workout plans, build muscle, and track your daily activity.":
    {
      br: "Ideal para cada jornada fitness: crie planos de treino personalizados, ganhe massa muscular e acompanhe sua atividade diária.",
      jp: "一人ひとりのフィットネス目標に合わせて、トレーニングプランを作成し、筋力を高め、毎日の活動を記録できます。",
      mx: "Ideal para cada etapa de tu camino fitness: crea planes de entrenamiento personalizados, desarrolla músculo y registra tu actividad diaria.",
    },
  "Privacy Policy": {
    br: "Política de Privacidade",
    jp: "プライバシーポリシー",
    mx: "Aviso de privacidad",
  },
  "Terms & Conditions": {
    br: "Termos e Condições",
    jp: "利用規約",
    mx: "Términos y condiciones",
  },
  "Health Disclaimer": {
    br: "Aviso de Saúde",
    jp: "健康に関する免責事項",
    mx: "Aviso de salud",
  },
  "Cookie Policy": {
    br: "Política de Cookies",
    jp: "Cookieポリシー",
    mx: "Política de cookies",
  },
  "Contact Us": { br: "Fale Conosco", jp: "お問い合わせ", mx: "Contáctanos" },
  "© 2026 LiftPlan. Built with": {
    br: "© 2026 LiftPlan. Feito com",
    jp: "© 2026 LiftPlan. 心を込めて制作",
    mx: "© 2026 LiftPlan. Hecho con",
  },
  "by Devsrank Pvt. Ltd.": {
    br: "pela Devsrank Pvt. Ltd.",
    jp: "Devsrank Pvt. Ltd.",
    mx: "por Devsrank Pvt. Ltd.",
  },
  "All rights reserved": {
    br: "Todos os direitos reservados",
    jp: "無断転載を禁じます",
    mx: "Todos los derechos reservados",
  },
  "LiftPlan Logo": {
    br: "Logotipo do LiftPlan",
    jp: "LiftPlanのロゴ",
    mx: "Logotipo de LiftPlan",
  },
  "HOME & GYM TRAINING": {
    br: "TREINO EM CASA E NA ACADEMIA",
    jp: "自宅・ジムでのトレーニング",
    mx: "ENTRENAMIENTO EN CASA Y EN EL GIMNASIO",
  },
  Workout: { br: "Planejador", jp: "ワークアウト", mx: "Planificador" },
  Planner: { br: "de Treinos", jp: "プラン", mx: "de entrenamiento" },
  "Build My Plan": {
    br: "Criar Meu Plano",
    jp: "プランを作成",
    mx: "Crear mi plan",
  },
  "Build my plan with LiftPlan on the App Store": {
    br: "Crie meu plano com o LiftPlan na App Store",
    jp: "App StoreでLiftPlanを使ってプランを作成",
    mx: "Crea mi plan con LiftPlan en App Store",
  },
  "Athlete training with battle ropes": {
    br: "Atleta treinando com cordas navais",
    jp: "バトルロープでトレーニングするアスリート",
    mx: "Atleta entrenando con cuerdas de batalla",
  },
  "What Is a Workout Planner?": {
    br: "O que é um planejador de treinos?",
    jp: "ワークアウトプランナーとは？",
    mx: "¿Qué es un planificador de entrenamiento?",
  },
  "A workout planner is a tool for deciding when to train and which exercises to do each day. LiftPlan combines your weekly schedule with a workout log so you can compare what you planned with what you actually did.":
    {
      br: "Um planejador de treinos ajuda você a decidir quando treinar e quais exercícios fazer em cada dia. O LiftPlan combina sua programação semanal com um registro de treinos para comparar o que foi planejado com o que você realmente fez.",
      jp: "ワークアウトプランナーは、トレーニングする日や毎日のエクササイズを決めるためのツールです。LiftPlanでは週間スケジュールと記録をまとめて、予定した内容と実際のトレーニングを比較できます。",
      mx: "Un planificador de entrenamiento te ayuda a decidir cuándo entrenar y qué ejercicios hacer cada día. LiftPlan combina tu calendario semanal con un registro para comparar lo que planeaste con lo que realmente hiciste.",
    },
  "How It Works": {
    br: "Como Funciona",
    jp: "使い方",
    mx: "Cómo funciona",
  },
  "How to plan and track workouts with LiftPlan": {
    br: "Como planejar e acompanhar seus treinos com o LiftPlan",
    jp: "LiftPlanでトレーニングを計画・記録する方法",
    mx: "Cómo planificar y registrar tus entrenamientos con LiftPlan",
  },
  "Choose your goal": {
    br: "Escolha seu objetivo",
    jp: "目標を選ぶ",
    mx: "Elige tu objetivo",
  },
  "Tell LiftPlan your experience level and what you want to work on, such as building muscle or improving endurance.":
    {
      br: "Informe seu nível de experiência e o que deseja desenvolver, como ganhar massa muscular ou melhorar a resistência.",
      jp: "トレーニング経験と、筋力アップや持久力向上など取り組みたい目標をLiftPlanに伝えましょう。",
      mx: "Indica tu nivel de experiencia y lo que quieres mejorar, como desarrollar músculo o aumentar tu resistencia.",
    },
  "Plan your week": {
    br: "Planeje sua semana",
    jp: "1週間の予定を立てる",
    mx: "Planea tu semana",
  },
  "Pick the days you can train. For example, you could plan a full-body gym session on Tuesday and a bodyweight workout at home on Saturday.":
    {
      br: "Escolha os dias em que pode treinar. Por exemplo, planeje um treino de corpo inteiro na academia na terça-feira e um treino com peso corporal em casa no sábado.",
      jp: "トレーニングできる曜日を選びます。たとえば、火曜日にジムで全身を鍛え、土曜日に自宅で自重トレーニングをする予定を立てられます。",
      mx: "Elige los días en que puedes entrenar. Por ejemplo, planea una sesión de cuerpo completo en el gimnasio el martes y una rutina con peso corporal en casa el sábado.",
    },
  "Track each workout": {
    br: "Registre cada treino",
    jp: "毎回のトレーニングを記録する",
    mx: "Registra cada entrenamiento",
  },
  "Log each session in LiftPlan. At the end of the week, check your workout history to see which days worked best for you.":
    {
      br: "Registre cada sessão no LiftPlan. No fim da semana, consulte seu histórico de treinos para descobrir quais dias funcionaram melhor para você.",
      jp: "毎回のセッションをLiftPlanに記録しましょう。週末に履歴を確認すると、自分に合った曜日がわかります。",
      mx: "Registra cada sesión en LiftPlan. Al final de la semana, revisa tu historial para descubrir qué días te funcionaron mejor.",
    },
  "Weekly Workout Routines": {
    br: "Rotinas de Treino Semanais",
    jp: "週間トレーニングメニュー",
    mx: "Rutinas semanales de entrenamiento",
  },
  "A workout split groups exercises by training day. Compare full-body routines with splits that focus on different muscle groups.":
    {
      br: "Uma divisão de treino organiza os exercícios por dia. Compare rotinas de corpo inteiro com planos focados em diferentes grupos musculares.",
      jp: "分割法では、トレーニング日ごとにエクササイズを分けます。全身メニューと、筋肉の部位ごとに鍛えるメニューを比較しましょう。",
      mx: "Una rutina dividida organiza los ejercicios por día. Compara los entrenamientos de cuerpo completo con los planes enfocados en distintos grupos musculares.",
    },
  "Full Body": { br: "Corpo Inteiro", jp: "全身", mx: "Cuerpo completo" },
  "Train several muscle groups in one session.": {
    br: "Treine vários grupos musculares em uma sessão.",
    jp: "1回のセッションで複数の筋肉を鍛えます。",
    mx: "Entrena varios grupos musculares en una sesión.",
  },
  "Full Body workout": {
    br: "Treino de corpo inteiro",
    jp: "全身トレーニング",
    mx: "Entrenamiento de cuerpo completo",
  },
  "Bro Split": {
    br: "Divisão por grupo muscular",
    jp: "部位別トレーニング",
    mx: "Rutina por grupo muscular",
  },
  "Focus on one muscle group per session.": {
    br: "Concentre-se em um grupo muscular por sessão.",
    jp: "1回のセッションで1つの筋肉の部位を鍛えます。",
    mx: "Enfócate en un grupo muscular por sesión.",
  },
  "Bro Split workout": {
    br: "Treino dividido por grupo muscular",
    jp: "部位別トレーニング",
    mx: "Entrenamiento por grupo muscular",
  },
  "Arnold Split": {
    br: "Divisão Arnold",
    jp: "アーノルドスプリット",
    mx: "Rutina Arnold",
  },
  "Pair chest and back exercises on the same day.": {
    br: "Combine exercícios de peito e costas no mesmo dia.",
    jp: "同じ日に胸と背中のエクササイズを組み合わせます。",
    mx: "Combina ejercicios de pecho y espalda el mismo día.",
  },
  "Arnold Split workout": {
    br: "Treino com divisão Arnold",
    jp: "アーノルドスプリットのトレーニング",
    mx: "Entrenamiento con rutina Arnold",
  },
  "Push Pull": {
    br: "Empurrar e puxar",
    jp: "プッシュ／プル",
    mx: "Empuje y tracción",
  },
  "Separate pushing and pulling exercises.": {
    br: "Separe os exercícios de empurrar e puxar.",
    jp: "押す動作と引く動作のエクササイズを分けます。",
    mx: "Separa los ejercicios de empuje y tracción.",
  },
  "Push Pull workout": {
    br: "Treino de empurrar e puxar",
    jp: "プッシュ／プルトレーニング",
    mx: "Entrenamiento de empuje y tracción",
  },
  "Upper Lower": {
    br: "Parte superior e inferior",
    jp: "上半身／下半身",
    mx: "Parte superior e inferior",
  },
  "Alternate upper-body and lower-body days.": {
    br: "Alterne os dias de treino da parte superior e inferior do corpo.",
    jp: "上半身と下半身のトレーニング日を交互に設定します。",
    mx: "Alterna los días de entrenamiento de la parte superior e inferior del cuerpo.",
  },
  "Upper Lower workout": {
    br: "Treino da parte superior e inferior do corpo",
    jp: "上半身／下半身トレーニング",
    mx: "Entrenamiento de parte superior e inferior",
  },
  "Workout Planner Features": {
    br: "Recursos do Planejador de Treinos",
    jp: "ワークアウトプランナーの機能",
    mx: "Funciones del planificador de entrenamiento",
  },
  "Plan your training sessions and keep track of daily activity between workouts.":
    {
      br: "Planeje suas sessões e acompanhe sua atividade diária entre os treinos.",
      jp: "トレーニングを計画し、休息日の毎日の活動も記録しましょう。",
      mx: "Planea tus sesiones y registra tu actividad diaria entre entrenamientos.",
    },
  "Personalized Workout Plans": {
    br: "Planos de Treino Personalizados",
    jp: "パーソナライズされたトレーニングプラン",
    mx: "Planes de entrenamiento personalizados",
  },
  "Choose a goal and experience level to get a personalized workout plan that fits the time you have each week.":
    {
      br: "Escolha um objetivo e seu nível de experiência para receber um plano de treino personalizado que se encaixe no seu tempo disponível a cada semana.",
      jp: "目標と経験レベルを選ぶと、毎週の予定に合ったトレーニングプランを作成できます。",
      mx: "Elige un objetivo y tu nivel de experiencia para obtener un plan de entrenamiento personalizado que se adapte al tiempo que tienes cada semana.",
    },
  "Personalized workout plan": {
    br: "Plano de treino personalizado",
    jp: "パーソナライズされたトレーニングプラン",
    mx: "Plan de entrenamiento personalizado",
  },
  "Muscle Builder": {
    br: "Desenvolvimento Muscular",
    jp: "筋力トレーニング",
    mx: "Desarrollo muscular",
  },
  "Find strength training exercises by muscle group so you can plan what to work on in your next gym session.":
    {
      br: "Encontre exercícios de força por grupo muscular e planeje o que treinar na próxima sessão na academia.",
      jp: "筋肉の部位ごとに筋力トレーニングを探して、次回ジムで鍛える内容を計画できます。",
      mx: "Encuentra ejercicios de fuerza por grupo muscular y planea qué trabajar en tu próxima sesión en el gimnasio.",
    },
  "Muscle builder feature": {
    br: "Recurso de desenvolvimento muscular",
    jp: "筋力トレーニング機能",
    mx: "Función de desarrollo muscular",
  },
  "Step Counter": { br: "Contador de Passos", jp: "歩数計", mx: "Contador de pasos" },
  "See how far you walk and how many steps you take each day, including days between workouts.":
    {
      br: "Veja a distância percorrida e quantos passos você dá por dia, inclusive nos dias entre os treinos.",
      jp: "トレーニングのない日も含め、毎日の歩行距離と歩数を確認できます。",
      mx: "Consulta cuánto caminas y cuántos pasos das cada día, incluso entre tus entrenamientos.",
    },
  "Daily step counter": {
    br: "Contador diário de passos",
    jp: "毎日の歩数計",
    mx: "Contador diario de pasos",
  },
  "BMI Calculator": {
    br: "Calculadora de IMC",
    jp: "BMI計算ツール",
    mx: "Calculadora de IMC",
  },
  "Enter your height and weight to calculate your body mass index (BMI) alongside your other measurements.":
    {
      br: "Informe sua altura e seu peso para calcular o índice de massa corporal (IMC) junto com outras medidas.",
      jp: "身長と体重を入力すると、ほかの測定値とあわせてBMI（体格指数）を計算できます。",
      mx: "Ingresa tu estatura y peso para calcular tu índice de masa corporal (IMC) junto con otras medidas.",
    },
  "BMI calculator": {
    br: "Calculadora de IMC",
    jp: "BMI計算ツール",
    mx: "Calculadora de IMC",
  },
  "Workout Plans by Goal": {
    br: "Planos de Treino por Objetivo",
    jp: "目標に合わせたトレーニングプラン",
    mx: "Planes de entrenamiento según tu objetivo",
  },
  "Choose the goal that matters most to you right now, from building muscle to improving endurance.":
    {
      br: "Escolha o objetivo mais importante para você agora, desde ganhar massa muscular até melhorar a resistência.",
      jp: "筋力アップから持久力向上まで、今の自分にとって大切な目標を選びましょう。",
      mx: "Elige el objetivo más importante para ti en este momento, desde desarrollar músculo hasta mejorar tu resistencia.",
    },
  "Weight Loss": { br: "Perda de Peso", jp: "減量", mx: "Pérdida de peso" },
  "Muscle Gain": {
    br: "Ganho de Massa Muscular",
    jp: "筋肉をつける",
    mx: "Aumento de masa muscular",
  },
  "Body Toning": { br: "Definição Corporal", jp: "ボディメイク", mx: "Tonificación" },
  Endurance: { br: "Resistência", jp: "持久力", mx: "Resistencia" },
  "See Your Progress": {
    br: "Acompanhe seu Progresso",
    jp: "進捗を確認",
    mx: "Mira tu progreso",
  },
  "Track your workouts, performance and fitness milestones with detailed insights":
    {
      br: "Acompanhe seus treinos, desempenho e conquistas fitness com informações detalhadas.",
      jp: "詳細なデータでトレーニングやパフォーマンス、フィットネスの目標達成を記録しましょう。",
      mx: "Registra tus entrenamientos, rendimiento y logros fitness con información detallada.",
    },
  "Track Performance": {
    br: "Acompanhe o Desempenho",
    jp: "パフォーマンスを記録",
    mx: "Registra tu rendimiento",
  },
  "Shoulder, back, belly and thigh progress points": {
    br: "Pontos de progresso dos ombros, costas, abdômen e coxas",
    jp: "肩・背中・腹部・太ももの進捗ポイント",
    mx: "Puntos de progreso de hombros, espalda, abdomen y muslos",
  },
  "Workout History": { br: "Histórico de Treinos", jp: "トレーニング履歴", mx: "Historial de entrenamientos" },
  "Performance Stats": { br: "Estatísticas de Desempenho", jp: "パフォーマンス統計", mx: "Estadísticas de rendimiento" },
  "Body Measurements": { br: "Medidas Corporais", jp: "身体測定", mx: "Medidas corporales" },
  "Achievement & Milestones": { br: "Conquistas e Marcos", jp: "達成状況とマイルストーン", mx: "Logros e hitos" },
  "Home and Gym Workouts": {
    br: "Treinos em Casa e na Academia",
    jp: "自宅とジムでのトレーニング",
    mx: "Entrenamientos en casa y en el gimnasio",
  },
  "Find a way to train that fits your space, equipment, and goals.":
    {
      br: "Encontre uma forma de treinar que combine com seu espaço, equipamentos e objetivos.",
      jp: "スペースや器具、目標に合ったトレーニング方法を見つけましょう。",
      mx: "Encuentra una forma de entrenar que se adapte a tu espacio, equipo y objetivos.",
    },
  "Open LiftPlan App Store listing for": {
    br: "Abrir a página do LiftPlan na App Store para",
    jp: "App StoreでLiftPlanのページを表示：",
    mx: "Abrir la página de LiftPlan en App Store para",
  },
  "No Equipment": { br: "Sem Equipamentos", jp: "器具なし", mx: "Sin equipo" },
  "Bodyweight training": {
    br: "Treino com Peso Corporal",
    jp: "自重トレーニング",
    mx: "Entrenamiento con peso corporal",
  },
  "Train anywhere with moves that use your own body weight to build strength and control.":
    {
      br: "Treine em qualquer lugar com movimentos que usam o peso do próprio corpo para desenvolver força e controle.",
      jp: "自分の体重を使った動きで、場所を選ばずに筋力と身体のコントロールを高めましょう。",
      mx: "Entrena donde quieras con movimientos que usan tu propio peso para desarrollar fuerza y control.",
    },
  "Gym Equipment": {
    br: "Equipamentos de Academia",
    jp: "ジムの器具",
    mx: "Equipo de gimnasio",
  },
  "Gym strength": {
    br: "Força na Academia",
    jp: "ジムでの筋力トレーニング",
    mx: "Fuerza en el gimnasio",
  },
  "Build a routine around dumbbells, barbells, or machines and work toward lifting more over time.":
    {
      br: "Monte uma rotina com halteres, barras ou máquinas e aumente gradualmente as cargas.",
      jp: "ダンベル、バーベル、マシンを使ったメニューを作り、少しずつ扱う重量を増やしていきましょう。",
      mx: "Crea una rutina con mancuernas, barras o máquinas y busca levantar más peso con el tiempo.",
    },
  "Gym strength training": {
    br: "Treino de força na academia",
    jp: "ジムでの筋力トレーニング",
    mx: "Entrenamiento de fuerza en el gimnasio",
  },
  "Cardio & Circuits": {
    br: "Cardio e Circuitos",
    jp: "有酸素運動とサーキット",
    mx: "Cardio y circuitos",
  },
  Conditioning: { br: "Condicionamento", jp: "コンディショニング", mx: "Acondicionamiento" },
  "Mix short bursts of effort with recovery to build stamina for longer sessions.":
    {
      br: "Alterne períodos curtos de esforço e recuperação para ganhar resistência para sessões mais longas.",
      jp: "短時間の運動と休憩を組み合わせ、長時間のトレーニングに向けてスタミナを高めましょう。",
      mx: "Alterna periodos cortos de esfuerzo y recuperación para desarrollar resistencia en sesiones más largas.",
    },
  "Cardio and conditioning workout": {
    br: "Treino de cardio e condicionamento",
    jp: "有酸素運動とコンディショニング",
    mx: "Entrenamiento de cardio y acondicionamiento",
  },
  "About Us": { br: "Sobre Nós", jp: "私たちについて", mx: "Sobre nosotros" },
  "We’re on a mission to make fitness simpler, smarter, and accessible to everyone, empowering you to build healthy habits and achieve your personal fitness goals.":
    {
      br: "Nossa missão é tornar o fitness mais simples, inteligente e acessível para todos, ajudando você a criar hábitos saudáveis e alcançar seus objetivos pessoais.",
      jp: "私たちは、フィットネスをよりシンプルでスマートに、誰もが利用できるものにすることを目指しています。健康的な習慣づくりと、一人ひとりの目標達成をサポートします。",
      mx: "Nuestra misión es hacer que el fitness sea más sencillo, inteligente y accesible para todos, y ayudarte a crear hábitos saludables y alcanzar tus objetivos personales.",
    },
  "“At Workout Planner, we believe fitness should be simple, personalized, and accessible to everyone. Our mission is to empower individuals to take control of their health, build confidence, and achieve their fitness goals without unnecessary complexity.”":
    {
      br: "“No Planejador de Treinos, acreditamos que o fitness deve ser simples, personalizado e acessível a todos. Nossa missão é ajudar cada pessoa a cuidar da própria saúde, ganhar confiança e alcançar seus objetivos sem complicações desnecessárias.”",
      jp: "「Workout Plannerは、フィットネスはシンプルで、一人ひとりに合い、誰もが利用できるべきだと考えています。健康を自分で管理し、自信をつけ、余計な複雑さなく目標を達成できるようサポートすることが私たちの使命です。」",
      mx: "“En el planificador de entrenamiento creemos que el fitness debe ser sencillo, personalizado y accesible para todos. Nuestra misión es ayudarte a cuidar tu salud, ganar confianza y alcanzar tus objetivos sin complicaciones innecesarias.”",
    },
  "Athlete doing cable fly": {
    br: "Atleta fazendo crucifixo no cabo",
    jp: "ケーブルフライを行うアスリート",
    mx: "Atleta haciendo aperturas en polea",
  },
  "Athlete lifting a dumbbell": {
    br: "Atleta levantando um halter",
    jp: "ダンベルを持ち上げるアスリート",
    mx: "Atleta levantando una mancuerna",
  },
  "Athlete standing at sunset": {
    br: "Atleta em pé ao pôr do sol",
    jp: "夕日を背景に立つアスリート",
    mx: "Atleta de pie al atardecer",
  },
  "Build Your First Workout Plan": {
    br: "Crie seu Primeiro Plano de Treino",
    jp: "初めてのトレーニングプランを作成",
    mx: "Crea tu primer plan de entrenamiento",
  },
  "Download LiftPlan on your iPhone, choose your goal, and plan your first week of training.":
    {
      br: "Baixe o LiftPlan no seu iPhone, escolha seu objetivo e planeje sua primeira semana de treinos.",
      jp: "iPhoneにLiftPlanをダウンロードし、目標を選んで最初の1週間のトレーニングを計画しましょう。",
      mx: "Descarga LiftPlan en tu iPhone, elige tu objetivo y planea tu primera semana de entrenamiento.",
    },
  "Download on the App Store": {
    br: "Baixar na App Store",
    jp: "App Storeからダウンロード",
    mx: "Descargar en App Store",
  },
  "Free to download on iPhone.": {
    br: "Download grátis para iPhone.",
    jp: "iPhoneで無料ダウンロードできます。",
    mx: "Descarga gratis en iPhone.",
  },
  "LiftPlan app screens": {
    br: "Telas do aplicativo LiftPlan",
    jp: "LiftPlanアプリの画面",
    mx: "Pantallas de la app LiftPlan",
  },
  "Users Feedback": {
    br: "Opiniões dos Usuários",
    jp: "ユーザーの声",
    mx: "Opiniones de usuarios",
  },
  "See how workout planner is helping people reach their fitness goal.":
    {
      br: "Veja como o Planejador de Treinos ajuda as pessoas a alcançar seus objetivos fitness.",
      jp: "ワークアウトプランナーが、目標達成にどのように役立つかをご覧ください。",
      mx: "Descubre cómo el planificador de entrenamiento ayuda a las personas a alcanzar sus objetivos fitness.",
    },
  "Rated {rating} out of 5": {
    br: "Nota: {rating} de 5",
    jp: "評価：5点満点中{rating}点",
    mx: "Calificación: {rating} de 5",
  },
  "I love how simple and organized everything is. The step counter and personalized workouts keep me motivated to stay active throughout the day. Highly Recommended!":
    {
      br: "Adoro como tudo é simples e organizado. O contador de passos e os treinos personalizados me motivam a continuar ativo durante o dia. Recomendo muito!",
      jp: "シンプルで整理された使い心地が気に入っています。歩数計と自分に合ったトレーニングのおかげで、一日中体を動かす意欲が続きます。とてもおすすめです！",
      mx: "Me encanta lo sencillo y organizado que es todo. El contador de pasos y los entrenamientos personalizados me motivan a mantenerme activo durante el día. ¡La recomiendo mucho!",
    },
  "This app has completely changed the way I work out. The personalized plans make it easy to stay consistent, and I love tracking my progress every day.":
    {
      br: "Este aplicativo mudou completamente minha forma de treinar. Os planos personalizados me ajudam a manter a constância, e adoro acompanhar meu progresso todos os dias.",
      jp: "このアプリでトレーニングの方法が大きく変わりました。自分に合ったプランで継続しやすく、毎日進捗を記録できるのも気に入っています。",
      mx: "Esta app cambió por completo mi forma de entrenar. Los planes personalizados me ayudan a ser constante y me encanta registrar mi progreso todos los días.",
    },
  "The muscle builder feature is fantastic! I can focus on specific muscle groups and follow structured workouts without having to plan everything myself.":
    {
      br: "O recurso de desenvolvimento muscular é fantástico! Posso focar em grupos musculares específicos e seguir treinos estruturados sem precisar planejar tudo por conta própria.",
      jp: "筋力トレーニング機能がとても便利です。特定の筋肉に集中でき、すべて自分で計画しなくても体系的なトレーニングを続けられます。",
      mx: "¡La función de desarrollo muscular es fantástica! Puedo enfocarme en grupos musculares específicos y seguir entrenamientos estructurados sin tener que planearlo todo.",
    },
  "Frequently Asked Questions": {
    br: "Perguntas Frequentes",
    jp: "よくある質問",
    mx: "Preguntas frecuentes",
  },
  "Find answers about planning your first week, choosing exercises and tracking your workouts in LiftPlan.":
    {
      br: "Encontre respostas sobre como planejar sua primeira semana, escolher exercícios e acompanhar seus treinos no LiftPlan.",
      jp: "最初の1週間の計画、エクササイズの選び方、LiftPlanでの記録方法をご紹介します。",
      mx: "Encuentra respuestas sobre cómo planear tu primera semana, elegir ejercicios y registrar tus entrenamientos en LiftPlan.",
    },
  "Athlete doing dumbbell curls": {
    br: "Atleta fazendo rosca com halteres",
    jp: "ダンベルカールを行うアスリート",
    mx: "Atleta haciendo curl con mancuernas",
  },
  "How do I make a weekly workout plan as a beginner?": {
    br: "Como montar um plano semanal de treinos para iniciantes?",
    jp: "初心者はどのように週間トレーニングプランを作ればよいですか？",
    mx: "¿Cómo hago un plan semanal de entrenamiento si soy principiante?",
  },
  "Start with the days you can consistently set aside. For example, if Tuesday and Saturday are open, choose the beginner level in LiftPlan and plan a full-body routine for each day.":
    {
      br: "Comece pelos dias que você consegue reservar com regularidade. Por exemplo, se tiver disponibilidade na terça e no sábado, escolha o nível iniciante no LiftPlan e planeje um treino de corpo inteiro para cada dia.",
      jp: "まずは継続して時間を取れる曜日を選びましょう。たとえば火曜日と土曜日に時間があれば、LiftPlanで初心者レベルを選び、それぞれの日に全身トレーニングを計画できます。",
      mx: "Empieza por los días que puedes reservar con constancia. Por ejemplo, si tienes tiempo el martes y el sábado, elige el nivel principiante en LiftPlan y planea una rutina de cuerpo completo para cada día.",
    },
  "Can I plan home workouts without equipment?": {
    br: "Posso planejar treinos em casa sem equipamentos?",
    jp: "器具を使わない自宅トレーニングも計画できますか？",
    mx: "¿Puedo planear entrenamientos en casa sin equipo?",
  },
  "Yes. Choose bodyweight exercises for your home routine. You can put together a session with movements like squats, push-ups and planks.":
    {
      br: "Sim. Escolha exercícios com peso corporal para sua rotina em casa. Você pode montar uma sessão com movimentos como agachamentos, flexões e pranchas.",
      jp: "はい。自宅メニューに自重エクササイズを選びましょう。スクワット、腕立て伏せ、プランクなどを組み合わせてトレーニングできます。",
      mx: "Sí. Elige ejercicios con peso corporal para tu rutina en casa. Puedes combinar movimientos como sentadillas, lagartijas y planchas.",
    },
  "What is the difference between a workout planner and a workout tracker?":
    {
      br: "Qual é a diferença entre um planejador de treinos e um registrador de treinos?",
      jp: "ワークアウトプランナーとトラッカーの違いは何ですか？",
      mx: "¿Cuál es la diferencia entre un planificador y un registro de entrenamiento?",
    },
  "A planner shows what you intend to do next. A tracker records the sessions you completed. LiftPlan lets you do both in one app.":
    {
      br: "Um planejador mostra o que você pretende fazer. Um registrador guarda as sessões concluídas. O LiftPlan permite fazer as duas coisas em um só aplicativo.",
      jp: "プランナーは次に行う予定を示し、トラッカーは完了したセッションを記録します。LiftPlanなら両方を1つのアプリで利用できます。",
      mx: "Un planificador muestra lo que quieres hacer y un registro guarda las sesiones que completaste. LiftPlan te permite hacer ambas cosas en una sola app.",
    },
  "How can I organize a gym routine by muscle group?": {
    br: "Como organizar um treino de academia por grupo muscular?",
    jp: "筋肉の部位ごとにジムのメニューを組むにはどうすればよいですか？",
    mx: "¿Cómo organizo una rutina de gimnasio por grupo muscular?",
  },
  "Choose a workout split that suits your schedule. An upper/lower split separates upper-body sessions from leg days. A push/pull split groups exercises by movement.":
    {
      br: "Escolha uma divisão de treino que combine com sua rotina. A divisão superior/inferior separa os treinos da parte superior dos dias de pernas. A divisão empurrar/puxar agrupa os exercícios pelo tipo de movimento.",
      jp: "予定に合った分割法を選びましょう。上半身／下半身の分割では上半身の日と脚の日を分け、プッシュ／プルでは動作ごとにエクササイズをまとめます。",
      mx: "Elige una división que se adapte a tus horarios. La rutina de parte superior/inferior separa esos entrenamientos de los días de pierna; la de empuje/tracción agrupa los ejercicios por movimiento.",
    },
  "How do I check my progress in LiftPlan?": {
    br: "Como posso conferir meu progresso no LiftPlan?",
    jp: "LiftPlanで進捗を確認するにはどうすればよいですか？",
    mx: "¿Cómo reviso mi progreso en LiftPlan?",
  },
  "Open your workout history to compare completed sessions across weeks. You can also review performance stats, body measurements and milestones.":
    {
      br: "Abra seu histórico de treinos para comparar as sessões concluídas ao longo das semanas. Você também pode consultar estatísticas de desempenho, medidas corporais e conquistas.",
      jp: "トレーニング履歴を開くと、週ごとの完了セッションを比較できます。パフォーマンス統計や身体測定、達成状況も確認できます。",
      mx: "Abre tu historial para comparar las sesiones que completaste cada semana. También puedes revisar estadísticas de rendimiento, medidas corporales e hitos.",
    },
  "Get help with LiftPlan, share feedback, or ask about partnerships.":
    {
      br: "Tire suas dúvidas sobre o LiftPlan, envie sua opinião ou pergunte sobre parcerias.",
      jp: "LiftPlanについてのサポート、ご意見、ご提携に関するお問い合わせはこちら。",
      mx: "Recibe ayuda con LiftPlan, comparte tus comentarios o pregunta sobre colaboraciones.",
    },
  "LIFTPLAN SUPPORT": {
    br: "SUPORTE LIFTPLAN",
    jp: "LIFTPLANサポート",
    mx: "SOPORTE LIFTPLAN",
  },
  "What can we help with?": {
    br: "Como podemos ajudar?",
    jp: "どのようなご用件でしょうか？",
    mx: "¿En qué podemos ayudarte?",
  },
  "Add a few details so the team can understand your request.":
    {
      br: "Adicione alguns detalhes para que nossa equipe entenda sua solicitação.",
      jp: "お問い合わせ内容をチームが把握できるよう、詳細をご記入ください。",
      mx: "Agrega algunos detalles para que el equipo pueda entender tu solicitud.",
    },
  "Email Address": {
    br: "Endereço de e-mail",
    jp: "メールアドレス",
    mx: "Correo electrónico",
  },
  Location: { br: "Localização", jp: "所在地", mx: "Ubicación" },
  "Phone Number": {
    br: "Telefone",
    jp: "電話番号",
    mx: "Teléfono",
  },
  "Contact form loading…": {
    br: "Carregando formulário de contato…",
    jp: "お問い合わせフォームを読み込み中…",
    mx: "Cargando formulario de contacto…",
  },
  "Send us a message": {
    br: "Envie uma mensagem",
    jp: "メッセージを送信",
    mx: "Envíanos un mensaje",
  },
  "First name": { br: "Nome", jp: "名", mx: "Nombre" },
  "Enter your name": {
    br: "Digite seu nome",
    jp: "名前を入力",
    mx: "Escribe tu nombre",
  },
  "Last name": { br: "Sobrenome", jp: "姓", mx: "Apellido" },
  "Enter your last name": {
    br: "Digite seu sobrenome",
    jp: "姓を入力",
    mx: "Escribe tu apellido",
  },
  Email: { br: "E-mail", jp: "メールアドレス", mx: "Correo electrónico" },
  "you@example.com": {
    br: "voce@exemplo.com",
    jp: "name@example.com",
    mx: "tu@ejemplo.com",
  },
  Subject: { br: "Assunto", jp: "件名", mx: "Asunto" },
  "Enter your subject...": {
    br: "Digite o assunto...",
    jp: "件名を入力…",
    mx: "Escribe el asunto...",
  },
  "Phone number": {
    br: "Telefone",
    jp: "電話番号",
    mx: "Número de teléfono",
  },
  Message: { br: "Mensagem", jp: "メッセージ", mx: "Mensaje" },
  "Tell us how we can help": {
    br: "Conte como podemos ajudar",
    jp: "ご相談内容をご記入ください",
    mx: "Cuéntanos cómo podemos ayudarte",
  },
  "Security check": {
    br: "Verificação de segurança",
    jp: "セキュリティ確認",
    mx: "Verificación de seguridad",
  },
  "Loading code...": {
    br: "Carregando código...",
    jp: "コードを読み込み中…",
    mx: "Cargando código...",
  },
  "Code unavailable": {
    br: "Código indisponível",
    jp: "コードを利用できません",
    mx: "Código no disponible",
  },
  "Enter the 6 characters shown above": {
    br: "Digite os 6 caracteres exibidos acima",
    jp: "上に表示された6文字を入力してください",
    mx: "Escribe los 6 caracteres que aparecen arriba",
  },
  "CAPTCHA code": {
    br: "Código CAPTCHA",
    jp: "CAPTCHAコード",
    mx: "Código CAPTCHA",
  },
  "Example: aB3xY7": {
    br: "Exemplo: aB3xY7",
    jp: "例：aB3xY7",
    mx: "Ejemplo: aB3xY7",
  },
  "Refresh CAPTCHA code": {
    br: "Atualizar código CAPTCHA",
    jp: "CAPTCHAコードを更新",
    mx: "Actualizar código CAPTCHA",
  },
  "New code": { br: "Novo código", jp: "新しいコード", mx: "Nuevo código" },
  "Submission received": {
    br: "Mensagem recebida",
    jp: "送信を受け付けました",
    mx: "Mensaje recibido",
  },
  "Message sent": {
    br: "Mensagem enviada",
    jp: "メッセージを送信しました",
    mx: "Mensaje enviado",
  },
  "Thank you for contacting LiftPlan.": {
    br: "Agradecemos por entrar em contato com o LiftPlan.",
    jp: "LiftPlanにお問い合わせいただきありがとうございます。",
    mx: "Gracias por contactar a LiftPlan.",
  },
  "Sending...": {
    br: "Enviando...",
    jp: "送信中…",
    mx: "Enviando...",
  },
  "Send Message": {
    br: "Enviar Mensagem",
    jp: "メッセージを送信",
    mx: "Enviar mensaje",
  },
  "CAPTCHA could not be loaded. Please try again.": {
    br: "Não foi possível carregar o CAPTCHA. Tente novamente.",
    jp: "CAPTCHAを読み込めませんでした。もう一度お試しください。",
    mx: "No se pudo cargar el CAPTCHA. Inténtalo de nuevo.",
  },
  "Your message could not be sent. Please try again.": {
    br: "Não foi possível enviar sua mensagem. Tente novamente.",
    jp: "メッセージを送信できませんでした。もう一度お試しください。",
    mx: "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
  },
};

function createRegionalCopy(
  locale,
  localeName,
  translations = brJpMxTranslations,
) {
  const missing = new Set();
  const copy = mapStrings(us, (value) => {
    const translation = translations[value];
    if (typeof translation === "string") {
      return translation;
    }

    if (translation && Object.prototype.hasOwnProperty.call(translation, locale)) {
      return translation[locale];
    }
    if (unchangedCopyStrings.has(value) || value.startsWith("/home-images/")) {
      return value;
    }

    missing.add(value);
    return value;
  });

  if (missing.size > 0) {
    throw new Error(
      `Missing ${localeName} homepage translations: ${[...missing].join(" | ")}`,
    );
  }

  return copy;
}

const vnItSaTranslations = {
  "Workout Planner – Build a Routine You’ll Love | LiftPlan": {
    vn: "Lập kế hoạch tập luyện – Xây dựng thói quen bạn yêu thích | LiftPlan",
    it: "Pianificatore di allenamento – Crea una routine che amerai | LiftPlan",
    sa: "مخطط التمارين – أنشئ روتينًا يناسبك | LiftPlan",
  },
  "Use LiftPlan’s Workout Planner to build a weekly routine for home or the gym, track your progress, and stay consistent. Download LiftPlan on iPhone today.":
    {
      vn: "Dùng công cụ lập kế hoạch tập luyện LiftPlan để tạo lịch tập hằng tuần tại nhà hoặc phòng gym, theo dõi tiến độ và duy trì thói quen. Tải LiftPlan cho iPhone ngay hôm nay.",
      it: "Usa il pianificatore di allenamento LiftPlan per creare una routine settimanale a casa o in palestra, monitorare i progressi e allenarti con costanza. Scarica subito LiftPlan su iPhone.",
      sa: "استخدم مخطط التمارين من LiftPlan لإنشاء برنامج أسبوعي للمنزل أو النادي، ومتابعة تقدمك والالتزام بالتدريب. حمّل LiftPlan على iPhone اليوم.",
    },
  "LiftPlan workout planner app screens on iPhone": {
    vn: "Giao diện ứng dụng lập kế hoạch tập luyện LiftPlan trên iPhone",
    it: "Schermate dell’app di allenamento LiftPlan su iPhone",
    sa: "شاشات تطبيق تخطيط التمارين LiftPlan على iPhone",
  },
  "Use the LiftPlan Workout Planner to build a weekly routine around your goals, train at home or in the gym, and track every session.":
    {
      vn: "Dùng công cụ lập kế hoạch LiftPlan để tạo lịch tập hằng tuần phù hợp với mục tiêu, tập tại nhà hoặc phòng gym và ghi lại từng buổi tập.",
      it: "Usa il pianificatore LiftPlan per creare una routine settimanale in linea con i tuoi obiettivi, allenarti a casa o in palestra e registrare ogni sessione.",
      sa: "استخدم مخطط LiftPlan لإنشاء برنامج أسبوعي يناسب أهدافك، والتدرب في المنزل أو النادي، وتسجيل كل حصة.",
    },
  Home: { vn: "Trang chủ", it: "Home", sa: "الرئيسية" },
  About: { vn: "Giới thiệu", it: "Chi siamo", sa: "من نحن" },
  Workouts: { vn: "Bài tập", it: "Allenamenti", sa: "التمارين" },
  Progress: { vn: "Tiến độ", it: "Progressi", sa: "التقدم" },
  Features: { vn: "Tính năng", it: "Funzionalità", sa: "المميزات" },
  Blog: { vn: "Blog", it: "Blog", sa: "المدونة" },
  Contact: { vn: "Liên hệ", it: "Contatti", sa: "اتصل بنا" },
  "DOWNLOAD APP": { vn: "TẢI ỨNG DỤNG", it: "SCARICA L’APP", sa: "حمّل التطبيق" },
  "Download the LiftPlan app from the Apple App Store": {
    vn: "Tải ứng dụng LiftPlan từ Apple App Store",
    it: "Scarica l’app LiftPlan dall’App Store di Apple",
    sa: "حمّل تطبيق LiftPlan من Apple App Store",
  },
  "Open navigation menu": {
    vn: "Mở menu điều hướng",
    it: "Apri il menu di navigazione",
    sa: "فتح قائمة التنقل",
  },
  "Close navigation menu": {
    vn: "Đóng menu điều hướng",
    it: "Chiudi il menu di navigazione",
    sa: "إغلاق قائمة التنقل",
  },
  "Mobile navigation": {
    vn: "Menu điều hướng trên điện thoại",
    it: "Navigazione mobile",
    sa: "التنقل على الهاتف",
  },
  "Download LiftPlan App": {
    vn: "Tải ứng dụng LiftPlan",
    it: "Scarica l’app LiftPlan",
    sa: "حمّل تطبيق LiftPlan",
  },
  "Perfect for every fitness journey—create personalized workout plans, build muscle, and track your daily activity.":
    {
      vn: "Phù hợp với mọi hành trình rèn luyện: tạo kế hoạch tập cá nhân hóa, phát triển cơ bắp và theo dõi hoạt động hằng ngày.",
      it: "Ideale per ogni percorso fitness: crea piani personalizzati, sviluppa i muscoli e monitora la tua attività quotidiana.",
      sa: "مناسب لكل رحلة لياقة: أنشئ خطط تمارين مخصصة، وابنِ عضلاتك، وتابع نشاطك اليومي.",
    },
  "Privacy Policy": { vn: "Chính sách quyền riêng tư", it: "Privacy", sa: "سياسة الخصوصية" },
  "Terms & Conditions": { vn: "Điều khoản và điều kiện", it: "Termini e condizioni", sa: "الشروط والأحكام" },
  "Health Disclaimer": { vn: "Tuyên bố miễn trừ về sức khỏe", it: "Avvertenza sulla salute", sa: "إخلاء مسؤولية صحية" },
  "Cookie Policy": { vn: "Chính sách cookie", it: "Cookie policy", sa: "سياسة ملفات تعريف الارتباط" },
  "Contact Us": { vn: "Liên hệ với chúng tôi", it: "Contattaci", sa: "تواصل معنا" },
  "© 2026 LiftPlan. Built with": {
    vn: "© 2026 LiftPlan. Được tạo bằng",
    it: "© 2026 LiftPlan. Realizzato con",
    sa: "© 2026 LiftPlan. صُنع بـ",
  },
  "by Devsrank Pvt. Ltd.": {
    vn: "bởi Devsrank Pvt. Ltd.",
    it: "da Devsrank Pvt. Ltd.",
    sa: "بواسطة Devsrank Pvt. Ltd.",
  },
  "All rights reserved": {
    vn: "Bảo lưu mọi quyền",
    it: "Tutti i diritti riservati",
    sa: "جميع الحقوق محفوظة",
  },
  "LiftPlan Logo": { vn: "Logo LiftPlan", it: "Logo LiftPlan", sa: "شعار LiftPlan" },
  "HOME & GYM TRAINING": {
    vn: "TẬP LUYỆN TẠI NHÀ VÀ PHÒNG GYM",
    it: "ALLENAMENTO A CASA E IN PALESTRA",
    sa: "تمارين المنزل والنادي",
  },
  Workout: { vn: "Lập kế hoạch", it: "Pianificatore", sa: "مخطط" },
  Planner: { vn: "tập luyện", it: "allenamento", sa: "التمارين" },
  "Build My Plan": { vn: "Tạo kế hoạch", it: "Crea il mio piano", sa: "أنشئ خطتي" },
  "Build my plan with LiftPlan on the App Store": {
    vn: "Tạo kế hoạch với LiftPlan trên App Store",
    it: "Crea il mio piano con LiftPlan sull’App Store",
    sa: "أنشئ خطتي باستخدام LiftPlan على App Store",
  },
  "Athlete training with battle ropes": {
    vn: "Vận động viên tập luyện với dây thừng",
    it: "Atleta che si allena con le corde",
    sa: "رياضي يتدرب بحبال القوة",
  },
  "What Is a Workout Planner?": {
    vn: "Công cụ lập kế hoạch tập luyện là gì?",
    it: "Cos’è un pianificatore di allenamento?",
    sa: "ما مخطط التمارين؟",
  },
  "A workout planner is a tool for deciding when to train and which exercises to do each day. LiftPlan combines your weekly schedule with a workout log so you can compare what you planned with what you actually did.":
    {
      vn: "Công cụ lập kế hoạch tập luyện giúp bạn chọn thời gian và bài tập cho từng ngày. LiftPlan kết hợp lịch hằng tuần với nhật ký tập luyện để bạn so sánh kế hoạch với những gì đã thực hiện.",
      it: "Un pianificatore di allenamento ti aiuta a decidere quando allenarti e quali esercizi svolgere ogni giorno. LiftPlan combina il programma settimanale con il registro degli allenamenti, così puoi confrontare ciò che avevi pianificato con ciò che hai fatto.",
      sa: "يساعدك مخطط التمارين على تحديد أوقات التدريب والتمارين اليومية. يجمع LiftPlan جدولك الأسبوعي وسجل التمارين لتقارن بين ما خططت له وما أنجزته فعليًا.",
    },
  "How It Works": { vn: "Cách hoạt động", it: "Come funziona", sa: "كيف يعمل" },
  "How to plan and track workouts with LiftPlan": {
    vn: "Cách lập kế hoạch và theo dõi bài tập với LiftPlan",
    it: "Come pianificare e monitorare gli allenamenti con LiftPlan",
    sa: "كيفية تخطيط التمارين ومتابعتها باستخدام LiftPlan",
  },
  "Choose your goal": { vn: "Chọn mục tiêu", it: "Scegli il tuo obiettivo", sa: "اختر هدفك" },
  "Tell LiftPlan your experience level and what you want to work on, such as building muscle or improving endurance.":
    {
      vn: "Cho LiftPlan biết kinh nghiệm tập luyện và mục tiêu của bạn, chẳng hạn như tăng cơ hoặc cải thiện sức bền.",
      it: "Indica a LiftPlan il tuo livello di esperienza e cosa vuoi migliorare, ad esempio aumentare la massa muscolare o la resistenza.",
      sa: "أخبر LiftPlan بمستوى خبرتك وما تريد تحسينه، مثل بناء العضلات أو زيادة القدرة على التحمل.",
    },
  "Plan your week": { vn: "Lên kế hoạch tuần", it: "Pianifica la settimana", sa: "خطط لأسبوعك" },
  "Pick the days you can train. For example, you could plan a full-body gym session on Tuesday and a bodyweight workout at home on Saturday.":
    {
      vn: "Chọn những ngày bạn có thể tập. Ví dụ, bạn có thể tập toàn thân tại phòng gym vào thứ Ba và tập với trọng lượng cơ thể ở nhà vào thứ Bảy.",
      it: "Scegli i giorni in cui puoi allenarti. Per esempio, puoi programmare una sessione total body in palestra il martedì e un allenamento a corpo libero a casa il sabato.",
      sa: "اختر الأيام المناسبة للتدريب. يمكنك مثلًا جدولة تمرين كامل للجسم في النادي يوم الثلاثاء وتمرين بوزن الجسم في المنزل يوم السبت.",
    },
  "Track each workout": { vn: "Theo dõi từng buổi tập", it: "Registra ogni allenamento", sa: "سجّل كل تمرين" },
  "Log each session in LiftPlan. At the end of the week, check your workout history to see which days worked best for you.":
    {
      vn: "Ghi lại từng buổi tập trong LiftPlan. Cuối tuần, xem lịch sử tập luyện để biết ngày nào phù hợp nhất với bạn.",
      it: "Registra ogni sessione su LiftPlan. Alla fine della settimana, consulta lo storico degli allenamenti per capire quali giorni sono stati più adatti a te.",
      sa: "سجّل كل حصة في LiftPlan. وفي نهاية الأسبوع، راجع سجل التمارين لمعرفة الأيام الأنسب لك.",
    },
  "Weekly Workout Routines": { vn: "Lịch tập hằng tuần", it: "Routine settimanali", sa: "برامج التمارين الأسبوعية" },
  "A workout split groups exercises by training day. Compare full-body routines with splits that focus on different muscle groups.":
    {
      vn: "Lịch tập phân chia các bài tập theo ngày. So sánh lịch tập toàn thân với lịch tập tập trung vào từng nhóm cơ.",
      it: "Una split suddivide gli esercizi per giorno di allenamento. Confronta le routine total body con quelle dedicate a diversi gruppi muscolari.",
      sa: "يقسّم برنامج التدريب التمارين حسب اليوم. قارن بين تمارين الجسم بالكامل والبرامج التي تركز على مجموعات عضلية مختلفة.",
    },
  "Full Body": { vn: "Toàn thân", it: "Total body", sa: "الجسم بالكامل" },
  "Train several muscle groups in one session.": {
    vn: "Tập nhiều nhóm cơ trong một buổi.",
    it: "Allena più gruppi muscolari in una sessione.",
    sa: "درّب عدة مجموعات عضلية في حصة واحدة.",
  },
  "Full Body workout": { vn: "Bài tập toàn thân", it: "Allenamento total body", sa: "تمرين الجسم بالكامل" },
  "Bro Split": { vn: "Chia lịch theo nhóm cơ", it: "Bro split", sa: "تقسيم التمارين حسب العضلات" },
  "Focus on one muscle group per session.": {
    vn: "Tập trung vào một nhóm cơ trong mỗi buổi.",
    it: "Concentrati su un gruppo muscolare per sessione.",
    sa: "ركّز على مجموعة عضلية واحدة في كل حصة.",
  },
  "Bro Split workout": { vn: "Bài tập chia theo nhóm cơ", it: "Allenamento bro split", sa: "تمرين تقسيم العضلات" },
  "Arnold Split": { vn: "Lịch tập Arnold", it: "Arnold split", sa: "تقسيم أرنولد" },
  "Pair chest and back exercises on the same day.": {
    vn: "Kết hợp bài tập ngực và lưng trong cùng một ngày.",
    it: "Abbina gli esercizi per petto e schiena nello stesso giorno.",
    sa: "اجمع تمارين الصدر والظهر في اليوم نفسه.",
  },
  "Arnold Split workout": { vn: "Bài tập theo lịch Arnold", it: "Allenamento Arnold split", sa: "تمرين تقسيم أرنولد" },
  "Push Pull": { vn: "Đẩy và kéo", it: "Spinta e trazione", sa: "الدفع والسحب" },
  "Separate pushing and pulling exercises.": {
    vn: "Tách riêng các bài tập đẩy và kéo.",
    it: "Separa gli esercizi di spinta da quelli di trazione.",
    sa: "افصل بين تمارين الدفع وتمارين السحب.",
  },
  "Push Pull workout": { vn: "Bài tập đẩy và kéo", it: "Allenamento spinta e trazione", sa: "تمرين الدفع والسحب" },
  "Upper Lower": { vn: "Thân trên và thân dưới", it: "Parte superiore e inferiore", sa: "الجزء العلوي والسفلي" },
  "Alternate upper-body and lower-body days.": {
    vn: "Luân phiên các ngày tập thân trên và thân dưới.",
    it: "Alterna i giorni dedicati alla parte superiore e inferiore del corpo.",
    sa: "بدّل بين أيام تدريب الجزء العلوي وأيام تدريب الجزء السفلي.",
  },
  "Upper Lower workout": { vn: "Bài tập thân trên và thân dưới", it: "Allenamento parte superiore e inferiore", sa: "تمرين الجزء العلوي والسفلي" },
  "Workout Planner Features": { vn: "Tính năng lập kế hoạch tập luyện", it: "Funzionalità del pianificatore", sa: "مميزات مخطط التمارين" },
  "Plan your training sessions and keep track of daily activity between workouts.":
    {
      vn: "Lên lịch tập luyện và theo dõi hoạt động hằng ngày giữa các buổi tập.",
      it: "Pianifica gli allenamenti e monitora l’attività quotidiana tra una sessione e l’altra.",
      sa: "خطط لحصصك التدريبية وتابع نشاطك اليومي بين التمارين.",
    },
  "Personalized Workout Plans": { vn: "Kế hoạch tập luyện cá nhân hóa", it: "Piani di allenamento personalizzati", sa: "خطط تمارين مخصصة" },
  "Choose a goal and experience level to get a personalized workout plan that fits the time you have each week.":
    {
      vn: "Chọn mục tiêu và trình độ để nhận kế hoạch tập luyện cá nhân hóa phù hợp với thời gian mỗi tuần của bạn.",
      it: "Scegli un obiettivo e il tuo livello di esperienza per ricevere un piano personalizzato adatto al tempo che hai ogni settimana.",
      sa: "اختر هدفك ومستوى خبرتك للحصول على خطة تمارين مخصصة تناسب وقتك كل أسبوع.",
    },
  "Personalized workout plan": { vn: "Kế hoạch tập luyện cá nhân hóa", it: "Piano di allenamento personalizzato", sa: "خطة تمارين مخصصة" },
  "Muscle Builder": { vn: "Phát triển cơ bắp", it: "Sviluppo muscolare", sa: "بناء العضلات" },
  "Find strength training exercises by muscle group so you can plan what to work on in your next gym session.":
    {
      vn: "Tìm bài tập sức mạnh theo nhóm cơ để lên kế hoạch cho buổi tập tiếp theo tại phòng gym.",
      it: "Trova esercizi di forza per gruppo muscolare e pianifica il tuo prossimo allenamento in palestra.",
      sa: "اعثر على تمارين القوة حسب المجموعة العضلية وخطط لما ستتمرن عليه في زيارتك القادمة للنادي.",
    },
  "Muscle builder feature": { vn: "Tính năng phát triển cơ bắp", it: "Funzione di sviluppo muscolare", sa: "ميزة بناء العضلات" },
  "Step Counter": { vn: "Đếm bước chân", it: "Contapassi", sa: "عداد الخطوات" },
  "See how far you walk and how many steps you take each day, including days between workouts.":
    {
      vn: "Xem quãng đường và số bước bạn đi mỗi ngày, kể cả những ngày không tập luyện.",
      it: "Scopri la distanza percorsa e il numero di passi fatti ogni giorno, anche nei giorni senza allenamento.",
      sa: "تابع المسافة التي تمشيها وعدد خطواتك يوميًا، بما في ذلك أيام الراحة بين التمارين.",
    },
  "Daily step counter": { vn: "Đếm bước chân hằng ngày", it: "Contapassi giornaliero", sa: "عداد الخطوات اليومي" },
  "BMI Calculator": { vn: "Tính chỉ số BMI", it: "Calcolatore BMI", sa: "حاسبة مؤشر كتلة الجسم" },
  "Enter your height and weight to calculate your body mass index (BMI) alongside your other measurements.":
    {
      vn: "Nhập chiều cao và cân nặng để tính chỉ số khối cơ thể (BMI) cùng các số đo khác.",
      it: "Inserisci altezza e peso per calcolare l’indice di massa corporea (BMI) insieme alle altre misurazioni.",
      sa: "أدخل طولك ووزنك لحساب مؤشر كتلة الجسم (BMI) إلى جانب قياساتك الأخرى.",
    },
  "BMI calculator": { vn: "Máy tính BMI", it: "Calcolatore BMI", sa: "حاسبة BMI" },
  "Workout Plans by Goal": { vn: "Kế hoạch tập luyện theo mục tiêu", it: "Piani di allenamento per obiettivo", sa: "خطط تمارين حسب الهدف" },
  "Choose the goal that matters most to you right now, from building muscle to improving endurance.":
    {
      vn: "Chọn mục tiêu quan trọng nhất với bạn lúc này, từ tăng cơ đến cải thiện sức bền.",
      it: "Scegli l’obiettivo più importante per te in questo momento, dall’aumento della massa muscolare al miglioramento della resistenza.",
      sa: "اختر هدفك الأهم الآن، من بناء العضلات إلى تحسين القدرة على التحمل.",
    },
  "Weight Loss": { vn: "Giảm cân", it: "Perdita di peso", sa: "إنقاص الوزن" },
  "Muscle Gain": { vn: "Tăng cơ", it: "Aumento della massa muscolare", sa: "زيادة الكتلة العضلية" },
  "Body Toning": { vn: "Săn chắc cơ thể", it: "Tonificazione del corpo", sa: "شد الجسم" },
  Endurance: { vn: "Sức bền", it: "Resistenza", sa: "التحمل" },
  "See Your Progress": { vn: "Xem tiến độ của bạn", it: "Guarda i tuoi progressi", sa: "تابع تقدمك" },
  "Track your workouts, performance and fitness milestones with detailed insights":
    {
      vn: "Theo dõi bài tập, hiệu suất và các cột mốc thể lực với thông tin chi tiết.",
      it: "Monitora allenamenti, prestazioni e traguardi fitness con dati dettagliati.",
      sa: "تابع تمارينك وأداءك وإنجازاتك الرياضية من خلال إحصاءات مفصلة.",
    },
  "Track Performance": { vn: "Theo dõi hiệu suất", it: "Monitora le prestazioni", sa: "تابع الأداء" },
  "Shoulder, back, belly and thigh progress points": {
    vn: "Các chỉ số tiến độ ở vai, lưng, bụng và đùi",
    it: "Punti di misurazione di spalle, schiena, addome e cosce",
    sa: "مؤشرات تقدم الكتفين والظهر والبطن والفخذين",
  },
  "Workout History": { vn: "Lịch sử tập luyện", it: "Storico degli allenamenti", sa: "سجل التمارين" },
  "Performance Stats": { vn: "Thống kê hiệu suất", it: "Statistiche delle prestazioni", sa: "إحصاءات الأداء" },
  "Body Measurements": { vn: "Số đo cơ thể", it: "Misure corporee", sa: "قياسات الجسم" },
  "Achievement & Milestones": { vn: "Thành tựu và cột mốc", it: "Risultati e traguardi", sa: "الإنجازات والمحطات" },
  "Home and Gym Workouts": { vn: "Bài tập tại nhà và phòng gym", it: "Allenamenti a casa e in palestra", sa: "تمارين المنزل والنادي" },
  "Find a way to train that fits your space, equipment, and goals.":
    {
      vn: "Tìm cách tập luyện phù hợp với không gian, thiết bị và mục tiêu của bạn.",
      it: "Trova un modo di allenarti adatto al tuo spazio, alle attrezzature e ai tuoi obiettivi.",
      sa: "اختر طريقة تدريب تناسب مساحتك ومعداتك وأهدافك.",
    },
  "Open LiftPlan App Store listing for": {
    vn: "Mở trang LiftPlan trên App Store cho",
    it: "Apri la pagina LiftPlan sull’App Store per",
    sa: "افتح صفحة LiftPlan على App Store لهدف",
  },
  "No Equipment": { vn: "Không cần thiết bị", it: "Senza attrezzatura", sa: "بدون معدات" },
  "Bodyweight training": { vn: "Tập với trọng lượng cơ thể", it: "Allenamento a corpo libero", sa: "تمارين بوزن الجسم" },
  "Train anywhere with moves that use your own body weight to build strength and control.":
    {
      vn: "Tập luyện ở bất cứ đâu với các động tác dùng trọng lượng cơ thể để tăng sức mạnh và khả năng kiểm soát.",
      it: "Allenati ovunque con esercizi a corpo libero per sviluppare forza e controllo.",
      sa: "تدرب في أي مكان بحركات تعتمد على وزن جسمك لبناء القوة والتحكم.",
    },
  "Gym Equipment": { vn: "Thiết bị phòng gym", it: "Attrezzatura da palestra", sa: "معدات النادي" },
  "Gym strength": { vn: "Tập sức mạnh tại phòng gym", it: "Forza in palestra", sa: "تمارين القوة في النادي" },
  "Build a routine around dumbbells, barbells, or machines and work toward lifting more over time.":
    {
      vn: "Xây dựng lịch tập với tạ đơn, tạ đòn hoặc máy tập và tăng dần mức tạ theo thời gian.",
      it: "Crea una routine con manubri, bilancieri o macchinari e aumenta gradualmente i carichi.",
      sa: "أنشئ برنامجًا باستخدام الدمبل أو الأثقال أو الأجهزة، واعمل على زيادة الأوزان تدريجيًا.",
    },
  "Gym strength training": { vn: "Tập sức mạnh tại phòng gym", it: "Allenamento di forza in palestra", sa: "تمارين القوة في النادي" },
  "Cardio & Circuits": { vn: "Cardio và bài tập vòng", it: "Cardio e circuiti", sa: "تمارين الكارديو والدائرة" },
  Conditioning: { vn: "Rèn luyện thể lực", it: "Condizionamento", sa: "اللياقة البدنية" },
  "Mix short bursts of effort with recovery to build stamina for longer sessions.":
    {
      vn: "Xen kẽ những đợt vận động ngắn với thời gian phục hồi để tăng sức bền cho các buổi tập dài hơn.",
      it: "Alterna brevi fasi di sforzo e recupero per sviluppare la resistenza nelle sessioni più lunghe.",
      sa: "امزج بين فترات الجهد القصيرة والتعافي لبناء القدرة على التحمل في الحصص الأطول.",
    },
  "Cardio and conditioning workout": { vn: "Bài tập cardio và thể lực", it: "Allenamento cardio e condizionamento", sa: "تمارين الكارديو واللياقة" },
  "About Us": { vn: "Về chúng tôi", it: "Chi siamo", sa: "من نحن" },
  "We’re on a mission to make fitness simpler, smarter, and accessible to everyone, empowering you to build healthy habits and achieve your personal fitness goals.":
    {
      vn: "Chúng tôi mong muốn giúp việc rèn luyện thể chất trở nên đơn giản, thông minh và dễ tiếp cận hơn, để bạn xây dựng thói quen lành mạnh và đạt mục tiêu cá nhân.",
      it: "La nostra missione è rendere il fitness più semplice, intelligente e accessibile a tutti, aiutandoti a creare abitudini sane e raggiungere i tuoi obiettivi personali.",
      sa: "نسعى إلى جعل اللياقة أكثر بساطة وذكاءً وإتاحة للجميع، لمساعدتك على بناء عادات صحية وتحقيق أهدافك الشخصية.",
    },
  "“At Workout Planner, we believe fitness should be simple, personalized, and accessible to everyone. Our mission is to empower individuals to take control of their health, build confidence, and achieve their fitness goals without unnecessary complexity.”":
    {
      vn: "“Chúng tôi tin rằng việc rèn luyện thể chất nên đơn giản, phù hợp với từng người và dành cho tất cả mọi người. Sứ mệnh của chúng tôi là giúp mỗi người chủ động chăm sóc sức khỏe, xây dựng sự tự tin và đạt mục tiêu mà không gặp những phức tạp không cần thiết.”",
      it: "«Crediamo che il fitness debba essere semplice, personalizzato e accessibile a tutti. La nostra missione è aiutare ogni persona a prendersi cura della propria salute, acquisire fiducia e raggiungere i propri obiettivi senza complicazioni inutili.»",
      sa: "«نؤمن بأن اللياقة يجب أن تكون بسيطة ومخصصة ومتاحة للجميع. تتمثل رسالتنا في تمكين الأفراد من الاهتمام بصحتهم وبناء الثقة وتحقيق أهدافهم دون تعقيدات غير ضرورية.»",
    },
  "Athlete doing cable fly": { vn: "Vận động viên tập ép ngực với cáp", it: "Atleta che esegue croci ai cavi", sa: "رياضي يؤدي تمرين تفتيح الصدر بالكابل" },
  "Athlete lifting a dumbbell": { vn: "Vận động viên nâng tạ đơn", it: "Atleta che solleva un manubrio", sa: "رياضي يرفع دمبل" },
  "Athlete standing at sunset": { vn: "Vận động viên đứng lúc hoàng hôn", it: "Atleta in piedi al tramonto", sa: "رياضي يقف وقت الغروب" },
  "Build Your First Workout Plan": { vn: "Tạo kế hoạch tập luyện đầu tiên", it: "Crea il tuo primo piano di allenamento", sa: "أنشئ خطة تمارينك الأولى" },
  "Download LiftPlan on your iPhone, choose your goal, and plan your first week of training.":
    {
      vn: "Tải LiftPlan trên iPhone, chọn mục tiêu và lên kế hoạch cho tuần tập luyện đầu tiên.",
      it: "Scarica LiftPlan sul tuo iPhone, scegli il tuo obiettivo e pianifica la prima settimana di allenamento.",
      sa: "حمّل LiftPlan على iPhone، واختر هدفك، وخطط لأسبوعك التدريبي الأول.",
    },
  "Download on the App Store": { vn: "Tải trên App Store", it: "Scarica sull’App Store", sa: "حمّل من App Store" },
  "Free to download on iPhone.": { vn: "Tải miễn phí trên iPhone.", it: "Download gratuito su iPhone.", sa: "متاح للتنزيل مجانًا على iPhone." },
  "LiftPlan app screens": { vn: "Giao diện ứng dụng LiftPlan", it: "Schermate dell’app LiftPlan", sa: "شاشات تطبيق LiftPlan" },
  "Users Feedback": { vn: "Đánh giá của người dùng", it: "Recensioni degli utenti", sa: "آراء المستخدمين" },
  "See how workout planner is helping people reach their fitness goal.":
    {
      vn: "Tìm hiểu cách công cụ lập kế hoạch tập luyện giúp mọi người đạt mục tiêu thể chất.",
      it: "Scopri come il pianificatore aiuta le persone a raggiungere i propri obiettivi fitness.",
      sa: "اكتشف كيف يساعد مخطط التمارين الأشخاص على تحقيق أهدافهم الرياضية.",
    },
  "Rated {rating} out of 5": { vn: "Được đánh giá {rating}/5", it: "Valutazione: {rating} su 5", sa: "التقييم: {rating} من 5" },
  "I love how simple and organized everything is. The step counter and personalized workouts keep me motivated to stay active throughout the day. Highly Recommended!":
    {
      vn: "Tôi rất thích giao diện đơn giản và gọn gàng. Bộ đếm bước chân và các bài tập cá nhân hóa giúp tôi có động lực vận động suốt cả ngày. Rất đáng để thử!",
      it: "Mi piace quanto sia semplice e organizzata. Il contapassi e gli allenamenti personalizzati mi motivano a restare attiva durante la giornata. La consiglio!",
      sa: "أحب بساطة التطبيق وتنظيمه. يشجعني عداد الخطوات والتمارين المخصصة على البقاء نشيطة طوال اليوم. أنصح به بشدة!",
    },
  "This app has completely changed the way I work out. The personalized plans make it easy to stay consistent, and I love tracking my progress every day.":
    {
      vn: "Ứng dụng này đã thay đổi hoàn toàn cách tôi tập luyện. Các kế hoạch cá nhân hóa giúp tôi duy trì đều đặn, và tôi rất thích theo dõi tiến độ mỗi ngày.",
      it: "Questa app ha cambiato completamente il mio modo di allenarmi. I piani personalizzati mi aiutano a essere costante e adoro monitorare i progressi ogni giorno.",
      sa: "غيّر هذا التطبيق طريقة تدريبي تمامًا. تساعدني الخطط المخصصة على الاستمرار، وأحب متابعة تقدمي كل يوم.",
    },
  "The muscle builder feature is fantastic! I can focus on specific muscle groups and follow structured workouts without having to plan everything myself.":
    {
      vn: "Tính năng phát triển cơ bắp thật tuyệt vời! Tôi có thể tập trung vào từng nhóm cơ và theo các bài tập có cấu trúc mà không phải tự lên kế hoạch mọi thứ.",
      it: "La funzione per lo sviluppo muscolare è fantastica! Posso concentrarmi su gruppi muscolari specifici e seguire allenamenti strutturati senza dover pianificare tutto da sola.",
      sa: "ميزة بناء العضلات رائعة! يمكنني التركيز على مجموعات عضلية محددة واتباع تمارين منظمة دون الحاجة إلى التخطيط لكل شيء بنفسي.",
    },
  "Frequently Asked Questions": { vn: "Câu hỏi thường gặp", it: "Domande frequenti", sa: "الأسئلة الشائعة" },
  "Find answers about planning your first week, choosing exercises and tracking your workouts in LiftPlan.":
    {
      vn: "Tìm câu trả lời về cách lên kế hoạch cho tuần đầu tiên, chọn bài tập và theo dõi buổi tập trong LiftPlan.",
      it: "Trova le risposte su come pianificare la prima settimana, scegliere gli esercizi e monitorare gli allenamenti con LiftPlan.",
      sa: "اعثر على إجابات حول تخطيط أسبوعك الأول واختيار التمارين ومتابعة حصصك باستخدام LiftPlan.",
    },
  "Athlete doing dumbbell curls": { vn: "Vận động viên tập cuốn tạ đơn", it: "Atleta che esegue curl con manubri", sa: "رياضي يؤدي تمرين ثني الذراع بالدمبل" },
  "How do I make a weekly workout plan as a beginner?":
    {
      vn: "Người mới bắt đầu nên lập kế hoạch tập luyện hằng tuần như thế nào?",
      it: "Come posso creare un piano settimanale da principiante?",
      sa: "كيف أضع خطة تمارين أسبوعية كمبتدئ؟",
    },
  "Start with the days you can consistently set aside. For example, if Tuesday and Saturday are open, choose the beginner level in LiftPlan and plan a full-body routine for each day.":
    {
      vn: "Hãy bắt đầu với những ngày bạn có thể duy trì đều đặn. Ví dụ, nếu bạn rảnh vào thứ Ba và thứ Bảy, hãy chọn cấp độ mới bắt đầu trong LiftPlan và lên lịch tập toàn thân cho mỗi ngày.",
      it: "Inizia dai giorni che riesci a dedicare con regolarità. Per esempio, se sei libero il martedì e il sabato, scegli il livello principiante su LiftPlan e programma una routine total body per entrambi i giorni.",
      sa: "ابدأ بالأيام التي يمكنك الالتزام بها بانتظام. مثلًا، إذا كان الثلاثاء والسبت مناسبين لك، فاختر مستوى المبتدئين في LiftPlan وحدد تمرينًا للجسم بالكامل في كل يوم.",
    },
  "Can I plan home workouts without equipment?":
    {
      vn: "Tôi có thể lên kế hoạch tập tại nhà mà không cần thiết bị không?",
      it: "Posso pianificare allenamenti a casa senza attrezzatura?",
      sa: "هل يمكنني التخطيط لتمارين منزلية دون معدات؟",
    },
  "Yes. Choose bodyweight exercises for your home routine. You can put together a session with movements like squats, push-ups and planks.":
    {
      vn: "Có. Hãy chọn các bài tập dùng trọng lượng cơ thể cho lịch tập tại nhà, chẳng hạn như squat, chống đẩy và plank.",
      it: "Sì. Scegli esercizi a corpo libero per la tua routine a casa. Puoi creare una sessione con squat, piegamenti e plank.",
      sa: "نعم. اختر تمارين بوزن الجسم لبرنامجك المنزلي، مثل القرفصاء والضغط وتمرين البلانك.",
    },
  "What is the difference between a workout planner and a workout tracker?":
    {
      vn: "Công cụ lập kế hoạch tập luyện khác gì với công cụ theo dõi tập luyện?",
      it: "Qual è la differenza tra un pianificatore e un registro degli allenamenti?",
      sa: "ما الفرق بين مخطط التمارين وسجل التمارين؟",
    },
  "A planner shows what you intend to do next. A tracker records the sessions you completed. LiftPlan lets you do both in one app.":
    {
      vn: "Công cụ lập kế hoạch cho biết bạn dự định tập gì tiếp theo. Công cụ theo dõi ghi lại các buổi đã hoàn thành. LiftPlan kết hợp cả hai trong một ứng dụng.",
      it: "Un pianificatore mostra cosa intendi fare; un registro annota le sessioni completate. LiftPlan ti permette di fare entrambe le cose in un’unica app.",
      sa: "يعرض المخطط ما تنوي القيام به لاحقًا، بينما يسجل المتتبع الحصص التي أكملتها. يتيح لك LiftPlan القيام بالأمرين في تطبيق واحد.",
    },
  "How can I organize a gym routine by muscle group?":
    {
      vn: "Tôi có thể sắp xếp lịch tập tại phòng gym theo nhóm cơ như thế nào?",
      it: "Come posso organizzare una routine in palestra per gruppi muscolari?",
      sa: "كيف أنظم برنامج النادي حسب مجموعات العضلات؟",
    },
  "Choose a workout split that suits your schedule. An upper/lower split separates upper-body sessions from leg days. A push/pull split groups exercises by movement.":
    {
      vn: "Chọn lịch phân chia phù hợp với thời gian của bạn. Lịch thân trên/thân dưới tách buổi tập thân trên khỏi ngày tập chân. Lịch đẩy/kéo nhóm các bài tập theo chuyển động.",
      it: "Scegli una split adatta ai tuoi impegni. La divisione parte superiore/inferiore separa le sessioni per la parte alta dai giorni dedicati alle gambe. La split spinta/trazione raggruppa gli esercizi per movimento.",
      sa: "اختر تقسيمًا يناسب جدولك. يفصل تقسيم الجزء العلوي والسفلي بين تمارين الجزء العلوي وأيام الساقين، بينما يجمع تقسيم الدفع والسحب التمارين حسب الحركة.",
    },
  "How do I check my progress in LiftPlan?":
    {
      vn: "Làm thế nào để xem tiến độ của tôi trong LiftPlan?",
      it: "Come posso controllare i miei progressi su LiftPlan?",
      sa: "كيف أتحقق من تقدمي في LiftPlan؟",
    },
  "Open your workout history to compare completed sessions across weeks. You can also review performance stats, body measurements and milestones.":
    {
      vn: "Mở lịch sử tập luyện để so sánh các buổi tập đã hoàn thành qua từng tuần. Bạn cũng có thể xem thống kê hiệu suất, số đo cơ thể và các cột mốc.",
      it: "Apri lo storico degli allenamenti per confrontare le sessioni completate nelle varie settimane. Puoi anche consultare statistiche, misure corporee e traguardi.",
      sa: "افتح سجل التمارين لمقارنة الحصص المكتملة عبر الأسابيع. ويمكنك أيضًا مراجعة إحصاءات الأداء وقياسات الجسم والإنجازات.",
    },
  "Get help with LiftPlan, share feedback, or ask about partnerships.":
    {
      vn: "Nhận trợ giúp về LiftPlan, gửi phản hồi hoặc hỏi về hợp tác.",
      it: "Ricevi assistenza su LiftPlan, condividi un feedback o chiedi informazioni sulle collaborazioni.",
      sa: "احصل على مساعدة بشأن LiftPlan، أو شارك ملاحظاتك، أو استفسر عن الشراكات.",
    },
  "LIFTPLAN SUPPORT": { vn: "HỖ TRỢ LIFTPLAN", it: "ASSISTENZA LIFTPLAN", sa: "دعم LIFTPLAN" },
  "What can we help with?": { vn: "Chúng tôi có thể giúp gì cho bạn?", it: "Come possiamo aiutarti?", sa: "كيف يمكننا مساعدتك؟" },
  "Add a few details so the team can understand your request.":
    {
      vn: "Vui lòng cung cấp thêm thông tin để đội ngũ hiểu yêu cầu của bạn.",
      it: "Aggiungi qualche dettaglio per aiutare il team a capire la tua richiesta.",
      sa: "أضف بعض التفاصيل ليتمكن الفريق من فهم طلبك.",
    },
  "Email Address": { vn: "Địa chỉ email", it: "Indirizzo email", sa: "البريد الإلكتروني" },
  Location: { vn: "Địa điểm", it: "Posizione", sa: "الموقع" },
  "Phone Number": { vn: "Số điện thoại", it: "Numero di telefono", sa: "رقم الهاتف" },
  "Contact form loading…": { vn: "Đang tải biểu mẫu liên hệ…", it: "Caricamento del modulo di contatto…", sa: "جارٍ تحميل نموذج التواصل…" },
  "Send us a message": { vn: "Gửi tin nhắn cho chúng tôi", it: "Inviaci un messaggio", sa: "أرسل لنا رسالة" },
  "First name": { vn: "Tên", it: "Nome", sa: "الاسم الأول" },
  "Enter your name": { vn: "Nhập tên của bạn", it: "Inserisci il tuo nome", sa: "أدخل اسمك" },
  "Last name": { vn: "Họ", it: "Cognome", sa: "اسم العائلة" },
  "Enter your last name": { vn: "Nhập họ của bạn", it: "Inserisci il tuo cognome", sa: "أدخل اسم العائلة" },
  Email: { vn: "Email", it: "Email", sa: "البريد الإلكتروني" },
  "you@example.com": { vn: "ban@vidu.com", it: "tu@esempio.it", sa: "name@example.com" },
  Subject: { vn: "Chủ đề", it: "Oggetto", sa: "الموضوع" },
  "Enter your subject...": { vn: "Nhập chủ đề...", it: "Inserisci l’oggetto...", sa: "أدخل الموضوع..." },
  "Phone number": { vn: "Số điện thoại", it: "Numero di telefono", sa: "رقم الهاتف" },
  Message: { vn: "Tin nhắn", it: "Messaggio", sa: "الرسالة" },
  "Tell us how we can help": { vn: "Cho chúng tôi biết cách hỗ trợ bạn", it: "Spiegaci come possiamo aiutarti", sa: "أخبرنا كيف يمكننا مساعدتك" },
  "Security check": { vn: "Xác minh bảo mật", it: "Controllo di sicurezza", sa: "التحقق الأمني" },
  "Loading code...": { vn: "Đang tải mã...", it: "Caricamento del codice...", sa: "جارٍ تحميل الرمز..." },
  "Code unavailable": { vn: "Không thể tải mã", it: "Codice non disponibile", sa: "الرمز غير متاح" },
  "Enter the 6 characters shown above": { vn: "Nhập 6 ký tự hiển thị ở trên", it: "Inserisci i 6 caratteri mostrati sopra", sa: "أدخل الأحرف الستة الظاهرة أعلاه" },
  "CAPTCHA code": { vn: "Mã CAPTCHA", it: "Codice CAPTCHA", sa: "رمز CAPTCHA" },
  "Example: aB3xY7": { vn: "Ví dụ: aB3xY7", it: "Esempio: aB3xY7", sa: "مثال: aB3xY7" },
  "Refresh CAPTCHA code": { vn: "Làm mới mã CAPTCHA", it: "Aggiorna il codice CAPTCHA", sa: "تحديث رمز CAPTCHA" },
  "New code": { vn: "Mã mới", it: "Nuovo codice", sa: "رمز جديد" },
  "Submission received": { vn: "Đã nhận được thông tin", it: "Richiesta ricevuta", sa: "تم استلام الطلب" },
  "Message sent": { vn: "Đã gửi tin nhắn", it: "Messaggio inviato", sa: "تم إرسال الرسالة" },
  "Thank you for contacting LiftPlan.": { vn: "Cảm ơn bạn đã liên hệ với LiftPlan.", it: "Grazie per aver contattato LiftPlan.", sa: "شكرًا لتواصلك مع LiftPlan." },
  "Sending...": { vn: "Đang gửi...", it: "Invio in corso...", sa: "جارٍ الإرسال..." },
  "Send Message": { vn: "Gửi tin nhắn", it: "Invia messaggio", sa: "إرسال الرسالة" },
  "CAPTCHA could not be loaded. Please try again.": {
    vn: "Không thể tải CAPTCHA. Vui lòng thử lại.",
    it: "Impossibile caricare il CAPTCHA. Riprova.",
    sa: "تعذر تحميل CAPTCHA. يُرجى المحاولة مرة أخرى.",
  },
  "Your message could not be sent. Please try again.": {
    vn: "Không thể gửi tin nhắn. Vui lòng thử lại.",
    it: "Non è stato possibile inviare il messaggio. Riprova.",
    sa: "تعذر إرسال رسالتك. يُرجى المحاولة مرة أخرى.",
  },
};

const br = createRegionalCopy("br", "Brazilian Portuguese");
const jp = createRegionalCopy("jp", "Japanese");
const mx = createRegionalCopy("mx", "Mexican Spanish");
const vn = createRegionalCopy("vn", "Vietnamese", vnItSaTranslations);
const it = createRegionalCopy("it", "Italian", vnItSaTranslations);
const sa = createRegionalCopy("sa", "Saudi Arabic", vnItSaTranslations);

export const homeTranslations = {
  us,
  uk,
  de,
  fr,
  ru,
  cn,
  br,
  jp,
  mx,
  vn,
  it,
  sa,
};
