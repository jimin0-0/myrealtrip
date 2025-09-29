document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------- PC 검색창 -------------------------- */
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

  /* -------------------------- 모바일 검색창 -------------------------- */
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

  /* -------------------------- 모바일 아코디언 -------------------------- */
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
            otherIcon?.classList.remove('fa-chevron-up');
            otherIcon?.classList.add('fa-chevron-down');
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
      if (fullDesktopMenu.classList.contains('active')) {
        const inside = fullDesktopMenu.contains(e.target);
        const onBtn = desktopFullMenuBtn.contains(e.target);
        if (!inside && !onBtn) {
          fullDesktopMenu.classList.remove('active');
          desktopFullMenuBtn.classList.remove('active');
        }
      }
    });
  }

  /* -------------------------- 푸터 공지 롤링 -------------------------- */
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

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      paused = !paused;
      toggleBtn.textContent = paused ? '⏸' : '▶';
    });
  }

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

  moreBtn?.addEventListener('click', () => {
    window.location.href = '/notice';
  });

  startAuto();

  /* -------------------------- 찜 아이콘 체크박스 -------------------------- */
  document.querySelectorAll('.hd_wish_check').forEach((checkbox) => {
    const label = document.querySelector(`label[for="${checkbox.id}"]`);
    const iconImg = label?.querySelector('img');

    if (iconImg) {
      checkbox.addEventListener('change', () => {
        iconImg.src = checkbox.checked ? './images/bookmark_hover.png' : './images/bookmark40.png';
      });
    }
  });

});