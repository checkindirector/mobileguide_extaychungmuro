import {topics} from './guest-topics.js';

// One set of verified answers for the browser and the server when a model is unavailable.
const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const aliases = {
  hanok: ['남산골', '한옥마을'], 'n-seoul-tower': ['남산타워', 'Namsan Tower'],
  jungbu: ['중부시장'], ddp: ['DDP'], naksan: ['낙산공원'],
  cheonggyecheon: ['청계천'], 'doota-mall': ['두타몰'], dongmyo: ['동묘시장'],
  ikseon: ['익선동'], daehangno: ['대학로'], mmca: ['국립현대미술관', 'MMCA'],
  'coffee-hanyakbang': ['커피한약방'], oooa: ['OOOA'], cheongsudang: ['청수당', 'Cheongsudang'], 'onion-anguk': ['어니언', 'Cafe Onion'],
  'london-bagel': ['런던베이글'], 'fritz-wonseo': ['프릳츠'], 'mil-toast': ['밀토스트'],
};

export function guideAnswer(guide, tours, language, message) {
  const t = value => value?.[language] ?? value?.ko ?? value;
  const q = normalize(message);
  if (!q) return '';
  const matches = values => values.some(value => value && q.includes(normalize(value)));
  const {pages, facilities, assistance} = guide;
  const {nearby} = pages;
  const [noName, noCard, lostCard, early] = assistance.issues;
  const exact = [...guide.stayFaqs, ...guide.faqs, ...assistance.issues]
    .find(([question]) => normalize(t(question)) === q);
  if (exact) return t(exact[1]);

  const card = /카드키|객실카드|키카드|keycard|roomkey|カードキー|房卡|lost.*key|key.*lost|키분실|키를잃/;
  if (card.test(q)) {
    if (/분실|잃|재발급|lost|紛失|遗失|遺失|丢失/.test(q)) return t(lostCard[1]);
    if (/반납|반환|return|返却|归还|歸還/.test(q)) return t(pages.checkout.sections[0].steps).at(-1);
    if (/안나|나오지|못받|오류|오작동|notdispens|didntget|notreceived|出てこ|没有出|沒有出/.test(q)) return t(noCard[1]);
  }
  if (/예약.*조회|이름.*(안|찾|없|조회)|namenotfound|名前.*(表示|見つか)|查不到/.test(q)) return t(noName[1]);
  if (/추가.*카드|카드.*추가|extrakeycard|additionalkeycard|カード.*追加|额外.*房卡|額外.*房卡/.test(q)) return t(pages.checkin.sections[0].steps).at(-1);
  if (/캡슐|capsule|カプセル|胶囊|膠囊/.test(q) && /라커|사물함|정숙|알람|매너타임|통화|음식|locker|quiet|alarm|ロッカー|消灯|储物柜|置物櫃|安静|安靜/.test(q)) return t(guide.roomTypes.find(r=>r.id==='capsule').description);
  if (/숙소전체|총정원|전체정원|전체수용|객실수|총객실|totalcapacity|numberofrooms|総定員|客室数|客房数量|客房數量/.test(q)) return t(guide.about.body);
  const selected = topics.filter(topic => topic.pattern.test(q));
  const has = id => selected.some(topic => topic.id === id);
  const appliances = {
    hair:/헤어드라이|드라이어|드라이기|hairdryer|ドライヤー|吹风机|吹風機/,
    microwave:/전자레인지|전자렌지|microwave|電子レンジ|微波炉|微波爐/,
    toaster:/토스트기|토스터|토스트굽|toaster|トースター|烤面包机|烤麵包機/,
    water:/정수기|waterdispenser|浄水器|饮水机|飲水機/,
    fridge:/냉장고|fridge|refrigerator|冷蔵庫|冰箱/,
    dry:/건조기|건조방법|tumbledry|dryer|乾燥機|烘干机|烘乾機/,
    wash:/세탁기|세제|washer|washingmachine|洗濯機|洗衣机|洗衣機/
  };
  const device = Object.values(facilities).flatMap(f=>f.guides||[]).find(d=>appliances[d.id]?.test(q));
  if (device && !has('noise') && !has('supplies') && !/고장|수리|작동안|안돼|이상해|broken|notworking|故障/.test(q)) {
    const instructions = t(device.steps).join(' ');
    return ['wash','dry'].includes(device.id) ? t(pages.laundry.summary)+' '+instructions : instructions;
  }
  if (selected.length) {
    const specific = selected.filter(({id}) => !(id === 'storage' && has('bagDelivery'))
      && !(id === 'bookingHelp' && (has('change') || has('pickup'))));
    const replies = specific.slice(0, 2).map(topic => t(topic.answer));
    if (has('storage') && !has('bagDelivery') && /얼리|레이트|earlycheckin|latecheckout/.test(q)) {
      replies.unshift(t(early[1]));
    }
    return replies.join('\n');
  }

  const course = tours.courses.find(c => matches(Object.values(c.name)));
  if (course) return course.stops.map((id, i) => {
    const p = tours.places.find(place => place.id === id);
    return [t(i ? course.walks[i-1] : p.travel), t(p.name)].join(' → ');
  }).join('\n');
  if (/추천코스|관광지추천|관광코스|여행코스|투어추천|itinerar|daytrip|suggestedroute|おすすめコース|推荐路线|推薦路線/.test(q)) {
    return tours.courses.map(c => t(c.name)).join('\n');
  }
  const place = [...nearby.places, ...tours.places].find(p => matches([...Object.values(p.name), ...(aliases[p.id] || [])]));
  if (place) {
    const info = nearby.info[place.id];
    return [t(place.name), t(place.text), t(place.travel || place.walk), place.address || info?.address,
      t(info?.hours), info && t(nearby.hoursNote)].filter(Boolean).join('\n');
  }
  if (/공항|인천|김포|6015|6001|airport|icn|gmp|機場|机场|空港/.test(q)) {
    const index = /김포|gimpo|gmp|金浦/.test(q) ? 1 : 0;
    const outbound = /숙소에서|공항으로|공항까지|공항가는|공항갈|출국|to(the)?(gimpo|incheon)?airport|to(icn|gmp)|空港へ|空港まで|去.{0,3}[机機][场場]|到.{0,3}[机機][场場]/.test(q);
    const {routes} = outbound ? pages.departure.groups[index] : pages.transport.sections[index];
    const line = q.match(/6015|6001/)?.[0];
    const mode = /택시|taxi|タクシー|出租车|計程車/.test(q) ? 'taxi'
      : /버스|리무진|6015|6001|bus|バス|巴士/.test(q) ? 'bus' : 'rail';
    const routesFound = routes.filter(r => r.mode === mode && (!line || t(r.title).includes(line)));
    return (routesFound.length ? routesFound : [routes[0]]).map(r => t(r.text || r.path)).join('\n');
  }

  if (/공유기|router|ルーター|路由器/.test(q)) return t(pages.wifi.routerLabel)+' · '+t(pages.wifi.router);
  if (/wifi|와이파이|무선인터넷|ネット|网络|網路|網絡/.test(q)) return t(pages.wifi.summary);
  if (/수건|타월|타올|침구수거|사용한침구|towel|usedbedding|タオル|毛巾/.test(q)) return t(guide.towelGuide);
  if (/짐|캐리어|보관|luggage|baggage|bagstorage|荷物|行李/.test(q)) return t(guide.luggage.value);
  if (/얼리|레이트|일찍|early|latecheckout|早め|提前|延迟|延遲/.test(q)) return t(early[1]);
  if (/호스트|연락|문의|환불|취소|연박|분실|contact|host|cancel|refund|連絡|联系|聯絡|取消/.test(q)) return t(guide.stayFaqs.at(-1)[1]);
  if (/욕실|화장실|샤워|shower|bath|toilet|シャワー|浴室|淋浴/.test(q)) return t(guide.faqs[1][1]);
  if (/캡슐|여성|개인로커|사물함|locker|ロッカー|储物柜|置物櫃|capsule|カプセル|胶囊|膠囊/.test(q)) return t(guide.faqs[0][1]);
  const room = guide.roomTypes.find(r => matches(r.title) || q.includes(r.id) || (r.id === 'suite' && q.includes('스위트')));
  if (room) return [t(room.occupancy), t(room.description)].join('\n');
  if (/정원|몇명|몇인|인실|인원|객실타입|객실종류|capacity|howmany(guests|people)|roomtypes|何人|定員|几个人|几人|幾人|人房/.test(q)) {
    return guide.roomTypes.map(r => t(r.occupancy)).join('\n');
  }
  if (/엘리베이터|계단|lift|stairs|elevator|エレベーター|电梯|電梯/.test(q)) return t(guide.faqs[3][1]);
  if (/주차|parking|駐車|停车|停車/.test(q)) return [t(guide.parking.onSite), t(guide.parking.intro)].join(' ');
  if (/규칙|금연|흡연|담배|반려|파티|촬영|방문객|소음|rule|quiet|smok|pet|party|visitor|ルール|喫煙|禁煙|规则|規則|吸烟|吸煙/.test(q)) return t(pages.rules.sections[0].steps).join(' ');
  if (/세탁|건조|laundry|washer|dryer|洗濯|洗衣/.test(q)) return t(pages.laundry.summary);
  if (/쓰레기|분리수거|분리배출|trash|waste|ごみ|垃圾/.test(q)) return t(pages.trash.summary);
  if (/라운지|공용공간|lounge|ラウンジ|休息室/.test(q)) return t(facilities.lounge.steps).join(' ');
  if (/에어컨|난방|냉방|온도조절|리모컨|풍량|heating|aircon|temperaturecontrol|エアコン|空調|空调|冷暖/.test(q)) return t(facilities.climate.steps).join(' ');
  if (/주방|kitchen|キッチン|厨房|廚房/.test(q)) return facilities.kitchen.guides.map(d=>t(d.name)).join(' · ')+'\n'+t(facilities.kitchen.steps).join(' ');
  if (/체크인|checkin|입실|入住|チェックイン|키오스크|kiosk|출입|현관|도어락|doorcode|暗証番号|门禁|門禁/.test(q)) {
    return /시간|몇시|何時|when|time|几[点时]|幾點/.test(q) ? t(guide.faqs[5][1]) : t(pages.checkin.summary);
  }
  if (/체크아웃|checkout|퇴실|退房|チェックアウト/.test(q)) return [t(pages.checkout.summary), ...t(pages.checkout.sections[0].steps)].join(' ');
  if (/카페|cafe|café|커피|カフェ|咖啡/.test(q)) return nearby.homePicks.map(id => t(nearby.places.find(p => p.id === id).name)).join(' · ');
  if (/맛집|식당|food|restaurant|グルメ|美食/.test(q)) return nearby.places.filter(p => !p.categories.includes('cafe')).slice(0,3).map(p => t(p.name)+' · '+t(p.walk)).join(' / ');
  if (/주소|위치|교통|충무로|어떻게가|찾아오|station|address|directions|location|howtoget|交通|アクセス|住所|最寄り駅|行き方|地址|位置|怎么走|怎麼走|車站|车站|忠武路/.test(q)) return t(pages.transport.summary);
  if (/예약|가격|요금|book|rate|price|予約|预订|預訂/.test(q)) return t(guide.faqs.at(-1)[1]);
  return '';
}
