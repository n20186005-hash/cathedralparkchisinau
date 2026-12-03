import data from './nearbyData.json';
import { LOCALES, type AppLocale } from './seo';

export const nearbyPath = '/things-to-do-near-cathedral-park';
export const attractions = data;
export type Attraction = (typeof attractions)[number];
export const attractionPath = (slug: string) => `${nearbyPath}/${slug}`;
export const localeIndex = (locale: AppLocale) => LOCALES.indexOf(locale);
export const mapDestination = (place: Attraction) =>
  encodeURIComponent(`${place.names[2]}, ${place.address}, Chișinău, Moldova`);
export const attractionMap = (place: Attraction) =>
  `https://www.google.com/maps/search/?api=1&query=${mapDestination(place)}`;
export const parkManagement = 'https://agsv.md/zonele-de-gestiune-2/';

export const directoryTitle = {
  zh: '大教堂公园周边景点',
  en: 'Places to visit near Cathedral Park',
  ro: 'Obiective lângă Parcul Catedralei',
  ru: 'Достопримечательности рядом с Соборным парком',
};

export const featuredParks = attractions.filter((place) => ['park', 'garden'].includes(place.kind));

export const labels = {
  zh: ['游览建议', '景点基本信息', '主要看点', '开放时间与门票', '交通指南', '查看地图', '游客评价', '在 Google 地图查看评分与评价', '常见问题', '地点', '游览路线', '拍照与参观礼仪', '住宿选区', '游览信息', '管理主体', '查看游览详情', '从大教堂公园出发', '继续游览'],
  en: ['Plan your visit', 'At a glance', 'What to see', 'Opening hours and admission', 'Getting there', 'Open map', 'Visitor reviews', 'See ratings and reviews on Google Maps', 'Frequently asked questions', 'Location', 'Suggested route', 'Photography and etiquette', 'Where to stay', 'Visitor information', 'Management', 'Check visitor details', 'Directions from Cathedral Park', 'Continue exploring'],
  ro: ['Planifică vizita', 'Informații de bază', 'Ce să vezi', 'Program și bilete', 'Cum ajungi', 'Deschide harta', 'Recenziile vizitatorilor', 'Vezi evaluările și recenziile pe Google Maps', 'Întrebări frecvente', 'Adresă', 'Traseu recomandat', 'Fotografie și reguli de vizitare', 'Unde să te cazezi', 'Informații pentru vizitatori', 'Administrare', 'Consultă detaliile vizitei', 'Traseu din Parcul Catedralei', 'Continuă vizita'],
  ru: ['Планирование визита', 'Основная информация', 'Что посмотреть', 'Часы работы и билеты', 'Как добраться', 'Открыть карту', 'Отзывы посетителей', 'Рейтинг и отзывы на Google Картах', 'Частые вопросы', 'Адрес', 'Маршрут осмотра', 'Съёмка и правила посещения', 'Где остановиться', 'Информация для посетителей', 'Управление', 'Уточнить условия посещения', 'Маршрут от Соборного парка', 'Продолжить прогулку'],
};
