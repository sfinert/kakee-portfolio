import { openProjectViewport, closeProjectViewport } from './project-viewer.js';

const projectData = {
  foodtruck: {
    // A work with its own page opens that page instead of the sheet (see showProject).
    page: 'work/foodtruck.html',
    eyebrow: 'PROP / MAYA → UNREAL ENGINE 5',
    title: 'NEO TOKYO: FOOD TRUCK',
    copy: '사이버펑크 컨셉의 푸드트럭입니다. ArtStation Neo Tokyo 챌린지의 컨셉아트를 주 레퍼런스로 삼아, 간단한 핸드 드로잉이던 컨셉을 기계적으로 개연성 있는 구조로 발전시키는 데 집중했습니다. 문어 크리처는 ZBrush로 디테일을 더해 하이-로우 폴리 베이킹 워크플로우로 작업했고, 데칼과 Photoshop·Substance Painter 핸드 페인팅으로 컨셉아트의 느낌을 살렸습니다. 완성한 에셋은 Unreal Engine 5로 옮겨 시네마틱 영상으로도 만들었습니다.',
    tools: ['MAYA', 'ZBRUSH', 'SUBSTANCE PAINTER', 'V-RAY', 'UNREAL ENGINE 5'],
    specs: [['ROLE', 'Prop Artist'], ['DURATION', '76.5h · 3 weeks'], ['POLY COUNT', '~220k tris (scene)'], ['TEXTURES', '2K / 4K PBR']],
    videosFirst: true,
    videos: [
      { src: 'media/works/food-truck.mp4', poster: 'media/works/food-truck-poster.jpg', label: '360° RENDER · 00:11' },
      { src: 'media/works/food-truck-ue5.mp4?v=20261201', poster: 'media/works/food-truck-ue5-poster.jpg?v=20261201', label: 'UNREAL ENGINE 5 · CINEMATIC · 00:11' }
    ],
    stills: [
      { src: 'media/works/food-truck-final.jpg', label: 'FINAL RENDER', alt: '수족관과 문어 요리사가 있는 푸드트럭의 최종 렌더' },
      { src: 'media/works/food-truck-back.jpg', label: 'BACK', alt: '붉은 차체와 뒷문 계단이 보이는 푸드트럭 뒷면 렌더' },
      { src: 'media/works/food-truck-front.jpg', label: 'FRONT', alt: '해파리 수족관이 있는 푸드트럭 앞면 렌더' },
      { src: 'media/works/food-truck-clay.jpg', label: 'CLAY RENDER', alt: '푸드트럭의 클레이 렌더' },
      { src: 'media/works/food-truck-wire.jpg', label: 'WIREFRAME', alt: '푸드트럭의 와이어프레임 렌더' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/reel/DP39RLCE8cB/'
  },
  classroom: {
    eyebrow: '3D / ENVIRONMENT & PROPS',
    title: 'CLASSROOM',
    copy: '여러 컨셉을 섞어, 상상한 무속적인 교실을 새로 창작하는 데 집중한 프로젝트입니다. 반복되는 의자와 책상은 텍스처 모듈로 변주를 주었고, 고양이 동상은 ZBrush로 조각했습니다.',
    tools: ['MAYA', 'ZBRUSH', 'SUBSTANCE PAINTER', 'PHOTOSHOP', 'V-RAY'],
    specs: [['ROLE', 'Environment Artist'], ['DURATION', '30h · 1 week'], ['POLY COUNT', '~735k tris (scene)'], ['TEXTURES', '2K / 4K PBR']],
    highlights: ['여러 컨셉을 섞어 새로운 씬 창작', '텍스처 모듈로 반복 소품에 변주'],
    wide: true,
    stills: [
      { src: 'media/works/classroom-blue.jpg', label: 'BLUE LIGHTING', alt: '차가운 푸른빛이 학교 책상 사이로 드는 교실 렌더' }
    ]
  },
  keychain: {
    eyebrow: '3D / HARD SURFACE PROP',
    title: 'FRUTIGER AERO: KEYCHAIN',
    copy: '폴더폰과 작은 키링을 모델링하고, 어두운 스튜디오와 빛이 번지는 배경에서 각각 렌더했습니다.',
    tools: ['MAYA', 'PROP MODELING', 'LIGHTING'],
    viewport: { src: 'assets/keychain.glb', poster: 'media/works/keychain-alt.jpg' },
    stills: [
      { src: 'media/works/keychain-alt.jpg', label: 'FRUTIGER AERO', alt: '구름 하늘과 비눗방울 배경에 떠 있는 폴더폰과 키링' },
      { src: 'media/works/keychain.jpg', label: 'STUDIO RENDER', alt: '푸른빛을 받는 폴더폰과 키링' },
      { src: 'media/works/keychain-motion.jpg', label: 'MOTION BACKDROP', alt: '흐릿한 녹색 배경 앞에 떠 있는 폴더폰과 키링' },
      { src: 'media/works/keychain-wire.jpg', label: 'ORIGINAL WIREFRAME', alt: '폴더폰과 키링의 와이어프레임 렌더' }
    ]
  },
  'game-controller': {
    eyebrow: '3D / ENVIRONMENT & PROPS',
    title: 'VHS: GAME BOY',
    copy: '휴대용 게임기와 게임 팩, 스케이트보드, 딱지로 꾸민 공간입니다. 원본 조명 렌더와 VHS 효과를 더한 버전을 함께 볼 수 있습니다.',
    tools: ['MAYA', 'ENVIRONMENT', 'PROP MODELING'],
    viewport: { src: 'assets/game-controller.glb', poster: 'media/works/game-controller.jpg' },
    stills: [
      { src: 'media/works/game-controller.jpg', label: 'ORIGINAL RENDER', alt: '따뜻한 조명 아래 게임기와 소품이 놓인 공간' },
      { src: 'media/works/game-controller-vhs.jpg', label: 'VHS COMPOSITE', alt: 'VHS 효과를 적용한 게임기와 방의 렌더' },
      { src: 'media/works/game-controller-study.jpg', label: 'TEXTURE & CLAY', alt: '게임기 장면의 텍스처와 클레이 비교' },
      { src: 'media/works/game-controller-wire.jpg', label: 'WIREFRAME', alt: '게임기와 소품이 놓인 방의 와이어프레임 렌더' }
    ]
  },
  jonglu: {
    eyebrow: '3D / ARCHITECTURAL MODELING',
    title: 'JONGLU',
    copy: '기와지붕, 계단과 난간, 내부에 걸린 종을 모델링하고 Substance Painter로 텍스처링한 종루입니다. 3D 뷰어에서 지붕과 구조를 둘러볼 수 있습니다.',
    tools: ['MAYA', 'SUBSTANCE PAINTER', 'ARCHITECTURAL MODELING'],
    viewport: { src: 'assets/jonglu.glb', poster: 'media/works/jonglu-textured.jpg' },
    stills: [
      { src: 'media/works/jonglu-textured.jpg', label: 'TEXTURED RENDER', alt: '기와지붕과 나무 기둥, 난간에 텍스처를 입힌 종루 렌더' },
      { src: 'media/works/jonglu.jpg', label: 'CLAY PREVIEW', alt: '기와지붕과 난간이 보이는 종루의 클레이 렌더' }
    ]
  },
  nyarlathotep: {
    eyebrow: 'SCULPTURAL STUDY / NOMAD SCULPT · IPAD',
    title: 'NYARLATHOTEP',
    copy: '불안과 공포, 이유 없이 밀려오는 불안정한 감각을 H. P. Lovecraft의 우주적 공포에서 출발해 조형으로 해석했습니다. Nomad Sculpt와 iPad로 만든 입체 스터디입니다.',
    tools: ['NOMAD SCULPT', 'IPAD', '3D SCULPTURE'],
    viewport: { src: 'assets/nyarlathotep.glb', poster: 'media/nyarlathotep.jpg', matcap: 'nomad-clay' },
    stills: [
      { src: 'media/nyarlathotep.jpg', label: 'SCULPTURE', alt: '어두운 배경에 고리형 실루엣을 두른 Nyarlathotep 조형' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/reel/DGa-LGnzRxI/'
  },
  heavener: {
    eyebrow: 'AUDIOVISUAL / FIREFLY × TOUCHDESIGNER',
    title: 'HEAVENER',
    copy: '처음으로 생성형 도구를 활용해 본 작업입니다. 좋아하는 밴드의 음악을 들었을 때 떠오른 심상을 이미지와 영상으로 재현하고, TouchDesigner에 연결해 음악에 맞춘 작은 이펙트를 실험했습니다. Project credit: @invent_animate.',
    tools: ['ADOBE FIREFLY', 'TOUCHDESIGNER', 'AUDIOVISUAL', 'CREDIT: @INVENT_ANIMATE'],
    videos: [
      { src: 'media/works/heavener.mp4', poster: 'media/works/heavener-poster.jpg', label: 'HEAVENER · 00:28' },
      { src: 'media/works/heavener-td.mp4', poster: 'media/works/heavener-td-poster.jpg', label: 'HEAVENER / TD · 00:33' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/reel/DKKcuMfTkjZ/'
  },
  revenant: {
    eyebrow: 'AUDIOVISUAL / BLENDER × TOUCHDESIGNER',
    title: 'REVENANT',
    copy: 'Loathe의 신곡을 처음 들었을 때 머릿속에 떠오른 이미지를 그대로 오디오비주얼 작업으로 만들었습니다. 장면은 Blender에서 만들고 라이팅을 패스별로 분리 렌더한 뒤, TouchDesigner로 가져와 음악에 반응하도록 엮었습니다. TouchDesigner를 배우면서 진행해 시행착오가 많았던 작업입니다.',
    tools: ['BLENDER', 'LIGHTING PASSES', 'TOUCHDESIGNER', 'AUDIOVISUAL'],
    videos: [{ src: 'media/works/revenant.mp4', poster: 'media/works/revenant-poster.jpg', label: 'REVENANT · 01:35' }],
    source: 'https://www.instagram.com/kakeekukeko/reel/DdMRA8YJYF5/'
  },
  ritual: {
    eyebrow: 'AUDIOVISUAL / UNREAL ENGINE · 2025',
    title: 'RITUAL OF DATA',
    copy: '종묘의 구조를 바탕으로, 한국 전통의 오방색(백·흑·적·청·황)을 빛의 순환으로 풀어낸 영상입니다. 언리얼 엔진에서 생성한 수많은 파티클이 동양적인 전자음악에 반응하며 제례의 호흡처럼 이어지고, 오방색이 생겨나고 사라지며 서로 부딪히는 장면으로 음양오행의 순환을 표현했습니다. 전통적인 공간성과 디지털 표현이 만나, 데이터가 하나의 의식처럼 반복되고 갱신되는 순간을 그리려는 시도에서 출발했습니다.',
    tools: ['UNREAL ENGINE', 'PARTICLES', 'AUDIOVISUAL'],
    specs: [['YEAR', '2025'], ['FORMAT', 'Single-channel video'], ['DETAILS', 'Color · Stereo sound · Game engine'], ['RUNTIME', '01:50']],
    highlights: ['ACC 전문인 역량 강화 과정 – 언리얼 엔진 VFX 워크숍 「실시간으로 그리는 물·불·빛·파괴의 시각예술」(2025.7.17–27, 8일)에서 제작'],
    wide: true,
    videos: [{ src: 'media/works/ritual.mp4', poster: 'media/works/ritual-poster.jpg', label: 'RITUAL OF DATA · 01:50' }]
  },
  station: {
    eyebrow: 'ENVIRONMENT / ENVIRONMENT STUDY',
    title: 'SHINJUKU, AFTER HOURS',
    copy: '일본 지하철역 사진을 레퍼런스로 삼아, 사진과 최대한 비슷한 실사풍 텍스처를 목표로 작업했습니다. 반복되는 요소가 많은 지하철 씬의 특성상 필요한 부분에만 변주를 주고, 모듈 작업으로 씬 크기를 최적화하는 데 집중했습니다.',
    tools: ['MAYA', 'SUBSTANCE PAINTER', 'PHOTOSHOP', 'V-RAY'],
    specs: [['ROLE', 'Environment Artist'], ['DURATION', '33h · 1 week'], ['POLY COUNT', '~245k tris (scene)'], ['TEXTURES', '2K / 4K PBR']],
    highlights: ['모듈 배치로 씬 크기 최소화', '라이팅과 텍스처의 색감 조절로 특유의 분위기 구현'],
    wide: true,
    stills: [
      { src: 'media/works/shinjuku-final.jpg', label: 'FINAL · RETOUCHED', alt: '젖은 바닥과 녹색 빛이 남은 신주쿠 역 플랫폼의 최종 렌더' },
      { src: 'media/works/shinjuku-render.jpg', label: 'RENDER · BEFORE RETOUCH', alt: '리터치 전 신주쿠 역 플랫폼 렌더' },
      { src: 'media/works/shinjuku-wire.jpg', label: 'WIREFRAME', alt: '신주쿠 역 플랫폼 장면의 와이어프레임 렌더' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/p/DFmNmKnTHeH/'
  },
  lantern: {
    eyebrow: 'OBJECT / HARD SURFACE PROP',
    title: 'FIELD LAMP',
    copy: 'Barou 사의 랜턴 사진 레퍼런스를 모아 만든 프롭 에셋입니다. UDIM 작업으로 근접 샷에서도 고해상도를 유지하는 것을 목표로 했고, 부품이 많은 작업이라 서브디비전을 줄 물체와 주지 않을 물체를 나눠 아웃라이너를 정리하고 Color ID로 작업했습니다.',
    tools: ['MAYA', 'SUBSTANCE PAINTER', 'V-RAY'],
    specs: [['ROLE', 'Prop Artist'], ['DURATION', '37h · 1 week'], ['POLY COUNT', '~186k tris (scene)'], ['TEXTURES', '2K / 4K PBR']],
    highlights: ['Color ID로 비슷한 텍스처의 부품 관리', 'UDIM 워크플로우로 근접 샷에서도 고해상도 유지'],
    viewport: { src: 'assets/lantern.glb', poster: 'media/lantern-study.jpg' },
    stills: [
      { src: 'media/works/lantern-desert.jpg', label: 'SCENE · RED ROCK', alt: '붉은 바위와 풀 사이에 놓인 랜턴 렌더' },
      { src: 'media/works/lantern-wire-scene.jpg', label: 'WIREFRAME · SCENE', alt: '바위 지형 위 랜턴 장면의 와이어프레임 렌더' },
      { src: 'media/works/lantern-detail.jpg', label: 'DETAIL', alt: '랜턴 상단의 계기판과 전구를 가까이 본 렌더' },
      { src: 'media/works/lantern-front.jpg', label: 'FRONT · ORTHOGRAPHIC', alt: '정면에서 직교 투영으로 본 랜턴 렌더' },
      { src: 'media/works/lantern-studio.jpg', label: 'STUDIO', alt: '검은 배경의 랜턴 렌더' },
      { src: 'media/works/lantern-studio-2.jpg', label: 'STUDIO · ALTERNATE', alt: '검은 배경에서 다른 각도로 본 랜턴 렌더' },
      { src: 'media/works/lantern-wire.jpg', label: 'WIREFRAME', alt: '랜턴의 와이어프레임 렌더' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/p/DF7SB5CzDtb/'
  }
};

// Works marked data-private stay off the page unless it is opened with ?private.
// This only hides them from the listing: the files are still in the public repository.
if (!new URLSearchParams(location.search).has('private')) {
  document.querySelectorAll('.work-card[data-private]').forEach(card => card.remove());
}

const projectDialog = document.querySelector('#projectDialog');
const contactDialog = document.querySelector('#contactDialog');
const projectEyebrow = document.querySelector('#projectEyebrow');
const projectTitle = document.querySelector('#projectTitle');
const projectCopy = document.querySelector('#projectCopy');
const projectTools = document.querySelector('#projectTools');
const projectSource = document.querySelector('#projectSource');
const projectSpecs = document.querySelector('#projectSpecs');
const projectHighlights = document.querySelector('#projectHighlights');
const projectMedia = document.querySelector('#projectMedia');
const projectFiles = document.querySelector('#projectFiles');
const projectViewport = document.querySelector('#projectViewport');

const projectNav = document.querySelector('#projectNav');
const projectShare = document.querySelector('#projectShare');

function clearProject() {
  closeProjectViewport();
  projectViewport.hidden = true;
  projectMedia.querySelectorAll('video').forEach(video => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
  projectMedia.replaceChildren();
}

// Each work has its own address (works.html?work=revenant) so it can be linked from the home
// page or shared. Opening from a card adds a history entry, so Back closes the sheet.
let currentProject = null;
let pushedEntry = false;
function projectUrl(key) {
  const url = new URL(location.href);
  if (key) url.searchParams.set('work', key);
  else url.searchParams.delete('work');
  return url;
}
function visibleProjects() {
  return [...document.querySelectorAll('.work-card[data-project]:not([hidden])')].map(card => card.dataset.project);
}

projectDialog?.addEventListener('close', () => {
  clearProject();
  currentProject = null;
  if (pushedEntry && new URLSearchParams(location.search).has('work')) {
    pushedEntry = false;
    history.back();
  } else {
    pushedEntry = false;
    history.replaceState(null, '', projectUrl(null));
  }
});
window.addEventListener('popstate', () => {
  const key = new URLSearchParams(location.search).get('work');
  if (key && projectData[key]) showProject(key, null, { history: 'none' });
  else if (projectDialog?.open) {
    pushedEntry = false;
    projectDialog.close();
  }
});
projectNav?.querySelectorAll('[data-project-step]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.target) showProject(button.dataset.target, null, { history: 'replace' });
  });
});
projectShare?.addEventListener('click', async () => {
  const link = projectUrl(currentProject);
  link.hash = '';
  try {
    await navigator.clipboard.writeText(link.href);
    projectShare.textContent = '복사됨 ✓';
  } catch {
    projectShare.textContent = link.href;
  }
  setTimeout(() => { projectShare.textContent = '이 작품 링크 복사'; }, 1800);
});

function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
}
function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
}

document.querySelectorAll('[data-open-contact]').forEach(button => {
  button.addEventListener('click', () => openDialog(contactDialog));
});
document.querySelectorAll('[data-close-dialog]').forEach(button => {
  button.addEventListener('click', () => closeDialog(button.closest('dialog')));
});
[projectDialog, contactDialog].forEach(dialog => {
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) closeDialog(dialog);
  });
});

// Full-screen view for render stills: fit to the screen, click for actual pixels, arrows to step.
let lightbox;
function openLightbox(list, start) {
  if (!lightbox) {
    lightbox = document.createElement('dialog');
    lightbox.className = 'image-lightbox';
    lightbox.setAttribute('aria-label', '렌더 이미지 전체 화면');
    lightbox.innerHTML = `
      <div class="lightbox-stage"><img alt=""></div>
      <div class="lightbox-bar">
        <span class="lightbox-label"></span>
        <span class="lightbox-hint">이미지 클릭: 원본 크기 · ← → 이동 · Esc 닫기</span>
        <button type="button" class="lightbox-close" aria-label="전체 화면 닫기">×</button>
      </div>
      <button type="button" class="lightbox-step" data-step="-1" aria-label="이전 이미지">←</button>
      <button type="button" class="lightbox-step" data-step="1" aria-label="다음 이미지">→</button>`;
    document.body.append(lightbox);
    const stage = lightbox.querySelector('.lightbox-stage');
    const image = stage.querySelector('img');
    image.addEventListener('click', event => {
      const bounds = image.getBoundingClientRect();
      const fx = (event.clientX - bounds.left) / bounds.width;
      const fy = (event.clientY - bounds.top) / bounds.height;
      const actual = lightbox.classList.toggle('is-actual');
      if (actual) stage.scrollTo(fx * image.naturalWidth - stage.clientWidth / 2, fy * image.naturalHeight - stage.clientHeight / 2);
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
    lightbox.querySelectorAll('.lightbox-step').forEach(button => {
      button.addEventListener('click', () => lightbox.step(Number(button.dataset.step)));
    });
    lightbox.addEventListener('keydown', event => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (step) {
        event.preventDefault();
        lightbox.step(step);
      }
    });
    lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  }
  const image = lightbox.querySelector('img');
  let index = start;
  const show = () => {
    const still = list[index];
    lightbox.classList.remove('is-actual');
    image.src = still.src;
    image.alt = still.alt;
    lightbox.querySelector('.lightbox-label').textContent = `${still.label}${list.length > 1 ? `  ${index + 1} / ${list.length}` : ''}`;
  };
  lightbox.step = step => {
    index = (index + step + list.length) % list.length;
    show();
  };
  lightbox.classList.toggle('is-single', list.length < 2);
  show();
  if (!lightbox.open) lightbox.showModal();
}

// Renders and films sit side by side in one strip: swipe, drag the scrollbar, use the arrow
// buttons or the keyboard, or pick a thumbnail. Leaving a film pauses it.
function buildCarousel(slides) {
  const carousel = document.createElement('div');
  carousel.className = 'media-carousel';
  carousel.setAttribute('role', 'region');
  carousel.setAttribute('aria-roledescription', '캐러셀');
  carousel.setAttribute('aria-label', '작품 이미지와 영상');
  carousel.tabIndex = 0;
  const track = document.createElement('div');
  track.className = 'media-track';
  slides.forEach((slide, index) => {
    slide.classList.add('media-slide');
    slide.setAttribute('aria-label', `${index + 1} / ${slides.length}`);
    track.append(slide);
  });
  const bar = document.createElement('div');
  bar.className = 'media-bar';
  const label = document.createElement('span');
  label.className = 'media-label';
  const thumbs = document.createElement('div');
  thumbs.className = 'media-thumbs';
  const step = direction => {
    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'media-step';
    prev.dataset.step = direction;
    prev.setAttribute('aria-label', direction < 0 ? '이전 이미지' : '다음 이미지');
    prev.textContent = direction < 0 ? '←' : '→';
    return prev;
  };
  const back = step(-1);
  const next = step(1);
  const thumbButtons = slides.map((slide, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `${index + 1}번째 보기: ${slide.querySelector('figcaption').textContent}`);
    const source = slide.querySelector('img')?.src || slide.querySelector('video')?.poster;
    if (source) button.append(Object.assign(document.createElement('img'), { src: source, alt: '', loading: 'lazy' }));
    else button.textContent = index + 1;
    if (slide.querySelector('video')) button.classList.add('is-film');
    button.addEventListener('click', () => go(index));
    thumbs.append(button);
    return button;
  });
  bar.append(back, label, next);
  carousel.append(track, bar);
  if (slides.length > 1) carousel.append(thumbs);
  else carousel.classList.add('is-single');

  let current = 0;
  function go(index, smooth = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    const target = slides[current].offsetLeft;
    track.scrollTo({ left: target, behavior: smooth ? 'smooth' : 'auto' });
    // A smooth scroll can be cut short while the dialog is still animating open.
    setTimeout(() => { if (Math.abs(track.scrollLeft - target) > 2) track.scrollLeft = target; }, 700);
    sync();
  }
  function sync() {
    label.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}  ${slides[current].querySelector('figcaption').textContent}`;
    back.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    thumbButtons.forEach((button, index) => button.setAttribute('aria-current', String(index === current)));
    slides.forEach((slide, index) => {
      const video = slide.querySelector('video');
      if (video && index !== current && !video.paused) video.pause();
    });
  }
  back.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  carousel.addEventListener('keydown', event => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction || event.target.closest('video')) return;
    event.preventDefault();
    go(current + direction);
  });
  let settle;
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const nearest = slides.reduce((best, slide, index) =>
        Math.abs(slide.offsetLeft - track.scrollLeft) < Math.abs(slides[best].offsetLeft - track.scrollLeft) ? index : best, 0);
      if (nearest !== current) {
        current = nearest;
        sync();
      }
    }, 90);
  }, { passive: true });
  sync();
  return carousel;
}

// The detail sheet grows out of the card that opened it, then its lines rise into place.
function revealFrom(dialog, origin) {
  if (!origin || matchMedia('(prefers-reduced-motion: reduce)').matches || !dialog.animate) return;
  const from = origin.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  if (!from.width || !to.width) return;
  const easing = 'cubic-bezier(.2,.8,.2,1)';
  dialog.animate([
    { clipPath: `inset(${from.top - to.top}px ${to.right - from.right}px ${to.bottom - from.bottom}px ${from.left - to.left}px round 10px)` },
    { clipPath: 'inset(0 0 0 0 round 0px)' }
  ], { duration: 620, easing });
  [...dialog.querySelector('.dialog-frame').children].filter(child => !child.hidden).forEach((child, index) => {
    child.animate([
      { transform: 'translateY(18px)', opacity: 0 },
      { transform: 'none', opacity: 1 }
    ], { duration: 520, delay: 160 + index * 45, easing, fill: 'backwards' });
  });
}

// The direct-open build (OPEN-WORKS.html) links to its own OPEN- copy of each work page.
function workPageUrl(page) {
  return /\/OPEN-[^/]*$/.test(location.pathname) ? page.replace(/[^/]+$/, name => 'OPEN-' + name) : page;
}

export function showProject(key, origin, { history: mode = 'push' } = {}) {
  const item = projectData[key];
  if (!item) return;
  if (item.page) {
    // Opening from a card or the sheet's prev/next adds a history entry, so Back returns here.
    // An old shared works.html?work= link is replaced, so Back does not bounce into the page again.
    if (mode === 'none') location.replace(workPageUrl(item.page));
    else location.assign(workPageUrl(item.page));
    return;
  }
  if (!projectDialog) return;
  const switching = projectDialog.open;
  if (switching) clearProject();
  currentProject = key;
  if (mode === 'push' && !switching) {
    history.pushState({ work: key }, '', projectUrl(key));
    pushedEntry = true;
  } else if (mode !== 'none') {
    history.replaceState(history.state, '', projectUrl(key));
  }
  if (projectNav) {
    const keys = visibleProjects();
    const order = keys.includes(key) ? keys : Object.keys(projectData);
    const at = order.indexOf(key);
    projectNav.hidden = order.length < 2;
    projectNav.querySelectorAll('[data-project-step]').forEach(button => {
      const target = order[(at + Number(button.dataset.projectStep) + order.length) % order.length];
      button.dataset.target = target;
      button.querySelector('b').textContent = projectData[target].title;
    });
  }
  projectEyebrow.textContent = item.eyebrow;
  projectTitle.textContent = item.title;
  projectCopy.textContent = item.copy;
  projectTools.replaceChildren(...item.tools.map(tool => {
    const tag = document.createElement('span');
    tag.textContent = tool;
    return tag;
  }));
  projectFiles.replaceChildren(...(item.files || []).map(file => {
    const block = document.createElement('div');
    const link = document.createElement('a');
    link.href = file.href;
    link.download = '';
    link.textContent = `${file.label} ↓`;
    block.append(link);
    if (file.note) {
      const note = document.createElement('p');
      note.textContent = file.note;
      block.append(note);
    }
    return block;
  }));
  const stills = (item.stills || []).map((still, index, list) => {
    const figure = document.createElement('figure');
    const label = document.createElement('figcaption');
    label.textContent = still.label;
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'still-open';
    open.setAttribute('aria-label', `${still.label} 전체 화면으로 보기`);
    const image = document.createElement('img');
    image.src = still.src;
    image.alt = still.alt;
    image.loading = 'lazy';
    open.append(image, Object.assign(document.createElement('span'), { className: 'still-hint', textContent: '전체 화면 ↗' }));
    open.addEventListener('click', () => openLightbox(list, index));
    figure.append(label, open);
    return figure;
  });
  projectDialog.classList.toggle('is-wide', Boolean(item.wide));
  projectSpecs.replaceChildren(...(item.specs || []).map(([term, value]) => {
    const row = document.createElement('div');
    row.append(Object.assign(document.createElement('dt'), { textContent: term }), Object.assign(document.createElement('dd'), { textContent: value }));
    return row;
  }));
  projectHighlights.replaceChildren(...(item.highlights || []).map(text => Object.assign(document.createElement('li'), { textContent: text })));
  const films = (item.videos || []).map(media => {
    const figure = document.createElement('figure');
    const label = document.createElement('figcaption');
    label.textContent = media.label;
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.src = media.src;
    if (media.poster) video.poster = media.poster;
    video.setAttribute('aria-label', media.label);
    const fallback = document.createElement('a');
    fallback.href = media.src;
    fallback.textContent = '영상 파일 열기';
    video.append(fallback);
    figure.append(label, video);
    return figure;
  });
  const slides = item.videosFirst ? [...films, ...stills] : [...stills, ...films];
  projectMedia.replaceChildren(...(slides.length ? [buildCarousel(slides)] : []));
  projectSource.hidden = !item.source;
  if (item.source) projectSource.href = item.source;
  projectViewport.hidden = !item.viewport;
  openDialog(projectDialog);
  if (switching) projectDialog.scrollTop = 0;
  revealFrom(projectDialog, origin);
  if (item.viewport) openProjectViewport({ ...item.viewport, title: item.title });
}

document.querySelectorAll('.work-card__button[data-project], .work-card[data-project] .work-card__button').forEach(button => {
  button.addEventListener('click', () => showProject(button.closest('.work-card').dataset.project, button));
});

// Number every card in order, so the sequence has no gaps.
document.querySelectorAll('.work-card[data-project]').forEach((card, index) => {
  const overlay = card.querySelector('.work-card__overlay');
  if (!overlay) return;
  let number = overlay.querySelector('.work-card__number');
  if (!number) overlay.append(number = Object.assign(document.createElement('span'), { className: 'work-card__number' }));
  number.textContent = String(index + 1).padStart(2, '0');
});

const categoryLinks = [...document.querySelectorAll('.work-category-link[data-filter]')];
if (categoryLinks.length) {
  const workCards = [...document.querySelectorAll('.work-card[data-categories]')];
  const workTitle = document.querySelector('#work-title');
  const workCount = document.querySelector('.work-count');
  const cardsByCategory = new Map();

  categoryLinks.forEach(link => {
    const filter = link.dataset.filter;
    const matches = workCards.filter(card => filter === 'all' || card.dataset.categories.split(/\s+/).includes(filter));
    cardsByCategory.set(link, new Set(matches));
    link.querySelector('.work-category-count').textContent = String(matches.length).padStart(2, '0');
  });

  function showCategoryFromLocation() {
    const active = categoryLinks.find(link => link.hash === window.location.hash) || categoryLinks[0];
    const matches = cardsByCategory.get(active);
    categoryLinks.forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    workCards.forEach(card => { card.hidden = !matches.has(card); });
    workTitle.textContent = active.dataset.categoryTitle;
    workCount.textContent = `${String(matches.size).padStart(2, '0')} PROJECTS`;
  }

  window.addEventListener('hashchange', showCategoryFromLocation);
  showCategoryFromLocation();
}

// A direct link to a work skips the reel, lands on its card and opens it.
const linkedProject = new URLSearchParams(location.search).get('work');
if (linkedProject && projectData[linkedProject]?.page) {
  showProject(linkedProject, null, { history: 'none' });
} else if (linkedProject && projectData[linkedProject] && projectDialog) {
  const card = document.querySelector(`.work-card[data-project="${CSS.escape(linkedProject)}"]`);
  const open = () => {
    card?.scrollIntoView({ block: 'center', behavior: 'instant' });
    showProject(linkedProject, null, { history: 'none' });
  };
  if (document.readyState === 'complete') open();
  else window.addEventListener('load', open, { once: true });
}

// Home: the film previews play only while they are on screen.
const previews = [...document.querySelectorAll('video[data-preview]')];
if (previews.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const previewObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().then(() => target.classList.add('is-playing')).catch(() => {});
      else target.pause();
    });
  }, { threshold: .35 });
  previews.forEach(video => previewObserver.observe(video));
}

const selected = document.querySelector('.selected');
if (selected) {
  new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('is-past-hero', entry.isIntersecting || entry.boundingClientRect.top < 0);
  }, { rootMargin: '0px 0px -100% 0px' }).observe(selected);
}

const copyButton = document.querySelector('#copyEmail');
const copyFeedback = document.querySelector('#copyFeedback');
copyButton?.addEventListener('click', async () => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText('sfinert@gmail.com');
    } else {
      const field = document.createElement('textarea');
      field.value = 'sfinert@gmail.com';
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    copyFeedback.textContent = 'COPIED — sfinert@gmail.com';
  } catch {
    copyFeedback.textContent = 'PLEASE EMAIL sfinert@gmail.com';
  }
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.work-card').forEach(card => revealObserver.observe(card));

const lineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    lineObserver.unobserve(entry.target);
  });
}, { threshold: .25 });
document.querySelectorAll('[data-reveal]').forEach(element => lineObserver.observe(element));
