import { EnumVideoPlayerQuality } from '../src/video/dto/video.types'

export const VIDEOS = [
	// Канал 1: "Дикая Природа"
	{
		title: 'Магия Северного Сияния | Норвегия 4K',
		description: 'Завораживающее зрелище северного сияния над норвежскими фьордами. Снято в декабре 2024 года в регионе Тромсё. Наблюдайте за танцем зелёных огней в ночном небе.',
		channelSlug: 'dikaya-priroda',
		isPublic: true,
		tags: ['природа', 'путешествия', 'норвегия', 'северное сияние', 'пейзаж', '4k'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Звуки Океана | Релакс Волны для Медитации',
		description: 'Успокаивающие океанские волны, разбивающиеся о берег. Идеально для медитации, сна и релаксации. Природные звуки без музыки.',
		channelSlug: 'dikaya-priroda',
		isPublic: true,
		tags: ['природа', 'океан', 'релакс', 'медитация', 'волны', 'море'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Горный Водопад | Красота Дикой Природы',
		description: 'Величественный водопад в горах. Кристально чистая вода падает с высоты 50 метров. Съёмка с дрона в летний период.',
		channelSlug: 'dikaya-priroda',
		isPublic: true,
		tags: ['природа', 'горы', 'водопад', 'путешествия', 'пейзаж', 'дрон'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 2: "Морские Горизонты"
	{
		title: 'Золотой Закат на Берегу Океана',
		description: 'Невероятный закат с видом на бескрайний океан. Солнце медленно опускается за горизонт, окрашивая небо в оранжевые и розовые тона.',
		channelSlug: 'morskie-gorizonty',
		isPublic: true,
		tags: ['закат', 'море', 'океан', 'природа', 'пейзаж', 'романтика'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Райский Пляж | Тропический Остров 4K',
		description: 'Белоснежный песок, бирюзовая вода и пальмы. Виртуальное путешествие на тропический остров. Место для мечты и отдыха.',
		channelSlug: 'morskie-gorizonty',
		isPublic: true,
		tags: ['пляж', 'тропики', 'море', 'путешествия', 'остров', 'отдых'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Прозрачная Вода Карибского Моря',
		description: 'Кристально чистая вода Карибского моря. Видно дно на глубине 10 метров. Идеальное место для снорклинга и дайвинга.',
		channelSlug: 'morskie-gorizonty',
		isPublic: true,
		tags: ['море', 'карибы', 'вода', 'природа', 'путешествия', 'дайвинг'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 3: "Лесные Тропы"
	{
		title: 'Утренний Лес | Лучи Солнца в Тумане',
		description: 'Волшебная атмосфера утреннего леса. Солнечные лучи пробиваются сквозь туман и кроны деревьев, создавая сказочную картину.',
		channelSlug: 'lesnye-tropy',
		isPublic: true,
		tags: ['лес', 'природа', 'утро', 'туман', 'деревья', 'атмосфера'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Горная Река | Звуки Природы для Сна',
		description: 'Быстрая горная река течёт среди камней и зелени. Естественные звуки воды помогут расслабиться и уснуть. 2 часа непрерывного видео.',
		channelSlug: 'lesnye-tropy',
		isPublic: true,
		tags: ['река', 'природа', 'звуки', 'релакс', 'горы', 'сон'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Цветочные Поля Прованса | Весна в Разгаре',
		description: 'Бескрайние поля лаванды и подсолнухов в период цветения. Яркие краски весны и летний аромат цветов.',
		channelSlug: 'lesnye-tropy',
		isPublic: true,
		tags: ['цветы', 'поля', 'весна', 'природа', 'прованс', 'лаванда'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 4: "Небо и Космос"
	{
		title: 'Полёт Над Облаками | Вид из Самолёта 4K',
		description: 'Невероятный вид из окна самолёта на рассвете. Летим над пушистыми облаками на высоте 10 000 метров.',
		channelSlug: 'nebo-i-kosmos',
		isPublic: true,
		tags: ['полёт', 'облака', 'небо', 'самолёт', 'путешествия', 'высота'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Млечный Путь | Таймлапс Звёздного Неба',
		description: 'Завораживающий таймлапс ночного неба. Млечный Путь, падающие звёзды и движение созвездий. Снято вдали от городских огней.',
		channelSlug: 'nebo-i-kosmos',
		isPublic: true,
		tags: ['звёзды', 'небо', 'космос', 'ночь', 'млечный путь', 'астрономия'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Рассвет в Альпах | Первые Лучи Солнца',
		description: 'Солнце встаёт над горными вершинами Альп. Небо постепенно меняет цвет от тёмно-синего до золотого.',
		channelSlug: 'nebo-i-kosmos',
		isPublic: true,
		tags: ['рассвет', 'горы', 'альпы', 'небо', 'природа', 'утро'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 5: "TechVision"
	{
		title: 'День из Жизни Программиста | Coding Session',
		description: 'Реальный рабочий процесс разработчика. Написание кода, отладка и тестирование. Без комментариев, только работа.',
		channelSlug: 'techvision',
		isPublic: true,
		tags: ['программирование', 'код', 'разработка', 'технологии', 'it', 'компьютер'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: '3D Печать в Действии | От Модели до Изделия',
		description: 'Полный процесс 3D печати сложного объекта. Слой за слоем принтер создаёт готовое изделие. Ускоренная съёмка 10 часов работы.',
		channelSlug: 'techvision',
		isPublic: true,
		tags: ['3d печать', 'технологии', 'производство', 'инновации', 'принтер', 'дизайн'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Внутри Компьютера | Микросхемы и Платы Крупным Планом',
		description: 'Детальная макросъёмка компьютерных плат и микросхем. Путешествие в мир электроники и цифровых технологий.',
		channelSlug: 'techvision',
		isPublic: true,
		tags: ['электроника', 'технологии', 'компьютер', 'микросхемы', 'железо', 'it'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 6: "Наука и Прогресс"
	{
		title: 'Научная Лаборатория | Химические Эксперименты',
		description: 'Работа учёных в современной лаборатории. Проведение химических опытов и анализов. Наука в действии.',
		channelSlug: 'nauka-i-progress',
		isPublic: true,
		tags: ['наука', 'лаборатория', 'химия', 'эксперимент', 'исследования', 'образование'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Роботы Будущего | Искусственный Интеллект в Действии',
		description: 'Современные роботы выполняют сложные задачи. Искусственный интеллект и машинное обучение на практике.',
		channelSlug: 'nauka-i-progress',
		isPublic: true,
		tags: ['робот', 'ai', 'технологии', 'будущее', 'искусственный интеллект', 'инновации'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Внутри Дата-Центра | Где Хранится Интернет',
		description: 'Экскурсия по современному дата-центру. Тысячи серверов обрабатывают петабайты данных ежедневно.',
		channelSlug: 'nauka-i-progress',
		isPublic: true,
		tags: ['серверы', 'дата центр', 'технологии', 'интернет', 'облако', 'инфраструктура'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 7: "Город и Архитектура"
	{
		title: 'Мегаполис с Высоты Птичьего Полёта | 4K Drone',
		description: 'Потрясающая аэросъёмка современного города на закате. Небоскрёбы, улицы и движение жизни с высоты.',
		channelSlug: 'gorod-i-arhitektura',
		isPublic: true,
		tags: ['город', 'дрон', 'архитектура', 'небоскрёбы', 'аэросъёмка', 'урбан'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Технологии Будущего | Голографические Дисплеи',
		description: 'Демонстрация голографических интерфейсов и дисплеев нового поколения. Взаимодействие с виртуальными объектами.',
		channelSlug: 'gorod-i-arhitektura',
		isPublic: true,
		tags: ['голография', 'технологии', 'будущее', 'интерфейс', 'инновации', 'дисплей'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Огни Ночного Города | Таймлапс Мегаполиса',
		description: 'Город оживает ночью. Миллионы огней, движение машин и людей. Таймлапс с 8 вечера до 6 утра.',
		channelSlug: 'gorod-i-arhitektura',
		isPublic: true,
		tags: ['город', 'ночь', 'огни', 'таймлапс', 'урбан', 'архитектура'],
		maxResolution: EnumVideoPlayerQuality['4K'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 8: "VR и Игры"
	{
		title: 'Виртуальная Реальность | Обзор VR Технологий 2024',
		description: 'Погружение в мир виртуальной реальности. Как работают VR гарнитуры и какие возможности они открывают.',
		channelSlug: 'vr-i-igry',
		isPublic: true,
		tags: ['vr', 'виртуальная реальность', 'технологии', 'игры', 'гарнитура', 'метавселенная'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Анатомия Процессора | Как Работает CPU',
		description: 'Детальный взгляд на современный процессор под микроскопом. Миллиарды транзисторов на площади в несколько см².',
		channelSlug: 'vr-i-igry',
		isPublic: true,
		tags: ['процессор', 'технологии', 'электроника', 'cpu', 'железо', 'компьютер'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Создание 3D Игры | Разработка в Реальном Времени',
		description: 'Процесс создания трёхмерной игры от эскиза до финального продукта. Моделирование, текстурирование, анимация.',
		channelSlug: 'vr-i-igry',
		isPublic: true,
		tags: ['игры', 'разработка', '3d', 'gamedev', 'технологии', 'дизайн'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 9: "Искусство и Творчество"
	{
		title: 'Акварельная Живопись | Создание Пейзажа за 30 Минут',
		description: 'Художник создаёт красивый пейзаж акварелью. Техники смешивания цветов и работы с водой.',
		channelSlug: 'iskusstvo-i-tvorchestvo',
		isPublic: true,
		tags: ['искусство', 'рисование', 'акварель', 'живопись', 'творчество', 'художник'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Гончарное Мастерство | Создание Вазы на Круге',
		description: 'Мастер-гончар создаёт вазу из глины на гончарном круге. Древнее искусство в современном исполнении.',
		channelSlug: 'iskusstvo-i-tvorchestvo',
		isPublic: true,
		tags: ['гончарство', 'керамика', 'искусство', 'ремесло', 'глина', 'творчество'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Искусство Каллиграфии | Красивый Почерк Тушью',
		description: 'Мастер каллиграфии пишет красивые буквы традиционной тушью и пером. Медитативный процесс создания надписей.',
		channelSlug: 'iskusstvo-i-tvorchestvo',
		isPublic: true,
		tags: ['каллиграфия', 'искусство', 'письмо', 'тушь', 'творчество', 'почерк'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	// Канал 10: "Образование Online"
	{
		title: 'Классическая Музыка на Пианино | Моцарт Соната №16',
		description: 'Исполнение знаменитой сонаты Моцарта на концертном рояле. Чистый звук без обработки.',
		channelSlug: 'obrazovanie-online',
		isPublic: true,
		tags: ['музыка', 'пианино', 'классика', 'моцарт', 'обучение', 'искусство'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Эффективное Обучение | Техники Запоминания и Концентрации',
		description: 'Как правильно организовать своё рабочее место и процесс обучения. Методы повышения продуктивности.',
		channelSlug: 'obrazovanie-online',
		isPublic: true,
		tags: ['обучение', 'образование', 'студент', 'учёба', 'продуктивность', 'саморазвитие'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	},
	{
		title: 'Дистанционное Образование | Учись из Любой Точки Мира',
		description: 'Преимущества онлайн-обучения. Как эффективно учиться удалённо и получать знания через интернет.',
		channelSlug: 'obrazovanie-online',
		isPublic: true,
		tags: ['онлайн обучение', 'образование', 'дистанционка', 'учёба', 'интернет', 'саморазвитие'],
		maxResolution: EnumVideoPlayerQuality['1080p'],
		viewsCount: 0,
		videoFileName: '',
		thumbnailUrl: ''
	}
]

