const SITE_CONFIG = {
  version: "3.7.9",
  installerFile: "ExcelCopilotSetup_3.7.9.exe",
  downloadUrl: "https://github.com/adhamovnozimjon3366-creator/excel-ai-copilot-releases/releases/download/v3.7.9/ExcelCopilotSetup_3.7.9.exe",
  telegramChannelUrl: "https://t.me/nexceluz",
  youtubeUrl: "https://www.youtube.com/@nexcel_uz",
};

const DATA = {
  uz: {
    nav_features: "Imkoniyatlar",
    nav_compare: "Taqqoslash",
    nav_templates: "Shablonlar",
    nav_install: "O‘rnatish",
    nav_faq: "FAQ",
    nav_tg: "Telegram",
    nav_download: "Bepul yuklash",
    hero_pill: "Nexcel 3.7.9 — Hammaga 100% bepul! Endi 15+ shablon va Google Sheets bilan",
    hero_h1: "Excel’da ishlash uchun<br />sun’iy intellekt platformasi",
    hero_cta_primary: "Windows uchun bepul yuklash",
    hero_cta_video: "Videoni ko‘rish",
    hero_subpill: "<strong>Excel 2016–365 va Windows 10/11:</strong> Ro‘yxatdan o‘tish va to‘lovsiz bepul o‘rnating",
    panel_ready: "● Tayyor",
    try_scenario_label: "Ssenariyni sinab ko‘ring:",
    watch_video_pill: "18 soniyalik videoni ko‘rish",
    watch_tg_pill: "Telegram → Excel videosi",
    video_tab_main: "Jadval & Formula",
    video_tab_tg: "Telegram → Excel",
    eco_eyebrow: "Nexcel ekotizimidagi barcha imkoniyatlar — hammasi bitta panelda",
    eco_more: "Barcha imkoniyatlarni ko‘rish →",
    bento_title: "Nexcel, siz Excel’da ishlagan har bir joyda",
    bento_main_title: "Excel ichidagi haqiqiy panel",
    bento_main_desc: "Alohida saytga o‘tmasdan, bevosita Excel’ning Главная tasmasidan ochiladi va jadvallarni jonli o‘zgartiradi.",
    bento_main_link: "O‘rnatish →",
    quick_1: "15+ Tayyor Oltin shablonlarni ko‘rish",
    quick_2: "Hammaga 100% bepul foydalanish shartlari",
    compare_title: "Qo‘lda qilish vs Nexcel",
    compare_sub: "Soatlab formula qidirish va xato izlash o‘rniga bitta oddiy buyruq bering",
    bad_title: "✕ Oddiy usulda (15–40 daqiqa)",
    good_title: "✓ Nexcel bilan (2–5 soniya)",
    tpl_title: "15+ Oltin shablonlar (Bepul ichida)",
    tpl_sub: "Noldan chizish shart emas — tayyor formulali va bezatilgan jadvallarni bir klikda oching",
    install_title: "1 daqiqada o‘rnating va ishlang",
    faq_title: "Ko‘p beriladigan savollar",
    news_title: "Nexcel yangiliklaridan xabardor bo‘ling",
    news_sub: "Yangi funksiyalar, bepul shablonlar va qisqa video darsliklar birinchi bo‘lib sizga yetib boradi",
    news_btn: "Yuborish",
    news_placeholder: "Telegram @username yoki email kiriting",
    footer_copy: "© 2026 Nexcel • Microsoft Excel ichidagi AI yordamchi • Hammaga bepul",
    video_modal_title: "Nexcel — Excel ichida 2 soniyada",
    dl_title: "Nexcel v3.7.9 — Windows uchun",
    dl_free: "100% bepul • Windows 10/11 • Excel 2016–365",
    dl_cta: "ExcelCopilotSetup_3.7.9.exe yuklash (44 MB)",
    dl_tg: "Telegram kanal",
    dl_body_ready: "Rasmiy Windows o‘rnatuvchisi (v3.7.9, ~44.1 MB) tayyor. Yuklab olingandan so‘ng oddiy o‘rnatish ustasini ishga tushiring:",
    dl_body_pending: "Hozircha o‘rnatish fayli Telegram kanalimiz orqali tarqatilmoqda (tez kunda to‘g‘ridan-to‘g‘ri havola ulanadi). O‘rnatish tartibi:",
    dl_steps: [
      "ExcelCopilotSetup_3.7.9.exe faylini ishga tushiring (administrator paroli so‘ramaydi).",
      "Microsoft Excel’ni oching — yuqori «Главная» tasmasining o‘ng tomonida Nexcel tugmasi paydo bo‘ladi.",
      "Tugmani bosing va o‘zbekcha buyruq yozib ishlashni boshlang."
    ],
    status_after: "Nexcel natijasi (Avto-formula + Dizayn)",
    status_before: "Boshlang‘ich holat (Qo‘lda)",
    toggle_to_before: "Oldingi holatini ko‘rish",
    toggle_to_after: "Nexcel natijasini ko‘rish →",
    eco_items: [
      ["⚡", "Excel Panel"],
      ["🔗", "Google Sheets"],
      ["📷", "Chek / OCR"],
      ["📑", "15+ Shablon"],
      ["∑", "Formula AI"],
      ["📊", "P&L Hisobot"],
      ["📦", "Ombor"],
      ["↩", "Bekor qilish"]
    ],
    bento_rows: [
      ["Chek va rasmdan jadval", "OCR + Vision", "Qog‘oz chek, skrinshot yoki papkadagi rasmlarni soniyalar ichida tartibli Excel kataklariga joylaydi."],
      ["15+ Oltin shablonlar", "Bepul", "Oylik byudjet, P&L, kassa, nasiya, kunlik savdo, ombor va maosh jadvallari tayyor formulalar bilan."],
      ["Formulalar va Xato tahlili", "VLOOKUP / XLOOKUP", "#VALUE!, #REF!, #N/A xatolarini topadi, to‘g‘ri formulani yozadi va oddiy tilda tushuntiradi."],
      ["Xavfsiz “Bekor qilish”", "1-klik Rollback", "Har bir amal oldidan jadval nusxasi saqlanadi — natija yoqmasa bir klikda oldingi holatga qaytadi."]
    ],
    bad_list: [
      "VLOOKUP, SUMIFS, IFERROR sintaksisini eslab qolish va qidirish",
      "#VALUE!, #REF!, #N/A xatolarini katakma-katak tekshirib chiqish",
      "Qog‘oz cheklar va skrinshotlardagi raqamlarni qo‘lda terib o‘tirish",
      "Jadval chegarasi, sarlavha rangi, son formati va filtrni qo‘lda sozlash"
    ],
    good_list: [
      "Oddiy o‘zbekcha yozasiz — formula va jami qatorlarni o‘zi qo‘yadi",
      "Xatoli kataklarni darhol ko‘rsatib, sababini tushuntirib tuzatadi",
      "Chek rasmini yuklasangiz, mahsulot va narxlarni jadvalga tushiradi",
      "1 klikda chiroyli jadval dizayni beradi, yoqmasa darhol orqaga qaytaradi"
    ],
    tpl_cats: [
      ["all", "Hammasi"],
      ["savdo", "Savdo & Kassa"],
      ["ombor", "Ombor & Logistika"],
      ["moliya", "Moliya & Buxgalteriya"],
      ["hr", "HR & Reja"]
    ],
    templates: [
      ["moliya", "Oylik byudjet va kassa daftari", "Kirim-chiqim nazorati, kunlik balans va avtomatik jami"],
      ["moliya", "P&L (Foyda va zarar hisoboti)", "Daromad, xarajat moddalari va sof foyda marjasi"],
      ["savdo", "Nasiya va qarzlar daftari", "Mijozlar qarzi, to‘lov muddati va qoldiq summalar"],
      ["savdo", "Kunlik savdo va CRM buyurtmalar", "Mahsulotlar bo‘yicha tushum, soni va reytingi"],
      ["ombor", "Ombor qoldiqlari va inventar", "Kirim, chiqim va minimal qoldiq ogohlantirishi"],
      ["ombor", "Kuryerlik va yetkazib berish", "Buyurtma holati, hudud va yetkazish xarajatlari"],
      ["hr", "Xodimlar maoshi va tabel", "Ish kunlari, bonus, ushlanma va yakuniy to‘lov"],
      ["hr", "Loyiha rejasi va schyot-faktura", "Vazifa muddatlari va tayyor chop etiladigan blank"],
      ["savdo", "Klinika va restoran kalkulyatsiyasi", "Xizmat/taom tannarxi va kunlik tushum tahlili"]
    ],
    steps: [
      ["Yuklab oling", "Sayt yoki Telegram kanaldan kichik Windows o‘rnatuvchisini (.exe) bepul yuklab oling."],
      ["1 klikda o‘rnating", "O‘rnatish ustasi Excel’ga avtomatik ulaydi — murakkab sozlash yoki admin parol shart emas."],
      ["Excelda ishga tushiring", "Excel’ni oching, «Главная» bo‘limidan Nexcel tugmasini bosing va o‘zbekcha buyruq bering."]
    ],
    faqs: [
      ["Nexcel haqiqatan ham hammaga bepulmi?", "Ha, hozirda dastur barcha foydalanuvchilar uchun mutlaqo bepul — yuklab olib darhol ishlashingiz mumkin."],
      ["Excel’im ruscha yoki inglizcha bo‘lsa ham ishlaydimi?", "Ha. Nexcel ruscha, inglizcha va o‘zbekcha interfeysli Excel’da birdek ishlaydi va buyruqlarni tushunadi."],
      ["AI jadvalimdagi ma’lumotlarni buzib qo‘ysa nima bo‘ladi?", "Har bir buyruqdan oldin jadvalning aniq nusxasi (snapshot) saqlanadi. Bir marta «Bekor qilish» tugmasini bossangiz hammasi oldingi holatga qaytadi."],
      ["Qaysi Windows va Excel versiyalariga mos?", "Windows 10 va Windows 11 tizimlarida, Microsoft Excel 2016, 2019, 2021 hamda Microsoft 365 versiyalarida ishlaydi."]
    ],
    topics: [
      ["all", "Barchasi"],
      ["video", "Video darsliklar"],
      ["templates", "Yangi shablonlar"],
      ["releases", "Yangi versiyalar"]
    ],
    notify_ok: "Rahmat! So‘rovingiz qabul qilindi — yangi reliz va videolar haqida xabar beramiz."
  },
  ru: {
    nav_features: "Возможности",
    nav_compare: "Сравнение",
    nav_templates: "Шаблоны",
    nav_install: "Установка",
    nav_faq: "FAQ",
    nav_tg: "Telegram",
    nav_download: "Скачать бесплатно",
    hero_pill: "Nexcel 3.7.9 — Бесплатно для всех! С 15+ шаблонами и Google Sheets",
    hero_h1: "ИИ-платформа прямо<br />внутри вашего Excel",
    hero_cta_primary: "Скачать бесплатно для Windows",
    hero_cta_video: "Смотреть видео",
    hero_subpill: "<strong>Excel 2016–365 и Windows 10/11:</strong> Установите бесплатно без регистрации и оплаты",
    panel_ready: "● Готов",
    try_scenario_label: "Проверьте сценарий:",
    watch_video_pill: "Смотреть 18-секундное видео",
    watch_tg_pill: "Видео Telegram → Excel",
    video_tab_main: "Таблицы и формулы",
    video_tab_tg: "Telegram → Excel",
    eco_eyebrow: "Все инструменты экосистемы Nexcel в одной боковой панели",
    eco_more: "Смотреть все возможности →",
    bento_title: "Nexcel, везде где вы работаете в Excel",
    bento_main_title: "Реальная панель внутри Excel",
    bento_main_desc: "Открывается прямо на вкладке «Главная» — без перехода на сторонние сайты и копирования таблиц.",
    bento_main_link: "Установить →",
    quick_1: "Посмотреть 15+ Золотых шаблонов",
    quick_2: "Полностью бесплатно для всех пользователей",
    compare_title: "Вручную vs Nexcel",
    compare_sub: "Вместо поиска формул и ручного ввода — одна понятная команда",
    bad_title: "✕ Вручную (15–40 минут)",
    good_title: "✓ С Nexcel (2–5 секунд)",
    tpl_title: "15+ Золотых шаблонов (Уже внутри)",
    tpl_sub: "Не рисуйте с нуля — открывайте готовые таблицы с формулами и дизайном в один клик",
    install_title: "Установка за 1 минуту",
    faq_title: "Частые вопросы",
    news_title: "Следите за обновлениями Nexcel",
    news_sub: "Новые версии, бесплатные шаблоны и короткие видеоуроки первыми",
    news_btn: "Отправить",
    news_placeholder: "Введите Telegram @username или email",
    footer_copy: "© 2026 Nexcel • ИИ-помощник внутри Microsoft Excel • Бесплатно для всех",
    video_modal_title: "Nexcel — Внутри Excel за 2 секунды",
    dl_title: "Nexcel v3.7.9 — Для Windows",
    dl_free: "100% бесплатно • Windows 10/11 • Excel 2016–365",
    dl_cta: "Скачать ExcelCopilotSetup_3.7.9.exe (44 МБ)",
    dl_tg: "Telegram-канал",
    dl_body_ready: "Официальный установщик для Windows (v3.7.9, ~44.1 МБ) готов. После скачивания запустите простой мастер:",
    dl_body_pending: "Сейчас файл установки распространяется через наш Telegram-канал (прямая ссылка скоро появится). Порядок установки:",
    dl_steps: [
      "Запустите ExcelCopilotSetup_3.7.9.exe (права администратора не требуются).",
      "Откройте Microsoft Excel — справа на вкладке «Главная» появится кнопка Nexcel.",
      "Нажмите на неё и пишите команды на узбекском или русском языке."
    ],
    status_after: "Результат Nexcel (Формула + Стиль)",
    status_before: "Исходный вид (Вручную)",
    toggle_to_before: "Показать исходную таблицу",
    toggle_to_after: "Показать результат Nexcel →",
    eco_items: [
      ["⚡", "Панель Excel"],
      ["🔗", "Google Sheets"],
      ["📷", "Чеки / OCR"],
      ["📑", "15+ Шаблонов"],
      ["∑", "Формулы ИИ"],
      ["📊", "P&L Отчёт"],
      ["📦", "Склад"],
      ["↩", "Откат"]
    ],
    bento_rows: [
      ["Из фото и чеков в таблицу", "OCR + Vision", "Распознаёт бумажные чеки, накладные и фото из папки и аккуратно раскладывает по столбцам."],
      ["15+ Золотых шаблонов", "Бесплатно", "Бюджет, P&L, касса, долги, продажи, склад и зарплата уже с формулами и дизайном."],
      ["Формулы и разбор ошибок", "VLOOKUP / XLOOKUP", "Находит ошибки #VALUE!, #REF!, #N/A, ставит нужную формулу и объясняет простым языком."],
      ["Безопасная «Отмена»", "Откат в 1 клик", "Перед каждым изменением создаётся снимок таблицы — верните всё назад одним нажатием."]
    ],
    bad_list: [
      "Вспоминать синтаксис VLOOKUP, SUMIFS и IFERROR",
      "Вручную проверять ячейки с ошибками #VALUE! и #REF!",
      "Перепечатывать данные с бумажных чеков и скриншотов",
      "Тратить время на границы, цвета шапки, форматы и фильтры"
    ],
    good_list: [
      "Пишете обычным языком — формулы и итоги строятся сами",
      "Мгновенно находит проблемные ячейки и чинит формулу",
      "Загружаете фото чека — позиции и цены уже в Excel",
      "Оформляет таблицу в 1 клик с возможностью моментального отката"
    ],
    tpl_cats: [
      ["all", "Все"],
      ["savdo", "Продажи и Касса"],
      ["ombor", "Склад и Логистика"],
      ["moliya", "Финансы и Учёт"],
      ["hr", "HR и Планы"]
    ],
    templates: [
      ["moliya", "Месячный бюджет и кассовая книга", "Приход, расход, баланс дня и автоматические итоги"],
      ["moliya", "P&L (Отчёт о прибылях и убытках)", "Доходы, статьи расходов и чистая маржинальность"],
      ["savdo", "Книга долгов и рассрочек", "Баланс клиентов, сроки оплаты и остатки"],
      ["savdo", "Ежедневные продажи и CRM-заказы", "Выручка, количество и рейтинг позиций"],
      ["ombor", "Складские остатки и инвентарь", "Приход, списание и контроль минимального остатка"],
      ["ombor", "Доставка и курьерский учёт", "Статусы заказов, районы и расходы на логистику"],
      ["hr", "Зарплатная ведомость и табель", "Отработанные дни, бонусы, удержания и к выплате"],
      ["hr", "План проекта и счёт-фактура", "Сроки задач и готовый бланк для печати"],
      ["savdo", "Калькуляция клиники и ресторана", "Себестоимость позиций и анализ дневной выручки"]
    ],
    steps: [
      ["Скачайте", "Скачайте лёгкий установщик (.exe) с сайта или из нашего Telegram-канала."],
      ["Установите в 1 клик", "Мастер сам подключит панель к Excel без сложных настроек и прав администратора."],
      ["Откройте в Excel", "Перейдите на вкладку «Главная», нажмите Nexcel и задайте первую команду."]
    ],
    faqs: [
      ["Nexcel действительно бесплатный для всех?", "Да, сейчас программа полностью бесплатна для всех пользователей без ограничений на старт."],
      ["Будет ли работать на русском или английском Excel?", "Да, Nexcel работает в любой локализации Excel и понимает запросы на узбекском и русском языках."],
      ["Что делать, если ИИ изменит лишние ячейки?", "Перед каждым действием делается снимок листа — нажмите «Отменить», и таблица вернётся в исходный вид."],
      ["Какие версии Windows и Excel поддерживаются?", "Windows 10 и 11, а также Microsoft Excel 2016, 2019, 2021 и Microsoft 365."]
    ],
    topics: [
      ["all", "Все"],
      ["video", "Видеоуроки"],
      ["templates", "Новые шаблоны"],
      ["releases", "Новые версии"]
    ],
    notify_ok: "Спасибо! Заявка принята — сообщим о новых версиях и видео."
  }
};

const SCENARIOS = {
  format: {
    uzLabel: "1. Jadval tartiblash",
    ruLabel: "1. Оформить таблицу",
    uzPrompt: "Jami summani hisobla va jadvalni chiroyli tartibla",
    ruPrompt: "Посчитай итоги и аккуратно оформи таблицу",
    uzReply: "<strong>✓ Tayyor (2 s):</strong> =B*C va =SUM(D2:D8) qo‘yildi, dizayn va filtr ulandi.",
    ruReply: "<strong>✓ Готово (2 с):</strong> Добавлены =B*C и =SUM(D2:D8), стиль и фильтр.",
    formulaBefore: "",
    formulaAfter: "=SUM(D2:D5)",
    cellBefore: "D2",
    cellAfter: "D6",
    headers: ["Mahsulot nomi", "Soni", "Narx (so‘m)", "Jami (so‘m)"],
    beforeRows: [
      ["Kurtka Pro Qishki", "18", "540000", ""],
      ["Krossovka Air Max", "24", "320000", ""],
      ["Palto Classic", "11", "780000", ""],
      ["Sumka Charm M", "32", "185000", ""]
    ],
    afterRows: [
      ["Kurtka Pro Qishki", "18", "540 000", "9 720 000"],
      ["Krossovka Air Max", "24", "320 000", "7 680 000"],
      ["Palto Classic", "11", "780 000", "8 580 000"],
      ["Sumka Charm M", "32", "185 000", "5 920 000"]
    ],
    totalRow: ["JAMI", "85", "—", "31 900 000"]
  },
  receipt: {
    uzLabel: "2. Chekdan Excelga",
    ruLabel: "2. Чек в Excel",
    uzPrompt: "Chek rasmidan mahsulot va narxlarni jadvalga tushir",
    ruPrompt: "Перенеси товары и цены с фото чека в таблицу",
    uzReply: "<strong>✓ Chek o‘qildi:</strong> 4 ta qator aniqlandi va JAMI summa hisoblandi.",
    ruReply: "<strong>✓ Чек распознан:</strong> Добавлены 4 строки и итоговая сумма.",
    formulaBefore: "[chek_bozor.jpg]",
    formulaAfter: "=SUM(D2:D5)",
    cellBefore: "A1",
    cellAfter: "D6",
    headers: ["Mahsulot nomi", "Soni", "Narx (so‘m)", "Jami (so‘m)"],
    beforeRows: [
      ["[Qog‘oz chek.jpg]", "—", "—", "—"],
      ["Qo‘lda terish:", "~15 daq", "vaqt", "xato ehtimoli"],
      ["", "", "", ""],
      ["", "", "", ""]
    ],
    afterRows: [
      ["Monitor 27\" IPS", "2", "2 450 000", "4 900 000"],
      ["Klaviatura Mech", "4", "420 000", "1 680 000"],
      ["Sichqoncha Pro", "4", "210 000", "840 000"],
      ["USB-C Hab 8-in-1", "3", "310 000", "930 000"]
    ],
    totalRow: ["JAMI (Chek)", "13", "—", "8 350 000"]
  },
  error: {
    uzLabel: "3. Formula xatosi",
    ruLabel: "3. Исправить ошибки",
    uzPrompt: "D ustundagi #VALUE! va #REF! xatolarini topib tuzat",
    ruPrompt: "Найди ошибки #VALUE! и #REF! в столбце D и исправь",
    uzReply: "<strong>✓ 3 ta xato tuzatildi:</strong> Matn formati raqamga o‘tkazildi, formulalar tiklandi.",
    ruReply: "<strong>✓ 3 ошибки исправлены:</strong> Текст переведён в числа, формулы восстановлены.",
    formulaBefore: "=IFERROR(B2*C2, #REF!)",
    formulaAfter: "=B2*VALUE(C2)",
    cellBefore: "D2",
    cellAfter: "D6",
    headers: ["Mahsulot nomi", "Soni", "Narx (so‘m)", "Jami (so‘m)"],
    beforeRows: [
      ["Shim Denim Ko‘k", "27", "210000", "#VALUE!"],
      ["Futbolka Paxta", "45", "95000", "#REF!"],
      ["Ko‘ylak Ofis", "19", "260000", "#N/A"],
      ["Kamar Teri", "15", "120000", "1800000"]
    ],
    afterRows: [
      ["Shim Denim Ko‘k", "27", "210 000", "5 670 000"],
      ["Futbolka Paxta", "45", "95 000", "4 275 000"],
      ["Ko‘ylak Ofis", "19", "260 000", "4 940 000"],
      ["Kamar Teri", "15", "120 000", "1 800 000"]
    ],
    totalRow: ["TUZATILDI ✓", "106", "—", "16 685 000"]
  },
  telegram: {
    uzLabel: "4. Telegramdan Excelga",
    ruLabel: "4. Из Telegram в Excel",
    uzPrompt: "Milana Fotosessiya guruhidan modellarni katakka mos rasmi bilan tushir",
    ruPrompt: "Перенеси модели из группы Milana с фото в размер ячейки",
    uzReply: "<strong>✓ Tayyor (2 s):</strong> Telegramdagi 4 ta model kodi va rasmi kataklarga moslab joylandi.",
    ruReply: "<strong>✓ Готово (2 с):</strong> 4 модели и фото из Telegram подогнаны под ячейки.",
    formulaBefore: "[Telegram: Milana Fotosessiya]",
    formulaAfter: "FJ-6025 | V-7400 | 46-56 | 100% cotton",
    cellBefore: "D2",
    cellAfter: "A1:E5",
    headers: ["Model", "Kod", "Razmer", "Mato / Rasm"],
    beforeRows: [
      ["FJ-6025", "V-7400", "46-56", "[Katta rasm — qo‘lda kichraytirish]"],
      ["PJ-1302", "V-7382", "46-56", "[Yuklanmoqda...]"],
      ["", "", "", ""],
      ["", "", "", ""]
    ],
    afterRows: [
      ["FJ-6025", "V-7400", "46-56", "100% cotton • Rasm ✓"],
      ["PJ-1302", "V-7382", "46-56", "100% cotton • Rasm ✓"],
      ["PJ-1306", "V-7377", "46-56", "100% cotton • Rasm ✓"],
      ["PJ-1310", "V-7385", "44-52", "100% cotton • Rasm ✓"]
    ],
    totalRow: ["JAMI", "4 model", "—", "Katakka moslandi ✓"]
  }
};

const state = {
  lang: "uz",
  scenario: "format",
  showAfter: true,
  tplCat: "all",
  openFaq: 0,
  topic: "all",
};

function renderPage() {
  const d = DATA[state.lang];
  document.documentElement.lang = state.lang;
  document.getElementById("langToggleBtn").textContent = `${state.lang.toUpperCase()} ▾`;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (d[key] !== undefined) el.textContent = d[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (d[key] !== undefined) el.innerHTML = d[key];
  });

  document.getElementById("notifyInput").placeholder = d.news_placeholder;

  // Telegram & Download config wiring
  const tgUrl = SITE_CONFIG.telegramChannelUrl || "#community";
  document.getElementById("navTelegramBtn").href = tgUrl;
  document.getElementById("tgChannelBtn").href = tgUrl;
  if (SITE_CONFIG.telegramChannelUrl) {
    document.getElementById("navTelegramBtn").target = "_blank";
    document.getElementById("navTelegramBtn").rel = "noopener";
    document.getElementById("tgChannelBtn").target = "_blank";
    document.getElementById("tgChannelBtn").rel = "noopener";
  }

  const dlBtn = document.getElementById("directDownloadBtn");
  const dlBody = document.getElementById("dlBodyText");
  if (SITE_CONFIG.downloadUrl) {
    dlBtn.href = SITE_CONFIG.downloadUrl;
    dlBtn.setAttribute("download", SITE_CONFIG.installerFile);
    dlBtn.style.display = "inline-flex";
    dlBody.textContent = d.dl_body_ready;
  } else {
    dlBtn.style.display = "none";
    dlBody.textContent = d.dl_body_pending;
  }
  document.getElementById("dlStepsList").innerHTML = d.dl_steps.map((s) => `<li>${s}</li>`).join("");

  renderHeroDemo();
  renderEcoStrip();
  renderBentoList();
  renderComparison();
  renderTemplates();
  renderSteps();
  renderFaq();
  renderTopics();
  renderFooter();
}

function renderHeroDemo() {
  const d = DATA[state.lang];
  const sc = SCENARIOS[state.scenario];
  const isAfter = state.showAfter;
  const rows = isAfter ? sc.afterRows : sc.beforeRows;

  document.getElementById("sheetStatusLabel").textContent = isAfter ? d.status_after : d.status_before;
  document.getElementById("toggleSheetModeBtn").textContent = isAfter ? d.toggle_to_before : d.toggle_to_after;
  document.getElementById("cellRefBadge").textContent = isAfter ? sc.cellAfter : sc.cellBefore;
  document.getElementById("formulaBarText").textContent = isAfter ? sc.formulaAfter : sc.formulaBefore;

  const table = document.getElementById("demoExcelTable");
  table.className = `excel-grid ${isAfter ? "" : "is-raw"}`;
  table.innerHTML = `
    <thead>
      <tr>
        ${sc.headers.map((h, i) => `<th class="${i > 0 ? "num" : ""}">${h}</th>`).join("")}
      </tr>
    </thead>
    <tbody>
      ${rows
        .map(
          (r) => `
        <tr>
          <td>${r[0] || "&nbsp;"}</td>
          <td class="num">${r[1]}</td>
          <td class="num">${r[2]}</td>
          <td class="num ${String(r[3]).startsWith("#") ? "err-cell" : ""}">${r[3]}</td>
        </tr>`
        )
        .join("")}
      ${
        isAfter
          ? `<tr class="total-row">
              <td>${sc.totalRow[0]}</td>
              <td class="num">${sc.totalRow[1]}</td>
              <td class="num">${sc.totalRow[2]}</td>
              <td class="num ok-total">${sc.totalRow[3]}</td>
            </tr>`
          : ""
      }
    </tbody>
  `;

  document.getElementById("demoPromptBubble").textContent = state.lang === "uz" ? sc.uzPrompt : sc.ruPrompt;
  document.getElementById("demoReplyBubble").innerHTML = state.lang === "uz" ? sc.uzReply : sc.ruReply;

  document.getElementById("scenarioPills").innerHTML = Object.keys(SCENARIOS)
    .map((key) => {
      const label = state.lang === "uz" ? SCENARIOS[key].uzLabel : SCENARIOS[key].ruLabel;
      const active = state.scenario === key ? "is-active" : "";
      return `<button type="button" class="scenario-btn ${active}" onclick="selectScenario('${key}')">${label}</button>`;
    })
    .join("");
}

function renderEcoStrip() {
  const items = DATA[state.lang].eco_items;
  document.getElementById("ecoGrid").innerHTML = items
    .map(
      ([icon, label]) => `
      <div class="eco-item">
        <div class="glass-card eco-tile">${icon}</div>
        <span class="eco-label">${label}</span>
      </div>`
    )
    .join("");
}

function renderBentoList() {
  const rows = DATA[state.lang].bento_rows;
  document.getElementById("bentoListCard").innerHTML = rows
    .map(
      ([title, tag, desc]) => `
      <div class="bento-row">
        <div class="bento-row-head">
          <span class="bento-row-title">${title}</span>
          <span class="bento-row-tag">${tag}</span>
        </div>
        <p>${desc}</p>
      </div>`
    )
    .join("");
}

function renderComparison() {
  const d = DATA[state.lang];
  document.getElementById("badList").innerHTML = d.bad_list.map((t) => `<li>${t}</li>`).join("");
  document.getElementById("goodList").innerHTML = d.good_list.map((t) => `<li>${t}</li>`).join("");
}

function renderTemplates() {
  const d = DATA[state.lang];
  document.getElementById("tplTabs").innerHTML = d.tpl_cats
    .map(
      ([id, label]) =>
        `<button type="button" class="seg-btn ${state.tplCat === id ? "is-active" : ""}" onclick="selectTplCat('${id}')">${label}</button>`
    )
    .join("");

  const catName = Object.fromEntries(d.tpl_cats);
  const items = d.templates.filter(([cat]) => state.tplCat === "all" || cat === state.tplCat);
  document.getElementById("tplGrid").innerHTML = items
    .map(
      ([cat, title, desc]) => `
      <div class="glass-card tpl-card">
        <div class="tpl-cat">${catName[cat] || cat}</div>
        <div class="tpl-title">${title}</div>
        <div class="tpl-desc">${desc}</div>
      </div>`
    )
    .join("");
}

function renderSteps() {
  document.getElementById("stepsGrid").innerHTML = DATA[state.lang].steps
    .map(
      ([title, desc], idx) => `
      <div class="glass-card step-card">
        <span class="step-num">${idx + 1}</span>
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>`
    )
    .join("");
}

function renderFaq() {
  document.getElementById("faqList").innerHTML = DATA[state.lang].faqs
    .map(
      ([q, a], idx) => `
      <div class="glass-card faq-item ${state.openFaq === idx ? "is-open" : ""}">
        <button type="button" class="faq-q" onclick="toggleFaq(${idx})">
          <span>${q}</span>
          <span>${state.openFaq === idx ? "−" : "+"}</span>
        </button>
        <div class="faq-a">${a}</div>
      </div>`
    )
    .join("");
}

function renderTopics() {
  document.getElementById("topicPills").innerHTML = DATA[state.lang].topics
    .map(
      ([id, label]) =>
        `<button type="button" class="topic-pill ${state.topic === id ? "is-active" : ""}" onclick="selectTopic('${id}')">${label}</button>`
    )
    .join("");
}

function renderFooter() {
  const cols =
    state.lang === "uz"
      ? [
          ["Mahsulot", [["#features", "Imkoniyatlar"], ["#templates", "15+ Shablonlar"], ["#install", "O‘rnatish"], ["#faq", "FAQ"]]],
          ["Ssenariylar", [["#top", "Jadval tartiblash"], ["#top", "Chekdan Excelga"], ["#top", "Formula xatolari"], ["#compare", "Qo‘lda vs Nexcel"]]],
          ["Aloqa", [[SITE_CONFIG.telegramChannelUrl, "Telegram (@nexceluz)"], [SITE_CONFIG.youtubeUrl, "YouTube (@nexcel_uz)"], ["#community", "Yangiliklar"]]]
        ]
      : [
          ["Продукт", [["#features", "Возможности"], ["#templates", "15+ Шаблонов"], ["#install", "Установка"], ["#faq", "FAQ"]]],
          ["Сценарии", [["#top", "Оформление таблиц"], ["#top", "Чеки в Excel"], ["#top", "Поиск ошибок"], ["#compare", "Вручную vs Nexcel"]]],
          ["Контакты", [[SITE_CONFIG.telegramChannelUrl, "Telegram (@nexceluz)"], [SITE_CONFIG.youtubeUrl, "YouTube (@nexcel_uz)"], ["#community", "Обновления"]]]
        ];

  document.getElementById("footerCols").innerHTML = cols
    .map(
      ([title, links]) => `
      <div class="footer-col">
        <h4>${title}</h4>
        ${links.map(([href, text]) => `<a href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${text}</a>`).join("")}
      </div>`
    )
    .join("");
}

// Actions
window.selectScenario = (key) => {
  state.scenario = key;
  state.showAfter = true;
  renderHeroDemo();
};

window.selectTplCat = (cat) => {
  state.tplCat = cat;
  renderTemplates();
};

window.toggleFaq = (idx) => {
  state.openFaq = state.openFaq === idx ? -1 : idx;
  renderFaq();
};

window.selectTopic = (id) => {
  state.topic = id;
  renderTopics();
};

window.switchVideo = (kind) => {
  const vid = document.getElementById("demoVideoPlayer");
  const mainBtn = document.getElementById("videoTabMain");
  const tgBtn = document.getElementById("videoTabTg");
  const src = kind === "telegram" ? "assets/nexcel-telegram-demo.mp4" : "assets/nexcel-demo.mp4";
  if (mainBtn && tgBtn) {
    mainBtn.classList.toggle("is-active", kind !== "telegram");
    tgBtn.classList.toggle("is-active", kind === "telegram");
  }
  if (vid && !vid.currentSrc.endsWith(src)) {
    vid.pause();
    vid.innerHTML = `<source src="${src}" type="video/mp4" />`;
    vid.load();
  }
};

function openModal(id) {
  document.getElementById(id).classList.add("is-open");
}

function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("is-open"));
  const vid = document.getElementById("demoVideoPlayer");
  if (vid) vid.pause();
}

document.getElementById("langToggleBtn").addEventListener("click", () => {
  state.lang = state.lang === "uz" ? "ru" : "uz";
  renderPage();
});

document.getElementById("toggleSheetModeBtn").addEventListener("click", () => {
  state.showAfter = !state.showAfter;
  renderHeroDemo();
});

document.getElementById("closeAnnouncementBtn").addEventListener("click", () => {
  document.getElementById("heroAnnouncement").style.display = "none";
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("mobileDrawer").classList.toggle("is-open");
});

document.querySelectorAll("#mobileDrawer a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mobileDrawer").classList.remove("is-open");
  });
});

document.querySelectorAll(".js-open-video").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kind = btn.getAttribute("data-video") || "main";
    window.switchVideo(kind);
    openModal("videoModal");
  });
});

document.querySelectorAll(".js-open-download").forEach((btn) => {
  btn.addEventListener("click", () => openModal("downloadModal"));
});

document.querySelectorAll(".js-close-modals").forEach((btn) => {
  btn.addEventListener("click", closeModals);
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModals();
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModals();
});

document.getElementById("notifyForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const inp = document.getElementById("notifyInput");
  if (!inp.value.trim()) return;
  inp.value = "";
  document.getElementById("notifyFeedback").textContent = DATA[state.lang].notify_ok;
});

// Scroll reveal observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

renderPage();
