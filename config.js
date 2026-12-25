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
    since:   2022,                 // год начала работы
    city:    "Варна",
    cityLat: "Varna",
    country: "BG"
  },

  /* --- Контакты и каналы записи ------------------------------------------
     Если поле пустое (""), соответствующая кнопка на сайте просто НЕ появится.
     Ничего ломать не нужно — вписали телефон, кнопка WhatsApp включилась сама. */
  contacts: {
    // Ссылка на систему онлайн-записи. Это главная кнопка сайта.
    booking: "https://n1313281.alteg.io/company/1189021/personal/menu?o=m2672706",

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
     price   — цена в евро (число)
     priceBgn— цена в левах (число), для второй строки
     mins    — длительность в минутах
     name/desc — названия и описания на четырёх языках.
     Порядок в этом списке = порядок на сайте. Чтобы убрать услугу — удалите
     весь её блок { ... } вместе с запятой. */
  services: [
    {
      price: 30, priceBgn: 58.67, mins: 60,
      name: {
        bg: "Мъжко подстригване",
        ru: "Мужская стрижка",
        uk: "Чоловіча стрижка",
        en: "Men's haircut"
      },
      desc: {
        bg: "Консултация, измиване преди и след, прецизно подстригване и контуриране, оформяне на вежди, кола маска на нос и уши, стилизация и съвети за домашна грижа. Класика или модерна визия — както решим.",
        ru: "Консультация, мытьё до и после, точная стрижка и окантовка, оформление бровей, воск нос и уши, укладка и советы по уходу дома. Классика или современная форма — как решим.",
        uk: "Консультація, миття до і після, точна стрижка та окантовка, оформлення брів, віск для носа й вух, укладка і поради щодо домашнього догляду. Класика чи сучасна форма — як вирішимо.",
        en: "Consultation, wash before and after, precise cut and outlining, brow shaping, nose and ear waxing, styling and home-care advice. Classic or modern — your call."
      }
    },
    {
      price: 35, priceBgn: 68.45, mins: 60,
      name: {
        bg: "Мъжко подстригване за дълга коса",
        ru: "Мужская стрижка на длинные волосы",
        uk: "Чоловіча стрижка на довге волосся",
        en: "Men's long hair haircut"
      },
      desc: {
        bg: "Внимателно оформяне и поддръжка на дълга коса според типа коса и желаната форма. Консултация, измиване, подстригване и стилизация.",
        ru: "Аккуратная форма и уход за длинными волосами — под тип волос и нужную форму. Консультация, мытьё, стрижка, укладка.",
        uk: "Акуратна форма і догляд за довгим волоссям — під тип волосся та потрібну форму. Консультація, миття, стрижка, укладка.",
        en: "Careful shaping and upkeep of long hair, matched to hair type and the shape you want. Consultation, wash, cut, styling."
      }
    },
    {
      price: 45, priceBgn: 88.01, mins: 90,
      name: {
        bg: "Подстригване и камуфлиране на коса",
        ru: "Стрижка с камуфляжем седины",
        uk: "Стрижка з камуфляжем сивини",
        en: "Haircut & hair camouflage"
      },
      desc: {
        bg: "Подстригване, съчетано с камуфлиране на бели или редки косми чрез специални техники и продукти. Включва консултация, измиване, подстригване, камуфлаж и стилизация.",
        ru: "Стрижка плюс камуфляж седых или редких волос специальными техниками и составами. Консультация, мытьё, стрижка, камуфляж, укладка.",
        uk: "Стрижка плюс камуфляж сивого або рідкого волосся спеціальними техніками та засобами. Консультація, миття, стрижка, камуфляж, укладка.",
        en: "A cut combined with camouflage of grey or thinning hair using dedicated techniques and products. Consultation, wash, cut, camouflage, styling."
      }
    },
    {
      price: 25, priceBgn: 48.90, mins: 45,
      name: {
        bg: "Кралско оформяне на брада",
        ru: "Королевское оформление бороды",
        uk: "Королівське оформлення бороди",
        en: "Royal beard shaping"
      },
      desc: {
        bg: "Оформяне на брада с внимание към детайла и висококачествени продукти. Комплексна грижа за брада и лице: пачове, горещи хавлии, маска и кола маска.",
        ru: "Форма бороды с вниманием к деталям и качественными составами. Полный уход за бородой и лицом: патчи, горячие полотенца, маска, воск.",
        uk: "Форма бороди з увагою до деталей і якісними засобами. Повний догляд за бородою та обличчям: патчі, гарячі рушники, маска, віск.",
        en: "Beard shaping with attention to detail and high-quality products. Full beard and face care: patches, hot towels, mask, waxing."
      }
    },
    {
      price: 35, priceBgn: 68.45, mins: 60,
      name: {
        bg: "Оформяне и камуфлиране на брада",
        ru: "Оформление бороды с камуфляжем",
        uk: "Оформлення бороди з камуфляжем",
        en: "Beard shaping & camouflage"
      },
      desc: {
        bg: "Оформяне на брада с камуфлиране на сиви косми и неравности за свеж и поддържан вид. Включва консултация и грижа.",
        ru: "Оформление бороды с камуфляжем седины и неровностей — для свежего, ухоженного вида. Консультация и уход входят.",
        uk: "Оформлення бороди з камуфляжем сивини та нерівностей — для свіжого, доглянутого вигляду. Консультація і догляд входять.",
        en: "Beard shaping with camouflage of grey hairs and patchiness for a fresh, kept look. Consultation and care included."
      }
    },
    {
      price: 25, priceBgn: 48.90, mins: 30,
      name: {
        bg: "Кралско бръснене",
        ru: "Королевское бритьё",
        uk: "Королівське гоління",
        en: "Royal shave"
      },
      desc: {
        bg: "Бръснене с топла кърпа и висококачествени продукти. Подготовка на кожата, класическо бръснене с ножче, овлажняване и финален масаж.",
        ru: "Бритьё с горячим полотенцем и качественными составами. Подготовка кожи, классическое бритьё опасной, увлажнение, финальный массаж.",
        uk: "Гоління з гарячим рушником і якісними засобами. Підготовка шкіри, класичне гоління небезпечною бритвою, зволоження, фінальний масаж.",
        en: "Shave with a hot towel and high-quality products. Skin prep, classic razor shave, moisturising and a closing massage."
      }
    }
  ],

  /* --- Отзывы --------------------------------------------------------------
     ⚠ ГЛАВНОЕ ПРАВИЛО: сюда попадают ТОЛЬКО настоящие отзывы реальных клиентов.
     Выдуманные отзывы в ЕС запрещены (директива Omnibus), отвечает владелец сайта.

     Как это работает:

     demo: true   — на сайте видна секция-образец. Карточки помечены плашкой
                    «ПРИМЕР», текст заведомо служебный. Нужно, чтобы показать
                    клиенту, как секция будет выглядеть, когда отзывы появятся.
     demo: false  — показываются только записи из items. Если items пуст,
                    секция не выводится вообще.

     ПЕРЕД ПУБЛИКАЦИЕЙ: впишите настоящие отзывы в items и поставьте demo: false.
     Если отзывов пока нет — просто поставьте demo: false, секция исчезнет.

     Формат записи:
       { name: "Име", source: "Google", text: { bg: "...", ru: "...", uk: "...", en: "..." } }
     source — откуда отзыв: Google, Instagram и т. д. Можно оставить пустым.  */
  reviews: {
    demo: true,
    items: []
  },

  /* --- Работы -------------------------------------------------------------
     src — имя файла без размера и расширения (в папке images лежат две
     версии: -460 и -720). alt — подпись для поисковика и для незрячих.
     На телефоне первое фото идёт во всю ширину, остальные — в две колонки. */
  works: [
    { src: "work-harbour", w: 720, h: 900, alt: { bg: "Нисък фейд в профил, мъжко подстригване, Варна", ru: "Низкий фейд в профиль, мужская стрижка, Варна", uk: "Низький фейд у профіль, чоловіча стрижка, Варна", en: "Low fade in profile, men's haircut, Varna" }, cap: { bg: "Нисък фейд, профил", ru: "Низкий фейд, профиль", uk: "Низький фейд, профіль", en: "Low fade, profile" } },
    { src: "work-mirror", w: 720, h: 900, alt: { bg: "Владислав Златов и клиент пред огледалото в Barbershop Zeus, Варна", ru: "Владислав Златов и клиент у зеркала в Barbershop Zeus, Варна", uk: "Владислав Златов і клієнт біля дзеркала в Barbershop Zeus, Варна", en: "Vladyslav Zlatov and a client at the mirror, Barbershop Zeus, Varna" }, cap: { bg: "В огледалото, Zeus", ru: "В зеркале, Zeus", uk: "У дзеркалі, Zeus", en: "In the mirror, Zeus" } },
    { src: "work-flow", w: 720, h: 900, alt: { bg: "Дълга коса, сресана назад, мъжко подстригване, Варна", ru: "Длинные волосы, зачёсанные назад, мужская стрижка, Варна", uk: "Довге волосся, зачесане назад, чоловіча стрижка, Варна", en: "Long hair swept back, men's haircut, Varna" }, cap: { bg: "Дълга коса назад", ru: "Длинные волосы назад", uk: "Довге волосся назад", en: "Long hair, swept back" } },
    { src: "work-lowfade", w: 720, h: 900, alt: { bg: "Дроп фейд отблизо с оформена брада, Варна", ru: "Дроп-фейд крупным планом с оформленной бородой, Варна", uk: "Дроп-фейд зблизька з оформленою бородою, Варна", en: "Drop fade up close with a shaped beard, Varna" }, cap: { bg: "Дроп фейд и брада", ru: "Дроп-фейд и борода", uk: "Дроп-фейд і борода", en: "Drop fade & beard" } },
    { src: "work-shag", w: 720, h: 900, alt: { bg: "Текстурно подстригване шаг, черно-бял кадър", ru: "Текстурная стрижка шэгги, чёрно-белый кадр", uk: "Текстурна стрижка шегі, чорно-білий кадр", en: "Textured shag haircut, black and white shot" }, cap: { bg: "Шаг, текстура", ru: "Шэгги, текстура", uk: "Шегі, текстура", en: "Shag, texture" } },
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
      metaDesc: "Владислав Златов — chief barber във Варна от 2022. Мъжко подстригване, брада, кралско бръснене. Цени от 25 €. Онлайн запис за час.",
      skip: "Към съдържанието",
      navServices: "Услуги", navWork: "Работи", navAcademy: "Обучения", navAbout: "За мен", navContact: "Контакти",
      menuOpen: "Отвори менюто", menuClose: "Затвори менюто",

      heroName: "Владислав<br>Златов",
      heroLead: "Чисти преходи, брада, която стои сама, и кралско бръснене. Стрижа и уча барбери.",
      heroKick: "Chief barber · Варна", heroSince: "от 2022",
      heroTag: "Варна, брегът",
      heroHint: "Прокарай курсора — направи фейд",
      heroHintTouch: "Машинката подстригва сама",
      legLang: "Езици",
      tape: ["Фейд", "Брада", "Кралско бръснене", "Подстригване", "Камуфлаж"],
      svcBook: "Запази този час", svcMore: "Какво включва",
      academyCta: "Питай за обучение",
      megaCta: "Запази час",
      aboutLead: "Работя бавно и гледам формата от всички страни, преди да пусна машинката.",
      statSince: "зад стола от", statServices: "услуги", statLangs: "езика", statFrom: "цени от, €",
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

      servicesTitle: "Услуги и цени",
      servicesNote: "Цените са крайни. Плащане на място.",
      min: "мин", hour: "ч",

      workTitle: "Работи",
      workNote: "Кадри от стола. Без чужди снимки.",
      workMeta: "Варна",
      navReviews: "Отзиви",
      reviewsTitle: "Отзиви",
      reviewsNote: "Така изглежда секцията. Долните три карти са макет — истинските отзиви идват на тяхно място.",
      reviewsDemoBadge: "Макет",
      reviewsDemoName: "Име на клиент",
      reviewsDemoText1: "Тук стои това, което клиентът е написал сам — с неговите думи и неговия правопис. Два-три реда изглеждат най-естествено в тази карта.",
      reviewsDemoText2: "Кратък отзив също работи. Понякога един ред казва повече от цял абзац.",
      reviewsDemoText3: "По-дълъг отзив се събира спокойно: клиентът може да разкаже за консултацията, за самото подстригване и за това дали формата се е запазила след седмица.",
      aboutMeta: "от 2022",
      colophon: "Варна",

      academyTitle: "Уча барбери",
      academyLead: "Освен зад стола стоя и на сцената.",
      academyText: "Водя семинари и академии за барбери — показвам техники, работя на живо пред зала и помагам на начинаещи да излязат от нивото, на което са заседнали.",
      academyTag: "Семинари и академии",
      eventsTitle: "Сертификати и събития",

      aboutTitle: "За мен",
      aboutText: "Казвам се Владислав. Стрижа във Варна от 2022. Обичам чисти преходи и брада, която стои сама, без всеки ден да я оправяш. Говорим на български, руски, украински или английски — както ти е удобно.",

      contactTitle: "Как да запазиш час",
      contactLead: "Най-бързо е през формата за запис — виждаш свободните часове и избираш сам.",
      hoursTitle: "График",
      hoursFree: "Свободен запис през формата. Часовете, които виждаш там, са реални.",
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
      metaDesc: "Владислав Златов — chief barber в Варне с 2022. Мужская стрижка, борода, королевское бритьё. Цены от 25 €. Онлайн-запись.",
      skip: "К содержанию",
      navServices: "Услуги", navWork: "Работы", navAcademy: "Обучение", navAbout: "Обо мне", navContact: "Контакты",
      menuOpen: "Открыть меню", menuClose: "Закрыть меню",

      heroName: "Владислав<br>Златов",
      heroLead: "Чистые переходы, борода, которая держит форму, и королевское бритьё. Стригу и учу барберов.",
      heroKick: "Chief barber · Варна", heroSince: "с 2022",
      heroTag: "Варна, берег",
      heroHint: "Проведи курсором — сделай фейд",
      heroHintTouch: "Машинка стрижёт сама",
      legLang: "Языки",
      tape: ["Фейд", "Борода", "Королевское бритьё", "Стрижка", "Камуфляж"],
      svcBook: "Записаться на это", svcMore: "Что входит",
      academyCta: "Спросить про обучение",
      megaCta: "Записаться",
      aboutLead: "Работаю не спеша и смотрю форму со всех сторон, прежде чем включить машинку.",
      statSince: "за креслом с", statServices: "услуг", statLangs: "языка", statFrom: "цены от, €",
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

      servicesTitle: "Услуги и цены",
      servicesNote: "Цены окончательные. Оплата на месте.",
      min: "мин", hour: "ч",

      workTitle: "Работы",
      workNote: "Кадры из кресла. Чужих фото нет.",
      workMeta: "Варна",
      navReviews: "Отзывы",
      reviewsTitle: "Отзывы",
      reviewsNote: "Так выглядит секция. Три карточки ниже — макет, на их место встанут настоящие отзывы.",
      reviewsDemoBadge: "Макет",
      reviewsDemoName: "Имя клиента",
      reviewsDemoText1: "Здесь стоит то, что клиент написал сам — его словами и его орфографией. Две-три строки смотрятся в карточке естественнее всего.",
      reviewsDemoText2: "Короткий отзыв тоже работает. Иногда одна строка говорит больше абзаца.",
      reviewsDemoText3: "Длинный отзыв помещается спокойно: клиент может рассказать про консультацию, про саму стрижку и про то, держится ли форма через неделю.",
      aboutMeta: "с 2022",
      colophon: "Варна",

      academyTitle: "Учу барберов",
      academyLead: "Кроме кресла у меня есть сцена.",
      academyText: "Веду семинары и академии для барберов — показываю техники, работаю вживую перед залом и помогаю новичкам сойти с уровня, на котором они застряли.",
      academyTag: "Семинары и академии",
      eventsTitle: "Сертификаты и события",

      aboutTitle: "Обо мне",
      aboutText: "Меня зовут Владислав. Стригу в Варне с 2022. Люблю чистые переходы и бороду, которая держится сама, без ежедневной возни. Говорим по-болгарски, по-русски, по-украински или по-английски — как удобнее.",

      contactTitle: "Как записаться",
      contactLead: "Быстрее всего через форму записи — там видны свободные окна, выбираете сами.",
      hoursTitle: "График",
      hoursFree: "Свободная запись через форму. Часы, которые там видны, — реальные.",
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
      metaDesc: "Владислав Златов — chief barber у Варні з 2022. Чоловіча стрижка, борода, королівське гоління. Ціни від 25 €. Онлайн-запис.",
      skip: "До змісту",
      navServices: "Послуги", navWork: "Роботи", navAcademy: "Навчання", navAbout: "Про мене", navContact: "Контакти",
      menuOpen: "Відкрити меню", menuClose: "Закрити меню",

      heroName: "Владислав<br>Златов",
      heroLead: "Чисті переходи, борода, яка тримає форму, і королівське гоління. Стрижу і навчаю барберів.",
      heroKick: "Chief barber · Варна", heroSince: "з 2022",
      heroTag: "Варна, берег",
      heroHint: "Проведи курсором — зроби фейд",
      heroHintTouch: "Машинка стриже сама",
      legLang: "Мови",
      tape: ["Фейд", "Борода", "Королівське гоління", "Стрижка", "Камуфляж"],
      svcBook: "Записатися на це", svcMore: "Що входить",
      academyCta: "Запитати про навчання",
      megaCta: "Записатися",
      aboutLead: "Працюю не поспішаючи і дивлюся на форму з усіх боків, перш ніж увімкнути машинку.",
      statSince: "за кріслом з", statServices: "послуг", statLangs: "мови", statFrom: "ціни від, €",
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

      servicesTitle: "Послуги та ціни",
      servicesNote: "Ціни остаточні. Оплата на місці.",
      min: "хв", hour: "год",

      workTitle: "Роботи",
      workNote: "Кадри з крісла. Чужих фото немає.",
      workMeta: "Варна",
      navReviews: "Відгуки",
      reviewsTitle: "Відгуки",
      reviewsNote: "Так виглядає секція. Три картки нижче — макет, на їхнє місце стануть справжні відгуки.",
      reviewsDemoBadge: "Макет",
      reviewsDemoName: "Ім'я клієнта",
      reviewsDemoText1: "Тут стоїть те, що клієнт написав сам — його словами і його правописом. Два-три рядки виглядають у картці найприродніше.",
      reviewsDemoText2: "Короткий відгук теж працює. Іноді один рядок каже більше за абзац.",
      reviewsDemoText3: "Довгий відгук вміщується спокійно: клієнт може розповісти про консультацію, про саму стрижку і про те, чи тримається форма через тиждень.",
      aboutMeta: "з 2022",
      colophon: "Варна",

      academyTitle: "Навчаю барберів",
      academyLead: "Окрім крісла, у мене є сцена.",
      academyText: "Проводжу семінари та академії для барберів — показую техніки, працюю наживо перед залом і допомагаю новачкам зійти з рівня, на якому вони застрягли.",
      academyTag: "Семінари та академії",
      eventsTitle: "Сертифікати та події",

      aboutTitle: "Про мене",
      aboutText: "Мене звати Владислав. Стрижу у Варні з 2022. Люблю чисті переходи і бороду, яка тримається сама, без щоденної мороки. Говоримо болгарською, російською, українською або англійською — як зручніше.",

      contactTitle: "Як записатися",
      contactLead: "Найшвидше через форму запису — там видно вільні вікна, обираєте самі.",
      hoursTitle: "Графік",
      hoursFree: "Вільний запис через форму. Години, які там видно, — реальні.",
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
      metaDesc: "Vladyslav Zlatov — chief barber in Varna since 2022. Men's haircuts, beard work, royal shave. From €25. Book online.",
      skip: "Skip to content",
      navServices: "Services", navWork: "Work", navAcademy: "Teaching", navAbout: "About", navContact: "Contact",
      menuOpen: "Open menu", menuClose: "Close menu",

      heroName: "Vladyslav<br>Zlatov",
      heroLead: "Clean fades, a beard that holds its shape, and a royal shave. I cut hair and teach barbers.",
      heroKick: "Chief barber · Varna", heroSince: "since 2022",
      heroTag: "Varna, the shore",
      heroHint: "Drag the cursor — cut a fade",
      heroHintTouch: "The clipper cuts by itself",
      legLang: "Languages",
      tape: ["Fade", "Beard", "Royal shave", "Haircut", "Camouflage"],
      svcBook: "Book this", svcMore: "What's included",
      academyCta: "Ask about training",
      megaCta: "Book a slot",
      aboutLead: "I work slowly and check the shape from every side before the clipper goes on.",
      statSince: "behind the chair since", statServices: "services", statLangs: "languages", statFrom: "prices from, €",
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

      servicesTitle: "Services & prices",
      servicesNote: "Prices are final. Payment on site.",
      min: "min", hour: "h",

      workTitle: "Work",
      workNote: "Shots from the chair. No stock photos.",
      workMeta: "Varna",
      navReviews: "Reviews",
      reviewsTitle: "Reviews",
      reviewsNote: "This is how the section looks. The three cards below are a mock-up — real reviews take their place.",
      reviewsDemoBadge: "Mock-up",
      reviewsDemoName: "Client name",
      reviewsDemoText1: "This is where the client's own words go — their phrasing, their spelling. Two or three lines sit most naturally in this card.",
      reviewsDemoText2: "A short review works too. Sometimes one line says more than a paragraph.",
      reviewsDemoText3: "A longer review fits comfortably: the client can talk about the consultation, the cut itself, and whether the shape held up a week later.",
      aboutMeta: "since 2022",
      colophon: "Varna",

      academyTitle: "I teach barbers",
      academyLead: "Besides the chair, there's the stage.",
      academyText: "I run seminars and academies for barbers — I show techniques, work live in front of a room, and help beginners get past the level they're stuck on.",
      academyTag: "Seminars & academies",
      eventsTitle: "Certificates & events",

      aboutTitle: "About me",
      aboutText: "I'm Vladyslav. I've been cutting in Varna since 2022. I like clean fades and a beard that holds by itself, without daily fixing. We can speak Bulgarian, Russian, Ukrainian or English — whichever suits you.",

      contactTitle: "How to book",
      contactLead: "The booking form is fastest — you see the open slots and pick one yourself.",
      hoursTitle: "Hours",
      hoursFree: "Open booking through the form. The slots you see there are real.",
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
