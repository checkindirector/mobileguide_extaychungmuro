import {address, booking, brand, categories, codes, galleryIntro, languages, maps, network, photoGroups, rail, sections, station, ui} from './data.js';
import {entranceSteps, guide, travelLabels} from './guide.js';
import {placeCategories, restaurants, tours} from './local.js';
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
let gallery = 'all';
let heroSlide = 0;
const placeState = {restaurants:{category:'all', query:''}, tours:{category:'all', query:''}};
const routeAnchors = {booking:'home', entrance:'transport', luggage:'checkin', keycard:'checkin', 'checkin-steps':'checkin', 'checkout-steps':'checkin',
  'station-walk':'transport', parking:'transport', 'room-devices':'appliances', 'kitchen-devices':'appliances'};
const quickRoutes = ['home','gallery','guidebook','restaurants'];
const quickIcons = ['home','photo_library','menu_book','restaurant'];
const quickLabels = ['home','rooms','guide','nearby'];
const menuOrder = ['home','gallery','airport','transport','checkin','wifi','appliances','facilities','restaurants','tours'];
const menuParent = {'airport-arrival':'airport','airport-departure':'airport',laundry:'facilities',trash:'facilities',rules:'facilities'};

const icon = name => `<span class="mi" aria-hidden="true">${name}</span>`;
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
const detail = (entry, symbol, extra = '', facts = '') => `<details class="device guide-device"><summary>
  <span class="circle">${icon(symbol)}</span><div><h3>${escape(t(entry.title))}</h3>${facts}</div>${icon('expand_more')}</summary>
  <div class="device-body">${stepList(entry)}${extra}</div></details>`;

function arrivalLinks() {
  const links = [['station-walk',guestUI.walk],['entrance',guestUI.entrance],['parking',guide.parking.title]];
  return `<nav class="guide-switch" aria-label="${sectionName('transport')}">${links.map(([id,label]) =>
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

function roomComparison() {
  return `<div class="room-comparison"><table>
    <caption>${t(guestUI.roomComparison)}</caption>
    <thead><tr><td></td><th scope="col">${t(guestUI.privateRooms)}</th><th scope="col">${t(categories.capsule)}</th></tr></thead>
    <tbody><tr><th scope="row">${t(guestUI.bath)}</th><td>${t(guestUI.privateBath)}</td><td>${t(guestUI.sharedBath)}</td></tr>
      <tr><th scope="row">${t(guestUI.occupancy)}</th><td>${t(guestUI.bookingOccupancy)}</td><td>${t(guestUI.womenOnly)}</td></tr></tbody>
  </table></div>`;
}

function applianceGuide() {
  return `<nav class="guide-switch appliance-switch" aria-label="${sectionName('appliances')}">
      <a href="#room-devices" data-go="room-devices">${t(ui.roomAppliances)}</a>
      <a href="#kitchen-devices" data-go="kitchen-devices">${t(categories.kitchen)}</a>
    </nav>
    <div class="device-card-stack appliance-spaces">
      <section id="room-devices"><h3 tabindex="-1">${t(ui.roomAppliances)}</h3>${detail(guide.climate,'ac_unit')}</section>
      <section id="kitchen-devices"><h3 tabindex="-1">${t(categories.kitchen)}</h3>
        ${detail(guide.kitchen,'countertops',figure('kitchen-2',t(categories.kitchen)))}
        ${detail(guide.laundry,'local_laundry_service',figure('kitchen-1',t(guestUI.washerPhoto)))}
      </section>
    </div>`;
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

function previewPlaces(places, id) {
  const symbols = {food:'restaurant', cafe:'local_cafe', sights:'location_on', markets:'storefront', culture:'museum'};
  return places.slice(0, 2).map(place => `<button class="nearby-card" type="button" data-go="${id}">
    <span class="nearby-card-media place-mark">${icon(symbols[place.category])}</span>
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
  const mosaic = [['lounge-1','lounge'],['hall-1','hall'],['suite-3','suite']];
  $('#homeContent').innerHTML = `
    <section class="hotel-section stay-essentials" id="quickAccess">
      <div class="essentials-head"><h2 class="essentials-title">${t(ui.essentials)}</h2></div>
      <div class="essentials-grid">${essentials.map(([id,symbol,label,value]) => `<a href="#${id}" data-go="${id}" class="essential-item"><span class="essential-icon">${icon(symbol)}</span><span class="essential-copy"><small>${label}</small><strong>${value}</strong></span></a>`).join('')}</div>
      <a class="essential-notice" href="#parking" data-go="parking">${icon('stairs')}<span>${t(guestUI.stairsParking)}</span>${icon('chevron_right')}</a>
    </section>
    <section class="hotel-section">
      <div class="concierge-hub"><div class="concierge-intro"><div><p class="concierge-kicker">EXTAY CONCIERGE</p><h2 class="concierge-heading">${t(ui.ask)}</h2><p class="concierge-greeting">${t(ui.prompt)}</p></div>
      <img class="concierge-brand-logo" src="/assets/images/extay-logo-white.svg" alt="EXTAY"></div>
      <form class="concierge-ask" id="conciergeAskForm"><input name="question" aria-label="${t(ui.placeholder)}" placeholder="${t(ui.placeholder)}" autocomplete="off" maxlength="300"><button type="submit" aria-label="${t(ui.send)}">${icon('arrow_upward')}</button></form></div>
    </section>
    <section class="previous-gallery-preview"><div class="previous-gallery-heading"><div class="previous-gallery-title-copy"><h2 lang="en">Stay in<br>Chungmuro.</h2><p class="previous-gallery-kicker">ROOM PHOTOS</p><p class="previous-gallery-subtitle">${sectionName('gallery')}</p></div>
      <button type="button" data-go="gallery">${t(ui.viewAll)}</button></div>
      <div class="previous-gallery-mosaic">${mosaic.map(([name,group]) => `<button type="button" data-go="gallery"><img src="${img(name,true)}" alt="${t(categories[group])}" loading="lazy"></button>`).join('')}</div>
    </section>
    <section class="hotel-section getting-section">
      <p class="getting-kicker">GETTING HERE</p><h2 class="getting-title">${t(ui.location)}</h2>
      <div class="getting-card"><h3>${t(brand)}</h3><p class="getting-address">${t(address)}</p><p class="getting-transit">${t(station)}</p><div class="getting-actions">${mapLinks('')}</div></div>
      <button class="airport-access-card" type="button" data-go="airport"><span class="airport-access-copy"><small>AIRPORT ACCESS</small><strong>${sectionName('airport')}</strong></span>${icon('arrow_forward')}</button>
      <div class="nearby-preview"><p class="nearby-kicker">NEARBY PICKS</p><h2 class="nearby-title">${t(ui.nearby)}</h2><div class="nearby-list">${previewPlaces(restaurants,'restaurants')}</div>${browseButton('restaurants',ui.browseFood)}</div>
      <div class="nearby-preview tour-home-preview"><p class="nearby-kicker">NEARBY TOURS</p><h2 class="nearby-title">${sectionName('tours')}</h2><div class="nearby-list">${previewPlaces(tours,'tours')}</div>${browseButton('tours',ui.browseTours)}</div>
    </section>
    <section class="hotel-section" id="stayGuide"><h2 class="stay-guide-title">${t(ui.often)}</h2>
      <div class="stay-info-links">${['appliances','facilities','rules','guidebook'].map(id => nav(id)).join('')}
        <article class="home-support-card" id="booking"><div class="home-support-intro"><span class="home-support-icon">${icon('support_agent')}</span><div><small>NEED HELP?</small><h3>${t(ui.help)}</h3></div></div>
          <div class="home-support-details"><p class="home-help-copy">${t(ui.contact)}</p><div class="home-support-booking"><h3 class="ota-booking-hint" tabindex="-1">${t(ui.book)}</h3><p class="booking-room-note">${t(ui.capsuleNote)}</p><nav class="ota-link-list platform-contact-logos" aria-label="${t(ui.book)}">${bookingLinks()}</nav></div></div>
        </article>
      </div><footer class="hotel-footer"><strong>EXTAY MANSION CHUNGMURO</strong><span>SEOUL, KOREA</span></footer>
    </section>`;
}

function renderNavigation() {
  $('#menuNav').innerHTML = menuOrder.map(id => {
    const [symbol,,title,description] = sections[id];
    return `<a class="menu-link" href="#${id}" data-go="${id}"><span class="menu-icon">${icon(symbol)}</span>
    <span class="menu-copy"><strong>${t(title)}</strong><small>${t(description)}</small></span><span class="menu-chevron">${icon('chevron_right')}</span></a>`;
  }).join('');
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

function renderGallery() {
  const groups = gallery === 'all' ? Object.keys(photoGroups) : [gallery];
  $('#galleryCategoryTabs').innerHTML = Object.entries({all:ui.all,...categories}).map(([id,label]) =>
    `<button class="gallery-category${id === gallery ? ' active' : ''}" type="button" data-category="${id}" aria-pressed="${id === gallery}">${t(label)}</button>`).join('');
  $('#galleryMagazine').innerHTML = groups.flatMap(group => photoGroups[group].map(name =>
    `<button class="gallery-magazine-card" type="button" data-gallery-photo="${name}" data-caption="${t(categories[group])}" aria-label="${t(categories[group])} · ${t(ui.photo)}"><img src="${img(name,true)}" alt="${t(categories[group])}" loading="lazy" decoding="async"></button>`)).join('');
}

const placeData = {restaurants,tours};
function renderPlaceCards(id) {
  const {category,query} = placeState[id];
  const needle = query.trim().toLocaleLowerCase(language);
  const matches = placeData[id].filter(place => (category === 'all' || place.category === category || category === 'host' && place.host)
    && [...place.name,place.address,t(place.text),t(placeCategories[place.category])].join(' ').toLocaleLowerCase(language).includes(needle));
  const getHref = (base, query) => base + encodeURIComponent(query);
  const mapQuery = place => `${place.name[0]} ${place.address}`;
  $(`#${id}Cards`).innerHTML = matches.map(place => `<article class="restaurant-card${place.host ? ' is-host' : ''}"><div class="restaurant-body">
    <div class="restaurant-top"><h3 class="restaurant-name">${t(place.name)}</h3><span class="restaurant-badge">${t(place.host ? ui.host : placeCategories[place.category])}</span></div>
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
    return `<details class="tour-course"><summary>${t(course.title)}${icon('expand_more')}</summary>
      <div class="tour-course-body"><p>${t(course.note)}</p><ol>${stops.map(stop => `<li>
        ${link(t(stop.name),stop.official,'open_in_new')}</li>`).join('')}</ol>
        ${link(t(guestUI.mapRoute),'https://www.google.com/maps/dir/?'+route,'directions_walk','hotel-btn')}</div>
      </details>`;
  }).join('');
  return `<section class="tour-courses"><h3>${t(guestUI.toursHeading)}</h3>${cards}</section>`;
}

function placeScreen(id) {
  const filters = ['all','host',...new Set(placeData[id].map(place => place.category))];
  const nearbyNav = `<nav class="guide-switch nearby-switch" aria-label="${t(guestUI.nearby)}">
    ${['restaurants','tours'].map(route => `<a href="#${route}" data-go="${route}"${route === id ? ' aria-current="page"' : ''}>${sectionName(route)}</a>`).join('')}
    </nav>`;
  return `<div class="restaurants-content">${nearbyNav}${id === 'tours' ? tourCourses() : ''}<div class="restaurant-tools">
    <label class="restaurant-search">${icon('search')}<input type="search" data-place-search="${id}" placeholder="${t(ui.search)}" aria-label="${t(ui.search)}" value="${escape(placeState[id].query)}"></label>
    <div class="gallery-category-tabs">${filters.map(category => `<button class="gallery-category${placeState[id].category === category ? ' active' : ''}" type="button" data-place-page="${id}" data-place-filter="${category}" aria-pressed="${placeState[id].category === category}">${t(ui[category] || placeCategories[category])}</button>`).join('')}</div>
  </div><div class="restaurant-list" id="${id}Cards" aria-live="polite"></div></div>`;
}

function tripChoices() {
  const choices = ['airport-arrival','airport-departure'].map(id => {
    const [symbol,,,description] = sections[id];
    return `<a class="trip-choice" href="#${id}" data-go="${id}"><span class="trip-choice-icon">${icon(symbol)}</span>
      <span><strong>${sectionName(id)}</strong><small>${t(description)}</small></span>${icon('chevron_right')}</a>`;
  }).join('');
  return `<nav class="trip-choices" aria-label="${t(travelLabels.direction)}">${choices}</nav>`;
}

function tripScreen(direction) {
  const arriving = direction === 'arrival';
  const taxi = arriving ? guide.airportTaxiIn : guide.airportTaxiOut;
  const operator = 'https://www.airportlimousine.co.kr/sub/sub01.php?cat_no=';
  const busLinks = [[6015,arriving ? 47 : 46],[6001,arriving ? 4 : 3]].map(([route,page]) =>
    link(`${route} ${t(travelLabels.busInfo)}`,operator + page,'schedule','hotel-btn')).join('');
  const fare = amount => new Intl.NumberFormat(language,{style:'currency',currency:'KRW',maximumFractionDigits:0}).format(amount);
  const facts = (...items) => `<span class="trip-facts">${items.map(item => `<span>${escape(item)}</span>`).join('')}</span>`;
  const busStop = arriving ? '6015 T1 5B-2 / T2 28 · 6001 T1 5B-4 / T2 29' : '02679 · '+t(guestUI.walkBus);
  const bus = detail(arriving ? guide.airportBusIn : guide.airportBusOut,'airport_shuttle',`<div class="transport-actions">${busLinks}</div>`,
    facts(t(guestUI.fare)+' '+fare(17000),busStop));
  const railFacts = code => {
    const fares = code === 'gmp' ? fare(1750) : `T1 ${fare(4750)} · T2 ${fare(5350)}`;
    return facts(t(guestUI.trainOnly)+' '+fares,t(guestUI.subwayTransfer));
  };
  const railroad = code => {
    const arrivalSchedules = {icn:[['T1',rail.terminal1],['T2',rail.terminal2]], gmp:[['GMP',rail.gimpo]]};
    const schedules = arriving ? arrivalSchedules[code] : [['Seoul Station','https://www.airportrailroad.com/train/normal/info/010']];
    const controls = schedules.map(([stationCode,url]) => link(`${stationCode} ${t(travelLabels.allStop)}`,url,'schedule','hotel-btn')).join('');
    const express = code === 'icn' ? link(t(travelLabels.express),rail.express,'schedule','hotel-btn') : '';
    const map = link(t(travelLabels.railInfo),'https://www.airportrailroad.com/train/normal/introduce','map','hotel-btn');
    const faresLink = link(t(guestUI.faresOfficial),'https://www.airportrailroad.com/train/normal/fare','payments','hotel-btn');
    return `<div class="transport-actions">${controls}${express}${map}${faresLink}</div>`;
  };
  const fromCity = arriving ? '' : `<div class="transport-actions">${mapLinks('hotel-btn')}</div>`;
  const options = [
    ['icn','incheon',arriving ? guide.incheon : guide.toIncheon],
    ['gmp','gimpo',arriving ? guide.gimpo : guide.toGimpo]
  ];
  return `<div class="transport-stack trip-options">
    <fieldset class="airport-picker"><legend>${t(travelLabels.chooseAirport)}</legend>
      ${options.map(([code,label],index) => `<label><input type="radio" name="airport-${direction}" value="${code}"${index === 0 ? ' checked' : ''}><span>${t(travelLabels[label])} <small lang="en">${code.toUpperCase()}</small></span></label>`).join('')}
    </fieldset>
    ${options.map(([code,,entry]) => `<div class="trip-methods" data-airport-option="${code}">${code === 'icn' ? bus : ''}${detail({...entry,title:travelLabels.train},'train',railroad(code),railFacts(code))}</div>`).join('')}
    ${detail(taxi,'local_taxi',arriving ? `<div class="arrival-taxi"><p lang="ko">${address[0]}</p><button class="hotel-btn" type="button" data-copy="${escape(address[0])}">${t(ui.copyTaxi)}</button></div>` : fromCity,
      facts(t(guestUI.taxiMeter),t(arriving ? guestUI.taxiAirport : guestUI.taxiStay)))}
    <a class="stay-info-link" href="#airport" data-go="airport">${icon('arrow_back')}<span>${t(travelLabels.airportBack)}</span></a>
  </div>`;
}

function facilityNav(selected) {
  return `<nav class="guide-switch" aria-label="${sectionName('facilities')}">
    ${[['facilities',t(ui.roomKitchen)],['trash',sectionName('trash')],['laundry',sectionName('laundry')]].map(([id,label]) =>
      `<a href="#${id}" data-go="${id}"${selected === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
  </nav>`;
}

function checkinOverview() {
  return `<div class="checkin-overview guide-card">
    <a href="#checkin-steps" data-go="checkin-steps"><span>${t(ui.checkin)}</span><strong>15:00</strong></a>
    <a href="#checkout-steps" data-go="checkout-steps"><span>${t(ui.checkout)}</span><strong>11:00</strong></a>
    <a href="#luggage" data-go="luggage">${icon('luggage')}<strong>${t(guide.luggage.title)}</strong></a>
  </div>`;
}

function renderDetails() {
  const arrivalActions = `<div class="transport-actions">${mapLinks('hotel-btn')}</div>
    <div class="arrival-taxi"><p lang="ko">${address[0]}</p><button class="hotel-btn" type="button" data-copy="${escape(address[0])}">${t(ui.copyTaxi)}</button></div>
    <p class="arrival-stairs">${icon('directions_walk')}<span>${t(ui.arrivalStairs)}</span></p>`;
  const contents = {
    gallery: `${roomComparison()}<div class="gallery-utilities"><details class="gallery-intro"><summary>${t(ui.aboutStay)} ${icon('expand_more')}</summary><p>${t(galleryIntro)}</p></details>
      <button class="gallery-chat" type="button" data-open-chat aria-controls="chatPanel" aria-haspopup="dialog">${icon('support_agent')} ${t(ui.concierge)}</button></div>
      <div class="gallery-category-tabs" id="galleryCategoryTabs" aria-label="${sectionName('gallery')}"></div><div class="gallery-magazine" id="galleryMagazine"></div>`,
    checkin: `<div class="checkin-stack">${checkinOverview()}
      ${staySteps(guide.checkin,checkinLabels,'login','checkin-steps',{1:['arrival-5',guestUI.kioskControls,'screen']})}
      ${card(guide.luggage,'luggage',figure('arrival-3',t(guestUI.luggagePhoto)),'luggage')}
      ${staySteps(guide.checkout,checkoutLabels,'logout','checkout-steps',{2:['arrival-5',guestUI.returnPhoto,'return']})}
      ${card(guide.keycard,'key','','keycard')}${nav('transport')}${nav('rules')}</div>`,
    airport: tripChoices(),
    'airport-arrival': tripScreen('arrival'),
    'airport-departure': tripScreen('departure'),
    transport: `${arrivalLinks()}<div class="transport-stack"><article class="transport-card transport-destination-card"><div class="destination-graphic"><div class="destination-pin">${icon('location_on')}<div><small>DESTINATION</small><b>${t(brand)}</b></div></div><div class="destination-grid"><div class="destination-chip">${icon('pin_drop')}<div><small>ADDRESS</small><b>${t(address)}</b></div></div><div class="destination-chip">${icon('subway')}<div><small>SUBWAY</small><b>${t(station)}</b></div></div></div>${arrivalActions}</div></article>
      ${stationWalk()}
      ${entranceGuide()}
      ${card(guide.parking,'local_parking','','parking')}${nav('airport')}</div>`,
    wifi: `<div class="wifi-stack"><article class="wifi-card wifi-network-section"><h3>Wi-Fi</h3><div class="wifi-network-graphic"><div class="wifi-network-card">${icon('router')}<div><span>Network ID</span><strong>${network}</strong></div><button class="mini-btn" type="button" data-copy="${network}">${t(ui.copy)}</button></div>
      <div class="wifi-network-card featured">${icon('vpn_key')}<div><span>${t(ui.password)}</span><strong class="wifi-password-hint">${t(ui.wifiPasswordHelp)}</strong></div></div></div></article>${card(guide.wifiHelp,'wifi')}</div>`,
    appliances: applianceGuide(),
    facilities: `${facilityNav('facilities')}<div class="device-card-stack">${card(guide.kitchen,'countertops',figure('kitchen-1',t(categories.kitchen)))}${nav('appliances')}${nav('rules')}</div>`,
    laundry: `${facilityNav('laundry')}<div class="device-card-stack">${card(guide.laundry,'local_laundry_service',figure('kitchen-1',t(categories.kitchen)))}</div>`,
    trash: `${facilityNav('trash')}<div class="device-card-stack">${card(guide.trash,'delete_sweep',figure('kitchen-3',t(categories.kitchen)))}</div>`,
    rules: `<div class="checkin-stack">${card(guide.rules,'rule')}${card(guide.kitchen,'countertops')}</div>`,
    restaurants: placeScreen('restaurants'),
    tours: placeScreen('tours'),
    guidebook: `<div class="guidebook-index">${['checkin','airport','transport','wifi','appliances','facilities','rules'].map(id => nav(id)).join('')}<button class="btn primary" type="button" id="printGuide">${icon('print')}${t(ui.print)}</button></div>`,
  };
  const headers = {gallery:'gallery-head',checkin:'checkin-hero',transport:'transport-hero',airport:'transport-hero','airport-arrival':'transport-hero','airport-departure':'transport-hero',facilities:'guide-detail-hero facilities-hero',restaurants:'restaurants-hero',tours:'restaurants-hero tours-hero',wifi:'wifi-hero',appliances:'guide-detail-hero appliances-hero',laundry:'guide-detail-hero laundry-hero',trash:'guide-detail-hero trash-hero',rules:'guide-detail-hero rules-hero',guidebook:'guidebook-hero'};
  const screenClasses = {gallery:'gallery-screen',transport:'transport-screen',airport:'transport-screen','airport-arrival':'transport-screen','airport-departure':'transport-screen',facilities:'guide-detail-screen',restaurants:'restaurants-screen',tours:'restaurants-screen tours-screen',wifi:'wifi-screen',appliances:'guide-detail-screen',laundry:'guide-detail-screen',trash:'guide-detail-screen',rules:'guide-detail-screen rules-screen',guidebook:'guidebook-screen'};
  $('#detailScreens').innerHTML = Object.entries(contents).map(([id,content]) => `<section class="screen ${screenClasses[id] || ''}" data-screen="${id}" aria-labelledby="${id}Title" hidden>
    <article class="${headers[id]}"><p class="section-kicker">${sections[id][1]}</p><h2 class="page-title" id="${id}Title" tabindex="-1">${sectionName(id)}</h2><p class="screen-summary">${t(sections[id][3])}</p></article>${content}</section>`).join('');
  renderGallery();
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
  if (moveFocus && screen !== 'home') $(`#${screen}Title`).focus({preventScroll:true});
}
const hasRoute = id => Object.hasOwn(sections,id) || Object.hasOwn(routeAnchors,id);
const getRoute = () => {
  const hash = location.hash.slice(1);
  return hasRoute(hash) ? hash : 'home';
};
const getScreen = () => routeAnchors[getRoute()] || getRoute();

function restoreRoute({moveFocus = false} = {}) {
  const route = getRoute();
  const anchor = Object.hasOwn(routeAnchors,route) ? document.getElementById(route) : null;
  setActiveScreen(getScreen(),{moveFocus:moveFocus && !anchor,scroll:!anchor});
  if (!anchor) return;
  anchor.scrollIntoView({block:'start',behavior:'instant'});
  if (moveFocus) $('[tabindex="-1"]',anchor)?.focus({preventScroll:true});
}
function navigate(id) {
  const hash = id === 'home' ? '' : `#${id}`;
  if (hash !== location.hash) history.pushState(null,'',location.pathname + location.search + hash);
  restoreRoute({moveFocus:true});
}

function render() {
  document.documentElement.lang = language;
  $('#homeLangText').textContent = codes[languages.indexOf(language)];
  $('#heroBooking').textContent = t(ui.book);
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
  if (Object.hasOwn(routeAnchors,getRoute())) restoreRoute();
}

history.scrollRestoration = 'manual';
render();
restoreRoute();
installInteractions({
  $, all, t, img, ui, guide, entrancePhoto:entranceSteps.gate, network, address, station, sectionName,
  getScreen, hasRoute, restoreRoute, navigate, selectLanguage, setHero, getHero:() => heroSlide,
  selectGallery(category) {
    gallery = category;
    renderGallery();
    all('[data-category]').find(button => button.dataset.category === category)?.focus();
  },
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
