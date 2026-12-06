/* ============================================================
   Edige Ilesbek — Resume & Portfolio
   js/i18n.js — all UI strings for kk / ru / en
   Attached to window.I18N (no ES modules).
   ============================================================ */

(function () {
  "use strict";

  var I18N = {
    meta: {
      defaultLang: "kk",
      languages: [
        { code: "kk", label: "ҚАЗ", name: "Қазақша" },
        { code: "ru", label: "РУС", name: "Русский" },
        { code: "en", label: "ENG", name: "English" }
      ]
    },

    titles: {
      kk: "Едиге Иілебек — Резюме мен портфолио",
      ru: "Едиге Илесбек — Резюме и портфолио",
      en: "Edige Ilesbek — Resume & Portfolio"
    },

    kk: {
      nav: {
        about: "Өзім туралы",
        education: "Білім",
        projects: "Жобалар",
        interests: "Қызығушылықтар",
        contact: "Байланыс",
        menu: "Мәзірді ашу немесе жабу",
        langLabel: "Тіл"
      },
      hero: {
        role: "KBTU-дағы Ақпараттық жүйелер мамандығының 3-курс студенті | Болашақ бағдарламашы",
        bio: "Мен — Қазақ-Британ техникалық университетінің «Ақпараттық жүйелер» мамандығының 3-курс студентімін. Бағдарламалау, алгоритмдер мен веб-технологияларды зерттеп, оқу барысында бірнеше оқу жобасын жасап шықтым. Мақсатым — сенімді веб және серверлік жүйелер құратын кәсіби бағдарламашы болу.",
        viewProjects: "Жобаларды көру",
        contactMe: "Байланысу",
        print: "Басып шығару / PDF"
      },
      education: {
        title: "Білім",
        university: "Қазақ-Британ техникалық университеті (KBTU)",
        universityDetail: "Алматы, Қазақстан — «Ақпараттық жүйелер» мамандығы, 3-курс",
        school: "Жеңіс мектебі",
        schoolDetail: "Жетісай, Қазақстан",
        subjectsTitle: "Аяқтаған пәндерім",
        subjects: [
          { name: "Математикалық анализ 1", desc: "Шектер, туындылар мен функцияларды зерттеуді қамтитын математикалық анализдің бірінші курсы." },
          { name: "Математикалық анализ 2", desc: "Интегралдау, қатарлар және көп айнымалы функцияларды қамтитын математикалық анализдің екінші курсы." },
          { name: "Бағдарламалау 1", desc: "Айнымалылар, шарттар, циклдер мен функцияларды қоса алғанда, бағдарламалау негіздері." },
          { name: "Бағдарламалау 2", desc: "Объектіге бағдарланған бағдарламалау және күрделі деректер құрылымдарын қолдану." },
          { name: "Алгоритмдер және деректер құрылымдары", desc: "Сұрыптау, іздеу алгоритмдері мен негізгі деректер құрылымдарын олардың күрделілігімен бірге зерттеу." },
          { name: "Ағылшын тілі C1", desc: "Академиялық және кәсіби мақсаттағы жоғары деңгейлі ағылшын тілі курсы." }
        ]
      },
      projects: {
        title: "Жобалар мен дағдылар",
        subtitle: "Нақты жасаған оқу жобаларым (басты код GitHub-та).",
        viewOnGithub: "GitHub-та көру",
        skillsTitle: "Дағдылар",
        items: [
          {
            name: "Жеке көтілділік резюме вебсайты",
            desc: "Толық ӘҚТ (SDLC) процестігі бойынша жасалған, семантикалық HTML5, CSS3 және Vanilla JS негізіндегі үштілді статикалық портфолио.",
            tags: ["HTML5", "CSS3", "JavaScript", "i18n"]
          },
          {
            name: "KBTU DSA сұрыптау алгоритмі визуализаторы",
            desc: "Көпіршікті, таңдау және қосу сұрыптауларын салыстыру/ауыстыру сандары мен жылдамдық реттеуімен көрсететін интерактивті браузер құралы.",
            tags: ["JavaScript", "Алгоритмдер", "Визуализация"]
          },
          {
            name: "Футбол матчтары мен нәтижелер трекері",
            desc: "Әуесқой футбол матчтарын, голдар мен жеңіс пайызын localStorage сақтауымен қадағалайтын жауапты веб-қосымша.",
            tags: ["JavaScript", "localStorage", "Responsive UI"]
          }
        ]
      },
      interests: {
        title: "Қызығушылықтар мен болашақ жоспарлар",
        hobbiesTitle: "Қызығушылықтар",
        hobbies: "Видео ойындар ойнау, футбол ойнау.",
        plansTitle: "Болашақ жоспарлар",
        plans: "KBTU-ны тәмамдап, сенімді веб және серверлік жүйелер құратын кәсіби бағдарламашы болып өсу."
      },
      contact: {
        title: "Байланыс",
        intro: "Сұрағыңыз болса, маған электрондық пошта арқылы жазыңыз немесе төмендегі пішінді толтырыңыз.",
        formTitle: "Хабарлама жіберу",
        nameLabel: "Атыңыз",
        namePlaceholder: "Аты-жөніңіз",
        emailLabel: "Электрондық пошта",
        emailPlaceholder: "siz@example.com",
        messageLabel: "Хабарлама",
        messagePlaceholder: "Хабарламаңызды жазыңыз...",
        send: "Хабарлама жіберу",
        previewTitle: "Хабарлама дайын — растау үшін төмендегі батырманы басыңыз.",
        openMailApp: "Пошта қосымшасын ашу",
        clear: "Тазарту",
        errors: {
          name: "Аты-жөніңізді енгізіңіз.",
          email: "Жарамды электрондық пошта мекенжайын енгізіңіз.",
          message: "Хабарламаңыз кемінде 10 таңбадан тұруы керек."
        },
        success: "Рақмет! Хабарламаңыз дайын — жіберу үшін пошта қосымшаңыз ашылады."
      },
      footer: {
        privacyTitle: "Құпиялық туралы мәлімдеме",
        privacy: "Бұл сайтта телефон, мекенжай немесе бағалар сияқты жеке деректер жарияланбайды. Пішін деректері серверге жіберілмейді — хабарлама тек сіздің пошта қосымшаңыз арқылы жазылады. Басым тіл мен тақырып режимі тек сіздің браузеріңізде сақталады.",
        rights: "Барлық құқықтар қорғалған.",
        license: "MIT лицензиясы"
      },
      a11y: {
        skip: "Негізгі мазмұнға өту",
        printIcon: "Резюмені басып шығару",
        projectIcon: "{name} жобасының GitHub репозиторийі",
        themeToggle: "Ашық/қараңғы режимді ауыстыру"
      }
    },

    ru: {
      nav: {
        about: "Обо мне",
        education: "Образование",
        projects: "Проекты",
        interests: "Интересы",
        contact: "Контакты",
        menu: "Открыть или закрыть меню",
        langLabel: "Язык"
      },
      hero: {
        role: "Студент 3-го курса КБТУ по специальности «Информационные системы» | Начинающий инженер-программист",
        bio: "Я студент 3-го курса Казахстанско-Британского технического университета по специальности «Информационные системы». Изучаю программирование, алгоритмы и веб-технологии, в процессе учёбы создал несколько учебных проектов. Моя цель — стать профессиональным инженером-программистом, создающим надёжные веб- и серверные системы.",
        viewProjects: "Посмотреть проекты",
        contactMe: "Связаться",
        print: "Печать / Сохранить в PDF"
      },
      education: {
        title: "Образование",
        university: "Казахстанско-Британский технический университет (KBTU)",
        universityDetail: "Алматы, Казахстан — специальность «Информационные системы», 3-й курс",
        school: "Школа «Жеңіс»",
        schoolDetail: "Джетысай (Жетісай), Казахстан",
        subjectsTitle: "Завершённые предметы",
        subjects: [
          { name: "Математический анализ 1", desc: "Первый курс математического анализа: пределы, производные и исследование функций." },
          { name: "Математический анализ 2", desc: "Второй курс математического анализа: интегрирование, ряды и функции нескольких переменных." },
          { name: "Программирование 1", desc: "Основы программирования: переменные, условия, циклы и функции." },
          { name: "Программирование 2", desc: "Объектно-ориентированное программирование и работа со сложными структурами данных." },
          { name: "Алгоритмы и структуры данных", desc: "Изучение алгоритмов сортировки и поиска, основных структур данных и их сложности." },
          { name: "Английский язык C1", desc: "Курс английского языка продвинутого уровня для академических и профессиональных целей." }
        ]
      },
      projects: {
        title: "Проекты и навыки",
        subtitle: "Реальные учебные проекты (исходный код открыт на GitHub).",
        viewOnGithub: "Открыть на GitHub",
        skillsTitle: "Навыки",
        items: [
          {
            name: "Личный многоязычный сайт-резюме",
            desc: "Статическое портфолио на трёх языках, созданное по полному циклу разработки (SDLC) на семантическом HTML5, CSS3 и Vanilla JS.",
            tags: ["HTML5", "CSS3", "JavaScript", "i18n"]
          },
          {
            name: "KBTU DSA визуализатор алгоритмов сортировки",
            desc: "Интерактивный браузерный инструмент, наглядно показывающий сортировки пузырьком, выбором и вставками со счётчиками сравнений/обменов и настройкой скорости.",
            tags: ["JavaScript", "Алгоритмы", "Визуализация"]
          },
          {
            name: "Трекер футбольных матчей и результатов",
            desc: "Адаптивное веб-приложение для учёта любительских матчей, голов и процента побед с сохранением данных в localStorage.",
            tags: ["JavaScript", "localStorage", "Responsive UI"]
          }
        ]
      },
      interests: {
        title: "Интересы и планы на будущее",
        hobbiesTitle: "Интересы",
        hobbies: "Видеоигры, футбол.",
        plansTitle: "Планы на будущее",
        plans: "Окончить КБТУ и вырасти в профессионального инженера-программиста, создающего надёжные веб- и серверные системы."
      },
      contact: {
        title: "Контакты",
        intro: "Если у вас есть вопросы, напишите мне на электронную почту или заполните форму ниже.",
        formTitle: "Отправить сообщение",
        nameLabel: "Ваше имя",
        namePlaceholder: "Имя и фамилия",
        emailLabel: "Электронная почта",
        emailPlaceholder: "vy@example.com",
        messageLabel: "Сообщение",
        messagePlaceholder: "Введите ваше сообщение...",
        send: "Отправить сообщение",
        previewTitle: "Сообщение готово — нажмите кнопку ниже для подтверждения.",
        openMailApp: "Открыть почтовое приложение",
        clear: "Очистить",
        errors: {
          name: "Пожалуйста, введите ваше имя.",
          email: "Пожалуйста, введите корректный адрес электронной почты.",
          message: "Сообщение должно содержать не менее 10 символов."
        },
        success: "Спасибо! Ваше сообщение подготовлено — откроется ваше почтовое приложение для отправки."
      },
      footer: {
        privacyTitle: "Заявление о конфиденциальности",
        privacy: "На этом сайте не публикуются личные данные: телефон, адрес, оценки и т.п. Данные формы не отправляются на сервер — письмо формируется через ваше почтовое приложение. Выбранный язык и тема сохраняются только в вашем браузере.",
        rights: "Все права защищены.",
        license: "Лицензия MIT"
      },
      a11y: {
        skip: "Перейти к основному содержимому",
        printIcon: "Распечатать резюме",
        projectIcon: "GitHub-репозиторий проекта {name}",
        themeToggle: "Переключить светлую/тёмную тему"
      }
    },

    en: {
      nav: {
        about: "About",
        education: "Education",
        projects: "Projects",
        interests: "Interests",
        contact: "Contact",
        menu: "Open or close menu",
        langLabel: "Language"
      },
      hero: {
        role: "3rd-Year Information Systems Student at KBTU | Aspiring Software Engineer",
        bio: "I am a 3rd-year Information Systems student at Kazakh-British Technical University. I study programming, algorithms and web technologies, and I have built several course projects along the way. My goal is to grow into a professional Software Engineer building reliable web and backend systems.",
        viewProjects: "View projects",
        contactMe: "Contact me",
        print: "Print / Save as PDF"
      },
      education: {
        title: "Education",
        university: "Kazakh-British Technical University (KBTU)",
        universityDetail: "Almaty, Kazakhstan — Information Systems, 3rd year",
        school: "Jenis School",
        schoolDetail: "Jetisay, Kazakhstan",
        subjectsTitle: "Completed subjects",
        subjects: [
          { name: "Calculus 1", desc: "A first course in calculus covering limits, derivatives and the study of functions." },
          { name: "Calculus 2", desc: "A second course in calculus covering integration, series and multivariable functions." },
          { name: "Programming 1", desc: "Foundations of programming, including variables, conditionals, loops and functions." },
          { name: "Programming 2", desc: "Object-oriented programming and working with more complex data structures." },
          { name: "Algorithms and Data Structures", desc: "The study of sorting and searching algorithms, core data structures and their complexity." },
          { name: "English C1", desc: "An advanced English language course for academic and professional purposes." }
        ]
      },
      projects: {
        title: "Projects & Skills",
        subtitle: "Real projects I have built (source code is on GitHub).",
        viewOnGithub: "View on GitHub",
        skillsTitle: "Skills",
        items: [
          {
            name: "Personal Multilingual Resume Website",
            desc: "A static 3-language portfolio built with semantic HTML5, CSS3 and Vanilla JS, following a full SDLC workflow.",
            tags: ["HTML5", "CSS3", "JavaScript", "i18n"]
          },
          {
            name: "KBTU DSA Sorting Algorithm Visualizer",
            desc: "An interactive browser tool visualizing Bubble, Selection and Insertion Sort with comparison/swap counters and speed control.",
            tags: ["JavaScript", "Algorithms", "Visualization"]
          },
          {
            name: "Football Match & Performance Tracker",
            desc: "A responsive web app tracking amateur football matches, goals and win-rate statistics with localStorage persistence.",
            tags: ["JavaScript", "localStorage", "Responsive UI"]
          }
        ]
      },
      interests: {
        title: "Interests & Future Plans",
        hobbiesTitle: "Interests",
        hobbies: "Playing video games, playing football.",
        plansTitle: "Future Plans",
        plans: "Graduate from KBTU and grow into a professional Software Engineer building reliable web and backend systems."
      },
      contact: {
        title: "Contact",
        intro: "If you have any questions, email me directly or use the form below.",
        formTitle: "Send a message",
        nameLabel: "Your name",
        namePlaceholder: "Your full name",
        emailLabel: "Email address",
        emailPlaceholder: "you@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Write your message...",
        send: "Send message",
        previewTitle: "Your message is ready — press the button below to confirm.",
        openMailApp: "Open email app",
        clear: "Clear",
        errors: {
          name: "Please enter your name.",
          email: "Please enter a valid email address.",
          message: "Your message must be at least 10 characters long."
        },
        success: "Thank you! Your message is ready — your email app will open to send it."
      },
      footer: {
        privacyTitle: "Privacy statement",
        privacy: "This site does not publish personal data such as phone number, home address or grades. Form data is never sent to a server — your message is composed through your own email app. Your chosen language and theme are stored only in your browser.",
        rights: "All rights reserved.",
        license: "MIT License"
      },
      a11y: {
        skip: "Skip to main content",
        printIcon: "Print resume",
        projectIcon: "GitHub repository for project {name}",
        themeToggle: "Toggle light/dark theme"
      }
    }
  };

  window.I18N = I18N;
})();
