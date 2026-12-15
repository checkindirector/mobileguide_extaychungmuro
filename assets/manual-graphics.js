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
  const label = (x,y,s,w=136)=>rect(x-w/2,y-23,w,34,9,'#fff',red,2)+text(x,y,s,18,red);
  const legend = rows => rows.map(([num,word],i)=>{
    const x=rows.length===2?115+185*i:78+133*i;
    return pin(x,239,num)+text(x,280,word,word.length>12?15:18);
  }).join('');
  const figure = (x,y,w,h,overlay) =>
    `<span class="control-art" aria-hidden="true">
      <img alt="${esc(title)}" src="${esc(slide.image)}" draggable="false" decoding="async"
        style="left:${100*x/420}%;top:${100*y/300}%;width:${100*w/420}%;height:${100*h/300}%">
      <svg viewBox="0 0 420 300" focusable="false">${overlay}</svg></span>`;
  const mode=phrase('모드','Mode','モード','模式','模式');
  const temp=phrase('온도','Temperature','温度','温度','溫度');
  const fan=phrase('풍량','Fan speed','風量','风量','風量');
  if (file.startsWith('remote-')) {
    const n=Number(file.at(-1));
    const key=['모드','온도','풍량'][n];
    const name=[mode,temp,fan][n];
    const detail=[
      phrase('냉방 / 난방','Cool / Heat','冷房 / 暖房','制冷 / 制热','冷房 / 暖房'),
      phrase('위로 ↑  아래로 ↓','Up ↑  Down ↓','上げる ↑  下げる ↓','调高 ↑  调低 ↓','調高 ↑  調低 ↓'),
      phrase('강하게 ↑  약하게 ↓','Faster ↑  Slower ↓','強 ↑  弱 ↓','强 ↑  弱 ↓','強 ↑  弱 ↓')
    ][n];
    const cx = [117,96,137][n], cy = n===0 ? 141 : 254;
    const mark = rect(cx-24,cy-18,48,36,12,'white','white',9)+
      rect(cx-24,cy-18,48,36,12,'white',red,5)+text(cx,cy+6,key,16,red,800)+
      (n===0?arrow(218,142,146,142):arrow(218,191,cx+27,cy-15));
    const center=n===0?142:169;
    return figure(65,10,102,280,
      mark+rect(219,center-71,176,142,18,'#fff7f4',red,2.5)+
      text(307,center-31,key,30,red,800)+
      text(307,center+7,name===key?['MODE','TEMP','FAN'][n]:name,22)+
      text(307,center+44,detail,17,'#434343',600));
  }
  if (file==='air') return figure(18,0,384,300,
    focus(119,59,176,161,14)+arrow(363,37,298,79));
  if (file==='dials') return figure(32,0,202,300,
    focus(157,46,50,74,24)+focus(157,132,50,74,24)+arrow(267,83,211,83)+arrow(267,169,211,169)+
    label(332,89,phrase('시간','Time','時間','时间','時間'),115)+
    label(332,175,phrase('출력','Power','出力','功率','功率'),115));
  if (file==='drawer') return figure(0,0,400,300,
    rect(294,33,123,198,2)+text(351,81,phrase('예비세탁','Prewash','予洗い','预洗','預洗'),17)+
    text(351,131,phrase('유연제','Softener','柔軟剤','柔顺剂','柔軟精'),17)+
    text(351,187,phrase('본세탁','Main wash','本洗い','主洗','主洗'),17,red)+focus(66,44,48,132,6));
  if (file==='wash-panel'||file==='dryer-panel') {
    const wash=file==='wash-panel';
    const normal=wash?phrase('표준세탁','Normal wash','標準洗濯','标准洗','標準洗'):phrase('표준건조','Normal dry','標準乾燥','标准烘干','標準烘乾');
    const cycle=wash?focus(18,67,40,19)+pin(34,45,2):focus(6,87,37,20)+pin(30,64,2);
    const power=wash?pin(366,80,1):pin(367,116,1);
    const start=wash?pin(366,133,3):pin(367,158,3);
    return figure(5,wash?28:81,410,wash?185:120,cycle+power+start+
      legend([[1,phrase('전원','Power','電源','电源','電源')],[2,normal],[3,phrase('시작','Start','スタート','启动','啟動')]]));
  }
  if (file==='dry-parts') return figure(58,0,304,234,
    rect(40,206,340,30,0)+legend([[2,phrase('문','Door','ドア','机门','機門')],[3,phrase('먼지 필터','Lint filter','フィルター','绒毛滤网','棉絮濾網')]]));
  if (file==='water-panel') return figure(4,0,412,208,
    rect(0,0,204,20,0)+pin(284,39,1)+pin(206,101,2)+pin(309,152,3)+
    legend([[1,phrase('정수','Filtered water','常温水','常温水','常溫水')],[2,phrase('용량','Volume','水量','水量','水量')],[3,phrase('출수','Dispense','給水','出水','出水')]]));
  if (file==='toast-panel') return figure(77,4,266,218,
    legend([[1,phrase('투입구','Slots','差込口','面包槽','麵包槽')],[2,phrase('레버','Lever','レバー','压杆','壓桿')],[3,phrase('굽기 조절','Browning','焼き加減','烘烤程度','烘烤程度')]]));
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
  ],
};

export function controlTerms(id, lang, phrase, esc) {
  if (lang==='ko'||!panelTerms[id]) return '';
  const rows = [...panelTerms[id]];
  if (id==='dry'||id==='wash') rows.unshift(
    ['전원','Power','電源','电源','電源'],
    ['동작/일시정지','Start / pause','スタート / 一時停止','启动 / 暂停','啟動 / 暫停']
  );
  const label = phrase('버튼 이름','Control labels','ボタンとコースの対訳','按键和程序对照','按鍵和行程對照');
  return `<details class="manual-terms"><summary>${esc(label)}</summary><dl>${rows.map(row=>
    '<div><dt lang="'+(id==='microwave'?'en':'ko')+'">'+esc(row[0])+'</dt><dd>'+esc(phrase(...row))+'</dd></div>'
  ).join('')}</dl></details>`;
}
