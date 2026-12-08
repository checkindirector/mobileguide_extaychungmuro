export const placeCategories = {
  food: ['식사','Food','食事','餐厅','餐廳'],
  cafe: ['카페','Cafés','カフェ','咖啡馆','咖啡館'],
  sights: ['명소','Sights','観光名所','景点','景點'],
  markets: ['시장','Markets','市場','市场','市場'],
  culture: ['문화','Culture','文化','文化','文化'],
};

export const restaurants = [
  {
    category:'food', host:true,
    id:'oooa', photoCredit:["Naver Blog · annaazzang17","https://blog.naver.com/annaazzang17/224506304653"],
    name:['OOOA 피자','OOOA Pizza','OOOA ピザ','OOOA 披萨','OOOA 披薩'],
    address:'서울 중구 서애로 2, 1층', naver:'https://naver.me/GwfKOoDp',
    text:['숙소에서 도보 약 1분. 피자를 즐길 수 있는 이탈리안 레스토랑입니다.','An Italian pizza restaurant about a minute’s walk from the hostel.','宿から徒歩約1分のイタリアンピザ店です。','距离旅舍步行约1分钟的意大利披萨餐厅。','距離旅舍步行約1分鐘的義式披薩餐廳。'],
  },
  {
    category:'food',
    id:'pildong', photoCredit:["Naver Blog · hys07199","https://blog.naver.com/hys07199/224417261585"],
    name:['필동면옥','Pildong Myeonok','ピルドンミョノク','笔洞面屋','筆洞麵屋'],
    address:'서울 중구 서애로 26', official:'https://guide.michelin.com/kr/ko/seoul-capital-area/kr-seoul/restaurant/pildong-myeonok',
    text:['남산골한옥마을 인근의 평양냉면 전문점입니다.','A Pyongyang-style cold noodle restaurant near Namsangol Hanok Village.','南山コル韓屋村近くの平壌冷麺専門店です。','南山谷韩屋村附近的平壤冷面店。','南山谷韓屋村附近的平壤冷麵店。'],
  },
  {
    category:'cafe',
    id:'coffee-hanyakbang', photoCredit:["Naver Blog · j_y_j_y_j_y","https://blog.naver.com/j_y_j_y_j_y/224505252157"],
    name:['커피한약방 을지로 본점','Coffee Hanyakbang · Euljiro','コーヒーハニャクバン 乙支路本店','咖啡韩药房 乙支路总店','咖啡韓藥房 乙支路本店'],
    address:'서울 중구 삼일대로12길 16-6', naver:'https://m.place.naver.com/restaurant/1614417324/home', official:'https://korean.visitseoul.net/restaurants/coffeehanyakbang/KOPyiaqhs',
    text:['옛 한약방을 떠올리게 하는 을지로 골목의 커피집입니다.','An Euljiro alley café styled like an old herbal medicine shop.','昔の漢方薬店を思わせる乙支路の路地のカフェです。','藏在乙支路小巷，装潢仿传统韩药铺的咖啡馆。','藏在乙支路巷內，裝潢仿傳統韓藥鋪的咖啡館。'],
  },
];

export const tours = [
  {
    category:'sights', host:true,
    id:'n-seoul-tower', photoCredit:["Naver Place","https://m.place.naver.com/attraction/11662870/photo"],
    name:['N서울타워','N Seoul Tower','Nソウルタワー','N首尔塔','N首爾塔'],
    address:'서울 용산구 남산공원길 105', official:'https://www.nseoultower.co.kr/',
    text:['남산 정상에서 서울 도심을 내려다볼 수 있는 전망대입니다.','An observatory with views over central Seoul from the top of Namsan.','南山の頂上からソウル中心部を眺められる展望台です。','位于南山山顶，可俯瞰首尔市中心的观景台。','位於南山山頂，可俯瞰首爾市中心的觀景台。'],
  },
  {
    category:'culture',
    id:'hanok', photoCredit:["Namsangol Hanok Village","https://www.hanokmaeul.co.kr/"],
    name:['남산골한옥마을','Namsangol Hanok Village','南山コル韓屋村','南山谷韩屋村','南山谷韓屋村'],
    address:'서울 중구 퇴계로34길 28', official:'https://www.hanokmaeul.co.kr/',
    text:['전통 한옥과 정원을 함께 둘러볼 수 있습니다.','Explore traditional Korean houses and gardens.','伝統韓屋と庭園を見学できます。','可以参观传统韩屋和庭园。','可以參觀傳統韓屋和庭園。'],
  },
  {
    category:'markets',
    id:'jungbu', photoCredit:["Jungbu Market","https://www.jungbumarket.co.kr/"],
    name:['중부건어물시장','Jungbu Dried Seafood Market','中部乾物市場','中部干货市场','中部乾貨市場'],
    address:'서울 중구 오장동 일대', official:'https://www.jungbumarket.co.kr/',
    text:['건어물과 마른 식재료를 파는 오장동 전통시장입니다.','A traditional Ojang-dong market for dried seafood and ingredients.','乾物を扱う五壮洞の伝統市場です。','五壮洞售卖干海产和干货的传统市场。','五壯洞販售乾海產和乾貨的傳統市場。'],
  },
  {
    category:'culture',
    id:'ddp', photoCredit:["Nestor Lacle","https://commons.wikimedia.org/wiki/File:Dongdaemun_Design_Plaza_%26_Park.jpg","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
    name:['동대문디자인플라자','Dongdaemun Design Plaza','東大門デザインプラザ','东大门设计广场','東大門設計廣場'],
    address:'서울 중구 을지로 281', official:'https://www.seoul.go.kr/policy/view.do?id=99&lan=KO',
    text:['곡선형 건축과 전시를 함께 만날 수 있는 동대문 문화 공간입니다.','A cultural hub in Dongdaemun with striking curved architecture and exhibitions.','曲線的な建物と展示を楽しめる東大門の文化施設です。','东大门的文化空间，以流线型建筑和展览著称。','東大門的文化空間，以流線型建築和展覽著稱。'],
  },
  {
    category:'markets',
    id:'gwangjang', photoCredit:["Bgag","https://commons.wikimedia.org/wiki/File:Gwangjang_Market,_Seoul.jpg","CC0","https://creativecommons.org/publicdomain/zero/1.0/"],
    name:['광장시장','Gwangjang Market','広蔵市場','广藏市场','廣藏市場'],
    address:'서울 종로구 창경궁로 88', official:'https://korean.visitseoul.net/Tourist-Attractions-list1/광장시장/KOP000286',
    text:['빈대떡과 떡볶이 등 시장 먹거리를 만날 수 있는 전통시장입니다.','A traditional market for street food such as mung bean pancakes and tteokbokki.','緑豆チヂミやトッポッキなどが楽しめる伝統市場です。','可品尝绿豆煎饼和辣炒年糕等小吃的传统市场。','可品嚐綠豆煎餅和辣炒年糕等小吃的傳統市場。'],
  },
];
