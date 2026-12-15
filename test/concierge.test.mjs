import {controlFigure, controlTerms} from '../assets/manual-graphics.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {property as guide, tours, locales} from '../assets/branch.js';
import {guideAnswer} from '../assets/guest-answers.js';
import {topics} from '../assets/guest-topics.js';
import chat, {knowledge} from '../api/chat.js';

const ask = (msg, lang='ko') => guideAnswer(guide, tours, lang, msg);

for (const lang of locales) {
  test('matches FAQs, itineraries and places in '+lang, () => {
    for (const [q,a] of [...guide.stayFaqs,...guide.faqs,...guide.assistance.issues]) {
      assert.equal(ask(q[lang],lang), a[lang]);
    }
    for (const course of tours.courses) {
      const route = ask(course.name[lang],lang);
      for (const id of course.stops) assert.ok(route.includes(tours.places.find(p=>p.id===id).name[lang]),id);
      for (const leg of course.walks) assert.ok(route.includes(leg[lang]));
    }
    for (const place of [...guide.pages.nearby.places,...tours.places]) {
      const answer=ask(place.name[lang],lang);
      assert.ok(answer.includes(place.name[lang]),place.id);
      assert.ok(answer.includes(place.address || guide.pages.nearby.info[place.id].address),place.id);
    }
  });
  test('current branch only, localized public answers in '+lang, () => {
    const text = knowledge(lang);
    assert.doesNotMatch(text,/undefined|[[]object Object\]|EXTAY Dongdaemun|Q0\d\d/);
    for(const topic of topics) assert.ok(topic.answer[lang] && text.includes(topic.answer[lang]), topic.id);
    for(const course of tours.courses) assert.ok(text.includes(course.name[lang]));
    for(const room of guide.roomTypes) assert.ok(text.includes(room.description[lang]));
  });
}
test('card, luggage, capsule and common guest questions', () => {
  for(const [msg,expected] of [
    ['카드키를 잃어버렸어요',/20,000원/],['카드키가 안 나와요',/받지 못/],
    ['카드키 반납',/반납구/],['캡슐룸 남자 가능해요?',/여성 전용/],
    ['입실 전에 짐을 맡길 수 있나요?',/무료/],['짐 배송도 가능해요?',/배송을 맡아드리기 어렵/],
    ['조용한 방 배정과 짐 보관',/확정.*\n.*러기지룸/],['추가 수건 있어요?',/GUESTBOX/],
    ['심야 체크인 되나요?',/밤늦게/],['와이파이 비밀번호',/\[EXTAY\]_WIFI/],
    ['미성년자인데 동의서가 있으면 되나요?',/성인 보호자/],['공항 픽업 가능?',/셔틀은 없습니다/],
    ['체크인 전 택배 수령',/투숙 중에만/],['예약 취소 환불',/예약 플랫폼/],
    ['공용주방에서 세탁할 수 있나요?',/세탁기/],['카페 추천',/청수당.*어니언/],
    ['남산타워 주소',/N서울타워/],['추천 코스',/한옥마을/],['숙소에서 공항으로 버스',/8번 출구/],
    ['인천공항에서 6015번',/5B-2/],['인천공항에서 6001번',/5B-4/],
    ['김포공항에서 숙소',/공항철도/],['찾아오는 길',/충무로역 1번/],
  ]) assert.match(ask(msg),expected,msg);
  assert.match(ask('디럭스룸은 최대 몇 명인가요?'), /최대 4인/);
  assert.match(ask('객실 정원'), /더블룸 · 최대 2인/);
  assert.match(ask('얼리 체크인과 짐 보관'), /불가.*\n.*무료/);
  assert.equal(ask(''), '');
  assert.equal(ask('전혀 관계없는 질문'), '');
});
test('guide fallback when the model is not configured or offline', async t => {
  const key=process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  t.after(()=>{if(key)process.env.OPENAI_API_KEY=key;else delete process.env.OPENAI_API_KEY});
  const call=async(message,language='ko')=>{
    const res={setHeader(){},status(code){this.code=code;return this},json(data){this.data=data;return this}};
    await chat({method:'POST',headers:{},body:{message,language}},res);
    return res;
  };
  const reply=await call('남산타워');
  assert.equal(reply.data.source,'guide');
  assert.match(reply.data.answer,/N서울타워/);
  assert.equal((await call('')).code,400);
  assert.equal((await call('not a guide question')).code,503);
  t.mock.method(globalThis,'fetch',async()=>{throw new Error('offline')});
  process.env.OPENAI_API_KEY='mock-for-local-test';
  assert.match((await call('카드키 분실')).data.answer,/20,000원/);
  assert.equal((await call('Extra towels','en')).data.source,'guide');
});

test('no exposed secrets, invented room changes or results on failures', async t => {
  const previous=process.env.OPENAI_API_KEY;
  t.after(()=>{if(previous)process.env.OPENAI_API_KEY=previous;else delete process.env.OPENAI_API_KEY});
  process.env.OPENAI_API_KEY='local-test-only';
  const mock=t.mock.method(globalThis,'fetch', async()=>({ok:false}));
  async function call(message,headers={}) {
    const res={setHeader(){},status(code){this.code=code;return this},json(data){this.data=data;return this}};
    await chat({method:'POST',headers,body:{message,language:'ko'}},res);
    return res;
  }
  assert.equal((await call('abc',{host:'stay.test',origin:'https://example.com'})).code,403);
  assert.equal((await call('a'.repeat(651))).code,400);
  assert.equal(mock.mock.callCount(),0);
  assert.match((await call('예약 날짜 변경')).data.answer,/플랫폼/);
  mock.mock.mockImplementation(async()=>({ok:true,json:async()=>({output:[]})}));
  assert.equal((await call('청수당')).data.source,'guide');
  assert.equal((await call('unknown question')).code,502);
  mock.mock.mockImplementation(async()=>({ok:true,json:async()=>({output:[{content:[{type:'output_text',text:'Sample reply'}]}]})}));
  assert.deepEqual((await call('안녕하세요')).data,{answer:'Sample reply',source:'openai'});
});

test('appliance slides, sources and guest instructions', () => {
  const groups = Object.values(guide.facilities).flatMap(section => section.guides || []);
  assert.equal(groups.length, 8);
  for (const d of groups) {
    assert.ok(d.slides.length >= 2);
    assert.ok(d.slides.some(s=>!s.source));
    for (const s of d.slides) {
      if (s.source) assert.ok(['www.samsungsvc.co.kr','downloadcenter.samsung.com','www.lge.co.kr','cdn-img.russellhobbs.com'].includes(new URL(s.source).hostname));
      for (const l of locales) assert.ok(s.caption[l].trim());
    }
  }
  assert.match(ask('세탁기 사용법'),/표준세탁/);
  assert.match(ask('건조기 사용법'),/표준건조/);
  assert.match(ask('정수기 쓰는 법'),/출수/);
  assert.match(ask('How to use the toaster?', 'en'),/lever/);
  assert.match(ask('온도 조절'),/리모컨/);
  assert.match(ask('전자렌지'),/출력/);
  assert.match(ask('캡슐룸 정숙 시간'),/오전 7시/);
  assert.match(ask('추가 카드키'),/2장/);
  assert.match(ask('체크인 전에 짐을 맡길 수 있나요?'),/무료/);
});

test('Wi-Fi guide uses the guest network without putting the password in FAQs or the model prompt', () => {
  const wifi=guide.pages.wifi;
  assert.equal(wifi.network,'[EXTAY]_WIFI');
  assert.ok(wifi.password.length);
  for(const lang of locales) {
    assert.ok(ask('Wi-Fi',lang).includes(wifi.password));
    assert.ok(ask('router',lang).includes(wifi.router[lang]));
    assert.ok(!knowledge(lang).includes(wifi.password));
    assert.ok(!JSON.stringify(guide.stayFaqs).includes(wifi.password));
  }
  assert.match(ask('공유기 위치'), /러기지룸 점검구/);
});

test('all appliance figures have localized controls and point to the relevant parts', () => {
  const devices=Object.values(guide.facilities).flatMap(f=>f.guides||[]);
  for (const [i,lang] of locales.entries()) {
    const select=(...v)=>v[i];
    for(const d of devices){
      if(lang!=='ko' && ['wash','dry','climate','microwave','water','toaster'].includes(d.id))
        assert.match(controlTerms(d.id,lang,select,String),/<dd>[^<]+<\/dd>/);
      assert.ok(d.notes[lang].length>=2);
      for(const line of [...d.steps[lang], ...d.notes[lang]]) {
        assert.ok(line?.trim());
        if(i>0) assert.doesNotMatch(line,/[가-힣]/);
      }
      for(const s of d.slides) {
        const art=controlFigure(s,select,String,s.caption[lang]);
        assert.match(art,/class="control-art"/);
        const photo=s.image.split('/').pop().split('.')[0];
        const count={'wash-panel':3,washer:3,'dryer-panel':3,dryer:3,'water-panel':3,'toast-panel':3,
          dials:2,'dry-parts':2,counter:2,stack:2}[photo]||1;
        assert.equal(art.match(/class="control-arrow"/g)?.length,count,lang+' '+photo);
        assert.ok(s.caption[lang].trim());
        if(i>0) assert.notEqual(s.caption[lang],s.caption.ko);
        assert.doesNotMatch(art,/undefined|NaN/);
        if(i>0) assert.doesNotMatch(art,/[가-힣]/);
      }
    }
  }
  assert.match(ask('전자레인지'),/아래쪽 손잡이로 출력.*위쪽 손잡이로 시간/);
  assert.match(ask('microwave','en'),/power with the lower dial/);
});
