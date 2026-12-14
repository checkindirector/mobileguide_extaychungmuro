import {address, brand, rail, sections, ui} from './data.js';
import {guide, travelLabels} from './guide.js';
import {guestUI} from './guest-extras.js';

// Same comparison cards as Jeonpo, with separate Seoul airport and terminal choices.
export const airportLabels = {
  routeShow: ["경로 보기","View route","ルートを見る","查看路线","查看路線"],
  routeHide: ["경로 접기","Hide route","ルートを閉じる","收起路线","收起路線"],
  routeClose: ["경로 접고 교통편 비교하기","Close route and compare options","ルートを閉じて交通手段を比較","收起路线并比较交通方式","收起路線並比較交通方式"],
  driver: ["기사님께 보여주세요","Show your driver","運転手に見せてください","请向司机出示","請向司機出示"],
  flightNote: ["항공권의 터미널과 항공사 권장 공항 도착시간을 먼저 확인하세요. 아래 시간에는 체크인·보안검색이 포함되지 않습니다.","Check your flight terminal and your airline’s recommended airport arrival time. Check-in and security are not included below.","航空券のターミナルと航空会社推奨の空港到着時刻を確認。以下にチェックイン・保安検査の時間は含みません。","先确认航站楼及航司建议抵达机场的时间。以下不含值机与安检。","先確認航廈及航空公司建議抵達機場的時間。以下不含報到與安檢。"],
  compare: ["한눈에 비교","Compare at a glance","ひと目で比較","一目了然","一目瞭然"],
  choose: ["어디로 가시나요?","Where are you headed?","どちらへ向かいますか？","您要去哪里？","您要去哪裡？"],
  arrival: ["숙소로 오기","To the stay","宿へ行く","去住宿地","前往住宿處"],
  departure: ["공항으로 가기","To the airport","空港へ行く","去机场","前往機場"],
  rail: ["철도","Rail","鉄道","铁路","鐵路"],
  bus: ["리무진 버스","Limousine bus","リムジンバス","机场大巴","機場巴士"],
  seoulFare: ["서울역 구간 운임","Fare to/from Seoul Stn","ソウル駅区間の運賃","首尔站区间票价","首爾站區間票價"],
  seoulTime: ["서울역 구간 시간","Time to/from Seoul Stn","ソウル駅区間の時間","首尔站区间车程","首爾站區間車程"],
  railTime: ["약 59~66분","Approx. 59–66 min","約59～66分","约59–66分钟","約59–66分鐘"],
  transfer: ["환승 안내","Transfer","乗換","换乘","轉乘"],
  once: ["서울역에서 1회","Once at Seoul Stn","ソウル駅で1回","首尔站换乘1次","首爾站轉乘1次"],
  lines: ["이용 노선","Routes","路線","路线","路線"],
  cabFare: ["요금 · 1대","Fare per car","1台の運賃","每车车费","每車車費"],
  meter: ["미터 요금","Metered","メーター制","按表计费","按錶計費"],
  drive: ["차량 경로","Driving route","車のルート","行车路线","行車路線"],
  eta: ["예상 시간","Travel time","所要時間","预计时间","預計時間"],
  mapTime: ["차량 경로에서 확인","See driving route","車のルートで確認","查看行车路线","查看行車路線"],
  domestic: ["국내선","Domestic","国内線","国内航站楼","國內航廈"],
  international: ["국제선","International","国際線","国际航站楼","國際航廈"],
  basis: ["철도는 공항과 서울역 사이 일반열차 기준입니다. 4호선 환승과 도보 시간은 별도이며, 운임과 시간표는 출발 전 확인해 주세요.","Rail figures cover the all-stop train between the airport and Seoul Station. Allow extra time for Line 4 and walking. Check fares and schedules before leaving.","鉄道は空港とソウル駅の間の一般列車が基準です。4号線への乗換と徒歩は別途。出発前に運賃と時刻表をご確認ください。","铁路信息为机场与首尔站间的普通列车，不含4号线换乘与步行时间。出发前请确认票价及时刻表。","鐵路資訊為機場與首爾站間的普通列車，不含4號線轉乘與步行時間。出發前請確認票價及時刻表。"],
};
const airportIllustrations={
  rail:'<path class="airport-icon-wash" d="M14 9h20v20H14z"/><rect x="11" y="6" width="26" height="31" rx="7"/><path d="M17 6V3h14v3M11 23h26M24 12v11M17 12h14M16 37l-5 7M32 37l5 7M15 41h18"/><circle cx="18" cy="30" r="1.5"/><circle cx="30" cy="30" r="1.5"/>',
  bus:'<path class="airport-icon-wash" d="M13 12h22v14H13z"/><rect x="10" y="6" width="28" height="34" rx="5"/><path d="M16 6V3h16v3M15 12h18v14H15zM24 12v14M6 15v9M42 15v9M6 19h4M38 19h4M15 40v4M33 40v4M17 35h14"/><path d="M14 31h4M30 31h4"/>',
  taxi:'<path class="airport-icon-wash" d="m15 14-4 12h26l-4-12Z"/><path d="m8 26 5-13h22l5 13M8 26h32v12H8zM7 23H4M41 23h3M18 13V8h12v5M24 17v9M12 38v5h5v-5M31 38v5h5v-5M13 31h4M31 31h4M21 33h6"/>',
  arrival:'<path class="airport-icon-wash" d="m7 12 14 9 15-2 5 4-18 5-9-6Z"/><path d="m5 11 5 1 10 8 14-1 7 5-17 5-10-7-7-1-2-10ZM21 21l-2 9 4 1 7-10M6 40h36M32 34l5 3 3-5"/>',
  departure:'<path class="airport-icon-wash" d="m6 23 7 3 22-14 6 2-12 15-16 4Z"/><path d="m5 23 5-1 6 3 18-13 8 2-14 16-15 4-6-5-2-6ZM21 22l-5-10 4-2 10 6M6 40h36M33 5h7v7M33 12l7-7"/>'
};
const airportIllustration=id=>`<svg class="airport-illustration" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${airportIllustrations[id]}</svg>`;
const airportFactIcon=id=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${id==='fare'?'<circle cx="12" cy="12" r="9"/><path d="m6.5 8 2.75 9L12 9l2.75 8 2.75-9M6 12h12"/>':'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'}</svg>`;
const airportRecommendations={
  rail:['요금 절약 추천','Budget pick','費用重視に','省钱推荐','省錢推薦'],
  bus:['환승 줄이기','Fewer changes','乗換を減らす','减少换乘','減少轉乘'],
  taxi:['짐·일행 많을 때','Groups & bags','荷物・同行者が多い方','多人·行李多','多人・行李多']
};

export function tripChoices({t,icon}) {
  const choices = ['arrival','departure'].map(direction => {
    const id = 'airport-' + direction;
    const arriving = direction === 'arrival';
    return `<a class="trip-choice" href="#${id}" data-go="${id}">
      <span class="trip-direction">${arriving ? airportIllustration('arrival') : icon('home')}${icon('arrow_forward')}${arriving ? icon('home') : airportIllustration('departure')}</span>
      <strong>${t(sections[id][2])}</strong><small>${t(airportLabels[direction])} ›</small></a>`;
  }).join('');
  return `<nav class="trip-choices" aria-label="${t(travelLabels.direction)}">${choices}</nav>`;
}

export function tripScreen(direction, {t,icon,link,escape,stepList,language}) {
  const arriving = direction === 'arrival';
  const label = key => t(airportLabels[key]);
  const fare = amount => new Intl.NumberFormat(language,{style:'currency',currency:'KRW',maximumFractionDigits:0}).format(amount);
  const action = (title,url,symbol='schedule') => link(title,url,symbol,'hotel-btn');
  const copy = (value,title) => `<button type="button" class="hotel-btn" data-copy="${escape(value)}">${icon('content_copy')}${title}</button>`;
  const operator = 'https://www.airportlimousine.co.kr/sub/sub01.php?cat_no=';
  const busLinks = [[6015,arriving ? 47 : 46],[6001,arriving ? 4 : 3]].map(([route,page]) =>
    action(`${route} ${t(travelLabels.busInfo)}`,operator + page)).join('');
  function railLinks(icn) {
    const schedules = !arriving ? [['Seoul Station','https://www.airportrailroad.com/train/normal/info/010']]
      : icn ? [['T1',rail.terminal1],['T2',rail.terminal2]] : [['GMP',rail.gimpo]];
    return schedules.map(([code,url]) => action(`${code} ${t(travelLabels.allStop)}`,url)).join('') +
      (icn ? action(t(travelLabels.express),rail.express) : '') +
      action(t(travelLabels.railInfo),'https://www.airportrailroad.com/train/normal/introduce','map') +
      action(t(guestUI.faresOfficial),'https://www.airportrailroad.com/train/normal/fare','payments');
  }
  function driverInfo(icn) {
    const terminals = icn ? [['T1','인천국제공항 제1여객터미널'],['T2','인천국제공항 제2여객터미널']]
      : [[label('domestic'),'김포국제공항 국내선청사'],[label('international'),'김포국제공항 국제선청사']];
    const driver = arriving ? `<p lang="ko">${address[0]}</p>${copy(address[0],t(ui.copyTaxi))}`
      : terminals.map(([name,point]) => `<p lang="ko">${point}</p>${copy(point,name+' · '+t(ui.copy))}`).join('');
    const links = terminals.map(([name,point]) => {
      const [origin,destination] = arriving ? [point,address[0]] : [address[0],point];
      const params = new URLSearchParams({api:'1',origin,destination,travelmode:'driving'});
      return action(name+' · '+label('drive'),'https://www.google.com/maps/dir/?'+params,'map');
    }).join('');
    return `<div class="driver-destination"><b>${label('driver')}</b>${driver}</div><div class="transport-actions">${links}</div>`;
  }
  function compare(code,airport,train) {
    const icn = code === 'icn';
    const endPoints = [t(travelLabels[airport]),t(brand)];
    if (!arriving) endPoints.reverse();
    const method = (mode,title,facts,content) => `<details class="trip-method" data-method="${direction}-${code}-${mode}">
      <summary><span class="trip-heading">${airportIllustration(mode)}<strong>${title}</strong>
        <small>${t(airportRecommendations[mode])}</small>
        <span class="trip-toggle"><span>${label('routeShow')}</span><span>${label('routeHide')}</span>${icon('expand_more')}</span></span>
        <span class="trip-facts">${facts.map(([name,value],i)=>`<span><small>${airportFactIcon(i?'time':'fare')}${name}</small><b>${value}</b></span>`).join('')}</span>
      </summary>
      <div class="trip-panel"><h3>${endPoints.join(' → ')}</h3>${content}
        ${arriving ? `<a class="trip-walk" href="#transport" data-go="transport">${icon('directions_walk')}${t(sections.transport[2])} ↗</a>` : ''}
        <button type="button" class="trip-close" data-close-route>${label('routeClose')} ↑</button>
      </div></details>`;
    const trainFacts = [[label('seoulFare'),icn ? fare(4750)+'–'+fare(5350) : fare(1750)],
      icn ? [label('seoulTime'),label('railTime')] : [label('transfer'),label('once')]];
    const trainGuide = `<p class="trip-route">${t(arriving ? guestUI.railIn : guestUI.railOut)}</p>${stepList(train)}
      <p>${t(guestUI.trainOnly)}${icn ? ` · T1 ${fare(4750)} / T2 ${fare(5350)}` : ''}</p><div class="transport-actions">${railLinks(icn)}</div>`;
    const busGuide = `<p class="trip-route">${arriving ? '6015 T1 5B-2 / T2 28 · 6001 T1 5B-4 / T2 29' : '02679 · '+t(guestUI.walkBus)}</p>
      ${stepList(arriving ? guide.airportBusIn : guide.airportBusOut)}<div class="transport-actions">${busLinks}</div>`;
    const taxi = arriving ? guide.airportTaxiIn : guide.airportTaxiOut;
    const taxiGuide = `${stepList(taxi)}<p>${t(guestUI.taxiMeter)}</p>${driverInfo(icn)}`;
    return `<div class="trip-methods" data-airport-option="${code}">
      ${method('rail',label('rail'),trainFacts,trainGuide)}
      ${icn ? method('bus',label('bus'),[[t(guestUI.fare),fare(17000)],[label('lines'),'6015 · 6001']],busGuide) : ''}
      ${method('taxi',t(taxi.title),[[label('cabFare'),label('meter')],[label('eta'),label('mapTime')]],taxiGuide)}
    </div>`;
  }
  const options = [['icn','incheon',arriving ? guide.incheon : guide.toIncheon],['gmp','gimpo',arriving ? guide.gimpo : guide.toGimpo]];
  return `<div class="transport-stack trip-options" role="region" aria-label="${label('compare')}">
    <fieldset class="airport-picker"><legend>${t(travelLabels.chooseAirport)}</legend>
      ${options.map(([code,key],i) => `<label><input type="radio" name="airport-${direction}" value="${code}"${i === 0 ? ' checked' : ''}><span>${t(travelLabels[key])} <small lang="en">${code.toUpperCase()}</small></span></label>`).join('')}
    </fieldset>
    ${options.map(args=>compare(...args)).join('')}
    <p class="trip-note">${label('basis')}</p>
    ${arriving ? '' : `<p class="trip-note">${label('flightNote')}</p>`}
    <a class="trip-back" href="#airport" data-go="airport">${icon('arrow_back')}${t(travelLabels.airportBack)}</a>
  </div>`;
}
