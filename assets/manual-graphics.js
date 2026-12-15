// The position of each marker is tied to its source photo, in a 420 × 300 viewport.
// The same accessible figure is used in the carousel and the pinch-zoom viewer.
export function controlFigure(slide, phrase, esc, title) {
  const file = slide.image.split('/').pop().split('.')[0];
  const red = '#d51920';
  const text = (x,y,s,size=19,fill='#242423',weight=700) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="middle" fill="${fill}">${esc(s)}</text>`;
  const rect = (x,y,w,h,r=8,fill='white',stroke='none',width=0)=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const focus = (x,y,w,h,r=6)=>rect(x,y,w,h,r,'none','#fff',9)+rect(x,y,w,h,r,'none',red,5);
  const arrow = (ax,ay,bx,by) => {
    const angle = Math.atan2(by-ay,bx-ax)*180/Math.PI;
    const len = Math.hypot(ax-bx,ay-by);
    return `<g class="control-arrow" transform="translate(${bx} ${by}) rotate(${angle})" stroke-linejoin="round">
      <path fill="${red}" stroke="white" stroke-width="2" d="M0 0 -23 -13 -23 -5 H-${len} v10 H-23 V13 Z"/></g>`;
  };
  const pin = (x,y,n)=>`<circle cx="${x}" cy="${y}" r="14" fill="${red}" stroke="white" stroke-width="2"/>`+text(x,y+6,String(n),17,'white');
  const figure = (x,y,w,h,overlay) =>
    `<span class="control-art" aria-hidden="true">
      <img alt="${esc(title)}" src="${esc(slide.image)}" draggable="false" decoding="async"
        style="left:${100*x/420}%;top:${100*y/300}%;width:${100*w/420}%;height:${100*h/300}%">
      <svg viewBox="0 0 420 300" focusable="false">${overlay}</svg></span>`;
  const locale = phrase('ko','en','ja','zh','zh-TW');
  const translated = locale!=='ko';
  const compact = (x,y,word,width,size,ink='#242423')=>{
    const units=Array.from(word).reduce((sum,c)=>sum+(c.charCodeAt(0)<128?0.57:1),0);
    return text(x,y,word,Math.min(size,Math.max(6,width/units)).toFixed(1),ink);
  };
  // Localized faceplates are rendered as SVG text at the original
  // control positions. The physical appliance photos stay available to match.
  function remoteFace() {
    const cool=phrase('냉방','Cool','冷房','制冷','冷房');
    const options=phrase('부가기능','Options','設定','选项','選項');
    const ok=phrase('확인','OK','決定','确认','確認');
    return rect(77,62,78,28,0,'#050505')+text(116,81,cool,15,'white')+
      rect(104,128,26,27,13,'white','#333',1)+compact(117,145,mode,23,10)+
      rect(134,149,24,21,10)+compact(146,162,phrase('무풍','WindFree','無風','无风','無風'),23,10)+
      rect(91,210,51,21,2)+compact(116,219,options,48,10)+text(116,229,ok,9)+
      rect(77,261,80,15,0)+
      compact(97,272,phrase('온도','Temp','温度','温度','溫度'),37,11)+
      compact(136,272,phrase('풍량','Fan','風量','风量','風量'),37,11);
  }

  function laundryFace(wash){
    const terms = panelTerms[wash?'wash':'dry'].map(row=>phrase(...row));
    const bg=wash?'#fdfdfc':'#30302e', ink=wash?'#30302e':'#fff';
    const y=wash?81:91;
    const cx=wash?116:98, cy=wash?151:148, radius=wash?40:34;
    // Reveal only the original selector knob through the circular cutout.
    const mask = '<path fill-rule="evenodd" fill="'+bg+'" d="M11 '+y+'H411V216H11Z M'+
      `${cx-radius} ${cy}a${radius} ${radius} 0 1 0 ${radius*2} 0a${radius} ${radius} 0 1 0 -${radius*2} 0Z"/>`;
    const extra=wash ? '' : terms.slice(17,20).map((word,i)=>
      compact(246+i*46,110,word,43,8.5,ink)).join('');
    const display=rect(226,97,137,70,6,wash?'#eeeae5':'#151514')+extra+
      text(296,135,'–:––',22,ink)+
      compact(297,154,phrase('남은 시간','Time remaining','残り時間','剩余时间','剩餘時間'),111,11,ink);
    const start=rect(369,wash?95:111,30,30,6,bg)+
      '<g transform="translate('+(wash?384:387)+' '+(wash?110:126)+')" stroke="'+ink+'" stroke-width="2" fill="none" stroke-linecap="round"><path d="M-4 -7 A8 8 0 1 0 4 -7 M0 -10V-1"/></g>'+
      '<path fill="'+ink+'" d="M-8 -6l8 6 -8 6Z M3 -6h3v12h-3Z" transform="translate('+(wash?384:387)+' '+(wash?158:166)+')"/>';
    const slots=terms.slice(0,12);
    const lines=slots.map((word,i)=>{
      const x=i<6?(wash?41:36):(wash?194:183), top=wash?101:106, gap=wash?20:18;
      const primary=i===0;
      const label=word.split(/\s*\/\s*/);
      const baseline=top+(i%6)*gap;
      const color=primary?(wash?red:'#ffc6b5'):ink, width=i<6?(wash?54:48):(wash?62:74);
      if (label.length===2 && word.length>10) return compact(x,baseline-5,label[0],width,9,color)+compact(x,baseline+4,label[1],width,9,color);
      return compact(x,baseline,word,width,10.5,color);
    }).join('');
    const buttons = wash ? [
      phrase('물온도','Temp','水温','水温','水溫'),phrase('헹굼','Rinse','すすぎ','漂洗','漂洗'),phrase('예약','Delay','予約','预约','預約')
    ]:[
      phrase('시간','Time','時間','时间','時間'),phrase('건조','Level','乾燥度','程度','程度'),
      phrase('다림질','Iron','アイロン','熨烫','熨燙'),phrase('구김방지','Crease','しわ防止','防皱','防皺'),phrase('알림','Sound','通知音','提示音','提示音')
    ];
    const options=buttons.map((word,i)=>{
      const width=wash?42:27, x=(wash?233:225)+i*width;
      return rect(x,174,width-2,21,3,bg,wash?'#a09e99':'#777',.8)+compact(x+(width-2)/2,188,word,width-5,10,ink);
    }).join('');
    return rect(10,58,402,23,0)+rect(9,216,402,23,0)+mask+lines+display+options+start;
  }

  function dispenserFace(){
    const hot=phrase('온수','Hot','温水','热水','熱水'),filtered=phrase('정수','Water','常温','常温','常溫'),cold=phrase('냉수','Cold','冷水','冷水','冷水');
    const names=[
      [249,121,hot],[279,121,filtered],[310,121,cold],
      [250,160,phrase('용량','Vol.','水量','水量','水量')],
      [310,160,phrase('연속','Flow','連続','连续','連續')]
    ];
    const key=(x,y,s)=>'<circle cx="'+x+'" cy="'+(y-10)+'" r="12" fill="#ffffff" stroke="#888" stroke-width="1.5"/>'+compact(x,y-7,s,22,9);
    return '<circle fill="#f1f0ee" cx="279" cy="147" r="81"/>'+
      names.map(row=>key(...row)).join('')+
      text(250,177,'mL',8,'#62605e')+
      [1000,500,120].map((v,i)=>text(222,118+i*9,String(v),7)).join('')+
      [85,75,40].map((v,i)=>text(228,90+i*9,v+'°',7)).join('')+
      '<path fill="#434343" d="M279 181Q291 196 279 201Q267 196 279 181Z"/>';
  }

  const mode=phrase('모드','Mode','モード','模式','模式');
  const temp=phrase('온도','Temperature','温度','温度','溫度');
  const fan=phrase('풍량','Fan speed','風量','风量','風量');
  if (file.startsWith('remote-')) {
    const n=Number(file.at(-1));
    const key=[mode,phrase('온도','Temp','温度','温度','溫度'),phrase('풍량','Fan','風量','风量','風量')][n];
    const name=[mode,temp,fan][n];
    const detail=[
      phrase('냉방 / 난방','Cool / Heat','冷房 / 暖房','制冷 / 制热','冷房 / 暖房'),
      phrase('위로 ↑  아래로 ↓','Up ↑  Down ↓','上げる ↑  下げる ↓','调高 ↑  调低 ↓','調高 ↑  調低 ↓'),
      phrase('강하게 ↑  약하게 ↓','Faster ↑  Slower ↓','強 ↑  弱 ↓','强 ↑  弱 ↓','強 ↑  弱 ↓')
    ][n];
    const cx = [117,96,137][n], cy = n===0 ? 141 : 254;
    const mark = rect(cx-24,cy-18,48,36,12,'white','white',9)+
      rect(cx-24,cy-18,48,36,12,'white',red,5)+compact(cx,cy+5,key,40,16,red)+
      (n===0?arrow(218,142,146,142):arrow(218,191,cx+27,cy-15));
    const center=n===0?142:169;
    return figure(65,10,102,280,
      (translated?remoteFace():'')+mark+rect(219,center-71,176,142,18,'#fff7f4',red,2.5)+
      (translated ? compact(307,center-21,name,154,25,red)+
        text(307,center+10,n===0?phrase('선택','Select','選択','选择','選擇'):phrase('조절','Adjust','調節','调节','調整'),17) :
        text(307,center-31,key,30,red,800)+text(307,center+7,['MODE','TEMP','FAN'][n],22))+
      text(307,center+44,detail,17,'#434343',600));
  }
  if (file==='air') return figure(18,0,384,300,
    focus(119,59,176,161,14)+arrow(363,37,298,79));
  // Mark handles and actual controls without covering their printed legends.
  const tag = (x, y, word, width=134, number='') => {
    const left=x-width/2;
    const length=width-(number?45:20);
    const font=Math.min(21,Math.floor(length/(word.length*(/^[ -~Ⅱ]+$/.test(word) ? 0.54 : 1))));
    return rect(left,y-21,width,42,12,'#fff8f6',red,2.5)+
      (number?pin(left+22,y,number):'')+text(x+(number?15:0),y+7,word,font,red,800);
  };
  const washer=phrase('세탁기','Washer','洗濯機','洗衣机','洗衣機');
  const dryer=phrase('건조기','Dryer','乾燥機','烘干机','烘乾機');
  const timer=phrase('시간','Time','時間','时间','時間');
  const output=phrase('출력','Power','出力','功率','功率');
  const toaster=phrase('토스터','Toaster','トースター','烤面包机','烤麵包機');
  const water=phrase('정수기','Dispenser','浄水器','饮水机','飲水機');
  const fridge=phrase('냉장고','Fridge','冷蔵庫','冰箱','冰箱');
  if (file==='microwave') return figure(0,14,420,272,
    focus(370,94,41,103,15)+arrow(292,63,365,105));
  if (file==='dials') return figure(32,0,202,300,
    focus(157,46,50,74,24)+focus(157,132,50,74,24)+arrow(264,83,211,83)+arrow(264,169,211,169)+
    tag(336,83,timer,137,2)+tag(336,169,output,137,1));
  if (file==='sink') return figure(0,10,420,280,
    focus(258,144,51,35)+arrow(226,78,266,140));
  if (file==='drawer') return figure(0,0,400,300,
    rect(294,33,123,198,2)+
    text(351,81,phrase('예비세탁','Prewash','予洗い','预洗','預洗'),17)+
    text(351,131,phrase('유연제','Softener','柔軟剤','柔顺剂','柔軟精'),17)+
    text(351,187,phrase('본세탁','Main wash','本洗い','主洗','主洗'),18,red)+
    focus(66,44,48,132,8)+arrow(160,232,106,180)+
    tag(244,241,phrase('Ⅱ 본세탁','Ⅱ Main wash','Ⅱ 本洗い','Ⅱ 主洗','Ⅱ 主洗'),149));
  if (['wash-panel','dryer-panel','washer','dryer'].includes(file)) {
    const wash=file==='wash-panel'||file==='washer';
    const normal=wash ? phrase('표준세탁','Normal wash','標準洗濯','标准洗','標準洗') :
      phrase('표준건조','Normal dry','標準乾燥','标准烘干','標準烘乾');
    // The appliance photos and the manufacturer's diagrams use different scales.
    // Each target is the centre of a button, except the dial which includes its radius.
    const [frame,dial,power,start]={
      'wash-panel': [[18,61,384,173],[116,151,43],[384,110],[384,158]],
      'dryer-panel': [[14,92,392,115],[100,148,36],[387,126],[387,166]],
      washer: [[6,95,408,111],[217,151,42],[375,135],[375,168]],
      dryer: [[6,95,408,110],[222,149,39],[375,135],[378,165]],
    }[file];
    const [x,y,r]=dial;
    const real=!file.endsWith('panel');
    const [px,py]=power, [sx,sy]=start;
    const startH=file==='wash-panel'?46:real?25:30;
    const field=focus(x-r,y-r,r*2,r*2,r)+
      focus(px-15,py-(real?12:15),30,real?24:30,8)+
      focus(sx-15,sy-startH/2,30,startH,8);
    return figure(...frame,(translated&&!real?laundryFace(wash):'')+field+
      arrow(real?149:x,58,real?x-31:x,real?y-r+6:y-r-5)+
      (translated&&!real ?
        arrow(366,58,px,py-20)+arrow(348,242,sx,sy+startH/2+5) :
        arrow(318,58,px-16,py-17)+arrow(318,242,sx-16,sy+startH/2+2))+
      tag(310,35,phrase('전원','Power','電源','电源','電源'),155,1)+
      tag(110,35,normal,190,2)+
      tag(283,265,phrase('동작','Start','スタート','启动','啟動'),155,3));
  }
  if (file==='dry-parts') return figure(50,6,316,244,
    rect(33,222,360,31,0)+
    focus(112,94,58,68,29)+focus(180,127,47,26,13)+
    arrow(83,220,118,165)+arrow(295,216,229,150)+
    tag(83,245,phrase('문','Door','ドア','机门','機門'),122)+
    tag(271,241,phrase('먼지 필터','Lint filter','フィルター','绒毛滤网','棉絮濾網'),168));
  if (file==='stack') return figure(67,0,115,300,
    focus(71,5,106,20,5)+focus(71,154,106,24,5)+
    arrow(258,60,184,19)+arrow(258,208,184,173)+
    tag(326,63,dryer,134)+tag(326,211,washer,134));
  if (file==='water-panel') return figure(6,49,408,206,
    rect(0,49,202,20,0)+(translated?dispenserFace():'')+
    focus(264,98,31,33,15)+focus(234,133,32,33,15)+focus(261,173,37,38,18)+
    arrow(306,54,284,95)+arrow(173,149,229,149)+arrow(279,242,279,215)+
    tag(301,31,phrase('정수','Filtered water','常温水','常温水','常溫水'),208,1)+
    tag(93,149,phrase('용량','Volume','水量','水量','水量'),154,2)+
    tag(279,265,phrase('출수','Dispense','給水','出水','出水'),168,3));
  if (file==='water') return figure(0,0,300,300,
    focus(181,88,51,33,8)+arrow(327,94,237,105)+
    tag(333,69,phrase('출수구','Spout','注ぎ口','出水口','出水口'),136));
  if (file==='toast-panel') return figure(0,34,303,248,
    focus(82,81,163,27,12)+focus(232,121,38,30,12)+focus(226,222,32,35,10)+
    arrow(88,54,119,79)+arrow(322,104,274,128)+arrow(315,210,263,233)+
    tag(88,31,phrase('투입구','Bread slots','差込口','面包槽','麵包槽'),156)+
    tag(348,81,phrase('레버','Lever','レバー','压杆','壓桿'),117)+
    tag(338,188,phrase('굽기 조절','Browning','焼き加減','烘烤程度','烘烤程度'),147));
  if (file==='toaster') return figure(10,0,400,300,
    focus(41,44,332,250,24)+arrow(200,8,200,39));
  if (file==='counter') return figure(0,10,420,280,
    focus(55,161,99,87,12)+focus(233,96,132,137,12)+
    arrow(106,86,106,156)+arrow(301,54,301,91)+
    tag(106,63,toaster,148)+tag(301,32,water,151));
  if (file==='fridge') return figure(34,0,201,300,
    focus(39,162,95,26,8)+arrow(264,141,141,173)+
    tag(325,122,phrase('손잡이','Handle','取っ手','门把手','門把手'),142));
  if (file==='kitchen-1') return figure(0,10,420,280,
    focus(16,17,118,263,12)+arrow(214,91,140,122)+tag(261,68,fridge,136));
  if (file==='hair') return figure(0,0,330,300,
    focus(158,130,32,34,12)+arrow(267,159,195,148)+
    tag(325,184,phrase('조작 버튼','Controls','操作ボタン','控制按键','控制按鍵'),150));
  if (file==='basin') return figure(0,10,420,280,
    focus(275,135,33,46,10)+arrow(230,83,271,135));
  return '';
}

// Match labels printed on the equipment to the language of the guest guide.
const panelTerms = {
  climate: [
    ['모드','Mode','モード','模式','模式'],
    ['냉방 / 난방','Cooling / heating','冷房 / 暖房','制冷 / 制热','冷房 / 暖房'],
    ['온도 / 풍량','Temperature / fan speed','温度 / 風量','温度 / 风量','溫度 / 風量'],
    ['무풍','WindFree','無風','无风','無風'],
    ['부가기능 / 확인','Options / confirm','オプション / 確認','附加功能 / 确认','附加功能 / 確認'],
  ],
  microwave: [
    ['TIME','Time (upper dial)','時間（上）','时间（上方）','時間（上方）'],
    ['POWER','Power (lower dial)','出力（下）','功率（下方）','功率（下方）'],
  ],
  toaster: [
    ['①','Bread slots','パンの差込口','面包槽','麵包槽'],
    ['②','Lever','レバー','压杆','壓桿'],
    ['③','Browning dial','焼き加減ダイヤル','烘烤程度旋钮','烘烤程度旋鈕'],
    ['④','Crumb tray','パンくずトレイ','面包屑托盘','集屑盤'],
    ['⑦','Countdown gauge','残り時間の目盛り','倒计时表','倒數計時表'],
  ],
  water: [
    ['정수','Filtered water','常温水','常温水','常溫水'],
    ['냉수','Cold water','冷水','冷水','冷水'],
    ['온수','Hot water','温水','热水','熱水'],
    ['용량선택','Choose volume','水量選択','选择水量','選擇水量'],
    ['연속','Continuous flow','連続給水','连续出水','連續出水'],
    ['출수','Dispense','給水','出水','出水'],
  ],
  wash: [
    ['표준세탁','Normal wash','標準洗濯','标准洗','標準洗'],
    ['소량/쾌속','Small load / quick wash','少量 / お急ぎ','少量 / 快洗','少量 / 快洗'],
    ['절약세탁','Eco wash','エコ洗い','节能洗','節能洗'],
    ['찌든때','Heavy soil','頑固な汚れ','顽固污渍','頑固汙漬'],
    ['청바지','Jeans','ジーンズ','牛仔裤','牛仔褲'],
    ['아웃도어','Outdoor wear','アウトドアウェア','户外服','戶外服'],
    ['섬세','Delicates','デリケート衣類','轻柔洗','柔洗'],
    ['울/란제리','Wool / lingerie','ウール / ランジェリー','羊毛 / 内衣','羊毛 / 內衣'],
    ['아기옷','Baby clothes','ベビー服','婴儿服','嬰兒服'],
    ['탈수','Spin','脱水','脱水','脫水'],
    ['헹굼+탈수','Rinse and spin','すすぎ・脱水','漂洗和脱水','漂洗和脫水'],
    ['통세척','Drum cleaning','槽洗浄','筒清洁','槽洗淨'],
    ['물온도','Water temperature','水温','水温','水溫'],
    ['헹굼횟수','Rinse count','すすぎ回数','漂洗次数','漂洗次數'],
    ['종료예약','Delay end','終了予約','预约结束','預約結束'],
  ],
  dry: [
    ['표준건조','Normal dry','標準乾燥','标准烘干','標準烘乾'],
    ['AI맞춤건조','AI dry','AI乾燥','智能烘干','智慧烘乾'],
    ['합성섬유','Synthetics','化学繊維','化纤','化學纖維'],
    ['섬세의류','Delicates','デリケート衣類','轻柔烘干','柔烘'],
    ['타월','Towels','タオル','毛巾','毛巾'],
    ['이불','Bedding','寝具','被褥','寢具'],
    ['쾌속건조','Quick dry','速乾','快速烘干','快速烘乾'],
    ['시간건조','Timed dry','時間指定乾燥','定时烘干','定時烘乾'],
    ['송풍건조','Air dry','送風乾燥','吹风干燥','送風乾燥'],
    ['에어살균','Air sanitizing','エア除菌','空气除菌','空氣除菌'],
    ['이불/먼지털기','Bedding / dust removal','寝具のほこり取り','被褥除尘','寢具除塵'],
    ['내부케어','Drum care','庫内ケア','内部清洁','內部清潔'],
    ['건조정도','Dryness level','乾燥レベル','烘干程度','烘乾程度'],
    ['시간설정','Set time','時間設定','设置时间','設定時間'],
    ['구김방지','Wrinkle prevention','しわ防止','防皱','防皺'],
    ['다림질알림','Ironing alert','アイロン通知','熨烫提醒','熨燙提醒'],
    ['알림음','Sound','通知音','提示音','提示音'],
    ['우리집코스','My cycle','お気に入り','常用程序','常用行程'],
    ['드럼라이트','Drum light','庫内灯','筒灯','筒燈'],
    ['스마트컨트롤','Smart control','スマート操作','智能控制','智慧控制'],
  ],
};

export function controlTerms(id, lang, phrase, esc) {
  if (lang==='ko'||!panelTerms[id]) return '';
  const rows = [...panelTerms[id]];
  if (id==='dry'||id==='wash') rows.unshift(
    ['전원','Power','電源','电源','電源'],
    ['동작/일시정지','Start / pause','スタート / 一時停止','启动 / 暂停','啟動 / 暫停']
  );
  const label = id==='toaster' ? phrase('도해 번호','Diagram key','図の番号','图中编号说明','圖中編號說明') : phrase('버튼 이름','Control labels','ボタンとコースの対訳','按键和程序对照','按鍵和行程對照');
  return `<details class="manual-terms"><summary>${esc(label)}</summary><dl>${rows.map(row=>
    '<div><dt lang="'+(id==='microwave'?'en':'ko')+'">'+esc(row[0])+'</dt><dd>'+esc(phrase(...row))+'</dd></div>'
  ).join('')}</dl></details>`;
}
