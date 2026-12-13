const prompts = [
    {
    id: "p16",
    title: "...",
    title_uz: "...",
    category: "...",
    text: "...",
    text_uz: "...",
    date: "2026-12-20"
  },
  {
    id: "p15",
    title: "Идеи первого платного продукта",
    title_uz: "Birinchi pullik mahsulot g'oyalari",
    category: "Идеи",
    text: "Я делаю [чем занимаюсь]. Моя аудитория: [кто]. Предложи 5 идей небольшого цифрового продукта, который можно сделать за 2 недели одному человеку без бюджета. Для каждой: что получит покупатель и как проверить, нужен ли он людям, ещё до разработки.",
    text_uz: "Men [nima bilan shug'ullanaman]. Auditoriyam: [kim]. Byudjetsiz bir kishi 2 hafta ichida qila oladigan kichik raqamli mahsulot uchun 5 ta g'oya taklif qil. Har biri uchun: xaridor nima oladi va ishlab chiqishdan oldin u odamlarga kerakligini qanday tekshirish mumkin.",
    date: "2026-12-13"
  },
  {
    id: "p14",
    title: "Сократить текст",
    title_uz: "Matnni qisqartirish",
    category: "Тексты",
    text: "Сократи этот текст в два раза, сохранив смысл: [текст]. Убери повторы и лишние слова. Покажи результат, а ниже перечисли, что именно ты убрал.",
    text_uz: "Ushbu matnni ma'nosini saqlagan holda ikki baravar qisqartir: [matn]. Takrorlar va ortiqcha so'zlarni olib tashla. Natijani ko'rsat, pastda esa aynan nimalarni olib tashlaganingni sanab o't.",
    date: "2026-12-13"
  },
  {
    id: "p13",
    title: "План изучения на две недели",
    title_uz: "Ikki haftalik o'qish rejasi",
    category: "Учёба",
    text: "Составь план изучения темы [тема] на 14 дней. У меня [сколько] часов в день. Каждый день: что изучить, одно практическое задание и вопрос для самопроверки. В конце — мини-проект.",
    text_uz: "[mavzu] mavzusini o'rganish uchun 14 kunlik reja tuz. Menda kuniga [necha] soat bor. Har kun: nimani o'rganish, bitta amaliy topshiriq va o'zini tekshirish uchun savol. Oxirida — mini-loyiha.",
    date: "2026-12-13"
  },
  {
    id: "p12",
    title: "Палитра для проекта",
    title_uz: "Loyiha uchun palitra",
    category: "Дизайн",
    text: "Предложи палитру из 5 цветов для [тип проекта]. Настроение: [настроение]. Дай коды HEX, укажи, какой цвет для фона, текста и кнопок. Проверь, чтобы текст читался на фоне (контраст не ниже 4.5 : 1).",
    text_uz: "[loyiha turi] uchun 5 ta rangdan iborat palitra taklif qil. Kayfiyat: [kayfiyat]. HEX kodlarini ber, qaysi rang fon, matn va tugmalar uchun ekanligini ko'rsat. Matn fonda o'qilishini tekshir (kontrast 4.5 : 1 dan past bo'lmasin).",
    date: "2026-12-13"
  },
  {
    id: "p11",
    title: "Сделать код понятнее",
    title_uz: "Kodni tushunarliroq qilish",
    category: "Код",
    text: "Вот мой код: [код]. Не меняй, что он делает. Предложи, как сделать его понятнее: названия, повторяющиеся куски, комментарии. Покажи исправленную версию и коротко объясни каждое изменение.",
    text_uz: "Mana kodim: [kod]. U nima qilishini o'zgartirma. Uni qanday tushunarliroq qilishni taklif qil: nomlar, takrorlanuvchi qismlar, izohlar. Tuzatilgan versiyani ko'rsat va har bir o'zgarishni qisqacha tushuntir.",
    date: "2026-12-13"
  },
  {
    id: "p10",
    title: "Что значит ошибка в консоли",
    title_uz: "Konsoldagi xato nimani anglatadi",
    category: "Код",
    text: "В консоли браузера появилась ошибка: [текст ошибки]. Вот код рядом с ней: [код]. Объясни простыми словами, что она значит, в какой строке искать причину и как исправить. Затем объясни, как не допустить её в следующий раз.",
    text_uz: "Brauzer konsolida xato paydo bo'ldi: [xato matni]. Mana uning yonidagi kod: [kod]. Oddiy so'zlar bilan tushuntir: u nimani anglatadi, sababini qaysi qatordan qidirish kerak va qanday tuzatiladi. Keyin kelgusida bunday xatoga yo'l qo'ymaslik uchun nima qilish kerakligini tushuntir.",
    date: "2026-12-13"
  },
  {
    id: "p9",
    title: "Идеи для коротких видео",
    title_uz: "Qisqa videolar g'oyalari",
    category: "Соцсети",
    text: "Придумай 10 идей коротких видео для [тема]. Для каждой: цепляющая первая фраза, 3 пункта сценария и призыв в конце. Видео должно сниматься на телефон без дорогого оборудования.",
    text_uz: "[mavzu] uchun 10 ta qisqa video g'oyasini o'ylab top. Har biri uchun: e'tiborni tortadigan birinchi jumla, ssenariyning 3 bandi va oxirida chaqiriq. Video qimmat uskunasiz telefonda suratga olinishi kerak.",
    date: "2026-12-10"
  },
  {
    id: "p8",
    title: "Подпись к посту",
    title_uz: "Post uchun izoh",
    category: "Соцсети",
    text: "Напиши 3 варианта подписи к посту. Тема поста: [тема]. Площадка: [Telegram или Instagram]. Тон: [тон]. В конце каждого варианта добавь вопрос к читателям.",
    text_uz: "Post uchun 3 ta izoh varianti yoz. Post mavzusi: [mavzu]. Platforma: [Telegram yoki Instagram]. Ohang: [ohang]. Har bir variant oxiriga o'quvchilarga savol qo'sh.",
    date: "2026-12-10"
  },
  {
    id: "p7",
    title: "План на неделю",
    title_uz: "Hafta rejasi",
    category: "Работа",
    text: "Составь реалистичный план на неделю. Мои задачи: [список]. Свободное время в день: [сколько часов]. Разбей задачи на шаги по 30–60 минут и поставь самые важные в начало недели.",
    text_uz: "Haftaga real reja tuz. Vazifalarim: [ro'yxat]. Kuniga bo'sh vaqtim: [necha soat]. Vazifalarni 30–60 daqiqalik bosqichlarga bo'l va eng muhimlarini hafta boshiga qo'y.",
    date: "2026-12-10"
  },
  {
    id: "p6",
    title: "Письмо клиенту",
    title_uz: "Mijozga xat",
    category: "Работа",
    text: "Напиши вежливое деловое письмо клиенту. Ситуация: [что произошло]. Что мне нужно от клиента: [просьба]. Тон: уважительный, без лишних слов. Длина: до 120 слов.",
    text_uz: "Mijozga xushmuomala ish xatini yoz. Vaziyat: [nima bo'ldi]. Mijozdan nima kerak: [iltimos]. Ohang: hurmatli, ortiqcha so'zlarsiz. Uzunligi: 120 so'zgacha.",
    date: "2026-12-10"
  },
  {
    id: "p5",
    title: "Идеи для постов на неделю",
    title_uz: "Hafta uchun post g'oyalari",
    category: "Идеи",
    text: "Ты — контент-маркетолог. Придумай 7 идей постов на неделю для [тема канала]. Для каждой идеи: заголовок и одна строка о чём пост. Аудитория: [кто читает].",
    text_uz: "Sen — kontent-marketologsan. [kanal mavzusi] uchun hafta davomida 7 ta post g'oyasini o'ylab top. Har bir g'oya uchun: sarlavha va post nima haqidaligi bir qatorda. Auditoriya: [kim o'qiydi].",
    date: "2026-12-12"
  },
  {
    id: "p4",
    title: "Объяснить как для новичка",
    title_uz: "Yangi boshlovchiga tushuntirish",
    category: "Учёба",
    text: "Объясни тему [тема] так, будто мне 12 лет. Дай один пример из жизни и три вопроса, чтобы проверить, что я поняла.",
    text_uz: "[mavzu] mavzusini 12 yoshli bolaga tushuntirgandek tushuntir. Hayotdan bitta misol va tushunganimni tekshirish uchun uchta savol ber.",
    date: "2026-12-12"
  },
  {
    id: "p3",
    title: "Найти ошибку в коде",
    title_uz: "Koddagi xatoni topish",
    category: "Код",
    text: "Вот мой код на [язык]: [вставь код]. Он должен делать [что должен]. Найди ошибку, объясни простыми словами, почему она возникла, и покажи исправленную строку.",
    text_uz: "Mana [til] tilidagi kodim: [kodni qo'y]. U [nima qilishi kerak] ishini qilishi kerak. Xatoni top, nega paydo bo'lganini oddiy so'zlar bilan tushuntir va tuzatilgan qatorni ko'rsat.",
    date: "2026-12-11"
  },
  {
    id: "p2",
    title: "Описание товара",
    title_uz: "Mahsulot tavsifi",
    category: "Тексты",
    text: "Напиши описание товара из 3 коротких абзацев. Товар: [название]. Для кого: [аудитория]. Главная польза: [польза]. Тон: дружелюбный, без громких обещаний.",
    text_uz: "3 ta qisqa abzasdan iborat mahsulot tavsifini yoz. Mahsulot: [nomi]. Kim uchun: [auditoriya]. Asosiy foydasi: [foyda]. Ohang: do'stona, baland va'dalarsiz.",
    date: "2026-12-05"
  },
  {
    id: "p1",
    title: "Подбор шрифтов для проекта",
    title_uz: "Loyiha uchun shriftlar tanlash",
    category: "Дизайн",
    text: "Предложи 3 пары шрифтов Google Fonts с поддержкой кириллицы для [тип проекта]. Настроение: [настроение]. Для каждой пары: шрифт заголовков, шрифт текста и одна фраза, почему они сочетаются.",
    text_uz: "[loyiha turi] uchun kirill alifbosini qo'llab-quvvatlaydigan Google Fonts'dan 3 ta shrift juftligini taklif qil. Kayfiyat: [kayfiyat]. Har bir juftlik uchun: sarlavha shrifti, matn shrifti va nega ular mos kelishini bitta jumlada tushuntir.",
    date: "2026-12-01"
  }
];