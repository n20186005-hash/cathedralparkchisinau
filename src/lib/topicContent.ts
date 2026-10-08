import type { AppLocale } from '@/lib/seo';

export type TopicKey = 'things-to-do-near' | 'parks-in-chisinau';

export interface TopicSection {
  heading: string;
  body: string;
}

export interface TopicLink {
  label: string;
  /** Path without locale prefix; '' means the homepage */
  href: string;
}

export interface TopicContent {
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: TopicSection[];
  relatedTitle: string;
  related: TopicLink[];
}

export const topics: Record<TopicKey, Record<AppLocale, TopicContent>> = {
  'things-to-do-near': {
    en: {
      h1: 'Things to Do Near Cathedral Park',
      metaTitle: 'Things to Do Near Cathedral Park, Chișinău | Walking Tour',
      metaDescription:
        'A self-guided walking route around Cathedral Park in Chișinău: the Nativity Cathedral, Great National Assembly Square, the Triumphal Arch, Ștefan cel Mare Boulevard and the central pedestrian zone — with walking times.',
      intro:
        "Cathedral Park sits in the very heart of Chișinău, so the easiest way to explore the city's highlights is on foot. Below is a practical walking loop that starts at the park and links the most visited landmarks nearby — all within a 15-minute stroll.",
      sections: [
        {
          heading: '1. Cathedral Park & the Nativity Cathedral',
          body: 'Begin in the park surrounding the Nativity Cathedral (Catedrala Nașterii Domnului), built in 1830–1836 in Neo-Classical style. The cathedral and its 1997-rebuilt bell tower are the city’s most photographed landmark.',
        },
        {
          heading: '2. Great National Assembly Square',
          body: 'Just steps from the cathedral, this is Chișinău’s central square and the venue for national celebrations. It offers open space, monuments and a clear view back to the cathedral dome.',
        },
        {
          heading: '3. The Triumphal Arch',
          body: 'A two-minute walk brings you to the white Triumphal Arch (1840), built to commemorate the Russo-Turkish war and to house a 6.4-ton bell. It frames one end of the square.',
        },
        {
          heading: '4. Ștefan cel Mare Boulevard',
          body: 'Head north about five minutes to the main boulevard, lined with cafés, shops and historic buildings. It is the city’s primary pedestrian-friendly thoroughfare.',
        },
        {
          heading: '5. Central Pedestrian Zone & Museums',
          body: 'Continue to the pedestrian street and the National Museum cluster (around 8–10 minutes on foot). This is where most city tours pause for museums and dining.',
        },
        {
          heading: 'Practical tips',
          body: 'Wear comfortable shoes, carry water in summer, and remember the cathedral has separate visiting hours and a modest dress code inside. The whole loop is flat and stroller- and wheelchair-friendly.',
        },
      ],
      relatedTitle: 'Continue exploring',
      related: [
        { label: 'Cathedral Park overview', href: '' },
        { label: 'Other parks in Chișinău', href: '/parks-in-chisinau' },
      ],
    },
    ro: {
      h1: 'Ce să faci în apropierea Parcului Catedralei',
      metaTitle: 'Ce să faci în apropierea Parcului Catedralei, Chișinău | Tur pietonal',
      metaDescription:
        'Un traseu pietonal auto-ghidat în jurul Parcului Catedralei din Chișinău: Catedrala Nașterii Domnului, Piața Marii Adunări Naționale, Arcul de Triumf, Bulevardul Ștefan cel Mare și zona pietonală centrală — cu timpi de mers.',
      intro:
        'Parcul Catedralei se află chiar în inima Chișinăului, așa că cel mai simplu mod de a explora principalele atracții ale orașului este pe jos. Mai jos este un traseu practic care începe în parc și leagă cele mai vizitate obiective din apropiere — toate la maximum 15 minute de mers.',
      sections: [
        {
          heading: '1. Parcul Catedralei și Catedrala Nașterii Domnului',
          body: 'Începeți în parcul din jurul Catedralei Nașterii Domnului, construită între 1830–1836 în stil neoclasic. Catedrala și clopotnița reconstruită în 1997 sunt cel mai fotografiat obiectiv al orașului.',
        },
        {
          heading: '2. Piața Marii Adunări Naționale',
          body: 'La câțiva pași de catedrală, aceasta este piața centrală a Chișinăului și locul celebrărilor naționale. Oferă spații deschise, monumente și o vedere clară spre cupola catedralei.',
        },
        {
          heading: '3. Arcul de Triumf',
          body: 'La două minute de mers ajungeți la Arcul de Triumf alb (1840), construit pentru a comemora războiul ruso-turc și pentru a găzdui un clopot de 6,4 tone. Acesta marchează un capăt al pieței.',
        },
        {
          heading: '4. Bulevardul Ștefan cel Mare',
          body: 'Mergeți spre nord circa cinci minute până la bulevardul principal, bordat de cafenele, magazine și clădiri istorice. Este artera pietonală principală a orașului.',
        },
        {
          heading: '5. Zona pietonală centrală și muzee',
          body: 'Continuați spre strada pietonală și complexul Muzeului Național (aproximativ 8–10 minute pe jos). Aici majoritatea tururilor fac pauză pentru muzee și dining.',
        }, {
          heading: 'Sfaturi practice',
          body: 'Purtati încălțăminte confortabilă, aveți apă vara și rețineți că catedrala are program separat și un cod de îmbrăcăminte modest în interior. Întregul traseu este plat și accesibil cărucioarelor.',
        },
      ],
      relatedTitle: 'Continuați explorarea',
      related: [
        { label: 'Prezentare generală Parcul Catedralei', href: '' },
        { label: 'Alte parcuri din Chișinău', href: '/parks-in-chisinau' },
      ],
    },
    ru: {
      h1: 'Что посмотреть рядом с Соборным парком',
      metaTitle: 'Что посмотреть рядом с Соборным парком, Кишинёв | Пешеходная прогулка',
      metaDescription:
        'Самостоятельный пешеходный маршрут вокруг Соборного парка в Кишинёве: собор Рождества, площадь Великого Национального Собрания, Триумфальная арка, бульвар Штефан чел Маре и центральная пешеходная зона — с указанием времени ходьбы.',
      intro:
        'Соборный парк находится в самом центре Кишинёва, поэтому проще всего осмотреть главные достопримечательности города пешком. Ниже — практичный пешеходный круговой маршрут, начинающийся в парке и связывающий ближайшие популярные места — всё в пределах 15 минут ходьбы.',
      sections: [
        {
          heading: '1. Соборный парк и собор Рождества',
          body: 'Начните в парке вокруг кафедрального собора Рождества (Catedrala Nașterii Domnului), построенного в 1830–1836 годах в неоклассическом стиле. Собор и воссозданная в 1997 году колокольня — самая фотографируемая достопримечательность города.',
        },
        {
          heading: '2. Площадь Великого Национального Собрания',
          body: 'В нескольких шагах от собора находится центральная площадь Кишинёва и место национальных праздников. Здесь открытое пространство, памятники и открывается вид на купол собора.',
        },
        {
          heading: '3. Триумфальная арка',
          body: 'Двухминутная прогулка приведёт вас к белой Триумфальной арке (1840), возведённой в честь русско-турецкой войны и для размещения колокола весом 6,4 тонны. Она обрамляет один край площади.',
        },
        {
          heading: '4. Бульвар Штефан чел Маре',
          body: 'Идите на север около пяти минут до главного бульвара, застроенного кафе, магазинами и историческими зданиями. Это основная пешеходная магистраль города.',
        },
        {
          heading: '5. Центральная пешеходная зона и музеи',
          body: 'Продолжайте к пешеходной улице и комплексу Национального музея (около 8–10 минут пешком). Здесь большинство экскурсий делают паузу для музеев и отдыха.',
        },
        {
          heading: 'Практические советы',
          body: 'Носите удобную обувь, берите воду летом и помните, что у собора отдельные часы посещения и скромный дресс-код внутри. Весь маршрут ровный и доступен для колясок и инвалидных кресел.',
        },
      ],
      relatedTitle: 'Продолжить знакомство',
      related: [
        { label: 'Обзор Соборного парка', href: '' },
        { label: 'Другие парки Кишинёва', href: '/parks-in-chisinau' },
      ],
    },
    zh: {
      h1: '大教堂公园周边好去处',
      metaTitle: '大教堂公园周边好去处（基希讷乌）| 步行游览攻略',
      metaDescription:
        '围绕基希讷乌大教堂公园的步行路线：耶稣诞生大教堂、大国民议会广场、凯旋门、什特凡切尔马雷大道与中央步行区，含步行时间。',
      intro:
        '大教堂公园位于基希讷乌正中心，因此徒步是探索城市亮点最简单的方式。下面是一条实用的环形步行路线，从公园出发串起周边最受欢迎的地标——全部在 15 分钟步行范围内。',
      sections: [
        {
          heading: '1. 大教堂公园与耶稣诞生大教堂',
          body: '从环绕耶稣诞生大教堂（Catedrala Nașterii Domnului）的公园开始，教堂建于 1830–1836 年，属新古典主义风格。教堂与 1997 年重建的钟楼是全市最上镜的地标。',
        },
        {
          heading: '2. 大国民议会广场',
          body: '距教堂仅几步之遥，是基希讷乌的中央广场，也是国家庆典举办地。这里有开阔空间、历史纪念碑，并可回望教堂穹顶。',
        },
        {
          heading: '3. 凯旋门',
          body: '步行约两分钟即可到达白色凯旋门（1840 年），为纪念俄土战争并安置一口 6.4 吨大钟而建，框住了广场的一端。',
        },
        {
          heading: '4. 什特凡切尔马雷大道',
          body: '向北步行约五分钟抵达主大道，两侧是咖啡馆、商店和历史建筑，是城市主要的步行友好干道。',
        },
        {
          heading: '5. 中央步行区与博物馆',
          body: '继续前往步行街与国立博物馆群（步行约 8–10 分钟）。多数城市游览都会在此停留参观博物馆与用餐。',
        },
        {
          heading: '实用提示',
          body: '穿舒适的鞋，夏季带水；教堂有独立开放时间且室内要求着装端庄。整条路线平坦，适合婴儿车与轮椅。',
        },
      ],
      relatedTitle: '继续探索',
      related: [
        { label: '大教堂公园总览', href: '' },
        { label: '基希讷乌其他公园', href: '/parks-in-chisinau' },
      ],
    },
  },
  'parks-in-chisinau': {
    en: {
      h1: 'Parks in Chișinău',
      metaTitle: 'Best Parks in Chișinău | Cathedral Park & More',
      metaDescription:
        'Discover the best parks in Chișinău — Cathedral Park, Ștefan cel Mare Park, Valea Morilor, the Botanical Garden and the Dendrarium — with what each offers visitors.',
      intro:
        'Chișinău is a green capital with several large parks within easy reach of the center. If you enjoyed Cathedral Park, here are the other main green spaces worth a visit, and what makes each one different.',
      sections: [
        {
          heading: 'Cathedral Park (Parcul Catedralei)',
          body: 'The central park around the Nativity Cathedral — best for history, architecture and a quick city-center stroll. Free, open 24/7, and steps from the main square.',
        },
        {
          heading: 'Ștefan cel Mare Central Park',
          body: 'A shaded, fountain-lined park along the main boulevard, popular with locals for relaxed walks and benches. It connects many of the city’s landmarks.',
        },
        {
          heading: 'Valea Morilor (Mill Valley)',
          body: 'A large lakeside park to the west of the center, known for its lake, promenade and sunset views. Ideal for longer walks and jogging.',
        },
        {
          heading: 'Botanical Garden (Grădina Botanică)',
          body: 'A sprawling research garden with themed plant collections and quiet trails. Best for nature lovers and photographers, with an entrance fee.',
        },
        {
          heading: 'Dendrarium (Dendrariul)',
          body: 'A compact arboretum with labeled trees and peaceful alleys, good for a quiet afternoon close to the center.',
        },
      ],
      relatedTitle: 'Plan your visit',
      related: [
        { label: 'Things to do near Cathedral Park', href: '/things-to-do-near-cathedral-park' },
        { label: 'Cathedral Park overview', href: '' },
      ],
    },
    ro: {
      h1: 'Parcuri în Chișinău',
      metaTitle: 'Cele mai bune parcuri din Chișinău | Parcul Catedralei și nu numai',
      metaDescription:
        'Descoperă cele mai bune parcuri din Chișinău — Parcul Catedralei, Parcul Central Ștefan cel Mare, Valea Morilor, Grădina Botanică și Dendrariul — cu ce oferă fiecare vizitatorilor.',
      intro:
        'Chișinău este o capitală verde, cu mai multe parcuri mari la îndemână din centru. Dacă ți-a plăcut Parcul Catedralei, iată celelalte spații verzi principale care merită vizitate, cu ce le diferențiază pe fiecare.',
      sections: [
        {
          heading: 'Parcul Catedralei',
          body: 'Parcul central din jurul Catedralei Nașterii Domnului — ideal pentru istorie, arhitectură și o plimbare scurtă în centru. Gratuit, deschis 24/7, la câțiva pași de piața principală.',
        },
        {
          heading: 'Parcul Central Ștefan cel Mare',
          body: 'Un parc umbrit, cu fântâni, de-a lungul bulevardului principal, popular printre localnici pentru plimbări relaxante și bănci. Leagă multe dintre obiectivele orașului.',
        },
        {
          heading: 'Valea Morilor',
          body: 'Un parc larg lângă lac, la vest de centru, cunoscut pentru lac, promenadă și apusuri. Ideal pentru plimbări mai lungi și alergat.',
        },
        {
          heading: 'Grădina Botanică',
          body: 'O grădină de cercetare întinsă, cu colecții tematice de plante și poteci liniștite. Cea mai potrivită pentru iubitorii naturii și fotografi, cu taxă de intrare.',
        },
        {
          heading: 'Dendrariul',
          body: 'Un arboretum compact cu arbori etichetați și alei pașnice, bun pentru o după-amiază liniștită, aproape de centru.',
        },
      ],
      relatedTitle: 'Planifică vizita',
      related: [
        { label: 'Ce să faci în apropierea Parcului Catedralei', href: '/things-to-do-near-cathedral-park' },
        { label: 'Prezentare generală Parcul Catedralei', href: '' },
      ],
    },
    ru: {
      h1: 'Парки Кишинёва',
      metaTitle: 'Лучшие парки Кишинёва | Соборный парк и другие',
      metaDescription:
        'Откройте для себя лучшие парки Кишинёва — Соборный парк, Центральный парк Штефан чел Маре, Valea Morilor, Ботанический сад и Дендрариум — с описанием того, что предлагает каждый.',
      intro:
        'Кишинёв — зелёная столица с несколькими крупными парками в шаговой доступности от центра. Если вам понравился Соборный парк, вот и другие основные зелёные зоны, заслуживающие посещения, и то, чем они отличаются.',
      sections: [
        {
          heading: 'Соборный парк (Parcul Catedralei)',
          body: 'Центральный парк вокруг собора Рождества — лучший выбор для истории, архитектуры и короткой прогулки по центру. Бесплатно, открыт круглосуточно, в нескольких шагах от главной площади.',
        },
        {
          heading: 'Центральный парк Штефан чел Маре',
          body: 'Затенённый парк с фонтанами вдоль главного бульвара, популярный у местных жителей для спокойных прогулок и скамеек. Соединяет многие достопримечательности города.',
        },
        {
          heading: 'Valea Morilor (Долина мельниц)',
          body: 'Большой парк у озера к западу от центра, известный озером, набережной и закатами. Идеален для длительных прогулок и бега.',
        },
        {
          heading: 'Ботанический сад',
          body: 'Обширный научный сад с тематическими коллекциями растений и тихими тропами. Лучше всего для любителей природы и фотографов, вход платный.',
        },
        {
          heading: 'Дендрариум',
          body: 'Компактный дендрарий с маркированными деревьями и спокойными аллеями, хорош для тихого полудня близ центра.',
        },
      ],
      relatedTitle: 'Спланируйте визит',
      related: [
        { label: 'Что посмотреть рядом с Соборным парком', href: '/things-to-do-near-cathedral-park' },
        { label: 'Обзор Соборного парка', href: '' },
      ],
    },
    zh: {
      h1: '基希讷乌的公园',
      metaTitle: '基希讷乌最佳公园 | 大教堂公园及其他',
      metaDescription:
        '探索基希讷乌最佳公园——大教堂公园、什特凡切尔马雷中央公园、Valea Morilor、植物园与树木园，含各自特色。',
      intro:
        '基希讷乌是一座绿意盎然的首都，市中心附近就有数座大型公园。若你喜欢大教堂公园，以下是从市中心便可达的其他主要绿地，以及各自的特色。',
      sections: [
        {
          heading: '大教堂公园（Parcul Catedralei）',
          body: '环绕耶稣诞生大教堂的中央公园——最适合感受历史、建筑与市中心短途散步。免费、全天开放，距主广场仅几步。',
        },
        {
          heading: '什特凡切尔马雷中央公园',
          body: '沿主大道、绿荫与喷泉成行的公园，深受本地人喜爱，适合悠闲散步与小坐。串起城市诸多地标。',
        },
        {
          heading: 'Valea Morilor（磨坊谷）',
          body: '位于市中心以西的大型湖畔公园，以湖泊、步道与日落景观闻名，适合较长步行与慢跑。',
        },
        {
          heading: '植物园（Grădina Botanică）',
          body: '广阔的研究型花园，有主题植物收集与幽静小径，最适合自然爱好者与摄影者，需门票。',
        },
        {
          heading: '树木园（Dendrariul）',
          body: '紧凑的树木园，有挂牌树木与宁静小径，适合在市中心附近安静度过午后。',
        },
      ],
      relatedTitle: '规划你的行程',
      related: [
        { label: '大教堂公园周边好去处', href: '/things-to-do-near-cathedral-park' },
        { label: '大教堂公园总览', href: '' },
      ],
    },
  },
};
