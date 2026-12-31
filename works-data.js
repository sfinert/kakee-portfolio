// Every work's text and media. main.js reads it for the Work page, and
// scripts/build-work-pages.cjs writes each work/<key>.html from it.
// name: the title as it breaks on the work page. hero: the opening picture, laid out as
// cover (full screen), split (title beside it, for square and tall pictures) or band (title above a wide strip).
export const projectData = {
  foodtruck: {
    // Hand-written page (work/foodtruck.html, with the scroll build); the page builder leaves it alone.
    custom: true,
    name: ['Neo Tokyo:', 'Food Truck'],
    hero: { image: 'media/works/food-truck-ue5-poster.jpg?v=20261201' },
    eyebrow: 'PROP · MAYA, SUBSTANCE PAINTER, UNREAL ENGINE 5',
    title: 'NEO TOKYO: FOOD TRUCK',
    copy: '사이버펑크 컨셉의 푸드트럭입니다. ArtStation 커뮤니티 챌린지 ‘Neo Tokyo: Exponential Reality’(2023)에 나온 Otis Nyiti의 컨셉아트를 주 레퍼런스로 삼아, 간단한 핸드 드로잉이던 컨셉을 기계적으로 개연성 있는 구조로 발전시키는 데 집중했습니다. 문어 크리처는 ZBrush로 디테일을 더해 하이-로우 폴리 베이킹 워크플로우로 작업했고, 데칼과 Photoshop·Substance Painter 핸드 페인팅으로 컨셉아트의 느낌을 살렸습니다. 완성한 에셋은 Unreal Engine 5로 옮겨 시네마틱 영상으로도 만들었습니다.',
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
  alley: {
    name: ['Anime', 'Backstreet'],
    hero: { layout: 'cover', image: 'media/works/alley.jpg' },
    eyebrow: 'ENVIRONMENT · BLENDER, SUBSTANCE PAINTER',
    title: 'ANIME BACKSTREET',
    copy: '신카이 마코토풍을 재현하기 위해, 색과 빛을 직접 그려 넣은 손맵을 중심으로 만든 일본 주택가 골목입니다. 레퍼런스로 삼은 배경 그림의 구도를 3D 공간으로 옮기고, 카메라가 움직여도 손으로 그린 한 장의 배경처럼 보이도록 했습니다.',
    tools: ['BLENDER', 'SUBSTANCE PAINTER', 'PHOTOSHOP'],
    specs: [['TEXTURES', 'Hand-painted']],
    stills: [{ src: 'media/works/alley.jpg', label: 'FINAL RENDER', alt: '반사경과 블록 담, 자판기와 화분이 있는 일본 주택가 골목의 애니메이션풍 렌더' },
      { src: 'media/process/alley/handpaint-01.jpg', label: 'VENDING MACHINE', alt: '붓 자국이 보이는 자판기 음료병 손맵' },
      { src: 'media/process/alley/handpaint-02.jpg', label: 'OLD WALL', alt: '덩굴이 붙은 낡은 벽 손맵' },
      { src: 'media/process/alley/handpaint-03.jpg', label: 'LEAVES', alt: '덤불 잎 묶음 손맵' },
      { src: 'media/process/alley/handpaint-05.jpg', label: 'ROAD', alt: '차선이 그려진 도로 손맵' },
      { src: 'media/process/alley/handpaint-06.jpg', label: 'STONE WALL', alt: '남색 돌담 손맵' },
      { src: 'media/process/alley/handpaint-07.jpg', label: 'FLOOR TILE', alt: '분홍빛 바닥 타일 손맵' },
      { src: 'media/process/alley/handpaint-10.jpg', label: 'GUARDRAIL', alt: '녹이 슨 가드레일 손맵' },
      { src: 'media/process/alley/handpaint-11.jpg', label: 'DRAIN COVER', alt: '배수구 덮개 손맵' },
      { src: 'media/process/alley/handpaint-08.jpg', label: 'CURB', alt: '높은 보도블록 손맵' },
      { src: 'media/process/alley/handpaint-12.jpg', label: 'MIRROR', alt: '볼록거울 기둥 손맵' },
      { src: 'media/process/alley/handpaint-15.jpg', label: 'LEAF', alt: '연두색 잎 묶음 손맵' },
      { src: 'media/process/alley/handpaint-18.jpg', label: 'FOLIAGE', alt: '나뭇잎 덩어리 손맵' }]
  },
  classroom: {
    name: ['Classroom'],
    hero: { layout: 'band', image: 'media/works/classroom-blue.jpg' },
    eyebrow: 'ENVIRONMENT & PROP · MAYA, SUBSTANCE PAINTER, V-RAY',
    title: 'CLASSROOM',
    copy: '제가 상상한 무속적인 교실을 직접 구현한 프로젝트입니다. 레퍼런스들을 수집하여 하나의 씬과 룩으로 만들어 분위기를 재창조하는 데에 집중했습니다. 반복되는 의자와 책상은 텍스처와 모듈로 변주를 주었고, 고양이 동상은 ZBrush로 조각하고 리토폴로지를 하여 씬의 무게를 줄였습니다.',
    tools: ['MAYA', 'ZBRUSH', 'SUBSTANCE PAINTER', 'PHOTOSHOP', 'V-RAY'],
    specs: [['ROLE', 'Environment Artist'], ['DURATION', '30h · 1 week'], ['POLY COUNT', '~735k tris (scene)'], ['TEXTURES', '2K / 4K PBR']],
    highlights: ['여러 컨셉을 섞어 새로운 씬 창작', '텍스처 모듈로 반복 소품에 변주'],
    wide: true,
    stills: [
      { src: 'media/works/classroom-blue.jpg', label: 'BLUE LIGHTING', alt: '차가운 푸른빛이 학교 책상 사이로 드는 교실 렌더' },
      { src: 'media/works/classroom-green.jpg', label: 'GREEN LIGHTING', alt: '녹색 빛과 붉은 등불이 들어오는 교실 렌더' }
    ]
  },
  keychain: {
    name: ['Frutiger Aero:', 'Keychain'],
    hero: { layout: 'split', image: 'media/works/keychain-alt.jpg' },
    eyebrow: 'PROP · MAYA, SUBSTANCE PAINTER, V-RAY',
    title: 'FRUTIGER AERO: KEYCHAIN',
    copy: '폴더폰과 작은 키링을 모델링하고, 어두운 스튜디오와 빛이 번지는 배경에서 각각 렌더했습니다. 같은 제품이 조명과 배경에 따라 어떻게 달라 보이는지 두 가지 무드로 보여 줍니다. 텍스처는 Substance Painter에서 UDIM으로 나누어 작업했습니다.',
    tools: ['MAYA', 'SUBSTANCE PAINTER', 'V-RAY'],
    specs: [['ROLE', 'Prop Artist'], ['POLY COUNT', '~41k tris (model)'], ['TEXTURES', 'UDIM · PBR'], ['LOOKS', 'Studio / Frutiger Aero']],
    viewport: { src: 'assets/keychain.glb', poster: 'media/works/keychain-alt.jpg', view: [0.2, 1, 0.45], zoom: 1.4 },
    stills: [
      { src: 'media/works/keychain-alt.jpg', label: 'FRUTIGER AERO', alt: '구름 하늘과 비눗방울 배경에 떠 있는 폴더폰과 키링' },
      { src: 'media/works/keychain.jpg', label: 'STUDIO RENDER', alt: '푸른빛을 받는 폴더폰과 키링' },
      { src: 'media/works/keychain-motion.jpg', label: 'MOTION BACKDROP', alt: '흐릿한 녹색 배경 앞에 떠 있는 폴더폰과 키링' },
      { src: 'media/works/keychain-wire.jpg', label: 'ORIGINAL WIREFRAME', alt: '폴더폰과 키링의 와이어프레임 렌더' }
    ]
  },
  'game-controller': {
    name: ['VHS:', 'Game Boy'],
    hero: { layout: 'split', image: 'media/works/game-controller.jpg' },
    eyebrow: 'ENVIRONMENT & PROP · MAYA, SUBSTANCE PAINTER, V-RAY',
    title: 'VHS: GAME BOY',
    copy: '휴대용 게임기와 게임 팩, 스케이트보드, 딱지로 꾸민 공간입니다. 원본 조명 렌더와 VHS 효과를 더한 버전을 함께 볼 수 있습니다.',
    tools: ['MAYA', 'SUBSTANCE PAINTER', 'V-RAY', 'ENVIRONMENT', 'PROP MODELING'],
    viewport: { src: 'assets/game-controller.glb', poster: 'media/works/game-controller.jpg' },
    stills: [
      { src: 'media/works/game-controller.jpg', label: 'ORIGINAL RENDER', alt: '따뜻한 조명 아래 게임기와 소품이 놓인 공간' },
      { src: 'media/works/game-controller-vhs.jpg', label: 'VHS COMPOSITE', alt: 'VHS 효과를 적용한 게임기와 방의 렌더' },
      { src: 'media/works/game-controller-study.jpg', label: 'TEXTURE & CLAY', alt: '게임기 장면의 텍스처와 클레이 비교' },
      { src: 'media/works/game-controller-wire.jpg', label: 'WIREFRAME', alt: '게임기와 소품이 놓인 방의 와이어프레임 렌더' }
    ]
  },
  jonglu: {
    name: ['Jonglu'],
    hero: { layout: 'cover', image: 'media/works/jonglu-textured.jpg' },
    eyebrow: 'ARCHITECTURE · MAYA, SUBSTANCE PAINTER',
    title: 'JONGLU',
    copy: '기와지붕, 계단과 난간, 내부에 걸린 종을 모델링하고 Substance Painter로 텍스처링한 종루입니다. 3D 뷰어에서 지붕과 구조를 둘러볼 수 있습니다.',
    tools: ['MAYA', 'SUBSTANCE PAINTER', 'ARCHITECTURAL MODELING'],
    viewport: { src: 'assets/jonglu.glb', poster: 'media/works/jonglu-textured.jpg' },
    stills: [
      { src: 'media/works/jonglu-textured.jpg', label: 'TEXTURED RENDER', alt: '기와지붕과 나무 기둥, 난간에 텍스처를 입힌 종루 렌더' },
      { src: 'media/works/jonglu.jpg', label: 'CLAY PREVIEW', alt: '기와지붕과 난간이 보이는 종루의 클레이 렌더' },
      { src: 'media/works/jonglu-statue.jpg', label: 'STATUE · CLAY', alt: '거북과 뱀, 용, 호랑이, 봉황을 한 덩어리로 엮은 사신상의 클레이 렌더' }
    ]
  },
  nyarlathotep: {
    name: ['Nyarlathotep'],
    hero: { layout: 'split', image: 'media/nyarlathotep.jpg' },
    eyebrow: 'SCULPTURE · NOMAD SCULPT',
    title: 'NYARLATHOTEP',
    copy: '불안과 공포, 이유 없이 밀려오는 불안정한 감각을 H. P. Lovecraft의 우주적 공포에서 출발해 조형으로 해석했습니다. Nomad Sculpt와 iPad로 만든 입체 스터디입니다.',
    tools: ['NOMAD SCULPT', 'IPAD', '3D SCULPTURE'],
    viewport: { src: 'assets/nyarlathotep.glb', poster: 'media/nyarlathotep.jpg', matcap: 'nomad-clay' },
    stills: [
      { src: 'media/nyarlathotep.jpg', label: 'SCULPTURE', alt: '어두운 배경에 고리형 실루엣을 두른 Nyarlathotep 조형' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/reel/DGa-LGnzRxI/'
  },
  saveme: {
    name: ['SAVE ME'],
    hero: { layout: 'cover', image: 'media/works/saveme/dark.jpg' },
    eyebrow: 'AUDIOVISUAL · BLENDER, PYTHON',
    title: 'SAVE ME',
    copy: '무너진 아치 앞에 선 인물 하나를 두고, 붉은빛과 흰빛이 번갈아 공간을 드러내는 뮤직 필름입니다. 폐허의 구도와 라이팅, 합성까지 영상 전체를 혼자 작업했습니다.',
    tools: ['BLENDER CYCLES', 'PYTHON COMPOSITING', 'TRIPO'],
    videos: [{ src: 'media/works/saveme/film.mp4', poster: 'media/works/saveme/frame-01.jpg', label: 'SAVE ME · 00:39' }],
    stills: [
      { src: 'media/works/saveme/dark.jpg', label: 'DARK', alt: '무너진 벽돌 아치 안에 선 검은 인물과 왼쪽 벽을 비추는 붉은빛' },
      { src: 'media/works/saveme/bright.jpg', label: 'BRIGHT', alt: '흰빛이 폐허 전체를 밝힌 같은 장면' },
      { src: 'media/works/saveme/frame-01.jpg', label: '01', alt: '붉은빛이 아치와 인물을 비추는 세로 장면' },
      { src: 'media/works/saveme/frame-02.jpg', label: '02', alt: '위에서 내려온 흰빛 속에 선 인물의 세로 장면' },
      { src: 'media/works/saveme/frame-03.jpg', label: '03', alt: '화면 전체가 붉게 물든 세로 장면' }
    ]
  },
  bluemidnight: {
    name: ['Blue', 'Midnight'],
    hero: { layout: 'cover', image: 'media/works/bluemidnight/still-01.jpg' },
    eyebrow: 'AI IMAGE & FILM · MIDJOURNEY',
    title: 'BLUE MIDNIGHT',
    copy: '밤의 인물을 청록과 검정, 두 색으로 좁혀 그린 AI 이미지와 영상입니다. 흔들린 초점과 번지는 빛을 모든 컷에 반복해, 정지 이미지와 영상이 하나의 장면처럼 이어지도록 골라 엮었습니다.',
    tools: ['MIDJOURNEY V7'],
    stills: [
      { src: 'media/works/bluemidnight/still-01.jpg', label: '01', alt: '흔들린 푸른빛 속에서 정면을 바라보는 인물' },
      { src: 'media/works/bluemidnight/still-02.jpg', label: '02', alt: '푸른 하늘과 언덕 앞에서 고개를 숙인 인물과 번지는 두 개의 빛' },
      { src: 'media/works/bluemidnight/still-03.jpg', label: '03', alt: '마른 나무가 있는 들판에 선 인물' },
      { src: 'media/works/bluemidnight/still-04.jpg', label: '04', alt: '사선으로 흐르는 빛 위로 몸을 기울인 인물' },
      { src: 'media/works/bluemidnight/still-05.jpg', label: '05', alt: '푸른 벽 앞에서 팔을 감싼 인물' },
      { src: 'media/works/bluemidnight/still-06.jpg', label: '06', alt: '흐릿하게 겹쳐 보이는 두 인물' }
    ]
  },
  guitargun: {
    name: ['Guitar', 'Gun'],
    hero: { layout: 'cover', video: 'media/stage/guitargun-2.mp4', image: 'media/stage/guitargun-2.jpg' },
    eyebrow: 'PROP & AI ANIMATION · MAYA, BLENDER, CLAUDE',
    title: 'GUITAR GUN',
    copy: '현을 치면 발사되는 악기. 일렉트릭 기타와 기관총 사이 어딘가에 있을 법한 물건을 상상해서, 하나의 구조로 설계한 프롭입니다. 기타 총과 총알은 Maya로 직접 모델링했습니다. 제품 광고 같은 톤, 점과 선과 면이라는 방향, 컷의 속도와 강약은 제가 잡았습니다. 그에 맞춰 Claude가 색과 화면을 구성하고, Maya에서 애니메이션을, Blender Cycles에서 조명과 카메라, 렌더를 만들었습니다.',
    tools: ['MAYA', 'BLENDER CYCLES', 'CLAUDE'],
    specs: [['ROLE', 'Modeling, Direction'], ['AI', 'Claude: graphic concept, animation, lighting, camera, render']],
    videos: [
      { src: 'media/works/guitargun/film-2.mp4', poster: 'media/works/guitargun/film-2.jpg', label: 'GUITAR GUN · 00:25' },
      { src: 'media/works/guitargun/clay.mp4', poster: 'media/works/guitargun/clay.jpg', label: 'CLAY & WIREFRAME · 00:23' },
      { src: 'media/works/guitargun/exploded.mp4', poster: 'media/works/guitargun/exploded.jpg', label: 'EXPLODED VIEW · 00:20' }
    ]
  },
  girlandsnake: {
    name: ['Girl and', 'a Snake'],
    hero: { layout: 'cover', video: 'media/stage/girlandsnake.mp4', image: 'media/stage/girlandsnake.jpg' },
    eyebrow: 'ILLUSTRATION & AI FILM · HIGGSFIELD, SEEDANCE 2.6',
    title: 'GIRL AND A SNAKE',
    copy: '직접 그린 일러스트에서 소녀와 뱀을 분리하고, 두 이미지를 레퍼런스로 넣어 영상으로 만든 작업입니다. 움직임은 Higgsfield의 Seedance 2.6으로 생성했습니다. 귀 뒤에서 나온 뱀이 입으로 들어가 눈으로 빠져나오는 12초를, 고정된 카메라의 한 컷으로 담았습니다.',
    tools: ['HIGGSFIELD', 'SEEDANCE 2.6'],
    stills: [
      { src: 'media/works/girlandsnake/illustration-dark-2.jpg', label: 'Dark', alt: '검은 배경에 흰 머리카락을 펼치고 누운 소녀와 붉은 뱀들을 그린 일러스트, 왼쪽 위에 붉은 도장' },
      { src: 'media/works/girlandsnake/illustration-light-2.jpg', label: 'Light', alt: '밝은 배경에 흰 머리카락을 펼치고 누운 소녀와 검붉은 뱀들을 그린 일러스트' },
      { src: 'media/works/girlandsnake/reference-girl.jpg', label: 'Girl', alt: '일러스트에서 뱀을 덜어내고 소녀만 남긴 이미지' },
      { src: 'media/works/girlandsnake/reference-snake.jpg', label: 'Snake', alt: '일러스트에서 뱀만 분리한 이미지' }
    ]
  },
  heavener: {
    name: ['Heavener'],
    hero: { layout: 'cover', video: 'media/stage/heavener.mp4', image: 'media/stage/heavener.jpg' },
    eyebrow: 'AUDIOVISUAL · FIREFLY, TOUCHDESIGNER',
    title: 'HEAVENER',
    copy: '밴드의 음악에서 떠오른 심상을 생성형 이미지와 영상으로 만들고, TouchDesigner로 음악에 반응시킨 오디오비주얼 실험입니다. Project credit: @invent_animate.',
    tools: ['ADOBE FIREFLY', 'TOUCHDESIGNER', 'AUDIOVISUAL', 'CREDIT: @INVENT_ANIMATE'],
    videos: [
      { src: 'media/works/heavener.mp4', poster: 'media/works/heavener-poster.jpg', label: 'HEAVENER · 00:28' },
      { src: 'media/works/heavener-td.mp4', poster: 'media/works/heavener-td-poster.jpg', label: 'HEAVENER / TD · 00:33' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/reel/DKKcuMfTkjZ/'
  },
  revenant: {
    name: ['Revenant'],
    hero: { layout: 'cover', video: 'media/stage/revenant.mp4', image: 'media/stage/revenant.jpg' },
    eyebrow: 'AUDIOVISUAL · BLENDER, TOUCHDESIGNER',
    title: 'REVENANT',
    copy: 'Loathe의 신곡을 처음 들었을 때 머릿속에 떠오른 이미지를 그대로 오디오비주얼 작업으로 만들었습니다. 장면은 Blender에서 만들고 라이팅을 패스별로 분리 렌더한 뒤, TouchDesigner로 가져와 음악에 반응하도록 엮었습니다.',
    tools: ['BLENDER', 'LIGHTING PASSES', 'TOUCHDESIGNER', 'AUDIOVISUAL'],
    videos: [{ src: 'media/works/revenant.mp4', poster: 'media/works/revenant-poster.jpg', label: 'REVENANT · 01:35' }],
    source: 'https://www.instagram.com/kakeekukeko/reel/DdMRA8YJYF5/'
  },
  ritual: {
    name: ['Ritual', 'of Data'],
    hero: { layout: 'band', video: 'media/stage/ritual.mp4', image: 'media/stage/ritual.jpg' },
    eyebrow: 'AUDIOVISUAL · UNREAL ENGINE',
    title: 'RITUAL OF DATA',
    copy: '종묘의 구조를 바탕으로, 한국 전통의 오방색(백·흑·적·청·황)을 빛의 순환으로 풀어낸 영상입니다. 언리얼 엔진에서 생성한 수많은 파티클이 동양적인 전자음악에 반응하며 제례의 호흡처럼 이어지고, 오방색이 생겨나고 사라지며 서로 부딪히는 장면으로 음양오행의 순환을 표현했습니다. 전통적인 공간성과 디지털 표현이 만나, 데이터가 하나의 의식처럼 반복되고 갱신되는 순간을 그리려는 시도에서 출발했습니다.',
    tools: ['UNREAL ENGINE', 'PARTICLES', 'AUDIOVISUAL'],
    specs: [['YEAR', '2025'], ['FORMAT', 'Single-channel video'], ['DETAILS', 'Color · Stereo sound · Game engine'], ['RUNTIME', '01:50']],
    highlights: ['ACC 전문인 역량 강화 과정 – 언리얼 엔진 VFX 워크숍 「실시간으로 그리는 물·불·빛·파괴의 시각예술」(2025.7.17–27, 8일)에서 제작'],
    wide: true,
    videos: [{ src: 'media/works/ritual.mp4', poster: 'media/works/ritual-poster.jpg', label: 'RITUAL OF DATA · 01:50' }]
  },
  station: {
    name: ['Shinjuku,', 'After Hours'],
    hero: { layout: 'cover', image: 'media/works/shinjuku-final.jpg' },
    eyebrow: 'ENVIRONMENT · MAYA, SUBSTANCE PAINTER, V-RAY',
    title: 'SHINJUKU, AFTER HOURS',
    copy: '일본 지하철역 사진을 레퍼런스로 삼아, 사진과 최대한 비슷한 실사풍 텍스처를 목표로 작업했습니다. 반복되는 요소가 많은 지하철 씬의 특성상 필요한 부분에만 변주를 주고, 모듈 작업으로 씬 크기를 최적화하는 데 집중했습니다.',
    tools: ['MAYA', 'SUBSTANCE PAINTER', 'PHOTOSHOP', 'V-RAY'],
    specs: [['ROLE', 'Environment Artist'], ['DURATION', '33h · 1 week'], ['POLY COUNT', '~245k tris (scene)'], ['TEXTURES', '2K / 4K PBR']],
    highlights: ['모듈 배치로 씬 크기 최소화', '라이팅과 텍스처의 색감 조절로 특유의 분위기 구현'],
    wide: true,
    stills: [
      { src: 'media/works/shinjuku-final.jpg', label: 'FINAL · RETOUCHED', alt: '젖은 바닥과 녹색 빛이 남은 신주쿠 역 플랫폼의 최종 렌더' },
      { src: 'media/works/shinjuku-render.jpg', label: 'RENDER · BEFORE RETOUCH', alt: '리터치 전 신주쿠 역 플랫폼 렌더' },
      { src: 'media/works/shinjuku-wire.jpg', label: 'WIREFRAME', alt: '신주쿠 역 플랫폼 장면의 와이어프레임 렌더' },
      { src: 'media/works/shinjuku-painter.jpg', label: '', alt: '승강장 모듈과 모듈별 레이어 폴더가 보이는 Substance Painter 작업 화면' }
    ],
    source: 'https://www.instagram.com/kakeekukeko/p/DFmNmKnTHeH/'
  },
  lantern: {
    name: ['Field Lamp'],
    hero: { layout: 'cover', image: 'media/works/lantern-desert.jpg' },
    eyebrow: 'PROP · MAYA, SUBSTANCE PAINTER, V-RAY',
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
