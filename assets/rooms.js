import {categories, photoGroups, ui} from './data.js';
import {guestUI} from './guest-extras.js';

export const roomLabels = {
  browse: ['객실별 사진','View rooms','客室別の写真','按房型查看','按房型查看'],
  back: ['객실 목록으로','All rooms','客室一覧へ','返回客房列表','返回客房清單'],
  spaces: ['공용 공간과 입구','Shared spaces & entrance','共用スペースと入口','公共空间与入口','公共空間與入口'],
  allPhotos: ['전체 사진','All photos','すべての写真','全部照片','全部相片'],
  maxGuests: ['최대 {n}인','Up to {n} guests','最大{n}名','最多{n}人','最多{n}人'],
  oneGuest: ['1인 전용','1 guest','1名用','限1人','限1人'],
  bedroom: ['객실','Room','客室','客房','客房'],
  capacity: ['최대 인원','Max. guests','定員','最多入住','最多入住'],
  bed: ['침대','Beds','ベッド','床型','床型'],
  single: ['싱글 침대 1개','1 single bed','シングルベッド1台','1张单人床','1張單人床'],
  double: ['더블 침대 1개','1 double bed','ダブルベッド1台','1张双人床','1張雙人床'],
  bedding: ['더블 침구 2세트','2 double futons','ダブル布団2組','2套双人床褥','2套雙人床褥'],
  bunk: ['상·하단 더블 침대','Double beds on both levels','上下段ともダブルベッド','上下铺均为双人床','上下舖均為雙人床'],
  shared: ['공용','Shared','共用','共用','共用'],
  private: ['전용','Private','専用','独立','獨立'],
  pod: ['1인 캡슐','Single capsule','1名用カプセル','单人胶囊','單人膠囊'],
  bathExample: ['객실 전용 욕실 예시','Example private bathroom','客室専用バスルームの一例','客房独立浴室示例','客房獨立浴室範例'],
};

export const rooms = {
  capsule: {
    capacity: 1, bed: 'single',
    description: ['여성 전용 공간에 마련된 1인 캡슐입니다. 짐은 개인 사물함에 보관하고, 욕실은 캡슐 투숙객끼리 함께 사용합니다.',
      'Each capsule sleeps one in a women-only space. Store your bags in a personal locker and share the bathroom with other capsule guests.',
      '女性専用の1名用カプセルです。荷物は個人ロッカーへ。バスルームはカプセル宿泊者専用の共用です。',
      '女性专用区内的单人胶囊，配有个人储物柜。浴室由胶囊住客共用。','女性專區內的單人膠囊，附個人置物櫃。浴室由膠囊住客共用。'],
  },
  suite: {
    capacity: 4, bed: 'bedding',
    description: ['낮은 단 위에 더블 침구 두 세트를 나란히 놓았습니다. 창가 테이블에서는 남산이 내다보입니다.',
      'Two double futons sit side by side on a low platform. The window table looks out over Namsan.',
      '低い小上がりにダブルの布団を2組並べました。窓際のテーブルから南山を望めます。',
      '低矮的地台上并排铺有两套双人床褥。坐在窗边桌旁就能望见南山。','低矮的地台上並排鋪有兩套雙人床褥。坐在窗邊桌旁就能望見南山。'],
  },
  premium: {
    capacity: 4, bed: 'bunk',
    description: ['2층 침대 맞은편에 여럿이 둘러앉을 수 있는 테이블과 전신 거울이 있습니다. 위아래 모두 더블 사이즈입니다.',
      'A table for the group and a full-length mirror face the bunk bed. Both levels have double mattresses.',
      '二段ベッドの向かいにはテーブルと姿見があります。ベッドは上下段ともダブルサイズです。',
      '双层床对面设有多人桌和全身镜，上下铺均为双人床。','雙層床對面設有多人桌和全身鏡，上下舖均為雙人床。'],
  },
  deluxe: {
    capacity: 4, bed: 'bunk',
    description: ['창가에 작은 원형 테이블이 있는 객실입니다. 2층 침대의 위아래에 각각 더블 매트리스가 놓여 있습니다.',
      'A small round table sits by the window. The bunk bed has a double mattress on each level.',
      '窓際に小さな丸テーブルがあります。二段ベッドの上下段にダブルマットレスを備えています。',
      '窗边摆放着小圆桌，双层床上下铺各有一张双人床垫。','窗邊擺放著小圓桌，雙層床上下舖各有一張雙人床墊。'],
  },
  double: {
    capacity: 2, bed: 'double',
    description: ['창가에 더블 침대 하나를 두었습니다. 침대 옆에는 거울과 조명이 있는 작은 책상이 있습니다.',
      'A double bed sits by the window, next to a small desk with a mirror and a lamp.',
      '窓際にダブルベッドが1台あり、ベッドの横には鏡と照明付きの小さなデスクがあります。',
      '窗边有一张双人床，床旁的小书桌配有镜子和台灯。','窗邊有一張雙人床，床旁的小書桌附有鏡子和檯燈。'],
  },
};

const signs = ['<svg class="room-sign" width="20" height="34" viewBox="0 0 20 34" aria-hidden="true" focusable="false"><g id="room-sign-woman"><circle cx="10" cy="4" r="2.6"/><path d="m2 19 3.1-8.2a3 3 0 0 1 2.8-2h4.2a3 3 0 0 1 2.8 2L18 19M8 14l-3.1 9.6h10.2L12 14M8 24v8m4-8v8"/></g></svg>', '<svg class="room-sign" width="41" height="34" viewBox="0 0 41 34" aria-hidden="true" focusable="false"><use href="#room-sign-woman"/><g transform="translate(21)"><circle cx="10" cy="4" r="2.6"/><path d="M3.5 19v-6.6a3.6 3.6 0 0 1 3.6-3.6h5.8a3.6 3.6 0 0 1 3.6 3.6V19M6.7 14v18m6.6-18v18M10 21v11"/></g></svg>'];
const beds = {
  single: '<svg class="room-bed" viewBox="0 0 70 48" width="70" height="48" aria-hidden="true" focusable="false"><path d="M21 25V12a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v13M21 23h24l5 12H16l5-12ZM16 35v5h34v-5M18 40v3m30-3v3"/><rect x="26" y="15" width="14" height="6" rx="2"/><path d="M19 29h28"/></svg>',
  double: '<svg class="room-bed" viewBox="0 0 70 48" width="70" height="48" aria-hidden="true" focusable="false"><path d="M13 25V12a2 2 0 0 1 2-2h39a2 2 0 0 1 2 2v13M13 23h43l6 12H7l6-12ZM7 35v5h55v-5M10 40v3m49-3v3"/><rect x="17" y="15" width="15" height="6" rx="2"/><rect x="36" y="15" width="15" height="6" rx="2"/><path d="M10 29h49"/></svg>',
  bunk: '<svg class="room-bed" viewBox="0 0 70 48" aria-hidden="true"><path d="M7 4v40M63 4v40M7 15h56v5H7zm0 19h56v5H7zM44 5v38M55 5v38M44 26h11M44 10h11"/><rect x="11" y="10" width="16" height="5" rx="2"/><rect x="11" y="29" width="16" height="5" rx="2"/></svg>',
};
beds.bedding = beds.double + beds.double;

// Lead with the beds or the entrance and pair photos of similar proportions.
const order = {
  suite: [3,1,2,4,5], deluxe: [2,1,3], double: [2,1,3], capsule: [4,1,2,3],
  kitchen: [3,1,2], arrival: [3,1,4,5,6,2],
};
function album(id) {
  return order[id]?.map(number => photoGroups[id][number-1]) ?? photoGroups[id];
}

const spaces = ['lounge','kitchen','arrival','hall'];
const portrait = new Set(['capsule-3','kitchen-3','lounge-4','arrival-1','arrival-4','arrival-5','arrival-6']);
const label = id => id === 'all' ? roomLabels.allPhotos : categories[id];

function spaceLinks(t, current) {
  return `<nav class="room-filters" aria-label="${t(roomLabels.spaces)}">${['all',...spaces].map(id =>
    `<a href="#gallery-${id}" data-go="gallery-${id}" ${id === current ? 'aria-current="page"' : ''}>${t(label(id))}</a>`).join('')}</nav>`;
}

function roomIndex(t, icon) {
  const card = id => {
    const {bed,capacity} = rooms[id];
    const name = id === 'capsule' ? roomLabels.pod : categories[id];
    return `<a class="room-choice" href="#gallery-${id}" data-go="gallery-${id}">
      ${icon('chevron_right')}<span class="room-beds">${beds[bed]}</span>
      <strong>${t(name)}</strong><small>${t(roomLabels[bed])}</small>
      <small>${capacity === 1 ? t(roomLabels.oneGuest) : t(roomLabels.maxGuests).replace('{n}',capacity)}</small></a>`;
  };
  const group = (heading, bath, ids, sign) => `<section class="room-group">
    <h3>${sign}<span>${t(heading)} <small>(${t(bath)})</small></span></h3>${ids.map(card).join('')}</section>`;
  return `${group(guestUI.womenOnly, guestUI.sharedBath, ['capsule'], signs[0])}
    ${group(guestUI.privateRooms, guestUI.privateBath, ['suite','premium','deluxe','double'], signs[1])}
    <h3 class="space-title">${t(roomLabels.spaces)}</h3>${spaceLinks(t)}`;
}

function roomSummary(room, shared, t) {
  const facts = [[roomLabels.capacity,room.capacity],[roomLabels.bed,t(roomLabels[room.bed])],
    [guestUI.bath,t(shared ? roomLabels.shared : roomLabels.private)]];
  return `<p class="room-lead">${t(room.description)}</p>
    <dl class="room-facts">${facts.map(([name,value]) => `<div><dt>${t(name)}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
}

function photoSection(title, photos, img, t) {
  return `<section class="room-album"><h3>${title}</h3><div class="room-images">${photos.map((name,i) => {
    const vertical = portrait.has(name);
    return `<button type="button" data-gallery-photo="${name}" data-caption="${title}" aria-label="${title} · ${t(ui.photo)} ${i+1}">
      <img src="${img(name,true)}" alt="" width="${vertical ? 507 : 760}" height="${vertical ? 760 : 507}" loading="lazy" decoding="async"></button>`;
  }).join('')}</div></section>`;
}

export function galleryContent(group, t, icon, img) {
  if (!group) return roomIndex(t,icon);
  const room = rooms[group];
  const shared = group === 'capsule';
  const back = `<a class="room-back" href="#gallery" data-go="gallery">${icon('arrow_back')}${t(roomLabels.back)}</a>`;
  if (!room) {
    const ids = group === 'all' ? Object.keys(photoGroups) : [group];
    return back + spaceLinks(t,group) + ids.map(id => photoSection(t(categories[id]),album(id),img,t)).join('');
  }
  const bedroom = album(group);
  const sections = [
    [t(categories[group]),group === 'suite' ? bedroom.slice(0,4) : bedroom],
    [t(guestUI.bath),group === 'suite' ? bedroom.slice(4) : photoGroups[shared ? 'capsule-bath' : 'room-bath']],
    [t(categories.lounge),photoGroups.lounge],
    [t(categories.kitchen),album('kitchen')],
  ];
  const filters = [t(ui.all),t(roomLabels.bedroom),...sections.slice(1).map(([title]) => title)];
  return `${back}${roomSummary(room,shared,t)}
    <div class="room-filters">${filters.map((name,i) =>
      `<button type="button" data-category="${i}" aria-pressed="${i === 0}">${name}</button>`).join('')}</div>
    ${sections.map(([title,names],i) => photoSection(i === 1 && !shared && group !== 'suite' ? t(roomLabels.bathExample) : title,names,img,t)).join('')}`;
}
