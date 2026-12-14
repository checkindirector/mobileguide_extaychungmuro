import {airportLabels} from '../assets/airport.js';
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
const files = ['assets','manifest.webmanifest','sw.js','robots.txt','sitemap.xml'];
const verifyLocales = list => {
  assert.equal(list.length,languages.length);
  assert(list.every(value => typeof value === 'string' && value.trim()));
};
for (const [name, href, logo] of booking) {
  assert(href.startsWith('https://') && logo, 'Missing booking link or logo for ' + name);
  await access(resolve(root, 'assets/images/platforms',logo));
}
for (const value of [...Object.values(ui), ...Object.values(roomLabels), ...Object.values(applianceLabels), ...Object.values(guestUI), ...checkinLabels, ...checkoutLabels]) verifyLocales(value);
for (const device of Object.values(devices)) {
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
const html = await readFile(resolve(root,'index.html'),'utf8');
const reference = await readFile(resolve(root,'assets/reference.css'),'utf8');
const styles = await readFile(resolve(root,'assets/styles.css'),'utf8');
for (const [, asset] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) await access(resolve(root,asset.slice(1)));
for (const [, asset] of (reference + styles).matchAll(/url\(["']?(images\/[^"'\)]+)["']?\)/g)) await access(resolve(root,'assets',asset));
await mkdir(output,{recursive:true});
await Promise.all(files.map(file => cp(resolve(root,file),resolve(output,file),{recursive:true})));
// Share the initial Korean questions with the localized client render.
const slot = '<div id="homeContent"></div>';
assert(html.includes(slot), 'Missing home content container');
const faq = stayFaqContent(values => values[0]);
const home = `<div id="homeContent"><section class="hotel-section" id="stayGuide">${faq}</section></div>`;
await writeFile(resolve(output,'index.html'), html.replace(slot, () => home));
console.log(`Validated ${languages.length} languages and ${Object.values(photoGroups).flat().length} gallery photos.`);
