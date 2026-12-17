import {property,tours as destinations,locales} from '../assets/branch.js';
import {airportLabels} from '../assets/airport.js';
import {operatingNotes} from '../assets/operating-notes.js';
import {applianceLabels, devices} from '../assets/appliances.js';
import assert from 'node:assert/strict';
import {access, cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {roomLabels, rooms} from '../assets/rooms.js';
import {booking, categories, languages, photoGroups, sections, ui} from '../assets/data.js';
import {entranceSteps, guide, travelLabels} from '../assets/guide.js';
import {placeCategories, restaurants, tours} from '../assets/local.js';
import {guestUI, stayFaqContent, checkinLabels, checkoutLabels, courses} from '../assets/guest-extras.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = resolve(root,'dist');
const files = ['assets/images','assets/manuals','assets/font','assets/icons','assets/favicon.svg','assets/app.js','assets/local-events.js','assets/manual-graphics.js','assets/guest-answers.js','assets/guest-topics.js','assets/tour-app.js','assets/styles.css','manifest.webmanifest','sw.js','robots.txt','sitemap.xml'];
const verifyLocales = list => {
  assert.equal(list.length,languages.length);
  assert(list.every(value => typeof value === 'string' && value.trim()));
};
for (const [name, href, logo] of booking) {
  assert(href.startsWith('https://') && logo, 'Missing booking link or logo for ' + name);
  await access(resolve(root, 'assets/images/platforms',logo));
}
for (const value of [...Object.values(ui), ...Object.values(roomLabels), ...Object.values(applianceLabels), ...Object.values(guestUI), ...checkinLabels, ...checkoutLabels]) verifyLocales(value);
for (const [id, device] of Object.entries(devices)) {
  operatingNotes[id].forEach(verifyLocales);
  for (const locale of locales) await access(resolve(root,`assets/manuals/${locale}/${id}.pdf`));
  verifyLocales(device.title);
  if (device.quick) verifyLocales(device.quick);
  if (device.note) verifyLocales(device.note);
  device.steps.forEach(verifyLocales);
  for (const [name,caption] of device.photos) {
    verifyLocales(caption);
    await access(resolve(root,`assets/images/${name}.webp`));
  }
}
for (const [id,room] of Object.entries(rooms)) {
  verifyLocales(room.description);
  assert(photoGroups[id] && roomLabels[room.bed] && room.capacity > 0);
}
for (const course of courses) {
  verifyLocales(course.title);
  verifyLocales(course.note);
  for (const stop of course.stops) assert(tours.some(tour => tour.id === stop));
}
for (const [, ,title,subtitle] of Object.values(sections)) {
  verifyLocales(title);
  verifyLocales(subtitle);
}
for (const [name, items] of Object.entries(photoGroups)) {
  verifyLocales(categories[name]);
  await Promise.all(items.flatMap(photo => ['', '-sm'].map(size => access(resolve(root,`assets/images/${photo}${size}.webp`)))));
}
for (const item of Object.values(guide)) {
  verifyLocales(item.title);
  for (const content of item.steps || [item.text]) verifyLocales(content);
}
for (const value of [...Object.values(travelLabels), ...Object.values(airportLabels), ...Object.values(placeCategories)]) verifyLocales(value);
for (const {title,text,photo} of Object.values(entranceSteps)) {
  verifyLocales(title);
  verifyLocales(text);
  await Promise.all(['', '-sm'].map(size => access(resolve(root,`assets/images/${photo}${size}.webp`))));
}
const ids = new Set(Object.keys(sections));
for (const place of [...restaurants,...tours]) {
  assert(place.id && !ids.has(place.id), 'Each local card needs a unique destination');
  ids.add(place.id);
  assert(/^https:\/\//.test(place.photoCredit[1]));
  for (const size of ['', '-sm']) {
    const photo = await readFile(resolve(root, `assets/images/local/${place.id}${size}.webp`));
    assert(photo.toString('ascii',8,12) === 'WEBP' && photo.length > 1024, 'Invalid place photo ' + place.id);
  }
  verifyLocales(place.name);
  verifyLocales(place.text);
}

const template = await readFile(resolve(root,'index.html'),'utf8');
const styles = await readFile(resolve(root,'assets/styles.css'),'utf8');
const generated = 'window.EXTAY_CHUNGMURO_DATA='+JSON.stringify(property)
  +';window.EXTAY_CHUNGMURO_TOURS='+JSON.stringify(destinations)
  +';window.EXTAY_CHAT_ENABLED='+Boolean(process.env.OPENAI_API_KEY)+';';
const images = new Set();
function checkData(value) {
  assert.notEqual(value,undefined,'Incomplete guide data');
  if (typeof value === 'string' && value.startsWith('/assets/')) images.add(value);
  if (!value || typeof value !== 'object') return;
  if ('ko' in value) for (const locale of locales) assert(value[locale], 'Missing '+locale+' translation for '+value.ko);
  Object.values(value).forEach(checkData);
}
checkData([property,destinations]);
assert.equal(destinations.courses.length, 4);
const stopIds = new Set(destinations.places.map(p => p.id));
for (const course of destinations.courses) {
  assert(stopIds.has(course.cover) && course.stops.every(id => stopIds.has(id)), course.name.ko);
  assert.equal(course.walks.length, course.stops.length - 1, course.name.ko);
}
assert.equal(new Set(destinations.places.map(p=>p.id)).size,21);
for(const p of destinations.places) {
  assert(p.area && p.address && p.point && p.official && p.naver && p.google,p.id);
  assert(destinations.categories.some(c=>c.id===p.category),p.id);
}
for (const id of property.pages.nearby.homePicks) assert(property.pages.nearby.places.some(p=>p.id===id));
assert.equal(property.stayFaqs.length,8);
for (const room of property.roomTypes) for (const photo of [...room.photos,...room.bathPhotos])
  assert(property.galleryCategories.some(group=>group.items.some(([path])=>path==='/assets/images/'+photo+'.webp')),photo);
for (const [,file] of template.matchAll(/(?:src|href)="\/?(assets\/[^"?]+)["?]/g)) if(file!=='assets/guide-data.js') images.add('/'+file);
for (const [,file] of styles.matchAll(/url\(["']?(\/assets\/[^"')]+)/g)) images.add(file);
for(const file of images) await access(resolve(root,file.slice(1)));
await mkdir(output,{recursive:true});
await Promise.all(files.map(file => cp(resolve(root,file),resolve(output,file),{recursive:true})));
await writeFile(resolve(output,'assets/guide-data.js'),generated);
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const faq = property.stayFaqs.map(([q,a])=>'<details class="faq-item"><summary>'+escape(q.ko)+'</summary><p>'+escape(a.ko)+'</p></details>').join('');
const schema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:property.stayFaqs.map(([q,a])=>({
  '@type':'Question',name:q.ko,acceptedAnswer:{'@type':'Answer',text:a.ko}
}))};
const html = template.replace('<div id="faqList"></div>',()=>'<div id="faqList">'+faq+'</div>')
  .replace('id="faqHeading" class="getting-title"></h2>',()=> 'id="faqHeading" class="getting-title">'+escape(property.faqTitle.ko)+'</h2>')
  .replace('</head>',()=>'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script></head>');
assert(html.includes(faq));
await writeFile(resolve(output,'index.html'), html);
console.log('Validated',languages.length,'languages,',images.size,'assets,',property.roomTypes.length,'rooms,',property.pages.nearby.places.length,'restaurants,',destinations.places.length,'sights.');
