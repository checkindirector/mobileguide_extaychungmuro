const topics = {
  keycard: /(?:카드\s*키|객실\s*카드).*(?:분실|잃어|재발급)|(?:분실|재발급).*카드|(?:lost|lose|missing|replac).*(?:key[ -]?card|room key)|(?:key[ -]?card|room key).*(?:lost|missing|replac)|(?:カードキー|ルームキー).*(?:紛失|なく|再発行)|(?:遗失|遺失|丢|弄丟).*房卡|房卡.*(?:遗失|遺失|丢|弄丟|补发|補發)/i,
  early: /얼리\s*체크인|레이트\s*체크아웃|조기\s*입실|early check[ -]?in|late check[ -]?out|アーリー|レイトチェック|提前入住|延[迟遲]退房/i,
  parking: /주차|엘리베이터|계단|parking|elevator|\blift\b|stairs|駐車|エレベーター|階段|停车|停車|电梯|電梯|楼梯|樓梯/i,
  airport: /공항|인천|김포|airport|incheon|gimpo|\b(icn|gmp|arex)\b|空港|机场|機場|仁川|金浦/i,
  supplies: /비품|공용\s*주방|shared kitchen|amenities|共用キッチン|共用厨房|共用廚房/i,
  luggage: /짐|러기지|\b(?:bags?|luggage|baggage|suitcases?)\b|荷物|行李|寄存/i,
  entrance: /입구|대문|골목|entrance|front [ -]?(?:door|gate)|where.*kiosk|入口|入り口|玄関|路地|大门|大門|门口|門口/i,
  checkin: /체크인|check[ -]?in|入住|チェックイン|door code|출입|門禁|门禁/i,
  checkout: /체크아웃|check[ -]?out|退房|チェックアウト/i,
  wifi: /wi[ -]?fi|와이파이|internet|ネット|网络|網路|網絡/i,
  transport: /주소|위치|충무로|을지로|가는 길|address|transport|station|subway|アクセス|住所|地址|地铁|捷運/i,
  laundry: /세탁|laundry|washer|洗濯|洗衣/i,
  trash: /쓰레기|재활용|trash|garbage|recycl|waste|ごみ|垃圾|回收/i,
  appliances: /난방|냉방|에어컨|기기|주방|appliance|heater|air.?con|kitchen|空調|空调|冷暖房|キッチン|厨房|廚房/i,
  rules: /규칙|흡연|금연|파티|반려|rule|smok|party|pet|禁煙|禁烟|禁菸|ルール/i,
  booking: /예약|문의|연락|contact|reserv|book|予約|預訂|预订|訂房/i,
};

export function installInteractions({$, all, t, img, ui, guide, entrancePhoto, network, address, station,
  sectionName, guestUI, rememberPage, getScreen, hasRoute, restoreRoute, navigate, selectLanguage,
  setHero, getHero, selectGallery, filterPlaces, searchPlaces}) {
  const modals = {
    menu: ['#menuPanel','#menuBackdrop','#closeMenu','#menuTop'],
    booking: ['#bookingPanel','#bookingBackdrop','#closeBooking'],
    chat: ['#chatPanel','#chatBackdrop','#chatInput','#openChatFab'],
    photo: ['#imageLightbox','#imageLightboxBackdrop','#closeImageLightbox'],
  };
  let activeModal = null;
  let dismissing = false;
  let returnFocus = null;
  let toastTimer;
  let automaticSlide;
  let slidesInteracted = false;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let photos = [];
  let currentPhoto = 0;
  let scale = 1;
  let drag = {x:0,y:0};
  const pointers = new Map();
  let gesture;

  function closeModal(restore = true, fromHistory = false) {
    if (!activeModal) return;
    const [panel,backdrop,,opener] = modals[activeModal];
    $(panel).classList.remove('open');
    $(panel).inert = true;
    $(backdrop).classList.remove('open');
    if (opener) $(opener).setAttribute('aria-expanded','false');
    document.body.classList.remove('has-modal');
    if (restore && returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
    activeModal = null;
    returnFocus = null;
    if (restore && !fromHistory && history.state?.overlay) {
      dismissing = true;
      history.back();
    }
  }
  function openModal(id, trigger, fromHistory = false) {
    closeModal(false);
    if (!fromHistory) {
      if (history.state?.overlay) history.replaceState({...history.state,overlay:id},'');
      else {
        rememberPage();
        history.pushState({...history.state,overlay:id},'');
      }
    }
    const [panel,backdrop,focus,opener] = modals[id];
    activeModal = id;
    returnFocus = trigger || document.activeElement;
    $(panel).inert = false;
    $(panel).classList.add('open');
    $(backdrop).classList.add('open');
    if (opener) $(opener).setAttribute('aria-expanded','true');
    document.body.classList.add('has-modal');
    $(focus).focus({preventScroll:true});
  }
  function openBooking(trigger) {
    const opener = activeModal ? returnFocus : trigger;
    openModal('booking',opener);
  }
  function toggleLanguage(visible, restore = false) {
    $('#homeLangMenu').hidden = !visible;
    $('#homeLanguage').classList.toggle('open',visible);
    $('#homeLangToggle').setAttribute('aria-expanded',String(visible));
    if (restore) $('#homeLangToggle').focus();
  }

  function setZoom(next) {
    scale = Math.max(1, Math.min(4, next));
    if (scale === 1) drag = {x:0,y:0};
    const stage = $('#imageLightboxStage');
    const original = $('#imageLightboxImg');
    const renderedWidth = original.clientWidth;
    const renderedHeight = original.clientHeight;
    const maxX = Math.max(0,(renderedWidth * scale - stage.clientWidth) / 2);
    const maxY = Math.max(0,(renderedHeight * scale - stage.clientHeight) / 2);
    drag.x = Math.min(maxX,Math.max(-maxX,drag.x));
    drag.y = Math.min(maxY,Math.max(-maxY,drag.y));
    original.style.transform = `translate(${drag.x}px,${drag.y}px) scale(${scale})`;
    stage.classList.toggle('is-zoomed',scale > 1);
    $('#lightboxZoom').setAttribute('aria-pressed',String(scale > 1));
  }
  function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;
    const {name,caption} = photos[currentPhoto];
    const image = $('#imageLightboxImg');
    image.src = img(name);
    image.alt = caption;
    $('#imageLightboxCaption').textContent = caption;
    $('#imageLightboxCount').textContent = `${currentPhoto+1} / ${photos.length}`;
    for (const id of ['#lightboxPrev','#lightboxNext']) $(id).hidden = photos.length < 2;
    setZoom(1);
  }
  function openPhoto(trigger) {
    const strip = trigger.closest('.strip-track');
    let group = [trigger];
    if (strip) group = all('[data-photo]',strip);
    else if (trigger.hasAttribute('data-gallery-photo')) group = all('.room-album:not([hidden]) [data-gallery-photo]');
    photos = group.map(node => ({name:node.dataset.galleryPhoto || node.dataset.photo, caption:node.dataset.caption}));
    openModal('photo',trigger);
    showPhoto(group.indexOf(trigger));
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'),2200);
  }
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      showToast(t(ui.copied));
    } catch {
      showToast(t(ui.copyFailed));
    }
  }
  function chatMessage(message, role, target, photo) {
    const log = $('#chatLog');
    const row = document.createElement('div');
    row.className = `msg ${role}`;
    row.textContent = message;
    if (photo) {
      const preview = document.createElement('img');
      preview.className = 'chat-arrival-photo';
      preview.src = img(photo.photo,true);
      preview.alt = t(photo.title);
      row.append(preview);
    }
    if (target) {
      const labels = {booking:ui.book, entrance:guide.entrance.title, luggage:guide.luggage.title, keycard:guide.keycard.title,
        'checkin-steps':ui.checkin,'checkout-steps':ui.checkout,parking:guide.parking.title,'kitchen-devices':guestUI.supplies};
      const action = document.createElement('button');
      action.className = 'chat-result-link';
      action.type = 'button';
      action.dataset.go = target;
      action.textContent = Object.hasOwn(labels,target) ? t(labels[target]) : sectionName(target);
      row.append(action);
    }
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }
  function ensureGreeting() {
    if (!$('#chatLog').children.length) chatMessage(t(ui.prompt),'bot');
  }
  function describe(entry) {
    return [t(entry.title),...(entry.steps || [entry.text]).map(t)].join(' ');
  }
  function answer(key, question) {
    const gimpo = /김포|gimpo|gmp|金浦/i.test(question);
    const fromAirport = /(?:공항|인천|김포)(?:역)?\s*(?:에서|출발)|공항.{0,12}(?:숙소|충무로)(?:로|까지|역으로)|from\s+(?:the\s+)?(?:incheon|gimpo|airport|icn|gmp)|(?:空港|仁川|金浦)から|[从從].*(?:机场|機場|仁川|金浦)/i.test(question);
    const toAirport = /(?:공항|인천|김포)(?:역)?\s*(?:으로|로|까지|가|복귀|행)|(?:충무로역?|숙소)에서|(?:to|for)\s+(?:the\s+)?(?:incheon|gimpo|airport|icn|gmp)|(?:空港|仁川|金浦)(?:へ|に)|[去到往].*(?:机场|機場|仁川|金浦)/i.test(question);
    const options = {
      checkinTime: [() => t(guide.checkin.title),'checkin-steps'],
      checkin: [() => describe(guide.checkin),'checkin-steps'],
      checkout: [() => describe(guide.checkout),'checkout-steps'],
      early: [() => t(guestUI.earlyAnswer),'luggage'],
      supplies: [() => [t(guide.laundry.text),t(guide.kitchen.text)].join(' '),'kitchen-devices'],
      parking: [() => t(guide.parking.text),'parking'],
      airport: fromAirport ? [() => describe(gimpo ? guide.gimpo : guide.incheon),'airport-arrival']
        : toAirport ? [() => describe(gimpo ? guide.toGimpo : guide.toIncheon),'airport-departure']
        : [() => t(guestUI.airportChoice),'airport'],
      wifi: [() => t(guestUI.wifiAnswer).replace('{network}',network),'wifi'],
      transport: [() => `${t(address)}. ${t(station)}. ${t(guide.entrance.text)}`,'transport'],
      entrance: [() => t(guide.entrance.text),'entrance',entrancePhoto],
      luggage: [() => t(guide.luggage.text),'luggage'],
      keycard: [() => t(guide.keycard.text),'keycard'],
      laundry: [() => describe(guide.laundry),'laundry'],
      trash: [() => describe(guide.trash),'trash'],
      appliances: [() => describe(guide.climate),'appliances'],
      rules: [() => describe(guide.rules),'rules'],
      booking: [() => t(ui.contact),'booking'],
    };
    const [getText, target, photo] = options[key] || [() => t(ui.unknown),'guidebook'];
    chatMessage(getText(),'bot',target,photo);
    if (key === 'airport' && target !== 'airport') {
      $('#chatLog').lastElementChild.querySelector('button').dataset.airport = gimpo ? 'gmp' : 'icn';
    }
  }
  function ask(value, topic) {
    const question = value.trim();
    if (!question) return;
    ensureGreeting();
    chatMessage(question,'user');
    answer(topic || Object.keys(topics).find(key => topics[key].test(question)),question);
  }
  function choiceSlide(index) {
    slidesInteracted = true;
    clearTimeout(automaticSlide);
    setHero(index);
  }
  function scheduleSlides() {
    // Returning from a screen at y=0 may not trigger a scroll event.
    updateHeader();
    clearTimeout(automaticSlide);
    if (slidesInteracted || reduceMotion.matches || document.hidden || getScreen() !== 'home') return;
    automaticSlide = setTimeout(() => {
      const next = getHero() + 1;
      if (next < all('.hero-photo').length) {
        setHero(next);
        scheduleSlides();
      }
    },5700);
  }

  function showBrandIntro() {
    if (reduceMotion.matches || getScreen() !== 'home') return;
    try {
      const sessionKey = 'extay-chungmuro-intro-v3';
      if (sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey, '1');
    } catch {}

    const intro = $('#brandIntro');
    let fallback;

    function finish() {
      clearTimeout(fallback);
      intro.removeEventListener('transitionend', onFadeEnd);
      intro.hidden = true;
      intro.classList.remove('is-running', 'is-leaving');
    }
    function onFadeEnd(event) {
      if (event.target === intro && event.propertyName === 'opacity') finish();
    }

    intro.addEventListener('transitionend', onFadeEnd);
    intro.hidden = false;
    intro.classList.add('is-running');
    setTimeout(() => {
      intro.classList.add('is-leaving');
      fallback = setTimeout(finish, 1440);
    }, 2000);
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!event.target.closest('#homeLanguage')) toggleLanguage(false);
    const closeRoute = event.target.closest('[data-close-route]');
    if (closeRoute) {
      const method = closeRoute.closest('details');
      method.open = false;
      method.querySelector('summary').focus({preventScroll:true});
      method.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    const routeLink = event.target.closest('a[data-go], a[data-booking]');
    if (routeLink && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      const route = routeLink.dataset.go || 'booking';
      if (!hasRoute(route)) return;
      event.preventDefault();
      if (route === 'booking') {
        openBooking(routeLink);
        return;
      }
      closeModal(false);
      navigate(route);
      scheduleSlides();
      if (route === 'home') $('.brand-home').focus({preventScroll:true});
      return;
    }
    if (!button) {
      if (activeModal && event.target.matches(modals[activeModal][1])) closeModal();
      return;
    }
    const {id, dataset} = button;
    if (dataset.go === 'booking') {
      openBooking(button);
    } else if (dataset.go && hasRoute(dataset.go)) {
      closeModal(false);
      if (dataset.airport) $(`[data-screen="${dataset.go}"] input[value="${dataset.airport}"]`).checked = true;
      navigate(dataset.go);
      scheduleSlides();
      if (dataset.go === 'home') $('.brand-home').focus({preventScroll:true});
    } else if (Object.hasOwn(dataset,'openChat')) {
      ensureGreeting();
      openModal('chat',button);
    } else if (dataset.language) {
      selectLanguage(dataset.language);
      toggleLanguage(false,true);
      $('#chatLog').replaceChildren();
    } else if (dataset.category) {
      selectGallery(dataset.category);
    } else if (dataset.placeFilter) {
      filterPlaces(dataset.placePage,dataset.placeFilter);
    } else if (dataset.photo || dataset.galleryPhoto) {
      openPhoto(button);
    } else if (dataset.copy) {
      copy(dataset.copy);
    } else if (Object.hasOwn(dataset,'heroSlide')) {
      choiceSlide(Number(dataset.heroSlide));
    } else if (dataset.question) {
      if (activeModal !== 'chat') openModal('chat',button);
      ask(button.querySelector('b')?.textContent || button.textContent,dataset.question);
    } else {
      const handlers = {
        menuTop: () => openModal('menu',button),
        closeMenu: () => closeModal(),
        closeChat: () => closeModal(),
        closeBooking: () => closeModal(),
        closeImageLightbox: () => closeModal(),
        homeLangToggle: () => toggleLanguage($('#homeLangMenu').hidden),
        openChatFab: () => { ensureGreeting(); openModal('chat',button); },
        heroSwipePrev: () => choiceSlide(getHero()-1),
        heroSwipeNext: () => choiceSlide(getHero()+1),
        lightboxPrev: () => showPhoto(currentPhoto-1),
        lightboxNext: () => showPhoto(currentPhoto+1),
        lightboxZoom: () => setZoom(scale > 1 ? 1 : 2),
        printGuide: () => {
          all('#detailScreens details').forEach(details => { details.open = true; });
          window.print();
        },
      };
      if (Object.hasOwn(handlers,id)) handlers[id]();
    }
  });
  document.addEventListener('input', event => {
    if (event.target.dataset.placeSearch) searchPlaces(event.target.dataset.placeSearch,event.target.value);
  });
  document.addEventListener('submit', event => {
    const {id} = event.target;
    if (id !== 'chatForm' && id !== 'conciergeAskForm') return;
    event.preventDefault();
    const field = event.target.elements.question;
    if (!field.value.trim()) return;
    if (id === 'conciergeAskForm') openModal('chat',field);
    ask(field.value);
    field.value = '';
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (activeModal) closeModal();
      else if (!$('#homeLangMenu').hidden) toggleLanguage(false,true);
      return;
    }
    if (activeModal === 'photo' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      showPhoto(currentPhoto + (event.key === 'ArrowLeft' ? -1 : 1));
    }
    if (event.key !== 'Tab' || !activeModal) return;
    const focusable = all('button:not([hidden]), a[href], input, textarea',$(modals[activeModal][0]));
    const boundary = event.shiftKey ? focusable[0] : focusable.at(-1);
    if (document.activeElement === boundary) {
      event.preventDefault();
      (event.shiftKey ? focusable.at(-1) : focusable[0]).focus();
    }
  });

  const hero = $('.landing-hero');
  let lastY = 0;
  const updateHeader = () => {
    const y = Math.max(0,window.scrollY);
    const crossedHero = document.body.classList.toggle('hero-scrolled', getScreen() === 'home' && y >= hero.offsetHeight - 76);
    // Keep the launcher clear of the inline concierge, FAQ and booking links.
    document.body.classList.toggle('inline-help-visible', crossedHero && (
      $('.concierge-hub').getBoundingClientRect().bottom > 72 ||
      $('#stayGuide').getBoundingClientRect().top < window.innerHeight - 76
    ));
    if (y < 12 || (crossedHero && lastY < hero.offsetHeight - 76)) {
      document.body.classList.remove('reading-down');
    } else if (Math.abs(y - lastY) < 8) return;
    else document.body.classList.toggle('reading-down',y > lastY);
    lastY = y;
  };
  window.addEventListener('scroll', updateHeader, {passive:true});
  window.addEventListener('resize',updateHeader);
  let touchStart;
  hero.addEventListener('touchstart', event => {
    if (event.touches.length === 1) touchStart = event.changedTouches[0];
  },{passive:true});
  hero.addEventListener('touchend', event => {
    if (!touchStart) return;
    const {clientX,clientY} = event.changedTouches[0];
    const dx = clientX-touchStart.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(clientY-touchStart.clientY)) choiceSlide(getHero() + (dx > 0 ? -1 : 1));
    touchStart = null;
  },{passive:true});
  const stage = $('#imageLightboxStage');
  const distance = ([a,b]) => Math.hypot(a.x-b.x,a.y-b.y);
  stage.addEventListener('pointerdown', event => {
    if (event.target.closest('button')) return;
    stage.setPointerCapture(event.pointerId);
    const point = {x:event.clientX,y:event.clientY};
    pointers.set(event.pointerId,point);
    if (pointers.size === 1) gesture = {origin:point, startDrag:{...drag}};
    if (pointers.size === 2) gesture = {distance:distance([...pointers.values()]), startScale:scale};
  });
  stage.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId) || !gesture) return;
    const point = {x:event.clientX,y:event.clientY};
    pointers.set(event.pointerId,point);
    if (gesture.distance && pointers.size === 2) {
      setZoom(gesture.startScale * distance([...pointers.values()]) / gesture.distance);
    } else if (gesture.origin && scale > 1) {
      drag = {x:gesture.startDrag.x + point.x - gesture.origin.x,y:gesture.startDrag.y + point.y - gesture.origin.y};
      setZoom(scale);
    }
  });
  stage.addEventListener('pointerup', event => {
    if (!pointers.delete(event.pointerId)) return;
    if (gesture?.origin && scale === 1 && photos.length > 1) {
      const dx = event.clientX-gesture.origin.x;
      const dy = event.clientY-gesture.origin.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showPhoto(currentPhoto + (dx > 0 ? -1 : 1));
    }
    if (!pointers.size) gesture = null;
  });
  stage.addEventListener('pointercancel', event => {
    pointers.delete(event.pointerId);
    if (!pointers.size) gesture = null;
  });
  stage.addEventListener('dblclick', event => {
    if (!event.target.closest('button')) setZoom(scale > 1 ? 1 : 2);
  });

  window.addEventListener('popstate', event => {
    const saved = event.state;
    // X/Escape already returned focus. Keep the existing gallery and list nodes.
    const closing = dismissing || Boolean(activeModal);
    dismissing = false;
    closeModal(true,true);
    if (!closing) restoreRoute({saved});
    if (saved?.overlay && Object.hasOwn(modals,saved.overlay)) {
      const id = saved.overlay;
      if (id !== 'photo' || photos.length) openModal(id,null,true);
    }
    scheduleSlides();
  });
  document.addEventListener('visibilitychange', scheduleSlides);
  showBrandIntro();
  scheduleSlides();
}
