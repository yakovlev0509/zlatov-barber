/* ============================================================================
   CONFIG — ЕДИНСТВЕННОЕ МЕСТО, ГДЕ НУЖНО ЧТО-ТО МЕНЯТЬ
   ----------------------------------------------------------------------------
   Здесь лежат все данные сайта: имя, ссылки, телефон, адрес, цены и все тексты
   на четырёх языках (bg, ru, uk, en). Чтобы поменять цену, добавить услугу или вписать телефон —
   правьте только этот файл. Больше никуда лезть не нужно.

   ВАЖНО: строки в кавычках. Если внутри текста нужна кавычка — используйте
   одинарную ' внутри двойных " или наоборот.

   ⚠ МЕСТА, КОТОРЫЕ НУЖНО ЗАПОЛНИТЬ ПЕРЕД ЗАПУСКОМ, помечены словом TODO.
   ========================================================================== */

window.CONFIG = {

  /* --- Мастер ------------------------------------------------------------ */
  master: {
    nameLat: "VLADYSLAV ZLATOV",   // латиницей — для логотипа и OG
    nameBg:  "Владислав Златов",
    nameRu:  "Владислав Златов",
    nameUk:  "Владислав Златов",
    since:   2022,                 // год начала работы в Варне
    years:   7,                    // лет в профессии (цифра в блоке «За мен»)
    city:    "Варна",
    cityLat: "Varna",
    country: "BG"
  },

  /* --- Контакты и каналы записи ------------------------------------------
     Если поле пустое (""), соответствующая кнопка на сайте просто НЕ появится.
     Ничего ломать не нужно — вписали телефон, кнопка WhatsApp включилась сама. */
  contacts: {
    // Ссылка на систему онлайн-записи. Это главная кнопка сайта.
    booking: "https://zeus-barbershop.altegio.me/company/650700/personal/select-services?o=m2232116",

    // Instagram — только username, без @ и без ссылки
    instagram: "goldmill_",

    // TODO: телефон в международном формате, только цифры и + . Пример: "+359888123456"
    // Пока пусто — кнопки «Позвонить» и «WhatsApp» скрыты автоматически.
    phone: "",

    // TODO: номер для WhatsApp, только цифры без + и пробелов. Пример: "359888123456"
    // Обычно тот же номер, что и телефон. Пусто — кнопка WhatsApp скрыта.
    whatsapp: "",

    // Текст, который подставится в WhatsApp, когда клиент нажмёт кнопку
    whatsappText: {
      bg: "Здравей! Искам да запазя час за подстригване.",
      ru: "Здравствуйте! Хочу записаться на стрижку.",
      uk: "Добрий день! Хочу записатися на стрижку.",
      en: "Hi! I'd like to book a haircut."
    }
  },

  /* --- Адрес и карта ------------------------------------------------------
     Владислав работает в Barbershop Zeus, центр Варны.
     exact: true  — улица показывается на странице и в разметке для Google.
     mapUrl — ссылка, которая открывается по клику на карту.
     Картинка карты лежит в images/map-zeus.webp (точка стоит в её центре).
     Если адрес поменяется — поменяйте street, lat, lng, mapUrl и картинку. */
  address: {
    exact: true,
    place: "Barbershop Zeus",
    street: {
      bg: "ул. Хан Омуртаг 22",
      ru: "ул. Хан Омуртаг 22",
      uk: "вул. Хан Омуртаг 22",
      en: "22 Khan Omurtag St"
    },
    district: "",
    lat: 43.19896,
    lng: 27.91603,
    mapUrl: "https://maps.app.goo.gl/fiykreF7oz8BTw348",
    landmark: {                         // ориентир: «вход со двора, рядом с аптекой»
      bg: "", ru: "", uk: "", en: ""
    }
  },

  /* --- График работы ------------------------------------------------------
     Запись свободная, по ссылке. Если появится фиксированный график —
     заполните weekly (пример внутри) и поставьте freeSchedule: false. */
  hours: {
    freeSchedule: true,
    // Пример на будущее: { mo:"10:00–20:00", tu:"10:00–20:00", ... , su:"почивен" }
    weekly: null
  },

  /* --- Услуги и цены ------------------------------------------------------
     Сверено с формой записи Zeus 25.12.2026 (без «баща и син» — убрано по просьбе).
     cat     — колонка прайса: "hair" (коса), "beard" (брада), "pack" (комплекси)
     top     — true ставит метку «Топ избор»
     price   — цена в евро, priceBgn — в левах, mins — длительность в минутах
     name    — полное название (в раскрытой строке и для Google)
     short   — короткое название для строки прайса: должно влезать в одну строку на телефоне
     desc    — описание, видно при нажатии на строку
     Чтобы убрать услугу — удалите весь её блок { ... } вместе с запятой. */
  services: [
    {
      cat: "hair", top: true, price: 30, priceBgn: 58.67, mins: 60,
      name:  { bg: "Мъжко подстригване", ru: "Мужская стрижка", uk: "Чоловіча стрижка", en: "Men's haircut" },
      short: { bg: "Подстригване", ru: "Стрижка", uk: "Стрижка", en: "Haircut" },
      desc:  { bg: "Консултация, измиване преди и след, прецизно подстригване и контуриране, оформяне на вежди, кола маска на нос и уши, стилизация и съвети за домашна грижа. Класика или модерна визия — както решим.", ru: "Консультация, мытьё до и после, точная стрижка и окантовка, оформление бровей, воск нос и уши, укладка и советы по уходу дома. Классика или современная форма — как решим.", uk: "Консультація, миття до і після, точна стрижка та окантовка, оформлення брів, віск для носа й вух, укладка і поради щодо домашнього догляду. Класика чи сучасна форма — як вирішимо.", en: "Consultation, wash before and after, precise cut and outlining, brow shaping, nose and ear waxing, styling and home-care advice. Classic or modern — your call." }
    },
    {
      cat: "hair", price: 35, priceBgn: 68.45, mins: 60,
      name:  { bg: "Мъжко подстригване за дълга коса", ru: "Мужская стрижка на длинные волосы", uk: "Чоловіча стрижка на довге волосся", en: "Men's long hair haircut" },
      short: { bg: "Дълга коса", ru: "Длинные волосы", uk: "Довге волосся", en: "Long hair" },
      desc:  { bg: "Внимателно оформяне и поддръжка на дълга коса според типа коса и желаната форма. Консултация, измиване, подстригване и стилизация.", ru: "Аккуратная форма и уход за длинными волосами — под тип волос и нужную форму. Консультация, мытьё, стрижка, укладка.", uk: "Акуратна форма і догляд за довгим волоссям — під тип волосся та потрібну форму. Консультація, миття, стрижка, укладка.", en: "Careful shaping and upkeep of long hair, matched to hair type and the shape you want. Consultation, wash, cut, styling." }
    },
    {
      cat: "hair", price: 45, priceBgn: 88.01, mins: 90,
      name:  { bg: "Подстригване и камуфлиране на коса", ru: "Стрижка с камуфляжем седины", uk: "Стрижка з камуфляжем сивини", en: "Haircut & hair camouflage" },
      short: { bg: "Коса + камуфлаж", ru: "Стрижка + камуфляж", uk: "Стрижка + камуфляж", en: "Haircut + camouflage" },
      desc:  { bg: "Подстригване, съчетано с камуфлиране на бели или редки косми чрез специални техники и продукти. Включва консултация, измиване, подстригване, камуфлаж и стилизация.", ru: "Стрижка плюс камуфляж седых или редких волос специальными техниками и составами. Консультация, мытьё, стрижка, камуфляж, укладка.", uk: "Стрижка плюс камуфляж сивого або рідкого волосся спеціальними техніками та засобами. Консультація, миття, стрижка, камуфляж, укладка.", en: "A cut combined with camouflage of grey or thinning hair using dedicated techniques and products. Consultation, wash, cut, camouflage, styling." }
    },
    {
      cat: "hair", price: 45, priceBgn: 88.01, mins: 60,
      name:  { bg: "Мъжко подстригване с дизайн", ru: "Мужская стрижка с дизайном", uk: "Чоловіча стрижка з дизайном", en: "Men's haircut with design" },
      short: { bg: "Подстригване с дизайн", ru: "Стрижка с дизайном", uk: "Стрижка з дизайном", en: "Haircut with design" },
      desc:  { bg: "Прецизно подстригване с креативни линии и рисунки по ваше желание. Включва консултация, измиване, стилизация, оформяне на вежди и кола маска на нос и уши.", ru: "Точная стрижка с выбритыми линиями и рисунком по вашему желанию. Консультация, мытьё, укладка, оформление бровей, воск нос и уши.", uk: "Точна стрижка з вибритими лініями та малюнком за вашим бажанням. Консультація, миття, укладка, оформлення брів, віск для носа й вух.", en: "A precise cut with creative lines and hair-tattoo design of your choice. Consultation, wash, styling, brow shaping, nose and ear waxing." }
    },
    {
      cat: "beard", price: 25, priceBgn: 48.90, mins: 30,
      name:  { bg: "Кралско бръснене", ru: "Королевское бритьё", uk: "Королівське гоління", en: "Royal shave" },
      short: { bg: "Кралско бръснене", ru: "Королевское бритьё", uk: "Королівське гоління", en: "Royal shave" },
      desc:  { bg: "Бръснене с топла кърпа и висококачествени продукти. Подготовка на кожата, класическо бръснене с ножче, овлажняване и финален масаж.", ru: "Бритьё с горячим полотенцем и качественными составами. Подготовка кожи, классическое бритьё опасной, увлажнение, финальный массаж.", uk: "Гоління з гарячим рушником і якісними засобами. Підготовка шкіри, класичне гоління небезпечною бритвою, зволоження, фінальний масаж.", en: "Shave with a hot towel and high-quality products. Skin prep, classic razor shave, moisturising and a closing massage." }
    },
    {
      cat: "beard", top: true, price: 25, priceBgn: 48.90, mins: 60,
      name:  { bg: "Кралско оформяне на брада", ru: "Королевское оформление бороды", uk: "Королівське оформлення бороди", en: "Royal beard shaping" },
      short: { bg: "Кралска брада", ru: "Королевская борода", uk: "Королівська борода", en: "Royal beard" },
      desc:  { bg: "Оформяне на брада с внимание към детайла и висококачествени продукти. Комплексна грижа за брада и лице: пачове, горещи хавлии, маска и кола маска.", ru: "Форма бороды с вниманием к деталям и качественными составами. Полный уход за бородой и лицом: патчи, горячие полотенца, маска, воск.", uk: "Форма бороди з увагою до деталей і якісними засобами. Повний догляд за бородою та обличчям: патчі, гарячі рушники, маска, віск.", en: "Beard shaping with attention to detail and high-quality products. Full beard and face care: patches, hot towels, mask, waxing." }
    },
    {
      cat: "beard", price: 35, priceBgn: 68.45, mins: 60,
      name:  { bg: "Оформяне и камуфлиране на брада", ru: "Оформление бороды с камуфляжем", uk: "Оформлення бороди з камуфляжем", en: "Beard shaping & camouflage" },
      short: { bg: "Брада + камуфлаж", ru: "Борода + камуфляж", uk: "Борода + камуфляж", en: "Beard + camouflage" },
      desc:  { bg: "Оформяне на брада с камуфлиране на сиви косми и неравности за свеж и поддържан вид. Включва консултация и грижа.", ru: "Оформление бороды с камуфляжем седины и неровностей — для свежего, ухоженного вида. Консультация и уход входят.", uk: "Оформлення бороди з камуфляжем сивини та нерівностей — для свіжого, доглянутого вигляду. Консультація і догляд входять.", en: "Beard shaping with camouflage of grey hairs and patchiness for a fresh, kept look. Consultation and care included." }
    },
    {
      cat: "pack", price: 40, priceBgn: 78.23, mins: 60,
      name:  { bg: "Експрес: коса и брада", ru: "Экспресс: волосы и борода", uk: "Експрес: волосся і борода", en: "Express: hair & beard" },
      short: { bg: "Експрес: коса и брада", ru: "Экспресс: волосы и борода", uk: "Експрес: волосся і борода", en: "Express: hair & beard" },
      desc:  { bg: "Бързо подстригване и оформяне на брада за един час — за зает мъж, който иска свеж и поддържан вид.", ru: "Быстрая стрижка и оформление бороды за один час — для занятого человека, которому нужен свежий, ухоженный вид.", uk: "Швидка стрижка й оформлення бороди за одну годину — для зайнятої людини, якій потрібен свіжий, доглянутий вигляд.", en: "A quick haircut and beard shaping in one hour — for a busy man who wants a fresh, kept look." }
    },
    {
      cat: "pack", price: 40, priceBgn: 78.23, mins: 60,
      name:  { bg: "Оформяне на брада и бръснене на глава", ru: "Оформление бороды и бритьё головы", uk: "Оформлення бороди і гоління голови", en: "Beard shaping & head shaving" },
      short: { bg: "Брада + бръснене на глава", ru: "Борода + бритьё головы", uk: "Борода + гоління голови", en: "Beard + head shave" },
      desc:  { bg: "Оформяне на брада, съчетано с класическо бръснене на глава. Включва консултация, грижа за кожата и висококачествени продукти.", ru: "Оформление бороды вместе с классическим бритьём головы. Консультация, уход за кожей и качественные составы входят.", uk: "Оформлення бороди разом із класичним голінням голови. Консультація, догляд за шкірою та якісні засоби входять.", en: "Beard shaping combined with a classic head shave. Consultation, skin care and high-quality products included." }
    },
    {
      cat: "pack", top: true, price: 50, priceBgn: 97.79, mins: 90,
      name:  { bg: "Кралски комплекс: подстригване и брада", ru: "Королевский комплекс: стрижка и борода", uk: "Королівський комплекс: стрижка і борода", en: "Royal package: haircut & beard" },
      short: { bg: "Кралски комплекс", ru: "Королевский пакет", uk: "Королівський пакет", en: "Royal package" },
      desc:  { bg: "Пълен пакет: прецизно подстригване със стилизация и оформяне на брада с грижа. Плюс оформяне на вежди, кола маска на нос и уши, пачове и лек масаж на врата.", ru: "Полный пакет: точная стрижка с укладкой и оформление бороды с уходом. Плюс оформление бровей, воск нос и уши, патчи и лёгкий массаж шеи.", uk: "Повний пакет: точна стрижка з укладкою та оформлення бороди з доглядом. Плюс оформлення брів, віск для носа й вух, патчі та легкий масаж шиї.", en: "The full package: a precise cut with styling and beard shaping with care. Plus brow shaping, nose and ear waxing, patches and a light neck massage." }
    },
    {
      cat: "pack", price: 60, priceBgn: 117.35, mins: 90,
      name:  { bg: "Комплекс: подстригване, камуфлиране и оформяне на брада", ru: "Комплекс: стрижка, камуфляж и оформление бороды", uk: "Комплекс: стрижка, камуфляж і оформлення бороди", en: "Package: haircut, camouflage & beard shaping" },
      short: { bg: "Комплекс с камуфлаж", ru: "Комплекс с камуфляжем", uk: "Пакет із камуфляжем", en: "Package with camouflage" },
      desc:  { bg: "Подстригване, камуфлиране на сиви косми и оформяне на брада за свеж и поддържан вид. Включва консултация и професионални продукти.", ru: "Стрижка, камуфляж седины и оформление бороды — для свежего, ухоженного вида. Консультация и профессиональные составы входят.", uk: "Стрижка, камуфляж сивини та оформлення бороди — для свіжого, доглянутого вигляду. Консультація і професійні засоби входять.", en: "Haircut, grey camouflage and beard shaping for a fresh, kept look. Consultation and professional products included." }
    },
    {
      cat: "pack", top: true, price: 65, priceBgn: 127.13, mins: 120,
      name:  { bg: "Спа ритуал: коса, брада и лице", ru: "Спа-ритуал: волосы, борода и лицо", uk: "Спа-ритуал: волосся, борода та обличчя", en: "Spa ritual: hair, beard & facial care" },
      short: { bg: "Спа ритуал Zeus", ru: "Спа-ритуал Zeus", uk: "Спа-ритуал Zeus", en: "Zeus spa ritual" },
      desc:  { bg: "Луксозен пакет: подстригване, оформяне на брада, спа грижа за брадата и лицето и релаксиращи процедури. Плюс вежди, кола маска, пачове и лек масаж на врата.", ru: "Люкс-пакет: стрижка, оформление бороды, спа-уход за бородой и лицом и расслабляющие процедуры. Плюс брови, воск, патчи и лёгкий массаж шеи.", uk: "Люкс-пакет: стрижка, оформлення бороди, спа-догляд за бородою та обличчям і розслаблювальні процедури. Плюс брови, віск, патчі та легкий масаж шиї.", en: "A luxury package: haircut, beard shaping, spa care for beard and face, and relaxing treatments. Plus brows, waxing, patches and a light neck massage." }
    }
  ],

  /* --- Отзывы --------------------------------------------------------------
     ⚠ ГЛАВНОЕ ПРАВИЛО: сюда попадают ТОЛЬКО настоящие отзывы реальных клиентов.
     Выдуманные отзывы в ЕС запрещены (директива Omnibus), отвечает владелец сайта.

     Сейчас здесь отзывы из системы онлайн-записи Zeus (Altegio), все с оценкой 5.
     Текст — слово в слово, на языке клиента, без перевода и правок.
     Фамилии сокращены до первой буквы.

     Формат записи:
       { name: "Име", date: "2026-12-19", stars: 5, text: "текст отзыва как написал клиент" }
     Новые отзывы добавляйте В НАЧАЛО списка. Пустой список — секция не выводится. */
  reviews: {
    demo: false,
    source: "Altegio",
    items: [
      { name: "Александр", date: "2026-12-19", stars: 5, text: "Профи своего дела и хороший собеседник. Даст профессиональный совет и посоветует то, что вам действительно идёт, и исполнит на высшем уровне. Не сомневайтесь при выборе Владислава." },
      { name: "Ненчо", date: "2026-11-29", stars: 5, text: "Професионално обслужване на най-високо ниво!" },
      { name: "Хасан", date: "2026-11-21", stars: 5, text: "Excellent experience with Vladislav! He is professional, friendly, and pays great attention to detail. He takes his time to make sure everything is done properly, and the result speaks for itself. Highly recommended!" },
      { name: "Сали", date: "2026-11-18", stars: 5, text: "Приятен" },
      { name: "Marian C.", date: "2026-11-08", stars: 5, text: "very kind and gentle guy, would recommend" },
      { name: "Найден", date: "2026-10-01", stars: 5, text: "Много съм доволен! Отлично отношение и работа! След две седмици пак ще запиша час при него!" },
      { name: "Живко Ч.", date: "2026-09-20", stars: 5, text: "Изключително съм доволен и щастлив от резултата. Благодаря на Владислав за професионализма и приятелското отношение!" },
      { name: "Максим", date: "2026-09-12", stars: 5, text: "Мужик красава, Варне нужны такие барберы, человек профессионально и умело сделал мне классную стрижку, слов нет, одни эмоции, короче говоря, браво!" },
      { name: "Найден", date: "2026-08-27", stars: 5, text: "Много съм доволен! Подстрига ме точно, както исках! Силно препоръчвам!" }
    ]
  },

  /* --- Работы -------------------------------------------------------------
     src — имя файла без размера и расширения (в папке images лежат две
     версии: -460 и -720). alt — подпись для поисковика и для незрячих.
     big: true — крупная плитка (для неё нужна ещё версия -1080).
     Раскладка рассчитана на 10 фото: 2 крупных (1-е и 6-е) и 8 обычных. */
  works: [
    { src: "work-harbour", big: true, w: 720, h: 900, alt: { bg: "Нисък фейд в профил, мъжко подстригване, Варна", ru: "Низкий фейд в профиль, мужская стрижка, Варна", uk: "Низький фейд у профіль, чоловіча стрижка, Варна", en: "Low fade in profile, men's haircut, Varna" }, cap: { bg: "Нисък фейд, профил", ru: "Низкий фейд, профиль", uk: "Низький фейд, профіль", en: "Low fade, profile" } },
    { src: "work-flow", w: 720, h: 900, alt: { bg: "Дълга коса, сресана назад, мъжко подстригване, Варна", ru: "Длинные волосы, зачёсанные назад, мужская стрижка, Варна", uk: "Довге волосся, зачесане назад, чоловіча стрижка, Варна", en: "Long hair swept back, men's haircut, Varna" }, cap: { bg: "Дълга коса назад", ru: "Длинные волосы назад", uk: "Довге волосся назад", en: "Long hair, swept back" } },
    { src: "work-lowfade", w: 720, h: 900, alt: { bg: "Дроп фейд отблизо с оформена брада, Варна", ru: "Дроп-фейд крупным планом с оформленной бородой, Варна", uk: "Дроп-фейд зблизька з оформленою бородою, Варна", en: "Drop fade up close with a shaped beard, Varna" }, cap: { bg: "Дроп фейд и брада", ru: "Дроп-фейд и борода", uk: "Дроп-фейд і борода", en: "Drop fade & beard" } },
    { src: "work-shag", w: 720, h: 900, alt: { bg: "Текстурно подстригване шаг, черно-бял кадър", ru: "Текстурная стрижка шэгги, чёрно-белый кадр", uk: "Текстурна стрижка шегі, чорно-білий кадр", en: "Textured shag haircut, black and white shot" }, cap: { bg: "Шаг, текстура", ru: "Шэгги, текстура", uk: "Шегі, текстура", en: "Shag, texture" } },
    { src: "work-stage", w: 720, h: 900, alt: { bg: "Владислав Златов подстригва на сцена на барбер шоу", ru: "Владислав Златов стрижёт на сцене барбер-шоу", uk: "Владислав Златов стриже на сцені барбер-шоу", en: "Vladyslav Zlatov cutting on stage at a barber show" }, cap: { bg: "На сцената", ru: "На сцене", uk: "На сцені", en: "On stage" } },
    { src: "work-mirror", big: true, w: 720, h: 900, alt: { bg: "Владислав Златов и клиент пред огледалото в Barbershop Zeus, Варна", ru: "Владислав Златов и клиент у зеркала в Barbershop Zeus, Варна", uk: "Владислав Златов і клієнт біля дзеркала в Barbershop Zeus, Варна", en: "Vladyslav Zlatov and a client at the mirror, Barbershop Zeus, Varna" }, cap: { bg: "В огледалото, Zeus", ru: "В зеркале, Zeus", uk: "У дзеркалі, Zeus", en: "In the mirror, Zeus" } },
    { src: "work-shop",   w: 670, h: 837, alt: { bg: "Готово подстригване, клиент в стола, Варна", ru: "Готовая стрижка, клиент в кресле, Варна", uk: "Готова стрижка, клієнт у кріслі, Варна", en: "Finished haircut, client in the chair, Varna" }, cap: { bg: "Готова работа", ru: "Готовая работа", uk: "Готова робота", en: "Finished" } },
    { src: "work-fade2",  w: 657, h: 822, alt: { bg: "Преход отблизо, машинка по тила, Варна", ru: "Переход крупным планом, машинка по затылку, Варна", uk: "Перехід крупним планом, машинка по потилиці, Варна", en: "Close-up fade, clipper at the nape, Varna" }, cap: { bg: "Преходът отблизо", ru: "Переход крупно", uk: "Перехід зблизька", en: "The fade, up close" } },
    { src: "work-cut",    w: 660, h: 825, alt: { bg: "Владислав Златов зад стола в залата, Варна", ru: "Владислав Златов за креслом в зале, Варна", uk: "Владислав Златов за кріслом у залі, Варна", en: "Vladyslav Zlatov behind the chair, Varna" }, cap: { bg: "Зад стола", ru: "За креслом", uk: "За кріслом", en: "Behind the chair" } },
    { src: "work-fade",   w: 664, h: 830, alt: { bg: "Фейд отзад, мъжко подстригване, Варна", ru: "Фейд сзади, мужская стрижка, Варна", uk: "Фейд ззаду, чоловіча стрижка, Варна", en: "Back fade, men's haircut, Varna" }, cap: { bg: "Фейд отзад", ru: "Фейд сзади", uk: "Фейд ззаду", en: "Back fade" } }
  ],

  /* --- Сертификаты и события ------------------------------------------------
     Полоса фото под блоком «Обучения». src — имя файла без размера
     (в images лежат версии -360 и -640). Пустой список — блок не выводится. */
  events: [
    { src: "ev-student",  alt: { bg: "Владислав Златов връчва сертификат на ученик след курс за оформяне на брада", ru: "Владислав Златов вручает сертификат ученику после курса по оформлению бороды", uk: "Владислав Златов вручає сертифікат учневі після курсу з оформлення бороди", en: "Vladyslav Zlatov hands a certificate to a student after a beard shaping course" }, cap: { bg: "Сертификат за ученик · курс за брада", ru: "Сертификат ученику · курс по бороде", uk: "Сертифікат учневі · курс із бороди", en: "Student certificate · beard course" } },
    { src: "ev-cutcraft", alt: { bg: "Владислав Златов със сертификат от Cut Craft workshop", ru: "Владислав Златов с сертификатом воркшопа Cut Craft", uk: "Владислав Златов із сертифікатом воркшопу Cut Craft", en: "Vladyslav Zlatov with a Cut Craft workshop certificate" }, cap: { bg: "Сертификат · Cut Craft workshop", ru: "Сертификат · воркшоп Cut Craft", uk: "Сертифікат · воркшоп Cut Craft", en: "Certificate · Cut Craft workshop" } },
    { src: "ev-double",   alt: { bg: "Група барбери със сертификати след обучението Double Trouble Vol. 2", ru: "Группа барберов с сертификатами после обучения Double Trouble Vol. 2", uk: "Група барберів із сертифікатами після навчання Double Trouble Vol. 2", en: "Group of barbers with certificates after Double Trouble Vol. 2" }, cap: { bg: "Обучение Double Trouble Vol. 2", ru: "Обучение Double Trouble Vol. 2", uk: "Навчання Double Trouble Vol. 2", en: "Double Trouble Vol. 2 training" } },
    { src: "ev-brick",    alt: { bg: "Владислав Златов на барбер шоу", ru: "Владислав Златов на барбер-шоу", uk: "Владислав Златов на барбер-шоу", en: "Vladyslav Zlatov at a barber show" }, cap: { bg: "На барбер шоу", ru: "На барбер-шоу", uk: "На барбер-шоу", en: "At a barber show" } }
  ],



  /* --- Тексты сайта на четырёх языках ---------------------------------------
     Болгарский — основной. Меняйте текст прямо здесь.                       */
  i18n: {

    bg: {
      langName: "Български",
      metaTitle: "Барбер Владислав Златов — Варна | Мъжко подстригване и бръснене",
      metaDesc: "Владислав Златов — chief barber в Zeus Barbershop, Варна. 7 години опит. Мъжко подстригване, брада, кралско бръснене, комплекси. Цени от 25 €. Онлайн запис.",
      skip: "Към съдържанието",
      navServices: "Услуги", navWork: "Работи", navAcademy: "Обучения", navAbout: "За мен", navContact: "Контакти",
      menuOpen: "Отвори менюто", menuClose: "Затвори менюто",

      heroName: "Владислав<br>Златов",
      heroLead: "Чисти преходи, брада, която стои сама, и кралско бръснене. Стрижа и уча барбери.",
      heroKick: "Chief barber · Варна", heroSince: "7 години опит",
      heroTag: "Варна, брегът",
      heroHint: "Прокарай курсора — направи фейд",
      heroHintTouch: "Машинката подстригва сама",
      legLang: "Езици",
      tape: ["Фейд", "Брада", "Кралско бръснене", "Подстригване", "Камуфлаж"],
      svcBook: "Запази този час", svcMore: "Какво включва",
      academyCta: "Питай за обучение",
      megaCta: "Запази час",
      aboutLead: "Работя бавно и гледам формата от всички страни, преди да пусна машинката.",
      statYears: "години в професията", statServices: "услуги", statLangs: "езика", statFrom: "цени от, €",
      heroFrom: "от",
      legServices: "Услуги",
      legServicesVal: "Подстригване · брада · кралско бръснене",
      legPlace: "Място",
      legSince: "От",
      cta: "Запази час",
      ctaShort: "Запази час",
      ctaIg: "Пиши в Instagram",
      ctaWa: "Пиши в WhatsApp",
      ctaCall: "Обади се",
      scrollHint: "Цени по-долу",

      catHair: "Коса",
      catBeard: "Брада и бръснене",
      catPack: "Комплекси",
      svcTop: "Топ",
      academyAlt: "Владислав Златов с курсист и сертификат от Zeus Academy",
      academyFacts: ["Преподавател в Zeus Beauty Academy", "7 години в професията", "Участник в барбер батъли", "Одеса · Словакия · Украйна · България"],
      reviewsAvg: "средна оценка", reviewsFrom: "отзива от онлайн записа",
      reviewsHint: "Плъзни настрани",
      workOpen: "Отвори снимката",
      lbClose: "Затвори",
      lbPrev: "Предишна снимка",
      lbNext: "Следваща снимка",
      servicesTitle: "Услуги и цени",
      servicesNote: "Цените са крайни. Плащане на място.",
      min: "мин", hour: "ч",

      workTitle: "Работи",
      workNote: "Кадри от стола. Без чужди снимки.",
      workMeta: "Варна",
      navReviews: "Отзиви",
      reviewsTitle: "Отзиви",
      reviewsNote: "Отзиви от системата за онлайн запис. Публикувани са дума по дума, на езика на клиента.",
      aboutMeta: "Одеса · Варна",
      colophon: "Варна",

      academyTitle: "Уча барбери",
      academyLead: "Освен зад стола стоя и на сцената.",
      academyText: "Преподавам в Zeus Beauty Academy и водя семинари за барбери — показвам техники, работя на живо пред зала и помагам на начинаещи да излязат от нивото, на което са заседнали.",
      academyTag: "Zeus Beauty Academy",
      eventsTitle: "Сертификати и събития",

      aboutTitle: "За мен",
      aboutText: "Казвам се Владислав, родом съм от Одеса. От малък тренирах борба, но бръснарството ме спечели — в професията съм вече 7 години. Започнах в бръснарница в Одеса, после работих в Словакия, Украйна и България, минах редица курсове и участвах в барбер батъли. Днес стрижа в Zeus Barbershop във Варна. Говоря български, украински, руски и английски.",

      contactTitle: "Как да запазиш час",
      contactLead: "Най-бързо е през формата за запис — виждаш свободните часове и избираш сам.",
      hoursTitle: "График",
      hoursFree: "Сряда — неделя, с предварителен запис. Свободните часове се виждат във формата.",
      addressTitle: "Място",
      addressPending: "Варна. Точният адрес идва в потвърждението след записа.",
      addressMap: "Отвори в Google Maps",
      igTitle: "Instagram",
      igNote: "Нови работи всяка седмица.",

      footerNote: "Владислав Златов · барбер · Варна",
      footerRights: "Всички права запазени.",
      langLabel: "Език",

      err404: "Няма такава страница",
      err404Text: "Линкът е стар или сгрешен. Върни се в началото — там са цените и записът.",
      err404Back: "Към началото"
    },

    ru: {
      langName: "Русский",
      metaTitle: "Барбер Владислав Златов — Варна | Мужская стрижка и бритьё",
      metaDesc: "Владислав Златов — chief barber в Zeus Barbershop, Варна. 7 лет опыта. Мужская стрижка, борода, королевское бритьё, комплексы. Цены от 25 €. Онлайн-запись.",
      skip: "К содержанию",
      navServices: "Услуги", navWork: "Работы", navAcademy: "Обучение", navAbout: "Обо мне", navContact: "Контакты",
      menuOpen: "Открыть меню", menuClose: "Закрыть меню",

      heroName: "Владислав<br>Златов",
      heroLead: "Чистые переходы, борода, которая держит форму, и королевское бритьё. Стригу и учу барберов.",
      heroKick: "Chief barber · Варна", heroSince: "7 лет опыта",
      heroTag: "Варна, берег",
      heroHint: "Проведи курсором — сделай фейд",
      heroHintTouch: "Машинка стрижёт сама",
      legLang: "Языки",
      tape: ["Фейд", "Борода", "Королевское бритьё", "Стрижка", "Камуфляж"],
      svcBook: "Записаться на это", svcMore: "Что входит",
      academyCta: "Спросить про обучение",
      megaCta: "Записаться",
      aboutLead: "Работаю не спеша и смотрю форму со всех сторон, прежде чем включить машинку.",
      statYears: "лет в профессии", statServices: "услуг", statLangs: "языка", statFrom: "цены от, €",
      heroFrom: "от",
      legServices: "Услуги",
      legServicesVal: "Стрижка · борода · королевское бритьё",
      legPlace: "Место",
      legSince: "С",
      cta: "Записаться",
      ctaShort: "Записаться",
      ctaIg: "Написать в Instagram",
      ctaWa: "Написать в WhatsApp",
      ctaCall: "Позвонить",
      scrollHint: "Цены ниже",

      catHair: "Волосы",
      catBeard: "Борода и бритьё",
      catPack: "Комплексы",
      svcTop: "Топ",
      academyAlt: "Владислав Златов с учеником и сертификатом Zeus Academy",
      academyFacts: ["Преподаватель Zeus Beauty Academy", "7 лет в профессии", "Участник барбер-баттлов", "Одесса · Словакия · Украина · Болгария"],
      reviewsAvg: "средняя оценка", reviewsFrom: "отзывов из онлайн-записи",
      reviewsHint: "Листай в сторону",
      workOpen: "Открыть фото",
      lbClose: "Закрыть",
      lbPrev: "Предыдущее фото",
      lbNext: "Следующее фото",
      servicesTitle: "Услуги и цены",
      servicesNote: "Цены окончательные. Оплата на месте.",
      min: "мин", hour: "ч",

      workTitle: "Работы",
      workNote: "Кадры из кресла. Чужих фото нет.",
      workMeta: "Варна",
      navReviews: "Отзывы",
      reviewsTitle: "Отзывы",
      reviewsNote: "Отзывы из системы онлайн-записи. Опубликованы слово в слово, на языке клиента.",
      aboutMeta: "Одесса · Варна",
      colophon: "Варна",

      academyTitle: "Учу барберов",
      academyLead: "Кроме кресла у меня есть сцена.",
      academyText: "Преподаю в Zeus Beauty Academy и веду семинары для барберов — показываю техники, работаю вживую перед залом и помогаю новичкам сойти с уровня, на котором они застряли.",
      academyTag: "Zeus Beauty Academy",
      eventsTitle: "Сертификаты и события",

      aboutTitle: "Обо мне",
      aboutText: "Меня зовут Владислав, я родом из Одессы. С детства занимался борьбой, но барберинг победил — в профессии я уже 7 лет. Начинал в барбершопе в Одессе, потом работал в Словакии, Украине и Болгарии, прошёл много курсов и участвовал в барбер-баттлах. Сейчас стригу в Zeus Barbershop в Варне. Говорю на болгарском, украинском, русском и английском.",

      contactTitle: "Как записаться",
      contactLead: "Быстрее всего через форму записи — там видны свободные окна, выбираете сами.",
      hoursTitle: "График",
      hoursFree: "Среда — воскресенье, по предварительной записи. Свободные окна видны в форме.",
      addressTitle: "Место",
      addressPending: "Варна. Точный адрес приходит в подтверждении после записи.",
      addressMap: "Открыть в Google Maps",
      igTitle: "Instagram",
      igNote: "Новые работы каждую неделю.",

      footerNote: "Владислав Златов · барбер · Варна",
      footerRights: "Все права защищены.",
      langLabel: "Язык",

      err404: "Такой страницы нет",
      err404Text: "Ссылка старая или с опечаткой. Вернитесь на главную — там цены и запись.",
      err404Back: "На главную"
    },

    uk: {
      langName: "Українська",
      metaTitle: "Барбер Владислав Златов — Варна | Чоловіча стрижка і гоління",
      metaDesc: "Владислав Златов — chief barber у Zeus Barbershop, Варна. 7 років досвіду. Чоловіча стрижка, борода, королівське гоління, комплекси. Ціни від 25 €. Онлайн-запис.",
      skip: "До змісту",
      navServices: "Послуги", navWork: "Роботи", navAcademy: "Навчання", navAbout: "Про мене", navContact: "Контакти",
      menuOpen: "Відкрити меню", menuClose: "Закрити меню",

      heroName: "Владислав<br>Златов",
      heroLead: "Чисті переходи, борода, яка тримає форму, і королівське гоління. Стрижу і навчаю барберів.",
      heroKick: "Chief barber · Варна", heroSince: "7 років досвіду",
      heroTag: "Варна, берег",
      heroHint: "Проведи курсором — зроби фейд",
      heroHintTouch: "Машинка стриже сама",
      legLang: "Мови",
      tape: ["Фейд", "Борода", "Королівське гоління", "Стрижка", "Камуфляж"],
      svcBook: "Записатися на це", svcMore: "Що входить",
      academyCta: "Запитати про навчання",
      megaCta: "Записатися",
      aboutLead: "Працюю не поспішаючи і дивлюся на форму з усіх боків, перш ніж увімкнути машинку.",
      statYears: "років у професії", statServices: "послуг", statLangs: "мови", statFrom: "ціни від, €",
      heroFrom: "від",
      legServices: "Послуги",
      legServicesVal: "Стрижка · борода · королівське гоління",
      legPlace: "Місце",
      legSince: "З",
      cta: "Записатися",
      ctaShort: "Записатися",
      ctaIg: "Написати в Instagram",
      ctaWa: "Написати у WhatsApp",
      ctaCall: "Зателефонувати",
      scrollHint: "Ціни нижче",

      catHair: "Волосся",
      catBeard: "Борода і гоління",
      catPack: "Комплекси",
      svcTop: "Топ",
      academyAlt: "Владислав Златов з учнем і сертифікатом Zeus Academy",
      academyFacts: ["Викладач Zeus Beauty Academy", "7 років у професії", "Учасник барбер-батлів", "Одеса · Словаччина · Україна · Болгарія"],
      reviewsAvg: "середня оцінка", reviewsFrom: "відгуків з онлайн-запису",
      reviewsHint: "Гортай убік",
      workOpen: "Відкрити фото",
      lbClose: "Закрити",
      lbPrev: "Попереднє фото",
      lbNext: "Наступне фото",
      servicesTitle: "Послуги та ціни",
      servicesNote: "Ціни остаточні. Оплата на місці.",
      min: "хв", hour: "год",

      workTitle: "Роботи",
      workNote: "Кадри з крісла. Чужих фото немає.",
      workMeta: "Варна",
      navReviews: "Відгуки",
      reviewsTitle: "Відгуки",
      reviewsNote: "Відгуки із системи онлайн-запису. Опубліковані слово в слово, мовою клієнта.",
      aboutMeta: "Одеса · Варна",
      colophon: "Варна",

      academyTitle: "Навчаю барберів",
      academyLead: "Окрім крісла, у мене є сцена.",
      academyText: "Викладаю в Zeus Beauty Academy і проводжу семінари для барберів — показую техніки, працюю наживо перед залом і допомагаю новачкам зійти з рівня, на якому вони застрягли.",
      academyTag: "Zeus Beauty Academy",
      eventsTitle: "Сертифікати та події",

      aboutTitle: "Про мене",
      aboutText: "Мене звати Владислав, я родом з Одеси. З дитинства займався боротьбою, але барберинг переміг — у професії я вже 7 років. Починав у барбершопі в Одесі, потім працював у Словаччині, Україні та Болгарії, пройшов багато курсів і брав участь у барбер-батлах. Зараз стрижу в Zeus Barbershop у Варні. Розмовляю болгарською, українською, російською та англійською.",

      contactTitle: "Як записатися",
      contactLead: "Найшвидше через форму запису — там видно вільні вікна, обираєте самі.",
      hoursTitle: "Графік",
      hoursFree: "Середа — неділя, за попереднім записом. Вільні вікна видно у формі.",
      addressTitle: "Місце",
      addressPending: "Варна. Точна адреса приходить у підтвердженні після запису.",
      addressMap: "Відкрити в Google Maps",
      igTitle: "Instagram",
      igNote: "Нові роботи щотижня.",

      footerNote: "Владислав Златов · барбер · Варна",
      footerRights: "Усі права захищені.",
      langLabel: "Мова",

      err404: "Такої сторінки немає",
      err404Text: "Посилання старе або з помилкою. Поверніться на головну — там ціни і запис.",
      err404Back: "На головну"
    },

    en: {
      langName: "English",
      metaTitle: "Barber Vladyslav Zlatov — Varna | Men's haircut & shave",
      metaDesc: "Vladyslav Zlatov — chief barber at Zeus Barbershop, Varna. 7 years in the trade. Men's haircuts, beard work, royal shave, packages. From €25. Book online.",
      skip: "Skip to content",
      navServices: "Services", navWork: "Work", navAcademy: "Teaching", navAbout: "About", navContact: "Contact",
      menuOpen: "Open menu", menuClose: "Close menu",

      heroName: "Vladyslav<br>Zlatov",
      heroLead: "Clean fades, a beard that holds its shape, and a royal shave. I cut hair and teach barbers.",
      heroKick: "Chief barber · Varna", heroSince: "7 years in",
      heroTag: "Varna, the shore",
      heroHint: "Drag the cursor — cut a fade",
      heroHintTouch: "The clipper cuts by itself",
      legLang: "Languages",
      tape: ["Fade", "Beard", "Royal shave", "Haircut", "Camouflage"],
      svcBook: "Book this", svcMore: "What's included",
      academyCta: "Ask about training",
      megaCta: "Book a slot",
      aboutLead: "I work slowly and check the shape from every side before the clipper goes on.",
      statYears: "years in the trade", statServices: "services", statLangs: "languages", statFrom: "prices from, €",
      heroFrom: "from",
      legServices: "Services",
      legServicesVal: "Haircuts · beard · royal shave",
      legPlace: "Place",
      legSince: "Since",
      cta: "Book a slot",
      ctaShort: "Book a slot",
      ctaIg: "Message on Instagram",
      ctaWa: "Message on WhatsApp",
      ctaCall: "Call",
      scrollHint: "Prices below",

      catHair: "Hair",
      catBeard: "Beard & shave",
      catPack: "Packages",
      svcTop: "Top",
      academyAlt: "Vladyslav Zlatov with a student holding a Zeus Academy certificate",
      academyFacts: ["Instructor at Zeus Beauty Academy", "7 years in the trade", "Barber battle contestant", "Odesa · Slovakia · Ukraine · Bulgaria"],
      reviewsAvg: "average rating", reviewsFrom: "reviews from online booking",
      reviewsHint: "Swipe sideways",
      workOpen: "Open photo",
      lbClose: "Close",
      lbPrev: "Previous photo",
      lbNext: "Next photo",
      servicesTitle: "Services & prices",
      servicesNote: "Prices are final. Payment on site.",
      min: "min", hour: "h",

      workTitle: "Work",
      workNote: "Shots from the chair. No stock photos.",
      workMeta: "Varna",
      navReviews: "Reviews",
      reviewsTitle: "Reviews",
      reviewsNote: "Reviews from the online booking system. Published word for word, in the client's own language.",
      aboutMeta: "Odesa · Varna",
      colophon: "Varna",

      academyTitle: "I teach barbers",
      academyLead: "Besides the chair, there's the stage.",
      academyText: "I teach at Zeus Beauty Academy and run seminars for barbers — I show techniques, work live in front of a room, and help beginners get past the level they're stuck on.",
      academyTag: "Zeus Beauty Academy",
      eventsTitle: "Certificates & events",

      aboutTitle: "About me",
      aboutText: "I'm Vladyslav, born in Odesa. I grew up wrestling, but barbering won — I've been in the trade for 7 years. I started in a barbershop in Odesa, then worked in Slovakia, Ukraine and Bulgaria, took a long list of courses and competed in barber battles. Today I cut at Zeus Barbershop in Varna. I speak Bulgarian, Ukrainian, Russian and English.",

      contactTitle: "How to book",
      contactLead: "The booking form is fastest — you see the open slots and pick one yourself.",
      hoursTitle: "Hours",
      hoursFree: "Wednesday to Sunday, by appointment. Open slots are shown in the booking form.",
      addressTitle: "Location",
      addressPending: "Varna. The exact address comes with your booking confirmation.",
      addressMap: "Open in Google Maps",
      igTitle: "Instagram",
      igNote: "New work every week.",

      footerNote: "Vladyslav Zlatov · barber · Varna",
      footerRights: "All rights reserved.",
      langLabel: "Language",

      err404: "Page not found",
      err404Text: "The link is old or mistyped. Head back to the start — prices and booking are there.",
      err404Back: "Back to start"
    }
  }
};
