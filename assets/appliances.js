import {categories, sections, ui} from './data.js';
import {guide} from './guide.js';
import {guestUI} from './guest-extras.js';
import {photoStrip} from './photo-strip.js';

export const applianceLabels = {
  quick: ['자주 찾는 사용법','Common tasks','よく使う操作','常用操作','常用操作'],
  spaces: ['공간별 가전','Appliances by space','場所別の家電','按区域查看','依空間查看'],
  steps: ['사용 순서','How to use','使い方','使用步骤','使用步驟'],
  example: ['LG전자 리모컨 예시입니다. 실제 버튼 위치는 다를 수 있어요.','LG remote examples. Button positions may vary.','LGのリモコンの例です。実際のボタン位置は異なる場合があります。','LG遥控器示意图，实际按键位置可能不同。','LG遙控器示意圖，實際按鍵位置可能不同。'],
  source: ['그림 출처 보기','View illustration source','図の出典を見る','查看图片来源','查看圖片來源'],
  adjust: ['희망 온도 조절','Temperature setting','温度調節','调节温度','調節溫度'],
  mode: ['운전 모드 선택','Mode selection','運転モードの選択','选择模式','選擇模式'],
  counter: ['공용 주방 조리대','Kitchen counter','共用キッチンのカウンター','公共厨房台面','共用廚房檯面'],
  laundry: ['세탁 공간','Laundry area','ランドリー','洗衣区','洗衣區'],
  laundryHint: ['이용 방법이 궁금하시면 예약 플랫폼 메시지로 문의해 주세요.',
    'The washer and dryer are in the shared kitchen. Check the posted instructions or message your host on the booking platform before use.',
    '洗濯機と乾燥機は共用キッチンにあります。利用条件は掲示または予約サイトのメッセージでご確認ください。',
    '洗衣机和烘干机位于公共厨房。使用前请查看现场说明或通过预订平台咨询。','洗衣機和烘乾機位於共用廚房。使用前請查看現場說明或透過訂房平台詢問。'],
};

const kitchenPhotos = [['kitchen-2',applianceLabels.counter],['kitchen-1',categories.kitchen]];
export const devices = {
  climate: {
    title: guide.climate.title,
    quick: ['냉난방 조절','Adjust the AC','冷暖房の調節','调节空调','調節空調'],
    photos: [['manuals/ac-adjust',applianceLabels.adjust],['manuals/ac-mode',applianceLabels.mode]],
    steps: [
      ['객실에 비치된 에어컨 리모컨으로 전원을 켜세요.','Turn on the AC with the remote in your room.','客室のリモコンでエアコンの電源を入れます。','用客房内的遥控器打开空调。','用客房內的遙控器開啟空調。'],
      ['운전 모드를 확인하고 온도 버튼으로 희망 온도를 맞춰 주세요.','Check the mode and use the temperature buttons to set your preferred temperature.','運転モードを確認し、温度ボタンで希望の温度に設定します。','确认模式后，用温度键调至所需温度。','確認模式後，用溫度鍵調至所需溫度。'],
      ['체크아웃할 때 전원을 꺼 주세요.','Switch it off at check-out.','チェックアウト時は電源を切ってください。','退房时请关闭空调。','退房時請關閉空調。'],
    ],
  },
  microwave: {
    title: ['전자레인지','Microwave','電子レンジ','微波炉','微波爐'],
    quick: ['음식 데우기','Reheat food','食品を温める','加热食物','加熱食物'],
    photos: kitchenPhotos,
    steps: [
      ['공용 주방 창가 쪽 흰색 전자레인지를 사용하세요.','Find the white microwave near the kitchen window.','共用キッチンの窓側にある白い電子レンジを使います。','使用公共厨房窗边的白色微波炉。','使用共用廚房窗邊的白色微波爐。'],
      ['음식을 전자레인지용 용기에 담고 금속이나 포일은 빼 주세요.','Use a microwave-safe dish and remove metal and foil.','電子レンジ対応の容器に移し、金属やアルミホイルを取り除きます。','请使用微波炉专用容器，去除金属及锡纸。','請使用微波爐專用容器，移除金屬及鋁箔。'],
      ['문을 닫고 시간을 짧게 설정해 데운 뒤, 안에 튄 음식은 닦아 주세요.','Close the door and heat in short intervals. Wipe away any spills.','扉を閉め、短時間ずつ温めます。使用後は汚れを拭き取ってください。','关门后分次短时加热，用后请擦净污渍。','關門後分次短時間加熱，用後請擦拭乾淨。'],
    ],
    note: guide.kitchen.text,
  },
  kettle: {
    title: ['전기포트','Electric kettle','電気ケトル','电热水壶','電熱水壺'],
    quick: ['물 끓이기','Boil water','お湯を沸かす','烧水','煮水'],
    photos: kitchenPhotos,
    steps: [
      ['싱크대 왼쪽의 흰색 전기포트를 받침대에서 들어 올리세요.','Lift the white kettle to the left of the sink off its base.','シンク左の白いケトルを台から外します。','拿起水槽左侧底座上的白色电热水壶。','拿起水槽左側底座上的白色電熱水壺。'],
      ['물만 넣고 최대 수위선을 넘지 않도록 해 주세요.','Fill with water only, below the maximum line.','水だけを上限線以下まで入れます。','只加清水，请勿超过最高水位线。','只加清水，請勿超過最高水位線。'],
      ['뚜껑을 닫고 받침대에 올려 전원을 켜세요. 물이 끓으면 손잡이를 잡고 따라 주세요.','Close the lid, place the kettle on its base and switch it on. Use the handle to pour.','ふたを閉じ、台に戻して電源を入れます。沸いたら取っ手を持って注ぎます。','合上壶盖，放回底座并打开开关。水开后握住手柄倒水。','蓋上壺蓋，放回底座並開啟電源。水滾後握住把手倒水。'],
    ],
  },
  fridge: {
    title: ['공용 냉장고','Shared fridge','共用冷蔵庫','共用冰箱','共用冰箱'],
    photos: [['kitchen-1',categories.kitchen],['kitchen-3',categories.kitchen]],
    steps: [
      ['세탁기 왼쪽의 냉장고를 이용하세요.','The fridge is to the left of the washer.','洗濯機の左側に冷蔵庫があります。','冰箱在洗衣机左侧。','冰箱在洗衣機左側。'],
      ['음식은 밀폐 용기에 담고, 다른 투숙객의 음식과 구분해 보관해 주세요.','Seal your food and keep it separate from other guests’ items.','食品は密閉し、ほかの方の食品と分けて保管してください。','食物请密封保存，并与其他住客的食物分开放置。','食物請密封保存，並與其他旅客的食物分開放置。'],
      ['체크아웃 전에 남은 음식을 챙겨 주세요.','Take your food with you at check-out.','チェックアウト時に食品をお持ち帰りください。','退房前请带走剩余食物。','退房前請帶走剩餘食物。'],
    ],
  },
  wash: {
    title: ['세탁기·건조기','Washer & dryer','洗濯機・乾燥機','洗衣机和烘干机','洗衣機與烘乾機'],
    quick: ['세탁·건조하기','Wash & dry','洗濯・乾燥','洗衣和烘干','洗衣與烘乾'],
    photos: [['kitchen-1',guestUI.washerPhoto],['kitchen-3',categories.kitchen]],
    note: applianceLabels.laundryHint,
    steps: [
      ['냉장고 옆 아래쪽이 세탁기, 위쪽이 건조기입니다. 먼저 현장 이용 안내를 확인하세요.','Beside the fridge, the washer is below and the dryer is above. Check the posted instructions first.','冷蔵庫の横、下が洗濯機、上が乾燥機です。まず現地の案内をご確認ください。','冰箱旁下方为洗衣机，上方为烘干机。请先查看现场说明。','冰箱旁下方為洗衣機，上方為烘乾機。請先查看現場說明。'],
      ['주머니를 비우고 세탁물을 넣은 뒤 의류 라벨에 맞는 코스를 선택해 시작하세요.','Empty your pockets, load the washer and start a cycle suited to the care labels.','ポケットを空にして洗濯物を入れ、洗濯表示に合うコースで開始します。','清空口袋，放入衣物，按洗涤标签选择程序并启动。','清空口袋，放入衣物，依洗滌標籤選擇行程並啟動。'],
      ['세탁이 끝나면 건조기 사용이 가능한 옷만 위쪽 기기로 옮겨 건조하세요.','When the wash finishes, move only tumble-dryable items to the upper machine and start drying.','洗濯後、乾燥機対応の衣類だけを上の機器に移して乾燥します。','洗好后只将可烘干的衣物移入上方机器进行烘干。','洗好後只將可烘乾的衣物移入上方機器進行烘乾。'],
    ],
  },
};

const groups = {
  'room-devices': {title:ui.roomAppliances, symbol:'bedroom', ids:['climate']},
  'kitchen-devices': {title:categories.kitchen, symbol:'kitchen', ids:['microwave','kettle','fridge']},
  'laundry-devices': {title:applianceLabels.laundry, symbol:'wash', ids:['wash']},
};
const shortcuts = ['wash','microwave','climate','kettle'];
const route = id => 'appliance-' + id;
export const applianceRoutes = [...Object.keys(groups),...Object.keys(devices).map(route)];

const symbols = {
  bedroom: '<path d="M2 18V6m0 9h20v5m-20-2v2m1-9h6v4m0-6h10a3 3 0 0 1 3 3v3"/>',
  kitchen: '<path d="M4 4h16v16H4zM4 9h16M7 6.5h.01m3 0h.01m4 0h3M7 12h10v5H7zM7 20v1m10-1v1"/>',
  wash: '<path d="M3 3h18v18H3zM3 8h18M6 5.5h2m8 0h1M12 11a3.5 3.5 0 1 0 .01 0zm-3 3.5q1.5-1 3 0t3 0"/>',
  microwave: '<path d="M3 6h18v12H3zM6 9h9v6H6zm12 1h.01m0 4h.01"/>',
  kettle: '<path d="M7 10l-4-3H2l4 8c.8 2.8 2.8 4 6 4h3c2 0 3-1 3-3v-6h-1m-9-3h8m-4-3v3M7 10h10V7m1 3h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M8 21h10"/>',
  climate: '<path d="M3 5h18v10H3zM6 12h12m-9 5v3m6-3v3m3-12h.01"/>',
  fridge: '<path d="M5 3h14v18H5zM5 10h14M8 6v2m0 5v3"/>'
};

function symbol(id) {
  return `<svg class="ap-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${symbols[id]}</svg>`;
}

export function appliancePage(page,t,icon,img) {
  const labels = applianceLabels;
  const heading = (title,kicker='') => `<header class="ap-heading">${kicker ? `<p>${kicker}</p>` : ''}
    <h2 id="appliancesTitle" tabindex="-1">${t(title)}</h2></header>`;
  const back = (id,title) => `<a class="ap-back" href="#${id}" data-go="${id}">${icon('arrow_back')}${t(title)}</a>`;
  const row = (id,key,title,note='') => `<a class="ap-row" href="#${id}" data-go="${id}">
    <span class="ap-sym">${symbol(key)}</span><span><strong>${t(title)}</strong>${note ? `<small>${note}</small>` : ''}</span>${icon('chevron_right')}</a>`;
  if (page === 'appliances') {
    const quick = shortcuts.map(id => `<a class="ap-shortcut" href="#${route(id)}" data-go="${route(id)}">
      ${symbol(id)}<strong>${t(devices[id].quick)}</strong>${icon('chevron_right')}</a>`).join('');
    const spaces = Object.entries(groups).map(([id,group]) =>
      row(id,group.symbol,group.title,group.ids.map(key => t(devices[key].title)).join(' · '))).join('');
    return `${heading(sections.appliances[2],sections.appliances[1])}
      <nav class="ap-block" aria-label="${t(labels.quick)}"><h3>${t(labels.quick)}</h3><div class="ap-shortcuts">${quick}</div></nav>
      <nav class="ap-block" aria-label="${t(labels.spaces)}"><h3>${t(labels.spaces)}</h3>${spaces}</nav>`;
  }
  const group = groups[page];
  if (group) {
    return back('appliances',sections.appliances[2]) + heading(group.title)
      + group.ids.map(id => row(route(id),id,devices[id].title)).join('');
  }
  const id = page.slice('appliance-'.length);
  const device = devices[id];
  const [spaceId,space] = Object.entries(groups).find(([,item]) => item.ids.includes(id));
  const photos = [[device.photos[0][0],id === 'climate' ? device.photos[0][1] : device.title],device.photos[1]];
  const credit = id === 'climate' ? `<p class="ap-source">${t(labels.example)}
    <a href="https://www.lge.co.kr/support/solutions-20152966563275" target="_blank" rel="noopener noreferrer">${t(labels.source)} ↗</a></p>` : '';
  return `${back(spaceId,space.title)}${heading(device.title)}
    <section class="ap-block"><h3>${t(labels.steps)}</h3>
      <ol class="ap-steps">${device.steps.map(step => `<li>${t(step)}</li>`).join('')}</ol></section>
    ${device.note ? `<p class="ap-note">${t(device.note)}</p>` : ''}
    <div class="ap-photos ap-${id}">${photoStrip(photos,t,img)}</div>${credit}`;
}
