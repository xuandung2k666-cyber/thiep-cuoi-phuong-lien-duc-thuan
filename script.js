/* ==========================================================================
   CẤU HÌNH THIỆP CƯỚI (CHỈNH SỬA THÔNG TIN DỄ DÀNG TẠI ĐÂY)
   ========================================================================== */
const WEDDING_CONFIG = {
  // 1. Thông tin Cô Dâu & Chú Rể
  monogram: 'T & L',
  groomShort: 'Đức Thuận',
  brideShort: 'Phương Liên',
  groomFull: 'Đức Thuận',
  brideFull: 'Phương Liên',
  groomParents: 'Con Ông và Bà...',
  brideParents: 'Con Ông và Bà...',
  groomBio:
    'Một chàng trai điềm đạm, ấm áp và luôn trân trọng những giá trị gia đình. Từ ngày gặp em, mọi hành trình đều trở nên ý nghĩa và trọn vẹn hơn bao giờ hết.',
  brideBio:
    'Một cô gái dịu dàng, tinh tế với nụ cười rạng rỡ như ánh ban mai. Cảm ơn anh vì đã luôn nắm chặt tay em và cùng viết tiếp câu chuyện cổ tích của riêng mình.',

  // 2. Thời gian tổ chức (Định dạng ISO để đếm ngược & tạo lịch tự động)
  dateISO: '2027-03-20T18:30:00+07:00',
  dateDisplay: '20 . 03 . 2027',
  weekday: 'Thứ Bảy',
  dateFull: 'Ngày 20 Tháng 03 Năm 2027',
  lunarDate: '(Nhằm ngày 13 tháng 02 năm Đinh Mùi)',
  ceremonyTime: '17:30',
  partyTime: '18:30',
  rsvpDeadline: '10/03/2027',

  // 3. Địa điểm tổ chức & Google Maps
  venueName: 'Trung Tâm Tiệc Cưới White Palace',
  venueHall: 'Sảnh Diamond — Tầng 2',
  venueAddress: '194 Hoàng Văn Thụ, Phường 9, Quận Phú Nhuận, TP. Hồ Chí Minh',
  mapsQuery: '194 Hoang Van Thu, Phu Nhuan, Ho Chi Minh',

  // 4. Hình ảnh (Đặt ảnh của bạn vào thư mục assets/images/ và sửa tên file tại đây)
  images: {
    hero: 'assets/images/hero-couple.jpg',
    groom: 'assets/images/groom.jpg',
    bride: 'assets/images/bride.jpg',
  },

  // 5. Cấu hình lưu RSVP thực tế (Firebase Firestore hoặc Webhook)
  // HƯỚNG DẪN: Để lưu dữ liệu lên đám mây Firebase Firestore:
  // Tạo project tại https://console.firebase.google.com -> bật Firestore Database -> điền projectId & apiKey bên dưới.
  firebase: {
    projectId: '', // Ví dụ: 'wedding-khang-linh'
    apiKey: '',    // Ví dụ: 'AIzaSy...'
    collection: 'rsvps',
  },
  // Hoặc dùng Google Apps Script / Webhook URL:
  rsvpWebhookUrl: '',

  // 6. Thông tin Mừng Cưới (Số tài khoản & Mã QR)
  // HƯỚNG DẪN: Điền số tài khoản thật của bạn; hệ thống tự tạo mã VietQR hoặc bạn có thể đặt ảnh QR riêng vào qrImage
  gift: {
    groom: {
      role: 'Mừng cưới Chú Rể',
      name: 'Đức Thuận',
      bankId: 'VCB', // Mã ngân hàng VietQR (VCB, TCB, MB, ACB, BIDV, VTB...)
      bankName: 'Vietcombank',
      accountNumber: '0123456789',
      accountHolder: 'DUC THUAN',
      qrImage: '', // Ví dụ: 'assets/images/qr-groom.jpg' (để trống sẽ tự tạo VietQR)
    },
    bride: {
      role: 'Mừng cưới Cô Dâu',
      name: 'Phương Liên',
      bankId: 'TCB',
      bankName: 'Techcombank',
      accountNumber: '9876543210',
      accountHolder: 'PHUONG LIEN',
      qrImage: '', // Ví dụ: 'assets/images/qr-bride.jpg' (để trống sẽ tự tạo VietQR)
    },
  },
};

/* ==========================================================================
   KHỞI TẠO & RÀNG BUỘC DỮ LIỆU
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyWeddingConfig();
  initCover3D();
  initAmbientEffects();
  initMusicPlayer();
  initCalendarAndCountdown();
  initVenueMap();
  initGalleryLightbox();
  initRSVPSystem();
  initFooterModals();
  init3DInteractiveText();
  initTextGlideOnScroll();
  initScrollReveal();
});

function applyWeddingConfig() {
  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.getAttribute('data-bind');
    if (WEDDING_CONFIG[key]) {
      el.textContent = WEDDING_CONFIG[key];
    }
  });

  document.querySelectorAll('[data-bind-img]').forEach((img) => {
    const key = img.getAttribute('data-bind-img');
    if (WEDDING_CONFIG.images[key]) {
      img.src = WEDDING_CONFIG.images[key];
    }
  });

  document.title = `Thiệp Cưới ${WEDDING_CONFIG.brideShort} - ${WEDDING_CONFIG.groomShort}`;

  const encodedQuery = encodeURIComponent(WEDDING_CONFIG.mapsQuery);
  const mapsLink = document.getElementById('google-maps-link');
  const mapIframe = document.getElementById('venue-map-iframe');
  if (mapsLink) mapsLink.href = `https://maps.google.com/?q=${encodedQuery}`;
  if (mapIframe) mapIframe.src = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
}

/* ==========================================================================
   MÀN HÌNH BÌA THIỆP 3D & HIỆU ỨNG MỞ THIỆP
   ========================================================================== */
function initCover3D() {
  const coverScreen = document.getElementById('cover-screen');
  const card3D = document.getElementById('wedding-card-3d');
  const openBtn = document.getElementById('open-invitation-btn');
  const invitationContent = document.getElementById('invitation-content');
  const shimmer = document.getElementById('transition-shimmer');
  const backToCoverBtn = document.getElementById('back-to-cover-btn');

  let isOpened = false;

  // Hiệu ứng lắc & nghiêng 3D mượt mà khi di chuột / chạm ngón tay trên thiệp
  function updateCardTilt(clientX, clientY) {
    if (isOpened) return;
    const rect = card3D.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    card3D.style.transform = `rotateY(${(x * 22).toFixed(2)}deg) rotateX(${(-y * 18).toFixed(2)}deg) translateY(-6px) scale(1.015)`;
  }

  card3D.addEventListener('pointermove', (e) => updateCardTilt(e.clientX, e.clientY));
  card3D.addEventListener('mousemove', (e) => updateCardTilt(e.clientX, e.clientY));
  card3D.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches && e.touches[0]) {
        updateCardTilt(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  card3D.addEventListener('pointerleave', () => {
    if (!isOpened) {
      card3D.style.transform = '';
    }
  });

  card3D.addEventListener('mouseleave', () => {
    if (!isOpened) {
      card3D.style.transform = '';
    }
  });

  function openCard(e) {
    if (e) e.stopPropagation();
    if (isOpened) return;
    isOpened = true;

    card3D.style.transform = '';
    card3D.classList.add('is-opening');

    // Start music gently on first user gesture
    window.dispatchEvent(new CustomEvent('wedding:tryAutoplayMusic'));

    setTimeout(() => {
      shimmer.classList.add('active');
    }, 450);

    setTimeout(() => {
      invitationContent.hidden = false;
      requestAnimationFrame(() => {
        invitationContent.classList.add('is-visible');
      });
      coverScreen.classList.add('is-hidden');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 950);

    setTimeout(() => {
      shimmer.classList.remove('active');
      triggerVisibleReveals();
    }, 1450);
  }

  card3D.addEventListener('click', openCard);
  openBtn.addEventListener('click', openCard);
  card3D.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCard();
    }
  });

  if (backToCoverBtn) {
    backToCoverBtn.addEventListener('click', () => {
      isOpened = false;
      card3D.classList.remove('is-opening');
      coverScreen.classList.remove('is-hidden');
      invitationContent.classList.remove('is-visible');
      setTimeout(() => {
        invitationContent.hidden = true;
      }, 500);
    });
  }
}

/* ==========================================================================
   HIỆU ỨNG ĐẶC BIỆT: CÁNH HOA RƠI, TRÁI TIM BAY & ÁNH SÁNG VÀNG LẤP LÁNH
   ========================================================================== */
function initAmbientEffects() {
  const canvas = document.getElementById('effects-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const isMobile = window.innerWidth < 640;
  const petalCount = isMobile ? 8 : 16;
  const heartCount = isMobile ? 3 : 6;
  const sparkleCount = isMobile ? 10 : 20;

  const petals = Array.from({ length: petalCount }, () => createPetal(true));
  const hearts = Array.from({ length: heartCount }, () => createHeart(true));
  const sparkles = Array.from({ length: sparkleCount }, () => createSparkle());

  function createPetal(randomY = false) {
    const colors = ['rgba(235, 135, 162, 0.55)', 'rgba(249, 194, 210, 0.65)', 'rgba(255, 245, 238, 0.75)'];
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20,
      size: 6 + Math.random() * 7,
      speedY: 0.55 + Math.random() * 0.85,
      speedX: -0.35 + Math.random() * 0.7,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }

  function createHeart(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 20,
      size: 5 + Math.random() * 5,
      speedY: 0.45 + Math.random() * 0.55,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.18 + Math.random() * 0.22,
    };
  }

  function createSparkle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.03,
    };
  }

  function drawHeart(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.4, -size * 1.1, size * 0.6, 0, size * 1.25);
    ctx.bezierCurveTo(size * 1.1, size * 0.6, size, -size * 0.4, 0, size * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Golden sparkles
    for (const s of sparkles) {
      s.phase += s.speed;
      const alpha = 0.15 + Math.abs(Math.sin(s.phase)) * 0.55;
      ctx.fillStyle = `rgba(243, 229, 171, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Falling rose petals
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.015) * 0.35;
      p.angle += p.spin;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (p.y > height + 20) {
        petals[i] = createPetal(false);
      }
    }

    // Subtle rising hearts
    for (let i = 0; i < hearts.length; i++) {
      const h = hearts[i];
      h.y -= h.speedY;
      h.swayPhase += 0.02;
      const x = h.x + Math.sin(h.swayPhase) * 14;
      drawHeart(x, h.y, h.size, h.alpha);

      if (h.y < -25) {
        hearts[i] = createHeart(false);
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   NHẠC NỀN ĐÁM CƯỚI (MP3 + WEB AUDIO PIANO FALLBACK)
   ========================================================================== */
function initMusicPlayer() {
  const toggleBtn = document.getElementById('music-toggle');
  const audioEl = document.getElementById('bg-music');
  let isPlaying = false;
  let userMuted = false;
  let synthTimer = null;
  let audioCtx = null;

  // Romantic piano/harp arpeggio fallback if assets/music/wedding-song.mp3 is absent
  function startRomanticSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    // Cmaj7 -> G6 -> Am7 -> Fmaj7 gentle arpeggio frequencies
    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 392.0, 440.0, 523.25, 440.0, 349.23];
    let step = 0;

    function playNote() {
      if (!isPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
      step++;
    }

    playNote();
    synthTimer = setInterval(playNote, 680);
  }

  function stopRomanticSynth() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  async function playMusic() {
    if (isPlaying) return;
    isPlaying = true;
    toggleBtn.classList.add('is-playing');

    try {
      if (audioEl.error || audioEl.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        audioEl.load();
      }
      await audioEl.play();
      stopRomanticSynth();
    } catch {
      // Fallback to gentle Web Audio melody if MP3 isn't provided
      startRomanticSynth();
    }
  }

  function pauseMusic() {
    isPlaying = false;
    toggleBtn.classList.remove('is-playing');
    audioEl.pause();
    stopRomanticSynth();
  }

  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      userMuted = true;
      pauseMusic();
    } else {
      userMuted = false;
      playMusic();
    }
  });

  window.addEventListener('wedding:tryAutoplayMusic', () => {
    if (!userMuted && !isPlaying) {
      playMusic();
    }
  });
}

/* ==========================================================================
   LỊCH CƯỚI & ĐỒNG HỒ ĐẾM NGƯỢC
   ========================================================================== */
function initCalendarAndCountdown() {
  const targetDate = new Date(WEDDING_CONFIG.dateISO);
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth(); // 0-indexed
  const weddingDay = targetDate.getDate();

  const monthLabel = document.getElementById('calendar-month-label');
  const daysGrid = document.getElementById('calendar-days-grid');

  if (monthLabel && daysGrid) {
    const mm = String(month + 1).padStart(2, '0');
    monthLabel.textContent = `Tháng ${mm} / ${year}`;

    const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
    const mondayOffset = (firstDayOfMonth + 6) % 7; // Convert to Mon=0..Sun=6
    const totalDays = new Date(year, month + 1, 0).getDate();

    daysGrid.innerHTML = '';
    for (let i = 0; i < mondayOffset; i++) {
      const empty = document.createElement('span');
      empty.className = 'calendar-day is-empty';
      daysGrid.appendChild(empty);
    }

    for (let d = 1; d <= totalDays; d++) {
      const dayEl = document.createElement('span');
      dayEl.className = 'calendar-day';
      dayEl.textContent = d;
      if (d === weddingDay) {
        dayEl.classList.add('is-wedding-day');
        dayEl.title = 'Ngày trọng đại';
      }
      daysGrid.appendChild(dayEl);
    }
  }

  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-minutes');
  const sEl = document.getElementById('cd-seconds');

  function updateCountdown() {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) {
      dEl.textContent = '00';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    dEl.textContent = String(days).padStart(2, '0');
    hEl.textContent = String(hours).padStart(2, '0');
    mEl.textContent = String(minutes).padStart(2, '0');
    sEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ==========================================================================
   BẢN ĐỒ ĐỊA ĐIỂM TỔ CHỨC
   ========================================================================== */
function initVenueMap() {
  const btn = document.getElementById('toggle-map-btn');
  const mapWrap = document.getElementById('venue-map-wrap');
  if (!btn || !mapWrap) return;

  btn.addEventListener('click', () => {
    mapWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
    mapWrap.classList.add('is-highlighted');
    setTimeout(() => mapWrap.classList.remove('is-highlighted'), 1800);
  });
}

/* ==========================================================================
   ALBUM ẢNH CƯỚI & LIGHTBOX PHÓNG TO
   ========================================================================== */
function initGalleryLightbox() {
  const items = Array.from(document.querySelectorAll('#gallery-grid .gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!items.length || !lightbox) return;

  let currentIdx = 0;

  function showImage(index) {
    currentIdx = (index + items.length) % items.length;
    const item = items[currentIdx];
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption span');

    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap ? cap.textContent : '';
    lbCounter.textContent = `${currentIdx + 1} / ${items.length}`;
  }

  function openLightbox(index) {
    showImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  items.forEach((item, idx) => {
    item.addEventListener('click', () => openLightbox(idx));
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => showImage(currentIdx - 1));
  nextBtn.addEventListener('click', () => showImage(currentIdx + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentIdx - 1);
    if (e.key === 'ArrowRight') showImage(currentIdx + 1);
  });
}

/* ==========================================================================
   XÁC NHẬN THAM DỰ (RSVP) — FIREBASE FIRESTORE + WEBHOOK + LOCALSTORAGE
   ========================================================================== */
function initRSVPSystem() {
  const form = document.getElementById('rsvp-form');
  const feedback = document.getElementById('rsvp-feedback');
  const submitBtn = document.getElementById('rsvp-submit-btn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnSpinner = submitBtn.querySelector('.btn-spinner');
  const guestsGroup = document.getElementById('guests-count-group');
  const wishesListEl = document.getElementById('wishes-list');
  const storageBadge = document.getElementById('rsvp-storage-badge');
  const exportBtn = document.getElementById('export-rsvp-btn');

  const STORAGE_KEY = 'luxury_wedding_rsvps_v1';
  const hasFirebase = Boolean(WEDDING_CONFIG.firebase.projectId && WEDDING_CONFIG.firebase.apiKey);

  // Toggle guest count visibility based on attendance choice
  form.querySelectorAll('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      guestsGroup.style.display = radio.value === 'Không tham dự' && radio.checked ? 'none' : 'block';
    });
  });

  function getLocalRSVPs() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveLocalRSVP(entry) {
    const list = getLocalRSVPs();
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  async function saveToFirebase(entry) {
    const { projectId, apiKey, collection } = WEDDING_CONFIG.firebase;
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(collection)}?key=${encodeURIComponent(apiKey)}`;

    const payload = {
      fields: {
        name: { stringValue: entry.name },
        phone: { stringValue: entry.phone },
        attendance: { stringValue: entry.attendance },
        guests: { integerValue: String(entry.guests) },
        wishes: { stringValue: entry.wishes },
        createdAt: { stringValue: entry.createdAt },
      },
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Firebase error: ${res.status}`);
    }
    return res.json();
  }

  async function loadFromFirebase() {
    const { projectId, apiKey, collection } = WEDDING_CONFIG.firebase;
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(collection)}?key=${encodeURIComponent(apiKey)}&pageSize=50`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Không thể tải dữ liệu Firebase');
    const data = await res.json();
    const docs = data.documents || [];
    return docs
      .map((doc) => ({
        name: doc.fields?.name?.stringValue || 'Khách mời',
        phone: doc.fields?.phone?.stringValue || '',
        attendance: doc.fields?.attendance?.stringValue || 'Tham dự',
        guests: Number(doc.fields?.guests?.integerValue || 1),
        wishes: doc.fields?.wishes?.stringValue || '',
        createdAt: doc.fields?.createdAt?.stringValue || '',
      }))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  }

  function renderWishes(items) {
    if (!wishesListEl) return;
    if (!items.length) {
      wishesListEl.innerHTML =
        '<p style="font-size:0.9rem;color:#6c4f56;text-align:center;padding:24px 8px;">Hãy là người đầu tiên gửi lời chúc đến cô dâu &amp; chú rể!</p>';
      return;
    }

    wishesListEl.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'wish-card';

      const top = document.createElement('div');
      top.className = 'wish-top';

      const author = document.createElement('span');
      author.className = 'wish-author';
      author.textContent = item.name;

      const status = document.createElement('span');
      status.className = 'wish-status';
      status.textContent =
        item.attendance === 'Tham dự' ? `Tham dự (${item.guests} người)` : 'Gửi lời chúc';

      top.append(author, status);

      const msg = document.createElement('p');
      msg.className = 'wish-message';
      msg.textContent = item.wishes || 'Chúc hai bạn trăm năm hạnh phúc!';

      card.append(top, msg);
      wishesListEl.appendChild(card);
    });
  }

  async function refreshWishes() {
    if (!storageBadge) {
      renderWishes(getLocalRSVPs());
      return;
    }
    if (hasFirebase) {
      storageBadge.textContent = 'Firebase Cloud';
      try {
        const cloudItems = await loadFromFirebase();
        renderWishes(cloudItems);
        return;
      } catch {
        storageBadge.textContent = 'Local Storage';
      }
    } else if (WEDDING_CONFIG.rsvpWebhookUrl) {
      storageBadge.textContent = 'Webhook + Local';
    } else {
      storageBadge.textContent = 'Lưu trình duyệt';
    }
    renderWishes(getLocalRSVPs());
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.hidden = true;
    feedback.className = 'rsvp-feedback';

    const name = document.getElementById('guest-name').value.trim();
    const phone = document.getElementById('guest-phone').value.trim();
    const attendance = form.querySelector('input[name="attendance"]:checked').value;
    const guests = attendance === 'Tham dự' ? Number(document.getElementById('guest-count').value) : 0;
    const wishes = document.getElementById('guest-wishes').value.trim();

    if (!name || !phone) {
      feedback.textContent = 'Vui lòng nhập đầy đủ Họ tên và Số điện thoại.';
      feedback.classList.add('is-error');
      feedback.hidden = false;
      return;
    }

    const entry = {
      name,
      phone,
      attendance,
      guests,
      wishes,
      createdAt: new Date().toISOString(),
    };

    submitBtn.disabled = true;
    btnText.hidden = true;
    btnSpinner.hidden = false;

    try {
      if (hasFirebase) {
        await saveToFirebase(entry);
      }
      if (WEDDING_CONFIG.rsvpWebhookUrl) {
        await fetch(WEDDING_CONFIG.rsvpWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
        });
      }
      saveLocalRSVP(entry);

      feedback.textContent = `Cảm ơn ${name}! Xác nhận tham dự của bạn đã được lưu lại thành công.`;
      feedback.classList.add('is-success');
      feedback.hidden = false;
      form.reset();
      guestsGroup.style.display = 'block';
      await refreshWishes();
    } catch (err) {
      feedback.textContent = `Có lỗi khi kết nối máy chủ (${err.message}). Dữ liệu đã được lưu tạm trên thiết bị của bạn.`;
      feedback.classList.add('is-error');
      feedback.hidden = false;
      saveLocalRSVP(entry);
      renderWishes(getLocalRSVPs());
    } finally {
      submitBtn.disabled = false;
      btnText.hidden = false;
      btnSpinner.hidden = true;
    }
  });

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const items = getLocalRSVPs();
      if (!items.length) {
        alert('Chưa có dữ liệu xác nhận nào được lưu trên trình duyệt này.');
        return;
      }
      const header = ['Ho Ten', 'So Dien Thoai', 'Trang Thai', 'So Khach', 'Loi Chuc', 'Thoi Gian'];
      const rows = items.map((r) => [
        r.name,
        r.phone,
        r.attendance,
        r.guests,
        (r.wishes || '').replace(/"/g, '""'),
        r.createdAt,
      ]);
      const csv =
        '\uFEFF' +
        [header, ...rows].map((row) => row.map((v) => `"${v}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'danh-sach-rsvp-dam-cuoi.csv';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  refreshWishes();
}

/* ==========================================================================
   HIỆU ỨNG FADE-IN KHI CUỘN TRANG
   ========================================================================== */
let revealObserver = null;

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  targets.forEach((el) => revealObserver.observe(el));
}

function triggerVisibleReveals() {
  document.querySelectorAll('.reveal-on-scroll, .text-glide, .photo-glide').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('is-visible');
    }
  });
}

/* ==========================================================================
   CHỮ CHẠY TỪ TỪ VÀO KHI LƯỚT TRANG
   ========================================================================== */
function initTextGlideOnScroll() {
  const textSelectors = [
    '#invitation-content .section-kicker',
    '#invitation-content .hero-title',
    '#invitation-content .hero-couple-names',
    '#invitation-content .section-title',
    '#invitation-content .section-subtitle',
    '#invitation-content .letter-salutation',
    '#invitation-content .letter-body',
    '#invitation-content .letter-sign',
    '#invitation-content .person-role',
    '#invitation-content .person-name',
    '#invitation-content .person-parents',
    '#invitation-content .person-bio',
    '#invitation-content .schedule-badge',
    '#invitation-content .schedule-date',
    '#invitation-content .schedule-lunar',
    '#invitation-content .time-item',
    '#invitation-content .countdown-label',
    '#invitation-content .venue-name',
    '#invitation-content .venue-hall',
    '#invitation-content .venue-address',
    '#invitation-content .thankyou-script',
    '#invitation-content .thankyou-title',
    '#invitation-content .thankyou-text',
    '#invitation-content .thankyou-names',
    '#invitation-content .thankyou-date',
  ];

  const glideElements = [];

  // Gán hiệu ứng trượt từ từ và độ trễ nối tiếp nhau trong từng section
  document.querySelectorAll('#invitation-content .section').forEach((section) => {
    const items = section.querySelectorAll(textSelectors.join(', '));
    items.forEach((el, idx) => {
      el.classList.add('text-glide');
      // Cột chú rể trượt nhẹ từ trái, cột cô dâu trượt nhẹ từ phải
      if (el.closest('.person-card:first-child')) {
        el.classList.add('from-left');
      } else if (el.closest('.person-card:last-child')) {
        el.classList.add('from-right');
      }
      el.style.setProperty('--glide-delay', `${Math.min(idx * 0.12, 0.72).toFixed(2)}s`);
      glideElements.push(el);
    });
  });

  // Gán hiệu ứng trượt từ từ cho ảnh cưới (ảnh chính, ảnh cặp đôi, album ảnh)
  const photoItems = document.querySelectorAll(
    '#invitation-content .hero-photo-frame, #invitation-content .person-photo-wrap, #invitation-content .gallery-item'
  );
  photoItems.forEach((el, idx) => {
    el.classList.add('photo-glide');
    if (el.closest('.person-card:first-child')) {
      el.classList.add('from-left');
    } else if (el.closest('.person-card:last-child')) {
      el.classList.add('from-right');
    } else if (el.classList.contains('gallery-item')) {
      const col = idx % 3;
      if (col === 0) el.classList.add('from-left');
      if (col === 2) el.classList.add('from-right');
      el.style.setProperty('--glide-delay', `${Math.min((idx % 3) * 0.16, 0.48).toFixed(2)}s`);
    }
    glideElements.push(el);
  });

  if (!glideElements.length) return;

  if (!('IntersectionObserver' in window)) {
    glideElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const glideObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          glideObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  glideElements.forEach((el) => glideObserver.observe(el));
}

/* ==========================================================================
   CHỮ NỔI 3D TƯƠNG TÁC (DI CHUỘT / NGÓN TAY ĐẾN ĐÂU CHỮ NỔI ĐẾN ĐÓ)
   ========================================================================== */
function init3DInteractiveText() {
  // Các tiêu đề in hoa/serif tách theo từng chữ cái để nổi từng ký tự (bên trong thiệp)
  const charSelectors = [
    '.hero-title',
    '.section-title',
    '.thankyou-title',
    '.venue-name',
  ];

  // Các dòng chữ viết tay/tên cặp đôi tách theo từng từ để giữ nét nối mềm mại
  // (Ngoài bìa thiệp chỉ giữ tên chính .cover-names nổi 3D)
  const wordSelectors = [
    '.cover-names span',
    '.hero-couple-names span',
    '.person-name',
    '.thankyou-script',
    '.thankyou-names span',
  ];

  const tokens = [];

  function splitElement(el, mode) {
    if (!el || el.dataset.fx3dReady === '1') return;
    const text = el.textContent;
    if (!text || !text.trim()) return;

    el.dataset.fx3dReady = '1';
    el.classList.add('fx-3d-host');
    el.textContent = '';

    if (mode === 'char') {
      for (const ch of text) {
        if (ch === ' ') {
          const sp = document.createElement('span');
          sp.className = 'fx-3d-space';
          sp.innerHTML = '&nbsp;';
          el.appendChild(sp);
        } else {
          const span = document.createElement('span');
          span.className = 'fx-3d-token';
          span.textContent = ch;
          el.appendChild(span);
          tokens.push(span);
        }
      }
    } else {
      const parts = text.trim().split(/\s+/);
      parts.forEach((word, idx) => {
        const span = document.createElement('span');
        span.className = 'fx-3d-token';
        span.textContent = word;
        el.appendChild(span);
        tokens.push(span);

        if (idx < parts.length - 1) {
          const sp = document.createElement('span');
          sp.className = 'fx-3d-space';
          sp.innerHTML = '&nbsp;';
          el.appendChild(sp);
        }
      });
    }
  }

  charSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => splitElement(el, 'char'));
  });

  wordSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => splitElement(el, 'word'));
  });

  if (!tokens.length) return;

  const RADIUS = 145;
  let pointerX = -9999;
  let pointerY = -9999;
  let rafPending = false;

  function updateTokens() {
    rafPending = false;
    const vh = window.innerHeight;

    for (const token of tokens) {
      const rect = token.getBoundingClientRect();
      // Bỏ qua các phần tử ngoài màn hình hoặc đang ẩn
      if (rect.width === 0 || rect.bottom < -40 || rect.top > vh + 40) {
        if (token.classList.contains('is-popped')) {
          resetToken(token);
        }
        continue;
      }

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pointerX - cx;
      const dy = pointerY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < RADIUS) {
        const strength = 1 - dist / RADIUS;
        const liftZ = (strength * 42).toFixed(1);
        const liftY = (-strength * 9).toFixed(1);
        const pushX = (-dx * 0.05 * strength).toFixed(1);
        const scale = (1 + strength * 0.18).toFixed(3);
        const rotY = ((dx / RADIUS) * 20 * strength).toFixed(1);
        const rotX = ((-dy / RADIUS) * 20 * strength).toFixed(1);

        token.classList.add('is-popped');
        token.style.transform = `translate3d(${pushX}px, ${liftY}px, ${liftZ}px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;
        token.style.textShadow = `
          0 1px 0 rgba(243, 229, 171, 0.95),
          0 2px 0 rgba(212, 175, 55, 0.85),
          0 4px 0 rgba(156, 122, 38, 0.7),
          0 6px 0 rgba(107, 29, 47, 0.45),
          0 ${Math.round(10 + strength * 14)}px ${Math.round(16 + strength * 18)}px rgba(34, 5, 11, 0.42),
          0 0 ${Math.round(12 + strength * 18)}px rgba(243, 229, 171, 0.55)
        `;
      } else if (token.classList.contains('is-popped')) {
        resetToken(token);
      }
    }
  }

  function resetToken(token) {
    token.classList.remove('is-popped');
    token.style.transform = '';
    token.style.textShadow = '';
  }

  function scheduleUpdate(x, y) {
    pointerX = x;
    pointerY = y;
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateTokens);
    }
  }

  window.addEventListener('mousemove', (e) => scheduleUpdate(e.clientX, e.clientY), { passive: true });
  window.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches && e.touches[0]) {
        scheduleUpdate(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches && e.touches[0]) {
        scheduleUpdate(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  function clearAll() {
    pointerX = -9999;
    pointerY = -9999;
    tokens.forEach((t) => {
      if (t.classList.contains('is-popped')) resetToken(t);
    });
  }

  document.addEventListener('mouseleave', clearAll);
  window.addEventListener('touchend', () => setTimeout(clearAll, 450), { passive: true });
}

/* ==========================================================================
   2 NÚT CUỐI THIỆP: MODAL XÁC NHẬN THAM DỰ & MODAL GỬI MỪNG CƯỚI (STK + QR)
   ========================================================================== */
function initFooterModals() {
  const rsvpBtn = document.getElementById('open-rsvp-modal-btn');
  const giftBtn = document.getElementById('open-gift-modal-btn');
  const giftGrid = document.getElementById('gift-grid');

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  if (rsvpBtn) rsvpBtn.addEventListener('click', () => openModal('rsvp-modal'));
  if (giftBtn) giftBtn.addEventListener('click', () => openModal('gift-modal'));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(document.getElementById(btn.getAttribute('data-close-modal')));
    });
  });

  document.querySelectorAll('.luxury-modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.luxury-modal:not([hidden])').forEach(closeModal);
    }
  });

  // Render 1 thẻ STK & Mã QR (Cô dâu Phương Liên)
  if (giftGrid && WEDDING_CONFIG.gift) {
    const cards = [WEDDING_CONFIG.gift.bride];
    giftGrid.innerHTML = '';
    giftGrid.classList.toggle('gift-grid-single', cards.length === 1);

    cards.forEach((info) => {
      const qrSrc =
        info.qrImage ||
        `https://img.vietqr.io/image/${encodeURIComponent(info.bankId)}-${encodeURIComponent(info.accountNumber)}-compact2.png?accountName=${encodeURIComponent(info.accountHolder)}`;

      const card = document.createElement('div');
      card.className = 'gift-card';
      card.innerHTML = `
        <span class="gift-role"></span>
        <h4 class="gift-name"></h4>
        <div class="gift-qr-wrap">
          <img class="gift-qr-img" alt="Mã QR chuyển khoản" loading="lazy" />
        </div>
        <p class="gift-bank"></p>
        <p class="gift-stk"></p>
        <p class="gift-holder"></p>
        <button type="button" class="btn-copy-stk">Sao chép STK</button>
      `;

      card.querySelector('.gift-role').textContent = info.role;
      card.querySelector('.gift-name').textContent = info.name;
      card.querySelector('.gift-bank').textContent = info.bankName;
      card.querySelector('.gift-stk').textContent = info.accountNumber;
      card.querySelector('.gift-holder').textContent = info.accountHolder;

      const qrImg = card.querySelector('.gift-qr-img');
      qrImg.src = qrSrc;
      qrImg.alt = `Mã QR ${info.name}`;

      const copyBtn = card.querySelector('.btn-copy-stk');
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(info.accountNumber);
          copyBtn.textContent = 'Đã sao chép!';
          copyBtn.classList.add('is-copied');
          setTimeout(() => {
            copyBtn.textContent = 'Sao chép STK';
            copyBtn.classList.remove('is-copied');
          }, 2000);
        } catch {
          alert(`Số tài khoản: ${info.accountNumber}`);
        }
      });

      giftGrid.appendChild(card);
    });
  }
}
