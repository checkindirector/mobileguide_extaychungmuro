// One branch data model for HTML, browser rendering and concierge responses.
import {readFileSync} from 'node:fs';
import {address, brand, station, maps, network, guestWifiPassword, ui, categories, photoGroups, booking, rail} from './data.js';
import {guestUI as g,stationWalkMap} from './guest-extras.js';
import {entranceSteps, guide, travelLabels} from './guide.js';
import {rooms,roomLabels} from './rooms.js';
import {devices} from './appliances.js';
import {operatingNotes} from './operating-notes.js';
import {topics} from './guest-topics.js';
import {airportLabels} from './airport.js';
import {restaurants, tours as localTours, placeCategories} from './local.js';

const read = file => JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'));
const base = read('./guide-labels.json');
const nearby = read('./dining.json');
export const tours = read('./seoul.json');
export const locales = ['ko','en','ja','zh','zh-TW'];
const localized = fn => Object.fromEntries(locales.map((lang,i)=>[lang,fn(i,lang)]));
const msg = a => localized(i=>a[i]);
const L = (...a) => msg(a);
const list = (...rows) => localized(i=>rows.map(row=>row[i]));
const img = name => '/assets/images/'+name+'.webp';
const entry = o => localized(i=>(o.steps || [o.text]).map(v=>v[i]).join(' '));
const contact = base.bookingMessage;
const addressText = msg(address);
const connection = localized((_,lang)=>[base.wifi.networkLabel[lang]+' · '+network,base.wifi.accessLabel[lang]+' · '+guestWifiPassword].join('\n'));
const towelGuide=L('사용한 수건과 침구는 공용 주방의 타월 수거함에 넣거나 퇴실 시 객실에 두세요.',
 'Place used towels and bedding in the towel bin in the shared kitchen or leave them in your room at checkout.',
 '使用済みのタオルと寝具は共用キッチンのタオル回収箱へ入れるか、退室時に客室に置いてください。',
 '用过的毛巾和床品可放入公共厨房的毛巾回收箱，或退房时留在房内。',
 '用過的毛巾和寢具可放入共用廚房的毛巾回收箱，或退房時留在房內。');
const laundryGuide=L('공용 주방 냉장고 옆에 세탁기(아래)와 건조기(위)가 있습니다. 현장 안내를 확인하고 밤 10시 이후에는 세탁기 사용을 삼가 주세요.',
 'Find the washer below the dryer beside the shared kitchen fridge. Check posted instructions and avoid washing after 22:00.',
 '共用キッチンの冷蔵庫横、下が洗濯機、上が乾燥機です。掲示を確認し、22時以降の洗濯はお控えください。',
 '公共厨房冰箱旁下方是洗衣机，上方是烘干机。请查看现场提示，22:00 后请勿洗衣。',
 '共用廚房冰箱旁下方是洗衣機，上方是烘乾機。請查看現場提示，22:00 後請勿洗衣。');
const capsuleCare=L('여성 전용 1인 캡슐입니다. 배정된 번호를 확인하고 귀중품은 개인 라커에 넣어 잠가 주세요. 캡슐 안에서는 음식 섭취와 통화를 삼가고, 밤 10시부터 오전 7시까지는 알람 소리도 줄여 주세요. 욕실은 캡슐 투숙객끼리 함께 사용합니다.',
 'Each women-only capsule sleeps one. Check your assigned number and lock valuables in your locker. No food or calls inside. Keep alarms quiet from 22:00 to 07:00. The bathroom is shared by capsule guests.',
 '女性専用の1名用カプセルです。指定番号を確認し、貴重品は個人ロッカーに入れて施錠してください。カプセル内の飲食・通話はお控えください。22時〜翌7時はアラーム音にもご配慮ください。浴室はカプセル宿泊者共用です。',
 '女性专用单人胶囊。请核对分配的号码，将贵重物品锁入个人储物柜。舱内请勿进食或通话，22:00 至次日 07:00 请调低闹钟音量。卫浴由胶囊房住客共用。',
 '女性專用單人膠囊。請核對分配的號碼，將貴重物品鎖入個人置物櫃。艙內請勿進食或通話，22:00 至翌日 07:00 請調低鬧鐘音量。衛浴由膠囊房住客共用。');
const galleryCategories = Object.entries(photoGroups).map(([id,photos])=>({
  id, label:msg(categories[id]),items:(id==='capsule'?[...photos,'manuals/locker']:photos).map(name=>[img(name),msg(categories[id])])
}));
const roomTypes = Object.entries(rooms).map(([id,room])=>({
  id,title:categories[id],description:id==='capsule'?capsuleCare:msg(room.description),capacity:room.capacity,
  occupancy:L(categories[id][0]+' · 최대 '+room.capacity+'인',
    categories[id][1]+' · '+room.capacity+(room.capacity===1?' guest':' guests'),
    categories[id][2]+' · 最大'+room.capacity+'名',
    categories[id][3]+' · 最多'+room.capacity+'人',categories[id][4]+' · 最多'+room.capacity+'人'),
  photos:id==='suite'?photoGroups.suite.slice(0,4):id==='capsule'?[...photoGroups[id],'manuals/locker']:photoGroups[id],
  bathPhotos:id==='suite'?photoGroups.suite.slice(4):id==='capsule'?photoGroups['capsule-bath']:photoGroups['room-bath'],
  bathHeading:id==='suite'?L('객실 내 욕실','Private bathroom','客室内のバスルーム','客房独立卫浴','客房獨立衛浴'):
    msg(id==='capsule'?g.sharedBath:roomLabels.privateBath)
}));
const editorial = {
  title: L('충무로에서 보내는 하루','A day in Chungmuro','忠武路で過ごす一日','忠武路的一天','忠武路的一天'),
  headline: L('낮에는 한옥 마당,\n밤에는 남산의 불빛','Hanok courtyards by day,\nNamsan lights by night','昼は韓屋の庭、\n夜は南山の灯り','白天漫步韩屋庭院，\n夜晚看南山灯火','白天漫步韓屋庭院，\n夜晚看南山燈火'),
  intro: L('남산골한옥마을의 마당을 거닐다 충무로 골목에서 늦은 점심을 즐겨 보세요. 저녁에는 남산에 올라 서울의 불빛을 내려다보세요.','Wander through Namsangol Hanok Village and stop for a late lunch in Chungmuro. At dusk, head up Namsan for a view of the city lights.','南山コル韓屋村を歩いた後は忠武路の路地で遅めのランチを。夕暮れには南山からソウルの夜景を楽しめます。','逛逛南山谷韩屋村，在忠武路的小巷里享用午餐。傍晚登上南山，俯瞰首尔夜景。','漫步南山谷韓屋村，在忠武路的小巷裡享用午餐。傍晚登上南山，俯瞰首爾夜景。')
};
const facility = (name,image,rows)=>({name:msg(name),image:img(image),steps:list(...rows)});
const supplies = topics.find(t=>t.id==='supplies').answer;
const facilities = {
  climate: facility(guide.climate.title,'manuals/air',devices.climate.steps),
  kitchen: facility(guide.kitchen.title,'manuals/sink',[guide.kitchen.text,locales.map(lang=>supplies[lang])]),
  facilities: facility(g.bath,'room-bath-1',[g.bathA,Object.values(towelGuide)]),
  lounge: facility(categories.lounge,'lounge-2',[guide.rules.steps[1],guide.kitchen.text]),
  laundry: facility(['세탁·건조','Laundry','洗濯・乾燥','洗衣烘干','洗衣烘乾'],'kitchen-1',[Object.values(laundryGuide),Object.values(towelGuide)]),
  trash: facility(guide.trash.title,'kitchen-3',guide.trash.steps)
};
const deviceGroups = {
  climate:['climate'], kitchen:['microwave','toaster','water','fridge'],
  facilities:['hair'], laundry:['wash','dry']
};
for (const [section, ids] of Object.entries(deviceGroups)) {
  facilities[section].guides = ids.map(id=>{
    const d=devices[id];
    return {id, name:msg(d.title), steps:list(...d.steps), notes:list(...operatingNotes[id]),
      slides:d.photos.map(([file,caption,source])=>({image:img(file),caption:msg(caption),source:source||''}))};
  });
}
const rules = {
 title:L('숙소 이용 규칙','House rules','宿泊ルール','住宿须知','住宿須知'),
 summary:msg(guide.rules.title),
 sections:[{steps:list(guide.rules.steps[0],guide.rules.steps[1],guide.kitchen.text,guide.rules.steps[2])}]
};
const checkin = {title:msg(ui.checkin),summary:localized(i=>guide.checkin.title[i]+'. '+guide.checkin.steps.map(row=>row[i]).join(' ')),kioskImage:img('arrival-5'),sections:[{title:msg(guide.checkin.title),steps:list(...guide.checkin.steps)}]};
const checkout = {title:msg(ui.checkout),summary:msg(guide.checkout.title),sections:[{title:msg(guide.checkout.title),steps:list(...guide.checkout.steps)}]};
const assistance = {...base.assistance, issues:[...base.assistance.issues,[msg(guide.keycard.title),msg(guide.keycard.text)],[base.faq.questions[2],base.faq.early]]};
const wifi = {...base.wifi,title:'Wi-Fi',summary:connection,network,password:guestWifiPassword};
const walk = Object.values(entranceSteps).map(step=>({image:img(step.photo),title:msg(step.title),body:msg(step.text)}));
const directions = localized(i=>[g.walkFirst[i],g.walkSecond[i]].join(' '));
walk[0].body=localized(i=>directions[locales[i]]+' '+entranceSteps.landmark.text[i]);
const walkLabel = msg(g.walkTitle);
walkLabel.ko='충무로역 1번 출구 · 도보 약 3분';
const taxiUrl='https://english.seoul.go.kr/policy/transportation/modes-of-transport/taxi/';
const airportStop='충무로역 PJ호텔 02679';
const urlLabel=(url,label)=>({url,label});
function airportRoute(code,outbound) {
  const icn=code==='icn';
  const title=msg(icn?travelLabels.incheon:travelLabels.gimpo);
  const train=icn?(outbound?guide.toIncheon:guide.incheon):(outbound?guide.toGimpo:guide.gimpo);
  const bus=outbound?guide.airportBusOut:guide.airportBusIn;
  const taxi=outbound?guide.airportTaxiOut:guide.airportTaxiIn;
  const route=(mode,guideEntry,fare,time,links)=>({
    mode,title:msg(guideEntry.title),fare,tags:localized(i=>[time[i]]),links,
    text:entry(guideEntry),path:entry(guideEntry),
    steps:(guideEntry.steps||[guideEntry.text]).map((step,index)=>({
      title:msg(guideEntry.title),label:(mode==='rail'?'AREX · 4':mode.toUpperCase())+' / '+(index+1),body:msg(step)
    }))
  });
  const railLinks=(outbound?[[rail.seoul || 'https://www.airportrailroad.com/train/normal/info/010','Seoul Station']]:
      icn?[[rail.terminal1,'ICN T1'],[rail.terminal2,'ICN T2']]:[[rail.gimpo,'GMP']]).map(([url,label])=>urlLabel(url,label));
  if(icn) railLinks.push(urlLabel(rail.express,msg(travelLabels.express)));
  railLinks.push(urlLabel('https://www.airportrailroad.com/train/normal/introduce',msg(travelLabels.railInfo)));
  const routes=[route('rail',train,icn?'₩4,750–5,350':'₩1,750',icn?airportLabels.railTime:airportLabels.once,railLinks)];
  if(icn){
    const schedules=[[6015,outbound?46:47],[6001,outbound?3:4]].map(([line,n])=>urlLabel('https://www.airportlimousine.co.kr/sub/sub01.php?cat_no='+n,localized(i=>line+' '+travelLabels.busInfo[i])));
    if(outbound){
      routes.push({...route('bus',bus,'₩17,000',travelLabels.busInfo,schedules),stop:airportStop});
    }else{
      ['6015','6001'].forEach((line,i)=>{
        const leg={title:[line,line,line,line,line],steps:[bus.steps[i]]};
        const stop=i?'충무로역 2번 출구 정류장 02153':'PJ호텔 충무로역 8번 출구';
        routes.push({...route('bus',leg,'₩17,000',travelLabels.busInfo,[schedules[i]]),stop});
      });
    }
  }
  routes.push(route('taxi',taxi,msg(airportLabels.meter),airportLabels.mapTime,[urlLabel(taxiUrl,msg(g.faresOfficial))]));
  return {title,routes};
}
const transport = {title:msg(g.getHere),summary:msg(g.walkA),walk,walkLabel,stationWalkMap,airportStop,
  airportNotes:{...base.transport,estimates:msg(airportLabels.basis)},sections:['icn','gmp'].map(code=>airportRoute(code,false))};
const departure={groups:['icn','gmp'].map(code=>airportRoute(code,true))};
const mapSearch=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const naver=q=>'https://map.naver.com/p/search/'+encodeURIComponent(q);
const placeData=p=>({
 id:p.id,host:!!p.host,name:msg(p.name),text:msg(p.text),image:img('local/'+p.id),
 query:p.name[0],credit:p.photoCredit[0],creditUrl:p.photoCredit[1],
 google:mapSearch(p.name[0]+' '+p.address),naver:p.naver||naver(p.name[0])
});
const areaNames=[L('필동','Pil-dong','筆洞','笔洞','筆洞'),L('필동','Pil-dong','筆洞','笔洞','筆洞'),L('을지로','Euljiro','乙支路','乙支路','乙支路')];
const foods=[['피자','Pizza','ピザ','披萨','披薩'],['평양냉면','Pyongyang naengmyeon','平壌冷麺','平壤冷面','平壤冷麵'],['핸드드립 커피','Hand-drip coffee','ハンドドリップ','手冲咖啡','手沖咖啡']];
const dining=restaurants.map((p,i)=>{
 const common=placeData(p);
 nearby.info[p.id]={address:p.address,source:p.naver||common.google};
 return {...common,walk:areaNames[i],categories:[['global','korean','cafe'][i]],category:msg(placeCategories[p.category]),tags:list(foods[i]),host:true};
});
nearby.places.unshift(...dining);
const soup=nearby.places.find(p=>p.id==='haejang');
if(soup) soup.text=L('이른 아침 따뜻한 국밥 한 그릇으로 시작하기 좋은 곳입니다. 진한 국물에 밥을 말아 든든하게 드세요.','A warming bowl of rice and rich broth makes a hearty start to the day.','朝にぴったりのクッパ。コクのあるスープにご飯を入れてどうぞ。','早晨来一碗热腾腾的汤饭，浓郁汤底配米饭十分暖胃。','早晨來一碗熱騰騰的湯飯，濃郁湯底配米飯十分暖胃。');
nearby.summary=L('충무로 골목의 피자집부터 을지로의 카페까지, 취향에 맞는 20곳을 골라 보세요.','Food and cafés around Chungmuro, Euljiro and beyond','忠武路・乙支路から巡るソウルのグルメ','从忠武路和乙支路开始的首尔美食之旅','從忠武路和乙支路出發的首爾美食之旅');
nearby.homePicks=['cheongsudang','onion-anguk'];
const highlights=['hanok','n-seoul-tower','jungbu','ddp','gwangjang'];
tours.places.unshift(...highlights.map(id=>{
 const p=localTours.find(row=>row.id===id);
 return {...placeData(p),...tours.localDetails[id],host:id==='hanok'||id==='n-seoul-tower',tags:list(placeCategories[p.category])};
}));
delete tours.localDetails;
// Naver Map suggested routes from this branch, checked 2026-12-15.
// Estimates are in minutes. The live link carries the same origin, destination and mode.
const walks={hanok:13,jungbu:12,gwangjang:19,ddp:23,jongmyo:23,cheonggyecheon:25,'doota-mall':26};
const transit={'n-seoul-tower':20,heunginjimun:13,naksan:35,ihwa:29,'wall-museum':20,dongmyo:20,
 changdeokgung:20,changgyeonggung:25,gyeongbokgung:24,ikseon:16,insadong:18,seosulla:16,daehangno:18,mmca:25};
tours.places.forEach((p,i)=>{
 p.number=String(i+1).padStart(2,'0');
 p.mode=walks[p.id]?'walk':'transit';
 const min=walks[p.id]||transit[p.id];
 if (!min) throw new Error('Missing travel estimate for '+p.id);
 p.travel=p.mode==='walk'?L('도보 약 '+min+'분','About '+min+' min on foot','徒歩約'+min+'分','步行约'+min+'分钟','步行約'+min+'分鐘'):
   L('대중교통 약 '+min+'분','About '+min+' min by transit','公共交通で約'+min+'分','公共交通约'+min+'分钟','大眾運輸約'+min+'分鐘');
 p.google ||= mapSearch(p.query || p.name.ko);
 if(p.id==='cheonggyecheon')p.text=L('오간수교에서 물길을 따라 걸어 보세요. 해가 지면 다리 아래로 도심의 조명이 비칩니다.','Follow the stream from Ogansugyo Bridge. After sunset the lights of the city reflect on the water.','五間水橋から川沿いを歩くと、日が暮れて水面に街の灯りが映ります。','从五间水桥沿溪散步，日落后欣赏倒映在水面的城市灯光。','從五間水橋沿溪散步，日落後欣賞倒映在水面的城市燈光。');
});
tours.summary=L('충무로에서 출발하는 서울 여행 코스 4개와 주변 명소 21곳을 소개합니다.','From Namsan and the hanok village to markets and palaces','南山や韓屋村から市場と古宮まで','从南山与韩屋村到市场和古宫','從南山與韓屋村到市場和古宮');
const courseWalk = m => m === 'uphill'
  ? L('도보 약 52분 · 오르막 구간, 순환버스 이용 가능','52 min uphill on foot · Shuttle bus available','徒歩約52分の上り坂 · 循環バスも利用可能','上坡步行约52分钟 · 可乘循环巴士','上坡步行約52分鐘 · 可搭循環巴士')
  : L(`도보 약 ${m}분`,`Walk ${m} min`,`徒歩約${m}分`,`步行约${m}分钟`,`步行約${m}分鐘`);
tours.courses = [
  {
    name: L('한옥마을과 남산 야경','Hanok village and Namsan','韓屋村と南山の夜景','韩屋村与南山夜景','韓屋村與南山夜景'),
    meta: L('남산 · 산책·전망','Namsan · Walk & views','南山 · 散策・眺望','南山 · 漫步观景','南山 · 漫步觀景'),
    cover: 'n-seoul-tower', mode: 'walk',
    walks: ['uphill'],
    stops: ['hanok','n-seoul-tower'],
  },
  {
    name: L('성곽길 따라 대학로까지','City wall to Daehangno','城郭沿いに大学路へ','沿城墙走到大学路','沿城牆走到大學路'),
    meta: L('낙산 · 대중교통·도보','Naksan · Transit & walk','駱山 · 公共交通・徒歩','骆山 · 公交及步行','駱山 · 大眾運輸及步行'),
    cover: 'naksan', mode: 'transit',
    walks: [22, 4, 14],
    stops: ['wall-museum', 'naksan', 'ihwa', 'daehangno'],
  },
  {
    name: L('시장 골목부터 DDP까지','Market lanes to DDP','市場からDDPへ','从市场到DDP','從市場到DDP'),
    meta: L('을지로 · 도보','Euljiro · Walk','乙支路 · 徒歩','乙支路 · 步行','乙支路 · 步行'),
    cover: 'gwangjang', mode: 'walk',
    walks: [12, 22],
    stops: ['jungbu','gwangjang','ddp'],
  },
  {
    name: L('창덕궁과 한옥 골목','Changdeokgung and hanok lanes','昌徳宮と韓屋の路地','昌德宫与韩屋小巷','昌德宮與韓屋巷弄'),
    meta: L('종로 · 대중교통·도보','Jongno · Transit & walk','鐘路 · 公共交通・徒歩','钟路 · 公交及步行','鐘路 · 大眾運輸及步行'),
    cover: 'changdeokgung', mode: 'transit',
    walks: [10, 5, 5],
    stops: ['changdeokgung', 'seosulla', 'ikseon', 'insadong'],
  },
];
for (const course of tours.courses) course.walks = course.walks.map(courseWalk);

const faqs=[['capsule','gallery'],['bath','gallery'],['walk','transport','entrance'],['access','transport','arrivalParking'],['bags','checkin','stay-bags'],['time','checkin','stay-in'],['rate','booking']].map(([key,...target])=>[msg(g[key+'Q']),key==='bags'?msg(guide.luggage.text):msg(g[key+'A']),...target]);
const beforeBags=L('체크인 당일 입실 전에는 키오스크 옆 러기지룸에 짐을 무료로 맡기실 수 있습니다.','On arrival day, store luggage for free beside the kiosk before check-in.','到着日の入室前はキオスク横で無料で荷物を保管できます。','入住当天办理入住前可免费使用自助机旁的行李房。','入住當天辦理入住前可免費使用自助機旁的行李房。');
const afterBags=L('체크아웃 후에는 퇴실 당일에 한해 키오스크 옆 러기지룸을 무료로 이용할 수 있습니다.','Free storage beside the kiosk is available after checkout on departure day only.','出発日の退室後は当日中に限りキオスク横で無料で荷物を保管できます。','退房后仅限当天可免费使用自助机旁的行李房。','退房後僅限當天可免費使用自助機旁的行李房。');
const stayFaqs=[
 [beforeBags,'checkin','stay-bags'],[afterBags,'checkin','stay-bags'],
 [base.faq.early,'checkin','stay-in'],[wifi.access,'wifi'],[localized((_,lang)=>towelGuide[lang]+' '+supplies[lang])],
 [localized((i,lang)=>laundryGuide[lang]+' '+devices.wash.steps[2][i]),'laundry'],[msg(guide.parking.text),'transport','arrivalParking'],[base.faq.contact,'checkin','stay-help']
].map((row,i)=>[base.faq.questions[i],...row]);
export const property={
  brand:brand[1],address:addressText,station:msg(station),maps,contact,editorial,roomTypes,galleryCategories,
  heroSubtitle:'A TRAVEL TO EXPERIENCE ENJOY',homeGallery:['suite-3','capsule-3','lounge-2'].map(n=>[img(n),msg(categories[n.split('-')[0]])]),
  about:{kicker:'STAY STORY',title:'Extay Chungmuro',body:localized(i=>g.bookingIntro[i]+' '+[
    '1~2층에 일반 객실 6실과 여성 전용 캡슐 8개가 있으며, 숙소 전체 정원은 최대 32명입니다. 일반 객실에는 욕실이 하나씩 있고 캡슐 투숙객은 공용 욕실 한 곳을 이용합니다.',
    'Floors 1–2 have six private rooms and eight women-only capsules, with up to 32 guests across the property. Each private room has a bathroom. Capsule guests share one bathroom.',
    '1〜2階に個室6室と女性専用カプセル8台があり、施設全体の定員は最大32名です。個室には各1室の専用浴室があり、カプセル宿泊者は共用浴室1室を利用します。',
    '一至二层设有6间独立客房和8个女性专用胶囊，整栋最多容纳32人。每间独立客房配有1间卫浴，胶囊房住客共用1间卫浴。',
    '一至二樓設有6間獨立客房及8個女性專用膠囊，全館最多容納32人。每間獨立客房配有1間衛浴，膠囊房住客共用1間衛浴。'
  ][i]),facts:[L('객실 5종','5 room types','5タイプ','5种房型','5種房型'),L('전용·공용 욕실','Private & shared','専用・共用','独立及共用','獨立及共用'),msg(g.stationExit)]},
  pages:{checkin,checkout,wifi,rules,transport,departure,nearby,appliances:{summary:msg(guide.kitchen.text),devices:Object.values(facilities)},laundry:{summary:laundryGuide,sections:[facilities.laundry]},trash:{summary:entry(guide.trash),sections:[facilities.trash]}},
  facilities,assistance,navigation:{...base.navigation,storage:msg(g.bagLocation)},taxi:base.taxi,faqTitle:base.faqTitle,faqs,stayFaqs,towelGuide,
  essentials:[...base.essential,{display:msg(ui.selfCheckin)},{display:msg(g.bagLocation)}],luggage:{label:msg(guide.luggage.title),value:msg(guide.luggage.text)},
  parking:{title:L('주차·계단','Parking & stairs','駐車・階段','停车与楼梯','停車與樓梯'),onSite:msg(ui.arrivalStairs),intro:msg(guide.parking.text),places:[]},
  ota:{hint:base.ota,links:booking.map(([label,url,logo],i)=>({id:['airbnb','booking','agoda','trip'][i],label,url,logo:'/assets/images/platforms/'+logo}))},
  ui:{...base.ui,noAnswer:contact},capsuleNote:msg(ui.capsuleNote),stationExit:msg(g.stationExit)
};
