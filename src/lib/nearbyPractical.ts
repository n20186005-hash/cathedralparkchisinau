import type { AppLocale } from './seo';

type Translation = [string, string, string, string];

export const fieldLabels = {
  zh: ['探索景点', '景点特色', '罗马尼亚语名称', '景点类型', '参观方式', '开放时间', '门票价格', '交通方式', '发现魅力', '游览须知', '更多周边专页', '票价或入场安排在哪里看？', '怎样安排下一段路？', '现场怎么逛'],
  en: ['Explore', 'Highlights', 'Romanian name', 'Type of attraction', 'How to visit', 'Opening hours', 'Admission and ticket prices', 'Transport options', 'History, architecture and experience', 'Visitor etiquette', 'More nearby guides', 'Where do I check tickets or entry arrangements?', 'How do I plan the next leg?', 'A closer look on site'],
  ro: ['Explorează', 'Puncte de interes', 'Denumire în română', 'Tip de obiectiv', 'Mod de vizitare', 'Program', 'Acces și tarife', 'Opțiuni de transport', 'Istorie, arhitectură și experiență', 'Reguli de vizitare', 'Alte ghiduri din apropiere', 'Unde consult tarifele sau condițiile de acces?', 'Cum planific următoarea etapă?', 'Ce să urmărești la fața locului'],
  ru: ['Знакомство с местом', 'Что выделяет это место', 'Название на румынском', 'Тип объекта', 'Как посетить', 'Часы работы', 'Вход и стоимость билетов', 'Варианты проезда', 'История, архитектура и впечатления', 'Правила посещения', 'Другие места рядом', 'Где посмотреть цены и условия входа?', 'Как спланировать следующий отрезок?', 'На что обратить внимание на месте'],
} satisfies Record<AppLocale, string[]>;

const freeExterior: Translation = ['公共区域外观免费。', 'Free to view from public space.', 'Exteriorul se vede gratuit din spațiul public.', 'Осмотр с общедоступной территории бесплатный.'];

export const visitFacts: Record<string, { type: Translation; hours: Translation; price: Translation }> = {
  outdoor: {
    type: ['户外纪念地标', 'Outdoor monument', 'Monument în aer liber', 'Памятник на открытом воздухе'],
    hours: ['从公共步道日间观赏。', 'Visit from the public paths in daylight.', 'Vizitează ziua, de pe aleile publice.', 'Осматривайте с общедоступных дорожек в светлое время.'],
    price: freeExterior,
  },
  exterior: {
    type: ['城市建筑', 'Urban architecture', 'Arhitectură urbană', 'Городская архитектура'],
    hours: ['白天从公共人行道观赏。进入建筑按机构接待安排。', 'View from the public pavement by day. For interior access, follow the institution’s visitor arrangements.', 'Privește ziua de pe trotuarul public. Accesul în interior urmează regulile instituției.', 'Осматривайте днём с общедоступного тротуара. Доступ внутрь регулирует учреждение.'],
    price: freeExterior,
  },
  park: {
    type: ['城市公园', 'City park', 'Parc urban', 'Городской парк'],
    hours: ['把散步安排在白天，日落前从主路返回。', 'Plan a daylight walk and return along the main path before dusk.', 'Plimbă-te pe lumină și întoarce-te pe aleea principală înainte de lăsarea serii.', 'Планируйте прогулку на светлое время и вернитесь по главной аллее до сумерек.'],
    price: ['公园步道免费。', 'Park paths are free to use.', 'Acces gratuit pe aleile parcului.', 'Доступ на аллеи парка бесплатный.'],
  },
  church: {
    type: ['宗教建筑', 'Place of worship', 'Lăcaș de cult', 'Религиозное сооружение'],
    hours: ['白天看外观。入内按堂门礼拜公告安排。', 'View the exterior by day. For interior visits, follow the service notice at the door.', 'Privește exteriorul ziua. Pentru acces în interior, consultă anunțul slujbelor de la intrare.', 'Осматривайте фасад днём. Для входа сверяйтесь с расписанием служб у дверей.'],
    price: freeExterior,
  },
  museum: {
    type: ['博物馆', 'Museum', 'Muzeu', 'Музей'],
    hours: ['按馆方日程安排，给售票与末次入场留时间。', 'Use the museum’s programme and allow time for tickets and last admission.', 'Consultă programul muzeului și ține cont de programul casei de bilete și de ultima intrare.', 'Сверьтесь с расписанием музея и учтите часы кассы и время последнего входа.'],
    price: ['通过馆方参观信息选择适用票种。', 'Use the museum’s visitor information to select the relevant ticket.', 'Alege categoria de bilet din informațiile pentru vizitatori ale muzeului.', 'Выберите категорию билета по информации музея для посетителей.'],
  },
  garden: {
    type: ['植物园与树木园', 'Botanical garden or arboretum', 'Grădină botanică sau arboretum', 'Ботанический сад или дендрарий'],
    hours: ['按园方时段入园，留出从植物区返回入口的时间。', 'Visit during the garden’s published hours and allow time to return from the collections to the gate.', 'Respectă orarul grădinii și lasă timp pentru întoarcerea de la colecții la poartă.', 'Сверьтесь с расписанием сада и оставьте время на возвращение от коллекций к воротам.'],
    price: ['在入口按园方公布的票种购票。', 'Buy the appropriate ticket at the entrance using the garden’s published categories.', 'Cumpără la intrare biletul din categoria indicată de grădină.', 'Купите у входа билет нужной категории по тарифам сада.'],
  },
  theatre: {
    type: ['演出场馆', 'Performance venue', 'Sală de spectacole', 'Театр или концертный зал'],
    hours: ['开门与开演时间按场次公布。', 'Doors and curtain times are published by performance.', 'Ora de acces și ora începerii sunt publicate pentru fiecare reprezentație.', 'Время открытия дверей и начала указано для каждого представления.'],
    price: ['票价按场次和座区公布，购票时核对演出日期。', 'Prices vary by performance and seating section. Check the date before booking.', 'Prețul depinde de spectacol și sector. Verifică data înainte de rezervare.', 'Цена зависит от спектакля и сектора. Перед покупкой проверьте дату.'],
  },
};

type Venue = { hours: Translation; price: Translation; url?: string; transit?: Translation };
export const venueFacts: Partial<Record<string, Venue>> = {
  'national-history-museum': {
    hours: ['周二至周日，4–10 月 10:00–18:00，11–3 月 10:00–17:00。', 'Tuesday–Sunday, 10:00–18:00 April–October and 10:00–17:00 November–March.', 'Marți–duminică, 10:00–18:00 din aprilie până în octombrie și 10:00–17:00 din noiembrie până în martie.', 'Вт–вс, с апреля по октябрь 10:00–18:00, с ноября по март 10:00–17:00.'],
    price: ['成人 50 MDL，学生及退休者 20 MDL，中小学生 10 MDL。', 'Adults 50 MDL, students and pensioners 20 MDL, school pupils 10 MDL.', 'Adulți 50 MDL, studenți și pensionari 20 MDL, elevi 10 MDL.', 'Взрослые — 50 MDL, студенты и пенсионеры — 20 MDL, школьники — 10 MDL.'],
  },
  'national-art-museum': {
    hours: ['周二至周日 10:00–18:00，17:30 停止入场。', 'Tuesday–Sunday 10:00–18:00, last entry 17:30.', 'Marți–duminică 10:00–18:00, ultima intrare la 17:30.', 'Вт–вс 10:00–18:00, последний вход в 17:30.'],
    price: ['主馆成人 50 MDL，学生及退休者 25 MDL，中小学生 10 MDL。', 'Main museum: adults 50 MDL, students and pensioners 25 MDL, school pupils 10 MDL.', 'Sediul principal: adulți 50 MDL, studenți și pensionari 25 MDL, elevi 10 MDL.', 'Основное здание: взрослые — 50 MDL, студенты и пенсионеры — 25 MDL, школьники — 10 MDL.'],
  },
  'ethnography-natural-history-museum': {
    url: 'https://www.muzeu.md/programme/',
    hours: ['周二至周日，4–10 月 10:00–18:00，11–3 月 10:00–17:00。闭馆前半小时停止入场，每月最后一个周三为清洁日。', 'Tuesday–Sunday, 10:00–18:00 April–October and 10:00–17:00 November–March. Last entry is 30 minutes before closing. The final Wednesday of each month is a maintenance day.', 'Marți–duminică, 10:00–18:00 în aprilie–octombrie și 10:00–17:00 în noiembrie–martie. Ultima intrare cu 30 de minute înainte de închidere. Ultima miercuri a lunii este zi sanitară.', 'Вт–вс: апрель–октябрь 10:00–18:00, ноябрь–март 10:00–17:00. Последний вход за 30 минут до закрытия. Последняя среда месяца — санитарный день.'],
    price: ['成人 50 MDL，学生及退休者 25 MDL，中小学生 10 MDL。', 'Adults 50 MDL, students and pensioners 25 MDL, school pupils 10 MDL.', 'Adulți 50 MDL, studenți și pensionari 25 MDL, elevi 10 MDL.', 'Взрослые — 50 MDL, студенты и пенсионеры — 25 MDL, школьники — 10 MDL.'],
  },
  'chisinau-water-tower': {
    url: 'https://muzeu.chisinau.md/viziteaza/',
    hours: ['周二至周日 10:00–18:00，周一闭馆。', 'Tuesday–Sunday 10:00–18:00. Closed Monday.', 'Marți–duminică 10:00–18:00. Luni închis.', 'Вт–вс 10:00–18:00. Понедельник — выходной.'],
    price: ['成人 30 MDL，学生及退休者 20 MDL，中小学生 10 MDL。', 'Adults 30 MDL, students and pensioners 20 MDL, school pupils 10 MDL.', 'Adulți 30 MDL, studenți și pensionari 20 MDL, elevi 10 MDL.', 'Взрослые — 30 MDL, студенты и пенсионеры — 20 MDL, школьники — 10 MDL.'],
    transit: ['搭乘 3、7、10、12、16、25 或 32 路无轨电车，在 Alexei Mateevici 站下车。', 'Take trolleybus 3, 7, 10, 12, 16, 25 or 32 to Alexei Mateevici.', 'Ia troleibuzul 3, 7, 10, 12, 16, 25 sau 32 până la stația Alexei Mateevici.', 'Подойдут троллейбусы 3, 7, 10, 12, 16, 25 и 32 до остановки Alexei Mateevici.'],
  },
  'military-history-museum': {
    url: 'https://istoriamilitara.md/program-vizitare-si-tarife/',
    hours: ['周二至周日 09:00–17:00，周一为清洁日。', 'Tuesday–Sunday 09:00–17:00. Monday is a maintenance day.', 'Marți–duminică 09:00–17:00. Luni este zi sanitară.', 'Вт–вс 09:00–17:00. Понедельник — санитарный день.'],
    price: ['所有游客免费入场。', 'Free admission for all visitors.', 'Acces gratuit pentru toți vizitatorii.', 'Вход бесплатный для всех посетителей.'],
  },
  dendrarium: {
    hours: ['每天 08:00–21:00。', 'Daily 08:00–21:00.', 'Zilnic 08:00–21:00.', 'Ежедневно 08:00–21:00.'],
    price: ['成人 10 MDL，学生 5 MDL，7 岁以下儿童免费。', 'Adults 10 MDL, pupils and students 5 MDL, children under seven free.', 'Adulți 10 MDL, elevi și studenți 5 MDL, copii sub șapte ani gratuit.', 'Взрослые — 10 MDL, учащиеся — 5 MDL, дети до семи лет — бесплатно.'],
  },
};
