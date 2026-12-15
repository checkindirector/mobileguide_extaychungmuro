// Guest-facing controls and operating instructions. References belong to the
// example diagrams in appliances.js. The room models are not confirmed.
export const operatingNotes = {
  climate: [
    ["모드를 여러 번 누르면 냉방, 제습, 송풍 등 지원되는 운전 방식이 바뀝니다. 난방은 리모컨 화면에 난방 표시가 뜰 때만 선택할 수 있습니다.","Press Mode repeatedly to cycle through the available settings, such as Cool, Dry and Fan. Heating is available only if Heat appears on the display.","モードを押すたびに冷房、除湿、送風などが切り替わります。暖房はリモコンに「暖房」と表示される場合のみ選べます。","反复按模式键，可在制冷、除湿、送风等可用模式间切换。仅当屏幕显示制热时才能选择暖气。","重複按模式鍵，可切換冷房、除濕、送風等可用模式。遙控器螢幕顯示暖房時才可選用暖氣。"],
    ["냉방할 때는 희망 온도를 실내 온도보다 낮게 설정하세요. 설정 온도에 가까워지면 바람이 약해질 수 있습니다.","For cooling, set the temperature below room temperature. Airflow may slow as the room reaches the set temperature.","冷房時は設定温度を室温より低くします。設定温度に近づくと風が弱くなることがあります。","制冷时，请将设定温度调至室温以下。接近设定温度时，风速可能会降低。","使用冷房時，請將設定溫度調至室溫以下。接近設定溫度時，風速可能會降低。"],
    ["아래쪽 왼쪽 버튼은 온도, 오른쪽은 풍량입니다. 자동 운전 중에는 풍량 조절이 제한될 수 있습니다.","Use the bottom left rocker for temperature and the bottom right one for fan speed. In Auto mode, fan speed may be fixed.","下部の左のボタンで温度、右のボタンで風量を調節します。自動運転中は風量を変更できない場合があります。","底部左键调节温度，右键调节风速。自动模式下可能无法手动调节风速。","底部左鍵調整溫度，右鍵調整風速。自動模式下可能無法手動調整風速。"],
  ],
  wash: [
    ["세제함 왼쪽 Ⅱ는 본세탁, 가운데 꽃 표시는 유연제, 오른쪽 Ⅰ은 예비세탁용입니다. 예비세탁을 선택하지 않았다면 Ⅰ은 비워 두세요.","In the drawer, use Ⅱ on the left for the main wash and the flower in the middle for softener. Leave Ⅰ on the right empty unless you choose prewash.","左のⅡは本洗い、中央の花印は柔軟剤、右のⅠは予洗い用です。予洗いをしないときはⅠには何も入れません。","左侧Ⅱ格放主洗剂，中间花朵标记处放柔顺剂，右侧Ⅰ格仅用于预洗。不预洗时请将Ⅰ格留空。","左側Ⅱ格放主洗劑，中間花朵標記處放柔軟精，右側Ⅰ格僅供預洗。不預洗時請將Ⅰ格留空。"],
    ["유연제는 MAX 선을 넘기지 마세요. 세제가 너무 많으면 거품이 많이 나고 헹굼이 길어질 수 있습니다.","Keep softener below the MAX line. Too much detergent can produce excess foam and prolong rinsing.","柔軟剤はMAXの線を超えないようにします。洗剤が多すぎると泡が立ちすぎて、すすぎが長くなることがあります。","柔顺剂不要超过 MAX 刻度线。洗涤剂过多会产生大量泡沫，可能延长漂洗时间。","柔軟精請勿超過 MAX 刻度線。洗劑過多會產生大量泡沫，可能延長漂洗時間。"],
    ["다이얼로 코스를 고른 뒤 필요하면 물 온도와 헹굼 횟수를 바꾸세요. 종료 예약은 세탁이 끝날 시간을 정하는 기능입니다.","Turn the dial to choose a cycle. Adjust water temperature and rinse count if needed. Delay End sets when the wash will finish.","ダイヤルでコースを選び、必要に応じて水温とすすぎ回数を変えます。終了予約は洗濯が終わる時間を指定します。","旋转旋钮选择程序，按需调整水温和漂洗次数。预约结束功能用于设定洗衣完成时间。","轉動旋鈕選擇行程，視需要調整水溫及漂洗次數。預約結束功能可設定洗衣完成時間。"],
    ["표시창에 남은 시간이나 알림 코드가 나타납니다. 문 잠금 표시가 꺼지고 나서 문을 여세요. 오류가 계속되면 코드를 숙소에 알려 주세요.","The display shows time remaining or a message code. Wait for the door lock light to go out before opening. If an error persists, send the code to the host.","画面には残り時間やお知らせコードが表示されます。ロック表示が消えてから扉を開けてください。エラーが続く場合はコードを宿にお知らせください。","屏幕显示剩余时间或提示代码。门锁指示灯熄灭后再开门。如错误提示仍在，请将代码告知住宿方。","螢幕顯示剩餘時間或提示代碼。門鎖指示燈熄滅後再開門。若錯誤提示持續出現，請將代碼告知旅宿人員。"],
  ],
  dry: [
    ["표준건조는 옷의 수분에 따라 시간이 달라질 수 있습니다. 시간건조는 원하는 시간을 직접 설정하는 코스입니다.","On Normal dry, the time may change as the sensor measures moisture. For Timed dry, choose the duration yourself.","標準乾燥では衣類の水分量によって所要時間が変わります。時間指定乾燥では乾燥時間を自分で設定します。","标准烘干会根据衣物含水量调整时间。定时烘干可自行设定时长。","標準烘乾會依衣物含水量調整時間。定時烘乾可自行設定時長。"],
    ["건조 정도를 3단계로 고를 수 있는 모델은 1단계가 다림질용, 2단계가 일반 의류용, 3단계가 두꺼운 의류용입니다.","If three dryness levels are available, use 1 for clothes to iron while slightly damp, 2 for everyday clothes and 3 for thicker fabrics.","乾燥度が3段階の機種では、1は少し湿った状態でアイロンをかける衣類、2は普段着、3は厚手の衣類向けです。","若有三档干燥程度，1档适合需稍湿熨烫的衣物，2档适合日常衣物，3档适合厚衣物。","若有三段乾燥程度，1段適合需稍濕熨燙的衣物，2段適合日常衣物，3段適合厚衣物。"],
    ["구김방지를 선택하면 건조가 끝난 뒤에도 드럼이 가끔 회전합니다. 물통이나 필터 알림이 계속 뜨면 숙소에 알려 주세요.","With wrinkle prevention on, the drum turns occasionally after drying. Contact the host if the tank or filter alert stays on.","しわ防止を選ぶと、乾燥後も時々ドラムが回ります。タンクやフィルターの表示が消えない場合は宿にご連絡ください。","开启防皱后，烘干结束时滚筒仍会间歇转动。若水箱或滤网提示持续亮起，请联系住宿方。","開啟防皺後，烘乾結束時滾筒仍會間歇轉動。若水箱或濾網提示持續亮起，請聯絡旅宿人員。"],
    ["부품 도해 번호는 01 물통, 02 문, 03 먼지 필터, 04 수평 조절 다리, 05 상판, 06 리모컨 수신부, 07 조작부입니다.","Parts diagram — 01 water tank, 02 door, 03 lint filter, 04 levelling feet, 05 top panel, 06 remote sensor, 07 control panel.","各部の名称　01 水タンク、02 扉、03 糸くずフィルター、04 調節脚、05 天板、06 リモコン受信部、07 操作パネル。","部件图编号　01 水箱、02 机门、03 绒毛滤网、04 调平脚、05 顶板、06 遥控接收器、07 控制面板。","零件圖編號　01 水箱、02 機門、03 棉絮濾網、04 調平腳、05 頂板、06 遙控接收器、07 控制面板。"],
  ],
  toaster: [
    ["도해의 ①은 빵 투입구, ②는 레버, ③은 굽기 다이얼, ④는 빵 부스러기 받침, ⑦은 남은 시간 표시계입니다.","The diagram shows ① bread slots, ② lever, ③ browning dial, ④ crumb tray and ⑦ countdown gauge.","図の①はパンの差込口、②はレバー、③は焼き加減ダイヤル、④はパンくずトレイ、⑦は残り時間の目盛りです。","图中①为面包槽，②为压杆，③为烘烤程度旋钮，④为面包屑托盘，⑦为倒计时表。","圖中①為麵包槽，②為壓桿，③為烘烤程度旋鈕，④為集屑盤，⑦為倒數計時表。"],
    ["도해의 다이얼은 1이 가장 연하고 6이 가장 진합니다. 레버를 끝까지 내리면 시간이 줄어들고, 0이 되면 빵이 올라옵니다.","On the example dial, 1 gives the lightest toast and 6 the darkest. Lower the lever fully. The gauge counts down to zero and the toast pops up.","図のダイヤルは1が最も薄く、6が最も濃い焼き色です。レバーを下まで下げ、目盛りが0になるとパンが上がります。","图示旋钮的1档烤色最浅，6档最深。将压杆按到底，倒计时归零时面包会弹起。","圖示旋鈕的1段烤色最淺，6段最深。將壓桿按到底，倒數歸零時麵包會彈起。"],
    ["옆면의 위쪽 버튼은 재가열, 가운데 눈꽃은 냉동 빵, 아래쪽 꺼내기 버튼은 중지입니다. 재가열이나 냉동 기능은 레버를 내린 다음 누르세요.","The top side button reheats plain toast. The middle snowflake is for frozen bread. Press either after lowering the lever. Use the bottom eject button to stop early.","側面の上のボタンは何も塗っていないトーストの温め直し、中央の雪印は冷凍パン用です。レバーを下げてから押します。途中で止めるには下の取り出しボタンを押します。","侧面上键用于再次加热未涂酱的吐司，中间雪花键用于冷冻面包。压下拉杆后再按对应按钮。要提前停止，请按下方弹出键。","側面上鍵可重新加熱未塗醬的吐司，中間雪花鍵用於冷凍麵包。壓下拉桿後再按對應按鍵。若要提前停止，請按下方彈出鍵。"],
  ],
  water: [
    ["예시 조작부의 위쪽 세 버튼은 왼쪽부터 온수, 정수, 냉수입니다. 상온의 물은 가운데 물방울 버튼을 선택하세요.","The top row shows hot, room-temperature filtered and cold water from left to right. Choose the middle droplet for room-temperature water.","図の上段は左から温水、常温水、冷水です。常温の水は中央のしずくのボタンを選びます。","图示上排从左到右依次为热水、常温水、冷水。要接常温水，请选择中间的水滴键。","圖示上排由左至右為熱水、常溫水、冷水。要裝常溫水，請選擇中間的水滴鍵。"],
    ["왼쪽 아래의 용량 버튼 옆에 선택한 양이 표시됩니다. 예시는 120, 500, 1,000 mL이며 실제 표시를 확인하세요. 작은 컵은 가장 적은 양부터 시작하세요.","Check the amount next to the lower left volume button. The example shows 120, 500 and 1,000 mL. Follow the display on the unit and start with the smallest amount for a small cup.","左下の水量ボタンの横に設定量が表示されます。図の例は120、500、1,000 mLです。実機の表示を確認し、小さなカップでは最少量から始めてください。","左下方水量键旁显示选定水量。图中示例为120、500、1,000毫升，请以实际显示为准。小杯请先选最小水量。","左下方水量鍵旁會顯示選定水量。圖中範例為120、500、1,000毫升，請以實機顯示為準。小杯請先選最小水量。"],
    ["오른쪽 아래는 연속 출수입니다. 컵에 받을 때는 정량을 선택하고 하단 중앙의 출수 버튼을 누르세요. 물이 멈춘 뒤 컵을 빼세요.","The lower right button is for continuous flow. For a cup, select a fixed amount and press Dispense at the bottom centre. Wait until the flow stops before removing the cup.","右下は連続給水です。カップには定量を選び、下部中央の給水ボタンを押します。水が止まってからカップを取ります。","右下键用于连续出水。用杯子接水时请选择固定水量，再按底部中央的出水键。水停后再移开杯子。","右下鍵用於連續出水。用杯子裝水時請選定量，再按底部中央的出水鍵。水停後再移開杯子。"],
  ],
  microwave: [
    ["창가의 흰색 전자레인지 오른쪽에 손잡이가 두 개 있습니다. 아래쪽 POWER는 가열 세기, 위쪽 TIME은 가열 시간입니다.","Find the two dials on the right of the white microwave by the window. POWER below controls heat output. TIME above sets how long it runs.","窓際の白い電子レンジの右側につまみが2つあります。下のPOWERで出力、上のTIMEで加熱時間を選びます。","窗边白色微波炉右侧有两个旋钮。下方 POWER 调节火力，上方 TIME 设置加热时间。","窗邊白色微波爐右側有兩個旋鈕。下方 POWER 調整火力，上方 TIME 設定加熱時間。"],
    ["처음에는 짧게 데우고 음식을 확인한 뒤 필요한 만큼만 시간을 더하세요.","Heat briefly, check the food and add more time only if needed.","最初は短めに温め、様子を見て必要な分だけ追加します。","请先短时间加热，检查食物后再按需增加时间。","請先短時間加熱，確認食物狀況後再視需要加熱。"],
  ],
  fridge: [
    ["공용 주방 입구에서 위아래로 쌓인 세탁기와 건조기를 찾으세요. 바로 왼쪽이 공용 냉장고입니다.","From the kitchen entrance, look for the stacked washer and dryer. The shared fridge is immediately to their left.","共用キッチンの入口から上下に並ぶ洗濯機と乾燥機を探してください。すぐ左が共用冷蔵庫です。","从公共厨房入口找到上下叠放的洗衣机和烘干机，紧挨着的左侧就是共用冰箱。","從共用廚房入口找到上下堆疊的洗衣機和烘乾機，緊鄰左側的就是共用冰箱。"],
    ["다른 분과 음식이 섞이지 않도록 용기에 이름을 적어 두면 좋습니다. 문을 닫을 때 용기가 걸리지 않는지 확인해 주세요.","Writing your name on your container helps avoid mix-ups. Check that nothing is blocking the door when you close it.","取り違え防止のため、容器に名前を書いておくと便利です。閉めるときは容器が扉に挟まっていないか確認してください。","建议在容器上写好姓名，以免拿错。关门时请确认容器没有挡住冰箱门。","建議在容器上寫上姓名，以免拿錯。關門時請確認容器沒有擋住冰箱門。"],
  ],
  hair: [
    ["공용 세면대를 바라봤을 때 오른쪽 거치대에 있습니다. 사진의 빨간 표시가 손잡이의 조작부입니다.","Face the shared sinks. The holder is on your right. The red outline in the photo marks the controls on the handle.","共用洗面台に向かって右側のホルダーにあります。写真の赤枠は持ち手の操作部です。","面向共用洗手台时，吹风机架在右侧。照片中的红框标出手柄上的控制按键。","面向共用洗手台時，吹風機架在右側。照片中的紅框標出握把上的控制按鍵。"],
    ["사용 후에는 바람이 멈춘 것을 확인하고 선이 세면대 안으로 늘어지지 않게 정리해 주세요.","After use, check that the airflow has stopped. Keep the cord clear of the basin when returning the dryer.","使用後は風が止まったことを確認し、コードが洗面ボウルの中に垂れないように戻してください。","使用后请确认已停止送风，放回时注意不要让电线垂入洗手池。","使用後請確認已停止送風，放回時請勿讓電線垂入洗手盆。"],
  ],
};
