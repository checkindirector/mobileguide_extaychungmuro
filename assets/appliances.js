import {guide} from './guide.js';

// Only the controls are identifiable in the property photos. Manual links are
// references for matching layouts, not the model numbers of installed units.
export const applianceLabels = {
  counter: ['공용 주방 창가','Kitchen window','共用キッチンの窓側','公共厨房窗边','共用廚房窗邊'],
  laundry: ['냉장고 오른쪽 · 위는 건조기, 아래는 세탁기','Right of the fridge · dryer above, washer below','冷蔵庫の右側・上が乾燥機、下が洗濯機','冰箱右侧 · 上方烘干，下方洗衣','冰箱右側 · 上方烘乾，下方洗衣'],
};
const photo = (name,caption,source='') => ['manuals/'+name,caption,source];
const air = 'https://www.samsungsvc.co.kr/solution/40515';
const washer = 'https://downloadcenter.samsung.com/content/UM/202604/20260410073549539/WW90T3000KW_WW90T3100KW_2026-04-09.pdf';

export const devices = {
  climate: {
    title: guide.climate.title,
    photos: [
      photo('remote-0',['모드 · 냉방 선택','Mode · cooling','モード・冷房','模式 · 制冷','模式 · 冷房'],air),
      photo('remote-1',['온도 · 위아래로 조절','Temperature · up or down','温度・上下で調節','温度 · 上下调节','溫度 · 上下調整'],air),
      photo('remote-2',['풍량 · 바람 세기 조절','Fan · adjust airflow','風量・強さを調節','风量 · 调节风速','風量 · 調整風速'],air),
      photo('air',["벽걸이 에어컨을 향해 조작하세요.","Point the remote at the wall unit.","壁掛けエアコンに向けて操作します。","请将遥控器对准壁挂空调。","請將遙控器對準壁掛式空調。"]),
    ],
    steps: [
      ['객실 리모컨을 벽걸이 에어컨 쪽으로 향하고 전원을 켜세요.','Point the room remote at the wall unit and press power.','リモコンを壁掛けエアコンに向け、電源を入れます。','将遥控器对准壁挂空调，按电源键。','將遙控器對準壁掛式空調，按電源鍵。'],
      ['모드 버튼으로 냉방이나 난방을 선택한 뒤 온도와 풍량을 조절하세요.','Press 모드 (Mode) to select cooling or heating, then adjust 온도 (temperature) and 풍량 (fan).','モード（모드）で冷房か暖房を選び、温度（온도）と風量（풍량）を調節します。','用模式键（모드）选择制冷或制热，再调节温度（온도）和风量（풍량）。','用模式鍵（모드）選擇冷房或暖房，再調整溫度（온도）和風量（풍량）。'],
      ['체크아웃할 때 전원을 꺼 주세요.','Switch it off at check-out.','チェックアウト時は電源を切ってください。','退房时请关闭空调。','退房時請關閉空調。'],
    ],
  },
  microwave: {
    title: ['전자레인지','Microwave','電子レンジ','微波炉','微波爐'],
    photos: [
      photo('microwave',['창가의 흰색 쿠잉 전자레인지','White Cooing microwave by the window','窓際の白いCooing電子レンジ','窗边白色 Cooing 微波炉','窗邊白色 Cooing 微波爐']),
      photo('dials',["위는 시간, 아래는 출력","Time above, power below","上は時間、下は出力","上方定时，下方调功率","上方定時，下方調功率"]),
      photo('sink',applianceLabels.counter),
    ],
    steps: [
      ['음식을 전자레인지용 용기에 담고 금속이나 포일은 빼 주세요.','Use a microwave-safe dish and remove metal and foil.','電子レンジ対応の容器に移し、金属やアルミホイルを取り除きます。','请使用微波炉专用容器，去除金属及锡纸。','請使用微波爐專用容器，移除金屬及鋁箔。'],
      ["문을 닫고 아래쪽 손잡이로 출력을 고른 뒤, 위쪽 손잡이로 시간을 짧게 맞추세요.","Close the door. Set the power with the lower dial, then set a short time with the upper dial.","扉を閉め、下のつまみで出力を選び、上のつまみで短めの時間を設定します。","关好门，先用下方旋钮选火力，再用上方旋钮设置较短的加热时间。","關好門，先用下方旋鈕選火力，再用上方旋鈕設定較短的加熱時間。"],
      ['사용 후 안쪽에 튄 음식은 닦아 주세요.','Wipe away any spills after use.','使用後は庫内の汚れを拭き取ってください。','用后请擦净内壁。','用後請擦淨內壁。'],
    ],
  },
  toaster: {
    title: ['토스터','Toaster','トースター','烤面包机','烤麵包機'],
    photos: [
      photo('toast-panel',["굽기 정도를 고른 뒤 레버를 내리세요.","Set the browning level, then lower the lever.","焼き加減を選んでからレバーを下げます。","先选烘烤程度，再压下拉杆。","先選擇烘烤程度，再壓下拉桿。"],'https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/N21682-56_9707_MAY18.pdf#page=2'),
      photo('toaster',['전자레인지 왼쪽 토스터','To the left of the microwave','電子レンジの左側','微波炉左侧','微波爐左側']),
      photo('counter',applianceLabels.counter),
    ],
    steps: [
      ['윗면의 투입구에 아무것도 바르지 않은 식빵을 한 장씩 넣으세요.','Place one slice of plain bread in each slot.','何も塗っていない食パンを1枚ずつ差し込みます。','每个槽放一片未涂酱的面包。','每個槽放一片未塗醬的麵包。'],
      ['옆면의 다이얼로 굽기 정도를 고르고 레버를 내리세요.','Set the browning dial on the side, then lower the lever.','側面のダイヤルで焼き加減を選び、レバーを下げます。','用侧面旋钮选择烘烤程度，再压下拉杆。','用側面旋鈕選擇烘烤程度，再壓下拉桿。'],
      ['빵이 올라오면 꺼내세요. 투입구에 금속 도구를 넣지 마세요.','Wait for the toast to pop up. Keep metal utensils out of the slots.','パンが上がったら取り出します。差込口に金属製の道具を入れないでください。','面包弹起后取出。请勿将金属餐具伸入槽内。','麵包彈起後取出。請勿將金屬餐具伸入槽內。'],
    ],
  },
  water: {
    title: ['정수기','Water dispenser','浄水器','饮水机','飲水機'],
    photos: [
      photo('water',['전자레인지 오른쪽 LG 정수기','LG dispenser to the right of the microwave','電子レンジ右側のLG浄水器','微波炉右侧的 LG 饮水机','微波爐右側的 LG 飲水機']),
      photo('water-panel',["정수 → 용량 선택 → 출수","Filtered water → Volume → Dispense","常温水 → 水量 → 給水","常温水 → 水量 → 出水","常溫水 → 水量 → 出水"],'https://www.lge.co.kr/support/solutions-20150256851450'),
      photo('counter',applianceLabels.counter),
    ],
    steps: [
      ["주방 창가 정수기의 출수구 아래에 컵을 놓으세요.","Place your cup under the spout by the kitchen window.","キッチンの窓際にある浄水器の注ぎ口の下にカップを置きます。","把杯子放在厨房窗边饮水机的出水口下方。","把杯子放在廚房窗邊飲水機的出水口下方。"],
      ["정수를 선택하고 컵 크기에 맞게 용량을 확인한 뒤 출수 버튼을 누르세요.","Select 정수 (filtered water), choose a volume that fits your cup, then press the dispense button.","常温水（정수）を選び、カップに合わせて水量を選んでから給水ボタンを押します。","选常温水（정수），根据杯子大小选择水量，再按出水键。","選常溫水（정수），依杯子大小選擇水量，再按出水鍵。"],
    ],
  },
  fridge: {
    title: ['냉장고','Fridge','冷蔵庫','冰箱','冰箱'],
    photos: [
      photo('fridge',['세탁기 왼쪽의 공용 냉장고','Shared fridge to the left of the washer','洗濯機左の共用冷蔵庫','洗衣机左侧的共用冰箱','洗衣機左側的共用冰箱']),
      ['kitchen-1',['공용 주방 입구','Kitchen entrance','共用キッチン入口','公共厨房入口','共用廚房入口']],
    ],
    steps: [
      ["음식은 밀폐 용기에 담아 세탁기 왼쪽 냉장고에 다른 분의 음식과 구분해 보관하세요.","Seal your food and store it separately in the fridge to the left of the washer.","食品は密閉し、洗濯機の左にある冷蔵庫にほかの方の食品と分けて保管してください。","请将食物密封后放入洗衣机左侧的冰箱，与其他住客的食物分开存放。","請將食物密封後放入洗衣機左側的冰箱，與其他住客的食物分開存放。"],
      ['체크아웃 전에 남은 음식을 챙겨 주세요.','Take your food with you at check-out.','チェックアウト時に食品をお持ち帰りください。','退房前请带走剩余食物。','退房前請帶走剩餘食物。'],
    ],
  },
  wash: {
    title: ['세탁기','Washer','洗濯機','洗衣机','洗衣機'],
    photos: [
      photo('wash-panel',["전원 → 세탁 코스 선택 → 동작","Power → Wash cycle → Start","電源 → 洗濯コース → スタート","电源 → 洗涤程序 → 启动","電源 → 洗衣行程 → 啟動"],washer+'#page=23'),
      photo('washer',['아래쪽 세탁기 조작부','Lower washer controls','下段の洗濯機の操作部','下方洗衣机面板','下方洗衣機面板']),
      photo('drawer',['세제함 · Ⅱ 표시가 본세탁 칸','Detergent · Ⅱ for the main wash','洗剤ケース・Ⅱが本洗い用','洗涤剂盒 · Ⅱ 为主洗格','洗劑盒 · Ⅱ 為主洗格'],washer+'#page=19'),
      photo('stack',applianceLabels.laundry),
    ],
    steps: [
      ['주머니를 비우고 아래쪽 세탁기에 옷을 넣은 뒤 문을 닫으세요.','Empty pockets, load the lower washer and close the door.','ポケットを空にして下段の洗濯機に衣類を入れ、扉を閉めます。','清空口袋，将衣物放入下方洗衣机，关好门。','清空口袋，將衣物放入下方洗衣機，關好門。'],
      ['세탁기 왼쪽 서랍의 본세탁 칸(Ⅱ)에 드럼용 세제를 제품 표시량에 맞춰 넣으세요.','Add front-loader detergent to compartment Ⅱ in the left drawer. Follow the dosage on the package.','左の引き出しのⅡに、ドラム式用洗剤を容器の表示量に従って入れます。','按包装说明将滚筒专用洗涤剂放入左侧抽屉的Ⅱ格。','依包裝說明將滾筒專用洗劑放入左側抽屜的Ⅱ格。'],
      ['전원을 켜고 다이얼로 표준세탁 등 옷에 맞는 코스를 선택한 뒤 동작/일시정지 버튼을 누르세요.','Press 전원 (Power). Turn the dial to 표준세탁 (Normal) or a suitable cycle and press ▶Ⅱ.','電源（전원）を入れ、標準（표준세탁）など衣類に合うコースを選び、▶Ⅱを押します。','按电源键（전원），旋转选择标准洗（표준세탁）等合适的程序，按 ▶Ⅱ。','按電源鍵（전원），旋轉選擇標準洗（표준세탁）等合適的行程，按 ▶Ⅱ。'],
    ],
  },
  dry: {
    title: ['건조기','Dryer','乾燥機','烘干机','烘乾機'],
    photos: [
      photo('dryer-panel',["전원 → 건조 코스 선택 → 동작","Power → Drying cycle → Start","電源 → 乾燥コース → スタート","电源 → 烘干程序 → 启动","電源 → 烘乾行程 → 啟動"],'https://www.samsungsvc.co.kr/solution/1052607'),
      photo('dryer',['위쪽 건조기 조작부','Upper dryer controls','上段の乾燥機の操作部','上方烘干机面板','上方烘乾機面板']),
      photo('dry-parts',['건조기 문과 필터 위치','Door and lint filter','扉とフィルターの位置','机门和滤网位置','機門和濾網位置'],'https://downloadcenter.samsung.com/content/UM/202603/20260330085630557/WM0006_DV5000T_DV90TA040AE_KO_260206.pdf#page=21'),
      photo('stack',applianceLabels.laundry),
    ],
    steps: [
      ['세탁 표시를 확인하고 건조기 사용이 가능한 옷만 위쪽 건조기에 넣으세요.','Check care labels. Put only tumble-dryable items in the upper dryer.','洗濯表示を確認し、乾燥機対応の衣類だけを上段に入れます。','查看洗标，仅将允许滚筒烘干的衣物放入上方烘干机。','查看洗標，僅將可滾筒烘乾的衣物放入上方烘乾機。'],
      ['문을 닫고 전원을 켜세요. 표준건조 등 옷에 맞는 코스를 선택하고 동작/일시정지 버튼을 누르세요.','Close the door and press 전원 (Power). Select 표준건조 (Normal) or a suitable cycle and press ▶Ⅱ.','扉を閉めて電源（전원）を入れ、標準（표준건조）など適切なコースを選び、▶Ⅱを押します。','关门后按电源键（전원），选择标准烘干（표준건조）等合适程序，再按 ▶Ⅱ。','關門後按電源鍵（전원），選擇標準烘乾（표준건조）等合適行程，再按 ▶Ⅱ。'],
      ['건조가 끝나면 다음 분을 위해 세탁물을 바로 꺼내 주세요.','Collect your laundry promptly when the cycle ends.','終了後は次の方のために衣類をすぐに取り出してください。','结束后请及时取走衣物。','結束後請及時取走衣物。'],
    ],
  },
  hair: {
    title: ['헤어드라이어','Hair dryer','ヘアドライヤー','吹风机','吹風機'],
    photos: [
      photo('hair',["공용 욕실 드라이어 손잡이 조작 버튼","Controls on the hair dryer handle","共用ドライヤーの持ち手のボタン","共用吹风机手柄上的按键","共用吹風機握把上的按鍵"]),
      photo('basin',['공용 세면대 오른쪽','Right of the shared sinks','共用洗面台の右側','共用洗手台右侧','共用洗手台右側']),
    ],
    steps: [
      ['일반 객실에는 드라이어가 비치되어 있습니다. 캡슐룸에서는 공용 세면대 옆 드라이어를 사용하세요.','Private rooms have a hair dryer. Capsule guests can use the one beside the shared sinks.','個室にはドライヤーがあります。カプセルでは共用洗面台横のものをご利用ください。','独立客房内备有吹风机。胶囊房住客请使用共用洗手台旁的吹风机。','獨立客房內備有吹風機。膠囊房住客請使用共用洗手台旁的吹風機。'],
      ['마른 손으로 물기가 없는 곳에서 사용하고, 전원을 끈 뒤 거치대에 돌려놓으세요.','Use with dry hands away from water. Switch off and return it to the holder.','濡れた手や水の近くでの使用は避け、使用後は電源を切りホルダーに戻してください。','请擦干双手并远离水源使用。用完关闭电源，放回挂架。','請擦乾雙手並遠離水源使用。用完關閉電源，放回掛架。'],
    ],
  },
};
