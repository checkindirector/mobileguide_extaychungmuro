import {airportLabels,tripChoices,tripScreen} from './airport.js';
import {appliancePage, applianceRoutes, devices} from './appliances.js';
import {connectStrip} from './photo-strip.js';
import {address, booking, brand, categories, codes, languages, maps, network, photoGroups, sections, station, ui} from './data.js';
import {entranceSteps, guide} from './guide.js';
import {placeCategories, restaurants, tours} from './local.js';
import {galleryContent, roomLabels} from './rooms.js';
import {installInteractions} from './interactions.js';
import {guestUI, checkinLabels, checkoutLabels, courses, stationWalkMap} from './guest-extras.js';

const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const readLanguage = () => {
  try { return localStorage.getItem('extay-chungmuro-language'); }
  catch { return null; }
};
const savedLanguage = readLanguage();
const homeTitle = document.title;
let language = languages.includes(savedLanguage) ? savedLanguage : 'ko';
let screen = 'home';
let galleryFilter = 0;
let heroSlide = 0;
const placeState = {restaurants:{category:'all', query:''}, tours:{category:'all', query:''}};
const routeAnchors = {booking:'home', entrance:'transport', luggage:'checkin', keycard:'checkin', 'checkin-steps':'checkin', 'checkout-steps':'checkin',
  'station-walk':'transport', parking:'transport', 'wifi-help':'wifi', dryer:'laundry', quiet:'rules', kitchen:'rules', sights:'tours'};
for (const route of applianceRoutes) routeAnchors[route] = 'appliances';
const quickRoutes = ['home','gallery','guidebook','restaurants'];
const quickIcons = ['home','photo_library','menu_book','restaurant'];
const quickLabels = ['home','rooms','guide','nearby'];
const guideOrder = ['airport','transport','checkin','wifi','appliances','laundry','rules'];
const menuOrder = ['home','gallery',...guideOrder,'restaurants','tours'];
const menuParent = {'airport-arrival':'airport','airport-departure':'airport',trash:'laundry',facilities:'appliances'};

// The bundled symbol font is a subset. Draw missing glyphs without font ligatures.
const paths = {
  content_copy:'M9 8h11v13H9zM5 16H3V3h11v2',
  rule:'M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6',
  room_service:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  local_laundry_service:'M4 2h16v20H4zM4 7h16M7 4.5h.2m3 0h.2M12 10a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9zM8 14q2-2 4 0t4 0',
  flight_takeoff:'M2 20h20M3 13l3 2 14-5a1.6 1.6 0 0 0-1-3l-6 2-6-6-2 .7 4 7-4 1.4-3-1z',
  airport_shuttle:'M3 16H2V6h14l6 6v4h-2M8 16h7M2 12h20M9 6v6m6-6v6M8 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m12 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  train:'M8 3h8q4 0 4 4v8q0 3-3 3H7q-3 0-3-3V7q0-4 4-4ZM4 11h16M12 3v8m-4 4h.3m7.4 0h.3M8 18l-3 3m11-3 3 3',
  local_taxi:'M3 17v-5l2.5-6h13l2.5 6v5H3Zm0-5h18M6 15h1m10 0h1M5 17v2m14-2v2M10 6V3h4v3',
  payments:'M5 4h17v12H5zM2 8v11h16M16.5 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 10h.1m10.8 0h.1',
  arrow_back:'M20 12H4m7-7-7 7 7 7',
  stairs:'M2 20h5v-5h5v-5h5V5h5'
};
const icon = name => paths[name]
  ? `<svg class="mi line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`
  : `<span class="mi" aria-hidden="true">${name}</span>`;
const t = value => Array.isArray(value) ? value[languages.indexOf(language)] : value;
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const img = (name, small = false) => `/assets/images/${name}${small ? '-sm' : ''}.webp`;
const sectionName = id => t(sections[id][2]);
const link = (label, href, symbol = 'open_in_new', className = '') =>
  `<a class="${className}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${icon(symbol)}<span>${escape(label)}</span></a>`;
const nav = (id, label = sectionName(id), role = 'stay-info-link', symbol = sections[id][0]) =>
  `<button class="${role}" type="button" data-go="${id}">${icon(symbol)}<span>${escape(label)}</span></button>`;
const mapLinks = className => link(t(ui.naver), maps.naver, 'location_on', className) + link('Google Maps', maps.google, 'map', className);
const bookingLinks = () => booking.map(([label, href, logo]) => {
  const room = label === 'Airbnb' ? t(ui.airbnbRoom) : '';
  return `<a class="ota-link" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${escape(room ? `${label} · ${room}` : label)}">${logo ? `<img src="/assets/images/platforms/${logo}" alt="${label}">` : `<span>${label}</span>`}${room ? `<small>${escape(room)}</small>` : ''}</a>`;
}).join('');
const photoButton = (name, label) => `<button type="button" class="image-zoom" data-photo="${name}" data-caption="${escape(label)}" aria-label="${escape(t(ui.photo))}"><img src="${img(name,true)}" alt="${escape(label)}" loading="lazy"></button>`;
const figure = (name, label, spot = '') => `<figure class="figure"${spot ? ` data-guide-spot="${spot}"` : ''}>${photoButton(name,label)}<figcaption>${escape(label)}</figcaption></figure>`;
const stepList = entry => entry.steps ? `<ol class="steps">${entry.steps.map(step => `<li>${escape(t(step))}</li>`).join('')}</ol>` : `<p>${escape(t(entry.text))}</p>`;
const card = (entry, symbol, extra = '', anchor = '') => `<article class="checkin-card guide-card"${anchor ? ` id="${anchor}"` : ''}>
  <div class="checkin-card-header"><span class="checkin-card-icon">${icon(symbol)}</span><div class="airport-copy"><h3${anchor ? ' tabindex="-1"' : ''}>${escape(t(entry.title))}</h3></div></div>
  <div class="checkin-card-body guide-card-body">${stepList(entry)}${extra}</div>
</article>`;
const topics = {
  parking: ['주차·계단','Parking & stairs','駐車・階段','停车与楼梯','停車與樓梯'],
  connect: ['연결 방법','Connect','接続方法','连接方法','連線方法'],
  help: ['문제 해결','Troubleshooting','トラブル解決','问题排查','疑難排解'],
  wash: ['세탁기','Washer','洗濯機','洗衣机','洗衣機'],
  dry: ['건조기','Dryer','乾燥機','烘干机','烘乾機'],
  waste: ['분리배출','Recycling','ごみ分別','垃圾分类','垃圾分類'],
  space: ['공간 사용','Shared spaces','空間の利用','空间使用','空間使用'],
  noise: ['소음·매너','Quiet hours','静粛時間','安静时段','安靜時段'],
  kitchen: ['공용 주방','Kitchen','共用キッチン','公共厨房','公共廚房'],
  spots: ['명소 보기','View sights','名所を見る','查看景点','查看景點'],
  how: ['기기 사용법 보기','View instructions','使い方を見る','查看使用说明','查看使用說明'],
};

function menuLink(id) {
  const [symbol,,title,description] = sections[id];
  return `<a class="menu-link" href="#${id}" data-go="${id}"><span class="menu-icon">${icon(symbol)}</span>
    <span class="menu-copy"><strong>${t(title)}</strong><small>${t(description)}</small></span>
    <span class="menu-chevron" aria-hidden="true"></span></a>`;
}

function topicLinks(page,items) {
  return `<nav class="guide-switch topic-links" aria-label="${sectionName(page)}">${items.map(([id,label]) =>
    `<a href="#${id}" data-go="${id}">${t(label)}</a>`).join('')}</nav>`;
}

function laundryPage(trash = false) {
  const tabs = topicLinks('laundry',[['laundry',topics.wash],['dryer',topics.dry],['trash',topics.waste]]);
  const wash = devices.wash;
  const washer = {title:topics.wash,steps:wash.steps.slice(0,2)};
  const dryer = {title:topics.dry,steps:[wash.steps[0], ...wash.steps.slice(2)]};
  const deviceLink = nav('appliance-wash',t(topics.how),'stay-info-link','local_laundry_service');
  const content = trash ? card(guide.trash,'delete_sweep',figure('kitchen-3',t(categories.kitchen))) :
    `<div data-topic="laundry">${card(washer,'local_laundry_service',figure('kitchen-1',t(guestUI.washerPhoto)))}</div>
     <div data-topic="dryer">${card(dryer,'local_laundry_service',figure('kitchen-1',t(guestUI.washerPhoto)))}</div>
     ${deviceLink}<p class="topic-note">${t(guide.laundry.text)}</p>`;
  return `${tabs}<div class="device-card-stack">${content}${nav('facilities',t(topics.kitchen))}</div>`;
}

function rulesPage() {
  const [visitors,quiet,damage] = guide.rules.steps;
  return `${topicLinks('rules',[['rules',topics.space],['quiet',topics.noise],['kitchen',topics.kitchen]])}
    <div class="checkin-stack">
      <div data-topic="rules">${card({title:guide.rules.title,steps:[visitors,damage]},'rule')}${nav('checkin')}</div>
      <div data-topic="quiet">${card({title:topics.noise,text:quiet},'schedule')}</div>
      <div data-topic="kitchen">${card(guide.kitchen,'countertops',figure('kitchen-1',t(categories.kitchen)))}${nav('facilities')}${nav('laundry')}</div>
    </div>`;
}

function selectTopic(route) {
  const root = $('.screen.active');
  for (const tab of all('.topic-links a',root)) {
    if (tab.dataset.go === route) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  }
  for (const panel of all('[data-topic]',root)) panel.hidden = panel.dataset.topic !== route;
}

function detailFooter(id) {
  const help = id === 'airport' || id.startsWith('airport-') ? '' : `<aside class="detail-help"><small>HERE TO HELP</small><h3>${t(ui.help)}</h3>
    <p>${t(ui.contact)}</p><button type="button" data-open-chat aria-haspopup="dialog" aria-controls="chatPanel">${t(ui.facility)} ↗</button></aside>`;
  return `${help}<footer class="detail-footer"><b>EXTAY MANSION CHUNGMURO</b><p>${t(address)}</p></footer>`;
}

function arrivalLinks() {
  const links = [['station-walk',guestUI.walk],['entrance',guestUI.entrance],['parking',topics.parking]];
  return `<nav class="guide-switch arrival-switch" aria-label="${sectionName('transport')}">${links.map(([id,label]) =>
    `<a href="#${id}" data-go="${id}">${t(label)}</a>`).join('')}</nav>`;
}

function stationWalk() {
  const entry = {title:guestUI.walkTitle, steps:[guestUI.walkFirst, guestUI.walkSecond]};
  const actions = `<p class="walk-distance">${t(guestUI.walkIntro)}</p>
    <div class="transport-actions">${link(t(guestUI.directions),stationWalkMap,'directions_walk','hotel-btn')}</div>`;
  return card(entry,'directions_walk',actions,'station-walk');
}

function staySteps(entry, headings, symbol, id, photos = {}) {
  const steps = entry.steps.map((step,index) => {
    const photo = photos[index];
    return `<li><div><h4>${t(headings[index])}</h4><p>${t(step)}</p></div>
      ${photo ? figure(photo[0],t(photo[1]),photo[2]) : ''}</li>`;
  }).join('');
  return `<article class="checkin-card guide-card" id="${id}">
    <div class="checkin-card-header"><span class="checkin-card-icon">${icon(symbol)}</span>
      <div class="airport-copy"><h3 tabindex="-1">${t(entry.title)}</h3></div></div>
    <ol class="stay-steps">${steps}</ol></article>`;
}

function renderAppliances(route) {
  const panel = $('#appliancePanel');
  panel.innerHTML = appliancePage(route,t,icon,img);
  connectStrip(panel);
}

function entranceGuide() {
  const steps = Object.values(entranceSteps).map((step, index) => `<li>
    <div class="arrival-step-copy"><span class="arrival-step-number" aria-hidden="true">${index + 1}</span><div>
      <h4>${escape(t(step.title))}</h4><p>${escape(t(step.text))}</p>
    </div></div>${photoButton(step.photo,t(step.title))}
  </li>`).join('');
  return `<article class="checkin-card guide-card" id="entrance">
    <div class="checkin-card-header"><span class="checkin-card-icon">${icon('directions_walk')}</span><div class="airport-copy"><h3 tabindex="-1">${t(guide.entrance.title)}</h3></div></div>
    <ol class="arrival-steps">${steps}</ol>
  </article>`;
}

function placePhoto(place, full = false) {
  const name = 'local/' + place.id;
  const responsive = full ? `srcset="${img(name,true)} 1x, ${img(name)} 1.8x"` : '';
  return `<img class="place-photo" data-place="${place.id}" src="${img(name,true)}" ${responsive} loading="lazy" decoding="async" alt="">`;
}

function siteInfo() {
  const credits = [...restaurants,...tours].map(place => {
    const [author,source,license,terms] = place.photoCredit;
    return `<li><a href="${escape(source)}" target="_blank" rel="noopener noreferrer">${escape(t(place.name))} · ${escape(author)}</a>${license ? ` · <a href="${terms}" target="_blank" rel="noopener noreferrer">${license}</a>` : ''}</li>`;
  }).join('');
  return `<details class="site-info"><summary>${t(guestUI.siteInfo)}</summary><h3>${t(guestUI.credits)}</h3><ul>${credits}</ul></details>`;
}

function previewPlaces(places) {
  return places.slice(0, 2).map(place => `<button class="nearby-card" type="button" data-go="${place.id}">
    <span class="nearby-card-media">${placePhoto(place)}</span>
    <span class="nearby-card-copy"><small>${escape(t(place.host ? ui.host : placeCategories[place.category]))}</small>
    <strong>${escape(t(place.name))}</strong><span>${escape(t(place.text))}</span></span></button>`).join('');
}
function browseButton(id, label) {
  return `<button class="nearby-all" type="button" data-go="${id}"><span>${escape(t(label))}</span>${icon('arrow_forward')}</button>`;
}
function renderHome() {
  const essentials = [
    ['checkin-steps','login',t(ui.checkin),'15:00'],
    ['checkout-steps','logout',t(ui.checkout),'11:00'],
    ['transport','map',sectionName('transport'),t(guestUI.addressAndEntrance)],
    ['wifi','wifi',sectionName('wifi'),network],
  ];
  const questions = [
    ['checkinTime','schedule',guestUI.checkinTime], ['checkin','login',guestUI.checkinHow],
    ['early','event_available',guestUI.early], ['checkout','logout',guestUI.checkoutTime],
    ['luggage','luggage',guide.luggage.title], ['supplies','countertops',guestUI.supplies]
  ];
  const mosaic = [['suite-3','suite'],['capsule-3','capsule'],['lounge-2','lounge']];
  $('#homeContent').innerHTML = `
    <section class="hotel-section stay-essentials" id="quickAccess">
      <div class="essentials-head"><h2 class="essentials-title">${t(ui.essentials)}</h2></div>
      <div class="essentials-grid">${essentials.map(([id,symbol,label,value]) => `<a href="#${id}" data-go="${id}" class="essential-item"><span class="essential-icon">${icon(symbol)}</span><span class="essential-copy"><small>${label}</small><strong>${value}</strong></span></a>`).join('')}</div>
      <a class="essential-notice" href="#parking" data-go="parking">${icon('stairs')}<span>${t(guestUI.stairsParking)}</span>${icon('chevron_right')}</a>
    </section>
    <section class="hotel-section">
      <div class="concierge-hub"><div class="concierge-intro"><div><p class="concierge-kicker">EXTAY CONCIERGE</p><h2 class="concierge-heading">${t(ui.ask)}</h2><p class="concierge-greeting">${t(ui.prompt)}</p></div>
      <img class="concierge-brand-logo" src="/assets/images/extay-logo-white.svg" alt="EXTAY"></div>
      <form class="concierge-ask" id="conciergeAskForm"><input name="question" aria-label="${t(ui.placeholder)}" placeholder="${t(ui.placeholder)}" autocomplete="off" maxlength="300"><button type="submit" aria-label="${t(ui.send)}">${icon('arrow_upward')}</button></form>
      <div class="home-questions-head"><h3>${t(guestUI.faq)}</h3><span>TOP 6</span></div>
      <div class="quick-access-grid">${questions.map(([id,symbol,label]) =>
        `<button type="button" class="quick-tile" data-question="${id}" aria-controls="chatPanel" aria-haspopup="dialog">${icon(symbol)}<b>${t(label)}</b></button>`).join('')}</div>
      </div>
    </section>
    <section class="hotel-section room-preview"><header><h2>${sectionName('gallery')}</h2>
      <a href="#gallery" data-go="gallery">${t(roomLabels.browse)}${icon('chevron_right')}</a></header>
      <div class="room-mosaic">${mosaic.map(([name,group]) => `<a href="#gallery-${group}" data-go="gallery-${group}">
        <img src="${img(name,true)}" alt="" loading="lazy"><span>${t(categories[group])}</span></a>`).join('')}</div>
    </section>
    <section class="hotel-section getting-section">
      <p class="getting-kicker">GETTING HERE</p><h2 class="getting-title">${t(ui.location)}</h2>
      <div class="getting-card"><h3>${t(brand)}</h3><p class="getting-address">${t(address)}</p><p class="getting-transit">${t(station)}</p><div class="getting-actions">${mapLinks('')}</div></div>
      <button class="airport-access-card" type="button" data-go="airport"><span class="airport-access-copy"><small>AIRPORT ACCESS</small><strong>${sectionName('airport')}</strong></span>${icon('arrow_forward')}</button>
      <div class="nearby-preview"><p class="nearby-kicker">NEARBY PICKS</p><h2 class="nearby-title">${sectionName('restaurants')}</h2><div class="nearby-list">${previewPlaces(restaurants)}</div>${browseButton('restaurants',ui.browseFood)}</div>
      <div class="nearby-preview tour-home-preview"><p class="nearby-kicker">NEARBY TOURS</p><h2 class="nearby-title">${sectionName('tours')}</h2><div class="nearby-list">${previewPlaces(tours)}</div>${browseButton('tours',ui.browseTours)}</div>
    </section>
    <section class="hotel-section" id="stayGuide"><h2 class="stay-guide-title">${t(ui.often)}</h2>
      <div class="stay-info-links">${['appliances','laundry','rules','guidebook'].map(id => nav(id)).join('')}</div>
      <div class="guest-actions">
        <article class="guest-action" aria-labelledby="inquiryTitle">
          <h3>${icon('support_agent')}<span id="inquiryTitle">${t(ui.inquiry)}</span></h3>
          <p>${t(ui.contact)}</p>
          <button type="button" data-open-chat aria-haspopup="dialog" aria-controls="chatPanel">${t(ui.facility)}${icon('chevron_right')}</button>
        </article>
        <article class="guest-action" id="booking" aria-labelledby="reserveTitle">
          <h3 tabindex="-1">${icon('event_available')}<span id="reserveTitle">${t(ui.reservationTitle)}</span></h3>
          <p>${t(guestUI.bookingHelp)}</p>
          <a href="#booking" data-booking aria-haspopup="dialog" aria-controls="bookingPanel">${t(guestUI.book)}${icon('chevron_right')}</a>
        </article>
      </div>
      <footer class="hotel-footer"><strong>EXTAY MANSION CHUNGMURO</strong><span>SEOUL, KOREA</span>${siteInfo()}</footer>
    </section>`;
}

function renderNavigation() {
  $('#menuNav').innerHTML = menuOrder.map(menuLink).join('');
  $('#menuBookingLabel').textContent = t(ui.book);
  $('#quickNav').setAttribute('aria-label',t(guestUI.quickNav));
  const links = quickRoutes.map((id, index) => `
    <a href="#${id}" data-go="${id}">${icon(quickIcons[index])}<span>${t(guestUI[quickLabels[index]])}</span></a>`).join('');
  $('#quickNav').innerHTML = `${links}<a href="#booking" data-booking aria-haspopup="dialog" aria-controls="bookingPanel">
    ${icon('event_available')}<span>${t(guestUI.book)}</span></a>`;
  $('#bookingTitle').textContent = t(ui.book);
  $('#closeBooking').setAttribute('aria-label',t(ui.close));
  $('#bookingOptions').innerHTML = `<p>${t(guestUI.bookingHelp)}</p><p class="booking-room-note">${t(ui.capsuleNote)}</p>
    <nav class="ota-link-list" aria-label="${t(ui.book)}">${bookingLinks()}</nav><p class="booking-contact">${t(ui.contact)}</p>`;
}

function selectGallery(category) {
  galleryFilter = Number(category);
  all('#roomGallery [data-category]').forEach((button,i) => button.setAttribute('aria-pressed', i === galleryFilter));
  all('#roomGallery .room-album').forEach((album,i) => {
    album.hidden = galleryFilter !== 0 && galleryFilter !== i + 1;
  });
}

function renderGallery(group, filter) {
  $('#galleryTitle').textContent = group === 'all' ? t(roomLabels.allPhotos) : group ? t(categories[group]) : sectionName('gallery');
  $('#roomGallery').innerHTML = galleryContent(group,t,icon,img);
  connectStrip($('#roomGallery'));
  selectGallery(filter);
}

const placeData = {restaurants,tours};
for (const [id,places] of Object.entries(placeData)) {
  for (const place of places) routeAnchors[place.id] = id;
}
for (const group of ['all',...Object.keys(photoGroups)]) routeAnchors['gallery-' + group] = 'gallery';
function renderPlaceCards(id) {
  const {category,query} = placeState[id];
  const needle = query.trim().toLocaleLowerCase(language);
  const matches = placeData[id].filter(place => (category === 'all' || place.category === category || category === 'host' && place.host)
    && [...place.name,place.address,t(place.text),t(placeCategories[place.category])].join(' ').toLocaleLowerCase(language).includes(needle));
  const getHref = (base, query) => base + encodeURIComponent(query);
  const mapQuery = place => `${place.name[0]} ${place.address}`;
  $('#'+id+'Count').textContent = matches.length + ' / ' + placeData[id].length + (id === 'tours' ? ' SIGHTS' : ' FOOD & CAFÉS');
  $(`#${id}Cards`).innerHTML = matches.map(place => `<article id="${place.id}" class="restaurant-card${place.host ? ' is-host' : ''}">
    <button type="button" class="restaurant-photo" data-photo="local/${place.id}" data-caption="${escape(t(place.name))}" aria-label="${escape(t(place.name))} · ${escape(t(ui.photo))}">${placePhoto(place,true)}</button>
    <div class="restaurant-body">
    <div class="restaurant-top"><h3 tabindex="-1" class="restaurant-name">${t(place.name)}</h3><span class="restaurant-badge">${t(place.host ? ui.host : placeCategories[place.category])}</span></div>
    <p class="restaurant-note">${t(place.text)}</p><p class="place-address" lang="ko">${place.address}</p>
    <div class="restaurant-actions">${link('Naver',place.naver || getHref('https://map.naver.com/p/search/',mapQuery(place)), 'location_on','primary')}${link('Google',getHref('https://www.google.com/maps/search/?api=1&query=',mapQuery(place)),'map')}${place.official ? link(t(ui.official),place.official) : ''}</div>
  </div></article>`).join('') || `<p class="empty-result">${t(ui.empty)}</p>`;
}
function tourCourses() {
  const places = new Map(tours.map(place => [place.id,place]));
  const cards = courses.map(course => {
    const stops = course.stops.map(id => places.get(id));
    const mapQuery = stop => `${stop.name[0]} ${stop.address}`;
    const route = new URLSearchParams({api:'1', origin:address[0], destination:mapQuery(stops.at(-1)),
      waypoints:stops.slice(0,-1).map(mapQuery).join('|'), travelmode:'walking'});
    return `<details class="tour-course"><summary>${placePhoto(stops.at(-1))}<span>${t(course.title)}</span>${icon('expand_more')}</summary>
      <div class="tour-course-body"><p>${t(course.note)}</p><ol>${stops.map(stop => `<li>
        ${link(t(stop.name),stop.official,'open_in_new')}</li>`).join('')}</ol>
        ${link(t(guestUI.mapRoute),'https://www.google.com/maps/dir/?'+route,'directions_walk','hotel-btn')}</div>
      </details>`;
  }).join('');
  return `<section class="tour-courses"><a class="jump-sights" href="#sights" data-go="sights">${t(topics.spots)} ↓</a><h3>${t(guestUI.toursHeading)}</h3><div class="course-grid">${cards}</div></section>`;
}

function placeScreen(id) {
  const filters = ['all','host',...new Set(placeData[id].map(place => place.category))];
  const nearbyNav = `<nav class="guide-switch nearby-switch" aria-label="${t(guestUI.nearby)}">
    ${['restaurants','tours'].map(route => `<a href="#${route}" data-go="${route}"${route === id ? ' aria-current="page"' : ''}>${sectionName(route)}</a>`).join('')}
    </nav>`;
  return `<div class="restaurants-content">${nearbyNav}${id === 'tours' ? tourCourses() : ''}<div class="restaurant-tools"${id === 'tours' ? ' id="sights" tabindex="-1"' : ''}>
    <label class="restaurant-search">${icon('search')}<input type="search" data-place-search="${id}" placeholder="${t(ui.search)}" aria-label="${t(ui.search)}" value="${escape(placeState[id].query)}"></label>
    <div class="gallery-category-tabs">${filters.map(category => `<button class="gallery-category${placeState[id].category === category ? ' active' : ''}" type="button" data-place-page="${id}" data-place-filter="${category}" aria-pressed="${placeState[id].category === category}">${t(ui[category] || placeCategories[category])}</button>`).join('')}</div>
    <p class="place-count" id="${id}Count" aria-live="polite"></p>
  </div><div class="restaurant-list" id="${id}Cards" aria-live="polite"></div></div>`;
}

function facilityNav(selected) {
  return `<nav class="guide-switch" aria-label="${sectionName('facilities')}">
    ${[['facilities',t(ui.roomKitchen)],['trash',sectionName('trash')],['laundry',sectionName('laundry')]].map(([id,label]) =>
      `<a href="#${id}" data-go="${id}"${selected === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
  </nav>`;
}

function checkinOverview() {
  return `<nav class="checkin-overview" aria-label="${sectionName('checkin')}">
    <a href="#checkin-steps" data-go="checkin-steps"><span>${t(ui.checkin)}</span><strong>15:00</strong></a>
    <a href="#checkout-steps" data-go="checkout-steps"><span>${t(ui.checkout)}</span><strong>11:00</strong></a>
    <a href="#luggage" data-go="luggage"><span>${t(guide.luggage.title)}</span>${icon('luggage')}</a>
  </nav>`;
}

function updateSectionNav() {
  if (screen === 'transport') {
    const nav = $('.arrival-switch');
    const links = all('a',nav);
    const stack = nav.nextElementSibling;
    const height = nav.offsetHeight + 'px';
    if (stack.style.getPropertyValue('--arrival-tabs') !== height) stack.style.setProperty('--arrival-tabs',height);
    const threshold = nav.getBoundingClientRect().bottom + 12;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const selected = atEnd ? links.at(-1) : links.findLast(a =>
      document.getElementById(a.dataset.go).getBoundingClientRect().top <= threshold) || links[0];
    const previous = $('[aria-current]',nav);
    if (previous !== selected) {
      previous?.removeAttribute('aria-current');
      selected.setAttribute('aria-current','location');
    }
  }
  if (screen !== 'checkin') return;
  const overview = $('.checkin-overview');
  const edge = overview.getBoundingClientRect().bottom + 12;
  const current = all('.checkin-stack > article[id]:not(#keycard)').findLast(card => card.getBoundingClientRect().top <= edge);
  const active = current?.id || 'checkin-steps';
  const previous = $('[aria-current]',overview);
  if (previous?.dataset.go === active) return;
  previous?.removeAttribute('aria-current');
  $(`[data-go="${active}"]`,overview)?.setAttribute('aria-current','location');
}

window.addEventListener('scroll',updateSectionNav,{passive:true});
window.addEventListener('resize',updateSectionNav);

function renderDetails() {
  // Keep airport, terminal-specific routes and expanded comparisons when switching languages.
  const selections = all('.airport-picker input:checked').map(input => [input.name,input.value]);
  const expanded = all('.trip-method[open]').map(item => item.dataset.method);
  const arrivalActions = `<div class="transport-actions">${mapLinks('hotel-btn')}</div>
    <div class="arrival-taxi"><p lang="ko">${address[0]}</p><button class="hotel-btn" type="button" data-copy="${escape(address[0])}">${t(ui.copyTaxi)}</button></div>
    <p class="arrival-stairs">${icon('directions_walk')}<span>${t(ui.arrivalStairs)}</span></p>`;
  const airportContext = {t,icon,link,escape,stepList,language};
  const contents = {
    gallery: '<div id="roomGallery"></div>',
    checkin: `<div class="checkin-stack">${checkinOverview()}
      ${staySteps(guide.checkin,checkinLabels,'login','checkin-steps',{1:['arrival-5',guestUI.kioskControls,'screen']})}
      ${staySteps(guide.checkout,checkoutLabels,'logout','checkout-steps',{2:['arrival-5',guestUI.returnPhoto,'return']})}
      ${card(guide.luggage,'luggage',figure('arrival-3',t(guestUI.luggagePhoto)),'luggage')}
      ${card(guide.keycard,'key','','keycard')}${nav('transport')}${nav('rules')}</div>`,
    airport: tripChoices(airportContext),
    'airport-arrival': tripScreen('arrival',airportContext),
    'airport-departure': tripScreen('departure',airportContext),
    transport: `${arrivalLinks()}<div class="transport-stack"><article class="transport-card transport-destination-card"><div class="destination-graphic"><div class="destination-pin">${icon('location_on')}<div><small>DESTINATION</small><b>${t(brand)}</b></div></div><div class="destination-grid"><div class="destination-chip">${icon('pin_drop')}<div><small>ADDRESS</small><b>${t(address)}</b></div></div><div class="destination-chip">${icon('subway')}<div><small>SUBWAY</small><b>${t(station)}</b></div></div></div>${arrivalActions}</div></article>
      ${stationWalk()}
      ${entranceGuide()}
      ${card(guide.parking,'local_parking','','parking')}${nav('airport')}</div>`,
    wifi: `${topicLinks('wifi',[['wifi',topics.connect],['wifi-help',topics.help]])}
      <div class="wifi-stack"><article class="wifi-card wifi-network-section" data-topic="wifi"><h3>Wi-Fi</h3><div class="wifi-network-graphic"><div class="wifi-network-card">${icon('router')}<div><span>Network ID</span><strong>${network}</strong></div><button class="mini-btn" type="button" data-copy="${network}">${t(ui.copy)}</button></div>
      <div class="wifi-network-card featured">${icon('vpn_key')}<div><span>${t(ui.password)}</span><strong class="wifi-password-hint">${t(ui.wifiPasswordHelp)}</strong></div></div></div></article><div data-topic="wifi-help">${card(guide.wifiHelp,'wifi')}</div></div>`,
    appliances: `<div id="appliancePanel"></div><div class="ap-print">
      <h2>${sectionName('appliances')}</h2>${Object.values(devices).map(device =>
        `<section><h3>${t(device.title)}</h3>${stepList(device)}${device.note ? `<p>${t(device.note)}</p>` : ''}</section>`).join('')}</div>`,
    facilities: `${facilityNav('facilities')}<div class="device-card-stack">${card(guide.kitchen,'countertops',figure('kitchen-1',t(categories.kitchen)))}${nav('appliances')}${nav('rules')}</div>`,
    laundry: laundryPage(),
    trash: laundryPage(true),
    rules: rulesPage(),
    restaurants: placeScreen('restaurants'),
    tours: placeScreen('tours'),
    guidebook: `<div class="guidebook-index">${guideOrder.map(menuLink).join('')}<button class="btn primary" type="button" id="printGuide">${icon('print')}${t(ui.print)}</button></div>`,
  };
  const headingTitles = {checkin:['체크인 · 체크아웃','Arrival & departure','チェックイン・アウト','入住与退房','入住與退房']};
  const headers = {gallery:'gallery-head',checkin:'checkin-hero',transport:'transport-hero',airport:'transport-hero','airport-arrival':'trip-header','airport-departure':'trip-header',facilities:'guide-detail-hero facilities-hero',restaurants:'restaurants-hero',tours:'restaurants-hero tours-hero',wifi:'wifi-hero',laundry:'guide-detail-hero laundry-hero',trash:'guide-detail-hero trash-hero',rules:'guide-detail-hero rules-hero',guidebook:'guidebook-hero'};
  const screenClasses = {gallery:'gallery-screen',transport:'transport-screen',airport:'transport-screen','airport-arrival':'transport-screen','airport-departure':'transport-screen',facilities:'guide-detail-screen',restaurants:'restaurants-screen',tours:'restaurants-screen tours-screen',wifi:'wifi-screen',appliances:'appliance-guide',laundry:'guide-detail-screen',trash:'guide-detail-screen',rules:'guide-detail-screen rules-screen',guidebook:'guidebook-screen'};
  $('#detailScreens').innerHTML = Object.entries(contents).map(([id,content]) => `<section class="screen ${screenClasses[id] || ''}" data-screen="${id}" aria-labelledby="${id}Title" hidden>
    ${headers[id] ? `<article class="${headers[id]}"><p class="section-kicker">${sections[id][1]}</p><h2 class="page-title" id="${id}Title" tabindex="-1">${t(headingTitles[id] || sections[id][2])}</h2><p class="screen-summary">${t(id === 'airport' ? airportLabels.choose : sections[id][3])}</p></article>` : ''}${content}${detailFooter(id)}</section>`).join('');
  for (const [name,value] of selections) {
    const choice = $(`.airport-picker input[name="${name}"][value="${value}"]`);
    if (choice) choice.checked = true;
  }
  for (const key of expanded) {
    const method = $(`[data-method="${key}"]`);
    if (method) method.open = true;
  }
  renderPlaceCards('restaurants');
  renderPlaceCards('tours');
}

function renderHero() {
  $('#heroControls').setAttribute('aria-label', t(ui.photo));
  $('#heroControls').innerHTML = `<button class="hero-swipe-arrow hero-swipe-prev" id="heroSwipePrev" type="button" aria-label="${t(ui.prev)}">${icon('chevron_left')}</button>
    <button class="hero-swipe-arrow hero-swipe-next" id="heroSwipeNext" type="button" aria-label="${t(ui.next)}">${icon('chevron_right')}</button>
    <span class="hero-slide-bars">${all('.hero-photo').map((_,index) => `<button class="hero-slide-bar" type="button" data-hero-slide="${index}" aria-label="${t(ui.photo)} ${index+1}"></button>`).join('')}</span>`;
  setHero(heroSlide);
}
function setHero(index) {
  const photos = all('.hero-photo');
  heroSlide = (index + photos.length) % photos.length;
  photos.forEach((photo,i) => photo.classList.toggle('is-active', i === heroSlide));
  all('.hero-slide-bar').forEach((button,i) => {
    button.classList.toggle('is-active', i === heroSlide);
    button.setAttribute('aria-current', i === heroSlide ? 'true' : 'false');
  });
}

function setActiveScreen(id, {moveFocus = false, scroll = true} = {}) {
  screen = Object.hasOwn(sections,id) ? id : 'home';
  document.title = screen === 'home' ? (language === 'ko' ? homeTitle : t(brand)) : sectionName(screen) + ' | ' + t(brand);
  all('.screen[data-screen]').forEach(element => {
    const active = screen === element.dataset.screen;
    element.hidden = !active;
    element.classList.toggle('active', active);
  });
  const selection = menuParent[screen] || screen;
  const quickSelection = ['restaurants','tours'].includes(screen) ? 'restaurants'
    : quickRoutes.includes(screen) ? screen : 'guidebook';
  for (const item of all('#quickNav [data-go]')) {
    if (item.dataset.go === quickSelection) item.setAttribute('aria-current','page');
    else item.removeAttribute('aria-current');
  }
  all('.menu-link').forEach(element => {
    const active = selection === element.dataset.go && getRoute() !== 'booking';
    element.classList.toggle('active', active);
    if (active) element.setAttribute('aria-current','page');
    else element.removeAttribute('aria-current');
  });
  for (const id of Object.keys(sections)) document.body.classList.toggle(`is-${id}`, id === screen);
  if (scroll) window.scrollTo({top:0, behavior:'instant'});
  selectTopic(getRoute());
  updateSectionNav();
  if (moveFocus && screen !== 'home') $(`#${screen}Title`).focus({preventScroll:true});
}
const hasRoute = id => Object.hasOwn(sections,id) || Object.hasOwn(routeAnchors,id);
const getRoute = () => {
  const raw = location.hash.slice(1);
  const aliases = {'airport/arrival':'airport-arrival','airport/departure':'airport-departure','airport-transfers':'airport',guide:'guidebook',nearby:'restaurants'};
  const hash = Object.hasOwn(aliases,raw) ? aliases[raw] : raw;
  return hasRoute(hash) ? hash : 'home';
};
const getScreen = () => routeAnchors[getRoute()] || getRoute();

function restoreRoute({moveFocus = false, saved = null} = {}) {
  const route = getRoute();
  const next = getScreen();
  const group = route.startsWith('gallery-') ? route.slice(8) : null;
  if (next === 'appliances') renderAppliances(route);
  if (next === 'gallery') {
    renderGallery(group,saved?.galleryFilter ?? 0);
  }
  if (Object.hasOwn(placeData,next)) {
    placeState[next] = saved?.filters || {category:'all',query:''};
    const input = $(`[data-place-search="${next}"]`);
    input.value = placeState[next].query;
    all(`[data-place-page="${next}"]`).forEach(button => {
      const active = button.dataset.placeFilter === placeState[next].category;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',active);
    });
    renderPlaceCards(next);
  }
  if (Number.isFinite(saved?.y)) {
    setActiveScreen(next,{scroll:false});
    window.scrollTo({top:saved.y,behavior:'instant'});
    return;
  }
  const anchor = Object.hasOwn(routeAnchors,route) ? document.getElementById(route) : null;
  setActiveScreen(getScreen(),{moveFocus:moveFocus && !anchor,scroll:!anchor});
  if (!anchor) return;
  anchor.scrollIntoView({block:'start',behavior:'instant'});
  updateSectionNav();
  if (moveFocus) $('[tabindex="-1"],[aria-pressed="true"]',anchor)?.focus({preventScroll:true});
}
function rememberPage() {
  history.replaceState({y:window.scrollY, galleryFilter, filters:placeState[screen]},'');
}
function navigate(id) {
  const hash = id === 'home' ? '' : `#${id}`;
  const url = location.pathname + location.search + hash;
  if (history.state?.overlay) history.replaceState(null,'',url);
  else if (hash !== location.hash) {
    rememberPage();
    history.pushState(null,'',url);
  }
  restoreRoute({moveFocus:true});
}

function render() {
  document.documentElement.lang = language;
  $('#homeLangText').textContent = codes[languages.indexOf(language)];
  all('[data-language]').forEach(button => button.setAttribute('aria-pressed',button.dataset.language === language));
  const labels = {menuTop:ui.menu,menuPanel:ui.menu,homeLangToggle:ui.language,closeMenu:ui.close,closeChat:ui.close,closeImageLightbox:ui.close,imageLightbox:ui.photo,lightboxPrev:ui.prev,lightboxNext:ui.next,openChatFab:ui.ask,chatInput:ui.placeholder,chatSend:ui.send};
  for (const [id, label] of Object.entries(labels)) $(`#${id}`).setAttribute('aria-label',t(label));
  $('#chatInput').placeholder = t(ui.placeholder);
  $('#chatSubtitle').textContent = t(ui.prompt);
  $('#chatLauncherCompact').textContent = t(ui.facility);
  $('#chatNote').textContent = t(ui.chatNote);
  const suggestions = {checkin:ui.checkin, entrance:guide.entrance.title, luggage:guide.luggage.title, wifi:sections.wifi[2]};
  $('#chatSuggestions').innerHTML = Object.entries(suggestions).map(([id,label]) => `<button type="button" class="suggestion" data-question="${id}">${t(label)}</button>`).join('');
  renderNavigation();
  renderHome();
  renderHero();
  renderDetails();
  setActiveScreen(screen,{scroll:false});
}

function selectLanguage(code) {
  if (!languages.includes(code)) return;
  language = code;
  try { localStorage.setItem('extay-chungmuro-language', language); } catch {}
  render();
  if (screen === 'gallery' || screen === 'appliances' || Object.hasOwn(routeAnchors,getRoute())) restoreRoute({saved:{galleryFilter}});
}

history.scrollRestoration = 'manual';
if (history.state?.overlay) history.replaceState(null,'');
render();
restoreRoute();
installInteractions({
  $, all, t, img, ui, guide, entrancePhoto:entranceSteps.gate, network, address, station, sectionName,
  guestUI, rememberPage, getScreen, hasRoute, restoreRoute, navigate, selectLanguage, setHero, getHero:() => heroSlide,
  selectGallery,
  filterPlaces(id,category) {
    placeState[id].category = category;
    all(`[data-place-page="${id}"]`).forEach(button => {
      const active = button.dataset.placeFilter === category;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',active);
    });
    renderPlaceCards(id);
  },
  searchPlaces(id,query) {
    placeState[id].query = query;
    renderPlaceCards(id);
  },
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
