import type { AppLocale } from './seo';

// Each row contains the visit pattern, etiquette, and route tailored to the type of venue.
export const visit = {
  outdoor: [
    ['日间步行参观，户外观赏免费。', '从公共步道取景，给经过的人留出通道。', '先在广场或人行道看整体，再走近看纪念物细节。'],
    ['Visit on foot in daylight. Outdoor viewing is free.', 'Take photos from public paths and keep the route clear for others.', 'Start with a wide view from the square or pavement, then walk closer to see the details.'],
    ['Vizitează pe jos, ziua. Monumentul se vede gratuit din spațiul public.', 'Fotografiază de pe alei și lasă loc pietonilor.', 'Începe cu o vedere de ansamblu din piață sau de pe trotuar, apoi apropie-te pentru detalii.'],
    ['Приходите пешком в светлое время. Осмотр снаружи бесплатный.', 'Снимайте с общедоступных дорожек и оставляйте проход для пешеходов.', 'Сначала осмотрите памятник с площади или тротуара, затем подойдите ближе к деталям.'],
  ],
  exterior: [
    ['从公共人行道免费观赏建筑外观，入内按机构的访客安排。', '拍正面照时站在人行道上，过街走人行横道。', '先从街对面看建筑全貌，再走到正门一侧看立面。'],
    ['The exterior is free to view from the pavement. Interior access follows the institution’s visitor arrangements.', 'Use the pavement for façade photos and cross at marked crossings.', 'Start across the street for the full elevation, then cross to see the entrance façade up close.'],
    ['Exteriorul se vede gratuit de pe trotuar. Accesul în interior urmează regulile instituției.', 'Fotografiază de pe trotuar și traversează pe la trecerea de pietoni.', 'Vezi mai întâi clădirea de peste drum, apoi apropie-te de fațada intrării.'],
    ['Осмотр фасада с тротуара бесплатный. Вход регулирует учреждение.', 'Снимайте с тротуара, а улицу переходите по разметке.', 'Сначала осмотрите весь фасад с другой стороны улицы, затем подойдите к главному входу.'],
  ],
  church: [
    ['白天看外观免费。入内时间随礼拜安排，抵达后先看入口公告。', '衣着遮肩及膝，礼拜期间保持安静，入内拍照先询问。', '先沿院外看立面，再到入口查看参观安排。'],
    ['The exterior is free to view in daylight. Check the notice at the entrance for access around services.', 'Cover shoulders and knees, keep quiet during services and ask before taking indoor photos.', 'Study the façade from outside, then check the visitor arrangements at the entrance.'],
    ['Exteriorul se vede gratuit ziua. Pentru interior, consultă la intrare programul slujbelor.', 'Acoperă umerii și genunchii, păstrează liniștea la slujbă și cere permisiunea pentru fotografii în interior.', 'Privește fațada din exterior, apoi consultă informațiile pentru vizitatori de la intrare.'],
    ['Днём фасад можно осмотреть бесплатно. Для входа сверяйтесь с расписанием служб у дверей.', 'Прикройте плечи и колени, соблюдайте тишину на службе и спросите разрешение на съёмку внутри.', 'Осмотрите фасад снаружи, затем прочитайте правила посещения у входа.'],
  ],
  park: [
    ['公园步道免费，日间安排散步。', '停下拍照时避开骑行线，雨后优先走铺装路。', '从主入口走一段主路，再按同行者体力决定折返位置。'],
    ['Park paths are free to use. Plan your walk in daylight.', 'Step out of cycle lanes for photos and stick to paved paths after rain.', 'Start at the main entrance, follow the main path and choose a turnaround to suit your group.'],
    ['Accesul pe alei este gratuit. Planifică plimbarea pe lumină.', 'Oprește-te pentru fotografii în afara pistelor și alege aleile pavate după ploaie.', 'Pornește de la intrarea principală și alege punctul de întoarcere după ritmul grupului.'],
    ['Доступ на дорожки бесплатный. Планируйте прогулку на светлое время.', 'Для съёмки сойдите с велодорожки, а после дождя выбирайте мощёные аллеи.', 'Начните у главного входа и выберите точку разворота по силам вашей группы.'],
  ],
  garden: [
    ['按园方当天开放时段购票入园，先确认末次入场时间。', '在步道上拍摄植物，避免踩进展区或采摘。', '入口了解园区布局，再选一段植物收藏区步行路线。'],
    ['Check the garden’s opening hours and final admission before buying a ticket.', 'Photograph plants from the paths and leave the collections undisturbed.', 'Read the garden layout at the entrance and choose a route through the collections.'],
    ['Consultă programul și ora ultimei intrări înainte de a cumpăra bilet.', 'Fotografiază de pe alei și lasă plantele intacte.', 'Consultă planul de la intrare și alege un traseu prin colecții.'],
    ['Перед покупкой билета проверьте расписание и время последнего входа.', 'Снимайте растения с дорожек и оставляйте коллекции нетронутыми.', 'Посмотрите план у входа и выберите маршрут по коллекциям.'],
  ],
  museum: [
    ['出发前查看馆方开放安排、末次入场和适用票种。', '先问展厅拍照规则。带儿童或行动不便的同行者时，向馆方询问楼梯与无障碍入口。', '在入口问清当天开放展厅，再按馆内指示进入主要展区。'],
    ['Check opening days, last admission and ticket categories before leaving.', 'Ask about photography in the galleries. Check stairs and step-free access with staff if travelling with children or visitors who need it.', 'Ask which galleries are open at the entrance, then follow the signs to the main exhibition.'],
    ['Consultă zilele de vizitare, ultima oră de intrare și categoriile de bilete înainte de plecare.', 'Întreabă despre fotografii. Dacă vii cu copii sau ai nevoie de acces fără trepte, discută cu personalul.', 'Află la intrare ce săli sunt deschise, apoi urmează indicatoarele spre expoziția principală.'],
    ['До поездки уточните рабочие дни, время последнего входа и категории билетов.', 'Спросите о съёмке в залах. Если едете с детьми или нужен вход без ступеней, уточните условия у сотрудников.', 'У входа узнайте, какие залы открыты, и следуйте указателям к основной выставке.'],
  ],
  theatre: [
    ['观演按剧院排期购票，票价和入场时间随场次公布。', '留出验票与找座时间，演出期间按剧场规则拍摄。', '先辨认观众入口，再按票面指示前往对应楼层与座区。'],
    ['Book from the venue’s programme. Prices and admission times are listed by performance.', 'Allow time for ticket checks and finding your seat, and follow the venue’s rules on photography.', 'Find the audience entrance, then follow the directions for your floor and seating section.'],
    ['Alege spectacolul din program. Tariful și ora accesului sunt afișate pentru fiecare reprezentație.', 'Lasă timp pentru verificarea biletului și găsirea locului. Respectă regulile privind fotografierea.', 'Identifică intrarea spectatorilor și urmează indicațiile pentru etaj și sector.'],
    ['Выберите спектакль по афише. Цены и время входа указаны для каждого сеанса.', 'Оставьте время на проверку билета и поиск места. Соблюдайте правила съёмки в зале.', 'Найдите зрительский вход, затем пройдите к своему этажу и сектору по указателям.'],
  ],
};

export const extra: Record<AppLocale, string[]> = {
  zh: ['建议停留', '分钟', '从大教堂公园打开路线，步行或规划抵达景点入口的公共交通。', '把住处安排在斯特凡大公大道附近，便于安排市中心步行和往返外围公园。', '先看哪里？', '什么时候去、怎样买票？', '拍照或参观有什么讲究？', '从大教堂公园怎么过去？', '建议留多久？', '演出时长按票面安排。', '照片与景点介绍'],
  en: ['Suggested time', 'min', 'Open directions from Cathedral Park and choose walking or public transport to the entrance.', 'Stay near Ștefan cel Mare Boulevard to combine central walks with trips to parks farther out.', 'What should I see first?', 'When can I visit and how do I get tickets?', 'What should I know about photos and etiquette?', 'How do I get here from Cathedral Park?', 'How much time should I allow?', 'Allow for the full show duration if attending a performance.', 'Photo and place information'],
  ro: ['Durată recomandată', 'min', 'Deschide traseul din Parcul Catedralei și alege mersul pe jos sau transportul public până la intrare.', 'Alege cazare lângă bulevardul Ștefan cel Mare pentru plimbări în centru și deplasări spre parcurile de la periferie.', 'Ce să văd mai întâi?', 'Când pot vizita și cum cumpăr bilete?', 'Ce reguli de vizitare și fotografiere trebuie să cunosc?', 'Cum ajung din Parcul Catedralei?', 'Cât timp să rezerv?', 'Dacă mergi la spectacol, rezervă întreaga durată a reprezentației.', 'Fotografie și prezentarea obiectivului'],
  ru: ['Рекомендуемое время', 'мин', 'Откройте маршрут от Соборного парка и выберите путь пешком или общественным транспортом до входа.', 'Жильё у бульвара Штефана чел Маре удобно для прогулок по центру и поездок в дальние парки.', 'Что посмотреть в первую очередь?', 'Когда приходить и как купить билет?', 'Какие правила посещения и съёмки нужно знать?', 'Как добраться из Соборного парка?', 'Сколько времени выделить?', 'Если идёте на спектакль, выделите время на всё представление.', 'Фотография и описание места'],
};

export const verifiedAdmission: Record<string, { url: string; copy: string[] }> = {
  'national-history-museum': {
    url: 'https://www.nationalmuseum.md/en/programme/',
    copy: [
      '周二至周日开放，4–10 月 10:00–18:00，11 月至次年 3 月 10:00–17:00。成人 50 MDL，学生及退休人士 20 MDL，中小学生 10 MDL。节日闭馆和售票截止时间见馆方日历。',
      'Open Tuesday to Sunday, 10:00–18:00 in April–October and 10:00–17:00 in November–March. Adults 50 MDL, students and pensioners 20 MDL, school pupils 10 MDL. See the museum programme for holiday closures and ticket-office hours.',
      'Deschis de marți până duminică, 10:00–18:00 în aprilie–octombrie și 10:00–17:00 în noiembrie–martie. Adulți 50 MDL, studenți și pensionari 20 MDL, elevi 10 MDL. Consultă programul muzeului pentru sărbători și orarul casei de bilete.',
      'Открыт со вторника по воскресенье, 10:00–18:00 с апреля по октябрь и 10:00–17:00 с ноября по март. Взрослые — 50 MDL, студенты и пенсионеры — 20 MDL, школьники — 10 MDL. Праздничные выходные и часы кассы указаны на сайте музея.',
    ],
  },
  'national-art-museum': {
    url: 'https://www.mnam.md/en/tickets',
    copy: [
      '周二至周日 10:00–18:00，17:30 停止入场。主馆成人 50 MDL，学生及退休人士 25 MDL，中小学生 10 MDL。',
      'Open Tuesday to Sunday, 10:00–18:00, with last admission at 17:30. Main museum admission is 50 MDL for adults, 25 MDL for students and pensioners and 10 MDL for school pupils.',
      'Deschis de marți până duminică, 10:00–18:00, cu ultima intrare la 17:30. În sediul principal, biletul costă 50 MDL pentru adulți, 25 MDL pentru studenți și pensionari și 10 MDL pentru elevi.',
      'Открыт со вторника по воскресенье с 10:00 до 18:00. Последний вход в 17:30. Билеты в основное здание: взрослые — 50 MDL, студенты и пенсионеры — 25 MDL, школьники — 10 MDL.',
    ],
  },
  'ethnography-natural-history-museum': {
    url: 'https://www.muzeu.md/anunt-7/',
    copy: [
      '成人 50 MDL，学生及退休人士 25 MDL，中小学生 10 MDL。闭馆前半小时停止入场，每月最后一个周三为清洁日。',
      'Adults 50 MDL, students and pensioners 25 MDL, school pupils 10 MDL. Last entry is half an hour before closing. The final Wednesday of each month is a maintenance day.',
      'Adulți 50 MDL, studenți și pensionari 25 MDL, elevi 10 MDL. Ultima intrare este cu o jumătate de oră înainte de închidere. Ultima miercuri a lunii este zi sanitară.',
      'Взрослые — 50 MDL, студенты и пенсионеры — 25 MDL, школьники — 10 MDL. Вход прекращается за полчаса до закрытия. Последняя среда месяца — санитарный день.',
    ],
  },
  dendrarium: {
    url: 'https://dendrariu.md/',
    copy: [
      '每天 08:00–21:00。成人 10 MDL，学生 5 MDL，7 岁以下儿童免费。',
      'Open daily 08:00–21:00. Adults 10 MDL, pupils and students 5 MDL, children under seven free.',
      'Deschis zilnic 08:00–21:00. Adulți 10 MDL, elevi și studenți 5 MDL, copii sub șapte ani gratuit.',
      'Открыт ежедневно с 08:00 до 21:00. Взрослые — 10 MDL, учащиеся и студенты — 5 MDL, дети младше семи лет — бесплатно.',
    ],
  },
};
