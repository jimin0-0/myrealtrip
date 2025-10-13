document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------- 검색창 (PC) -------------------------- */
  const searchInput = document.querySelector('.search_input_pc input');
  const searchLayerPC = document.getElementById('search_layer');
  const searchToggleBtn = document.getElementById('searchToggleBtn');

  if (searchToggleBtn && searchInput && searchLayerPC) {
    searchToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      searchLayerPC.classList.add('active');
      searchInput.focus();
    });

    searchInput.addEventListener('focus', () => {
      searchLayerPC.classList.add('active');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search_wrap_pc')) {
        searchLayerPC.classList.remove('active');
      }
    });
  }

  /* -------------------------- 검색창 (모바일) -------------------------- */
  const searchIcon = document.querySelector('.search_icon');
  const searchLayerMobile = document.querySelector('.mobile_search_layer');
  const closeBtn = document.querySelector('.search_close');

  if (searchIcon && searchLayerMobile && closeBtn) {
    searchIcon.addEventListener('click', (e) => {
      e.preventDefault();
      searchLayerMobile.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
      searchLayerMobile.classList.remove('active');
    });
  }

  /* -------------------------- 모바일 메뉴 -------------------------- */
  const mobileMenuBtn = document.getElementById('menu_btn');
  const mobileCloseBtn = document.getElementById('close_btn');
  const sideMenu = document.getElementById('sideMenu');

  mobileMenuBtn?.addEventListener('click', () => sideMenu?.classList.add('active'));
  mobileCloseBtn?.addEventListener('click', () => sideMenu?.classList.remove('active'));

  /* -------------------------- 모바일 아코디언 메뉴 -------------------------- */
  const accordions = document.querySelectorAll('.accordion');
  accordions.forEach(btn => {
    btn.addEventListener('click', () => {
      const submenu = btn.nextElementSibling;
      const icon = btn.querySelector('i');

      if (submenu?.classList.contains('submenu')) {
        accordions.forEach(otherBtn => {
          if (otherBtn !== btn) {
            const otherSub = otherBtn.nextElementSibling;
            const otherIcon = otherBtn.querySelector('i');
            otherSub?.classList.remove('open');
            otherBtn.classList.remove('active');
            otherIcon?.classList.replace('fa-chevron-up', 'fa-chevron-down');
          }
        });

        submenu.classList.toggle('open');
        btn.classList.toggle('active');
        icon?.classList.toggle('fa-chevron-down');
        icon?.classList.toggle('fa-chevron-up');
      }
    });
  });

  /* -------------------------- PC 전체메뉴 -------------------------- */
  const desktopFullMenuBtn = document.getElementById('desktop_full_menu_btn');
  const fullDesktopMenu = document.getElementById('fullDesktopMenu');

  if (desktopFullMenuBtn && fullDesktopMenu) {
    desktopFullMenuBtn.addEventListener('click', () => {
      const isActive = fullDesktopMenu.classList.toggle('active');
      desktopFullMenuBtn.classList.toggle('active');
      const icon = desktopFullMenuBtn.querySelector('i');
      const span = desktopFullMenuBtn.querySelector('span');
      icon.className = isActive ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      span.textContent = '전체메뉴';
    });

    document.addEventListener('click', (e) => {
      const inside = fullDesktopMenu.contains(e.target);
      const onBtn = desktopFullMenuBtn.contains(e.target);
      if (fullDesktopMenu.classList.contains('active') && !inside && !onBtn) {
        fullDesktopMenu.classList.remove('active');
        desktopFullMenuBtn.classList.remove('active');
      }
    });
  }

  /* -------------------------- 인기여행지 호버 -------------------------- */

  const bestItems = document.querySelectorAll('.best_wrap .best');
  bestItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      bestItems.forEach(el => el.classList.remove('best_active'));
      item.classList.add('best_active');
    });
  });

  /* -------------------------- 핫딜 타이머 -------------------------- */

  const timeDisplays = document.querySelectorAll('.hot_deal_time p, .hd_time_pc p');
  const endTime = new Date('2025-11-01T12:00:00');

  function updateCountdown() {
    const now = new Date();
    const diff = endTime - now;

    if (diff <= 0) {
      timeDisplays.forEach(p => p.textContent = '마감되었습니다!');
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const text = `${days}일 ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} 남았습니다.`;
    timeDisplays.forEach(p => p.textContent = text);
  }

  updateCountdown();
  const timer = setInterval(updateCountdown, 1000);

  /* -------------------------- 여행지 소개 중앙 정렬 -------------------------- */

  const wrap = document.querySelector('.trip_intro_wrap');
  const main = document.querySelector('.trip_intro_main');
  if (wrap && main) {
    const offset = (wrap.offsetWidth / 2) - (main.offsetWidth / 2);
    wrap.scrollLeft = main.offsetLeft - offset;
  }

  /* -------------------------- MBTI 탭 -------------------------- */

  const tabButtons = document.querySelectorAll('.mbti_tab_btn');
  const tabContents = document.querySelectorAll('.mbti_tab_content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data_tab');
      tabButtons.forEach(b => b.classList.remove('mbti_active'));
      btn.classList.add('mbti_active');

      tabContents.forEach(content => {
        content.style.display = content.getAttribute('data_tab_content') === target ? 'flex' : 'none';
      });
    });
  });

  /* -------------------------- Swiper - 추억앨범 -------------------------- */

  const mobileSwiper = new Swiper('.mySwiper', {
    loop: true,
    slidesPerView: 3,
    spaceBetween: -160,
    centeredSlides: true,
    effect: 'coverflow',
    coverflowEffect: {
      rotate: 0,
      stretch: -20,
      depth: 100,
      modifier: 1,
      slideShadows: false,
    },
  });

  // PC 일반 슬라이더
  const pcSwiper = new Swiper('.album_pc_swiper', {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 10,
    navigation: {
      nextEl: '.pc-next',
      prevEl: '.pc-prev',
    },
    centeredSlides: false,
    effect: 'slide',
  });


  /* -------------------------- 리뷰 Swiper -------------------------- */
  new Swiper(".review_swiper", {
    loop: false,
    spaceBetween: 0,
    slidesPerView: 1,
    navigation: {
      nextEl: ".rv_next",
      prevEl: ".rv_prev"
    },
    pagination: {
      el: ".rv_pagination",
      clickable: true
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        slidesPerGroup: 2,
        spaceBetween: 10
      }
    },
    observer: true,
    observeParents: true
  });

  /* -------------------------- 푸터 공지 슬라이드 -------------------------- */
  
  const noticeList = document.querySelector('.notice_items');
  const notices = document.querySelectorAll('.notice_items li');
  const toggleBtn = document.querySelector('.notice_btn.toggle');
  const prevBtn = document.querySelector('.notice_btn.prev');
  const nextBtn = document.querySelector('.notice_btn.next');
  const moreBtn = document.querySelector('.notice_btn.more');

  let index = 0;
  let paused = false;
  let interval;

  function updateSlide() {
    const height = notices[0].offsetHeight;
    noticeList.style.transform = `translateY(-${index * height}px)`;
  }

  function nextNotice() {
    index = (index + 1) % notices.length;
    updateSlide();
  }

  function prevNotice() {
    index = (index - 1 + notices.length) % notices.length;
    updateSlide();
  }

  function startAuto() {
    interval = setInterval(() => {
      if (!paused) nextNotice();
    }, 3000);
  }

  function stopAuto() {
    clearInterval(interval);
  }

  toggleBtn?.addEventListener('click', () => {
    paused = !paused;
    toggleBtn.textContent = paused ? '⏸' : '▶';
  });

  prevBtn?.addEventListener('click', () => {
    prevNotice();
    paused = true;
    toggleBtn.textContent = '⏸';
  });

  nextBtn?.addEventListener('click', () => {
    nextNotice();
    paused = true;
    toggleBtn.textContent = '⏸';
  });

  startAuto();

});