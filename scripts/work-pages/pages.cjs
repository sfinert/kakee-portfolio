// What each work's page is made of. The words about a work (copy, tools, specs, highlights, labels,
// alt text) are read from projectData in public/works-data.js, so they are written once; this file only
// decides the layout and adds the few lines each page needs beyond that data.
// Paths are relative to public/. Run `node scripts/work-pages/build.cjs` after changing anything here.

const V = '?v=20261201'; // the tag main uses for the re-rendered food truck clips

module.exports = {
  // The Brief's headline is the work's name. sub is the line under it: whose concept or reference it began from,
  // where it was made and with what. It ends on a noun, with no full stop.
  // The order of the Work grid; "Next" follows it and wraps around.
  order: ['foodtruck', 'station', 'guitargun', 'lantern', 'game-controller', 'classroom', 'alley', 'keychain', 'jonglu', 'nyarlathotep', 'ritual', 'revenant', 'saveme', 'girlandsnake', 'heavener', 'bluemidnight'],

  pages: {
    revenant: {
      name: 'Revenant',
      group: 'Moving Image',
      hero: { kind: 'cover', video: 'media/stage/revenant.mp4', poster: 'media/stage/revenant.jpg' },
      thumb: 'media/works/revenant-poster.jpg',
      sub: 'Loathe의 신곡을 듣고 떠오른 장면을 Blender로 만들고, 패스별로 렌더한 라이팅을 TouchDesigner에서 음악에 반응시킨 오디오비주얼',
      breakAfter: '만들었습니다.',
      notice: 'Loathe의 곡으로 만든 비공식 팬 작업입니다.',
      sections: [
        { type: 'film', eyebrow: 'Film', heading: 'Full length', videos: [{ src: 'media/works/revenant.mp4', ratio: [16, 9] }] },
        { type: 'spec' }
      ]
    },

    station: {
      name: 'Shinjuku, After Hours',
      title: ['Shinjuku,', 'After Hours'],
      group: 'Worlds & Objects',
      hero: { kind: 'cover', image: 'media/works/shinjuku-final-4k.jpg' },
      thumb: 'media/works/shinjuku-final.jpg',
      finals: [{ image: 'media/works/shinjuku-final.jpg', full: 'media/works/shinjuku-final-4k.jpg', label: 'Final render' }],
      sub: 'Toshibo(@104b0)가 찍은 일본 지하철역 사진을 레퍼런스로, 실사에 가까운 텍스처와 모듈 배치로 만든 승강장 환경',
      breakAfter: '작업했습니다.',
      sections: [
        {
          type: 'build', heading: 'Wire to final', frame: 'scene',
          frames: [
            { label: 'Wireframe', short: 'Wire', src: 'media/works/shinjuku-wire.jpg', note: '씬 전체 약 245k tris. 반복되는 요소는 모듈로 배치해 씬 크기를 줄였습니다.' },
            { label: 'Render', short: 'Render', src: 'media/works/shinjuku-render.jpg', note: '리터치 전 렌더. 사진 레퍼런스에 가까운 실사풍 텍스처를 목표로 했습니다.' },
            { label: 'Final', short: 'Final', src: 'media/works/shinjuku-final-4k.jpg', note: '리터치한 최종본. 라이팅과 텍스처의 색감을 조절해 분위기를 잡았습니다.' }
          ]
        },
        {
          type: 'stills', eyebrow: 'Process', heading: 'Module set', layout: 'single',
          note: 'Substance Painter 작업 화면. 기둥, 천장 보, 엘리베이터, 점자블록처럼 모듈마다 레이어 폴더를 나눠 텍스처를 입혔습니다.',
          items: [{ image: 'media/works/shinjuku-painter.jpg' }]
        },
        { type: 'spec', highlights: false } // both highlights are already said in the build steps
      ]
    },

    alley: {
      name: 'Anime Backstreet',
      title: ['Anime', 'Backstreet'],
      group: 'Worlds & Objects',
      hero: { kind: 'cover', image: 'media/works/alley.jpg' },
      thumb: 'media/works/alley.jpg',
      finals: [{ image: 'media/works/alley.jpg', label: 'Final render' }],
      sub: '신카이 마코토풍의 배경 그림을 레퍼런스로, 직접 그린 손맵과 Blender로 재현한 일본 주택가 골목',
      sections: [
        {
          type: 'film', eyebrow: 'Film', heading: 'Into the street',
          videos: [{ src: 'media/works/alley-loop.mp4', poster: 'media/works/alley-loop-poster.jpg', ratio: [16, 9], loop: true, caption: ['Camera move', '00:10'], label: '카메라가 골목 안으로 들어갔다 돌아오는 영상' }]
        },
        {
          type: 'stills', eyebrow: 'Process', heading: 'Hand-painted maps', layout: 'maps',
          note: '빛과 그림자를 색으로 직접 칠해 넣은 컬러 맵 12장. 도로와 돌담처럼 넓은 면에는 붓질 위에 Substance Painter의 그런지를 섞었습니다.',
          items: ['01', '02', '05', '06', '07', '08', '10', '11', '12', '03', '15', '18'].map(number => ({ image: `media/process/alley/handpaint-${number}.jpg` }))
        },
        { type: 'spec' }
      ]
    },

    saveme: {
      name: 'SAVE ME',
      title: ['SAVE', 'ME'],
      group: 'Moving Image',
      hero: { kind: 'cover', image: 'media/works/saveme/dark.jpg', position: '50% 44%' },
      thumb: 'media/works/saveme/dark.jpg',
      sub: 'CAARL의 싱글 ‘SAVE_ME’ 첫 공개를 위해 Blender Cycles로 렌더하고 Python으로 붉은 조명을 합성한 39초 세로 홍보 영상',
      notice: '영상에 붉은빛과 흰빛이 강하게 번쩍이는 장면이 있습니다. 재생하면 소리가 나옵니다.',
      sections: [
        {
          type: 'film', eyebrow: 'Film', heading: 'Full length', note: '강한 섬광이 반복됩니다. 빛에 민감하다면 재생에 주의해 주세요.',
          videos: [{ src: 'media/works/saveme/film.mp4', ratio: [9, 16] }]
        },
        { type: 'stills', eyebrow: 'Stills', heading: 'Dark to bright', layout: 'pair', items: [{ image: 'media/works/saveme/dark.jpg' }, { image: 'media/works/saveme/bright.jpg' }] },
        { type: 'stills', eyebrow: 'Frames', heading: 'Three lights', layout: 'trio', items: ['01', '02', '03'].map(number => ({ image: `media/works/saveme/frame-${number}.jpg` })) },
        {
          type: 'spec',
          extra: [['Artist', 'CAARL'], ['Type', '커미션 · 싱글 홍보 영상'], ['Character', 'Tripo로 생성한 3D 모델']],
          assets: [
            { text: 'Quixel Megascans' },
            { text: '3 English Oak, Yagiz (CC BY 4.0)', href: 'https://www.fab.com/listings/8a517c31-6e78-4a42-b84d-3dc65026660f' },
            { text: 'Ivy Plane, Nicholas 3D (CC BY 4.0)', href: 'https://www.fab.com/listings/f33b8606-9ad8-4b5b-9329-314886e562a3' },
            { text: 'CC0 - Candle, plaggy', href: 'https://www.fab.com/listings/68eb4368-e5e5-44d7-ba2c-da31f98d82aa' }
          ]
        }
      ]
    },

    bluemidnight: {
      name: 'Blue Midnight',
      title: ['Blue', 'Midnight'],
      group: 'Moving Image',
      hero: { kind: 'cover', image: 'media/works/bluemidnight/still-01.jpg', position: '50% 36%' },
      thumb: 'media/works/bluemidnight/still-01.jpg',
      sub: 'Midjourney v7으로 만든 이미지 6장과 8초 영상, 청록과 검정으로 톤을 맞춘 밤의 인물 연작',
      sections: [
        { type: 'stills', eyebrow: 'Stills', heading: 'Six frames', layout: 'trio', items: ['01', '02', '03', '04', '05', '06'].map(number => ({ image: `media/works/bluemidnight/still-${number}.jpg` })) },
        {
          type: 'film', eyebrow: 'Film', heading: 'Eight seconds',
          videos: [{ src: 'media/works/bluemidnight/film.mp4', poster: 'media/works/bluemidnight/film.jpg', ratio: [1, 1], loop: true, caption: ['AI film', '00:08'], label: '푸른 밤의 인물을 담은 세 컷의 영상' }]
        },
        { type: 'spec' }
      ]
    },

    guitargun: {
      name: 'Guitar Gun',
      tools: ['Maya', 'Blender Cycles', 'Claude'],
      title: ['Guitar', 'Gun'],
      group: 'Worlds & Objects',
      hero: { kind: 'cover', video: 'media/stage/guitargun-2.mp4', poster: 'media/stage/guitargun-2.jpg' },
      og: 'media/works/guitargun/film-2.jpg',
      thumb: 'media/works/guitargun/film-2.jpg',
      sub: 'Maya로 직접 모델링한 기타 총과 총알을, Claude에게 연출을 지시해 움직이는 제품 컷으로 만든 3D와 AI 협업 영상',
      breakAfter: '모델링했습니다.',
      sections: [
        {
          type: 'film', eyebrow: 'Film', heading: 'String to shot', note: '소리가 없는 영상입니다.',
          videos: [{ src: 'media/works/guitargun/film-2.mp4', poster: 'media/works/guitargun/film-2.jpg', ratio: [16, 9], loop: true, controls: true, caption: ['Film', '00:25'], label: '검정, 흰색, 주홍 배경을 오가며 기타 총이 발사되는 영상' }]
        },
        {
          type: 'film', eyebrow: 'Model', heading: 'Clay to wire', note: '원본 모델을 한 바퀴 돌려 앞뒤를 보여 주고, 클로즈업마다 클레이에서 와이어프레임으로 넘어갑니다.',
          videos: [{ src: 'media/works/guitargun/clay.mp4', poster: 'media/works/guitargun/clay.jpg', ratio: [16, 9], loop: true, controls: true, caption: ['Clay & wireframe', '00:23'], label: '기타 총 모델의 구조를 클레이와 와이어프레임으로 보여 주는 영상' }]
        },
        {
          type: 'film', eyebrow: 'Assembly', heading: 'Apart to whole', note: '부품을 뒤쪽부터 떼어 냈다가 순서대로 다시 조립합니다. 소리가 없는 영상입니다.',
          videos: [{ src: 'media/works/guitargun/exploded.mp4', poster: 'media/works/guitargun/exploded.jpg', ratio: [16, 9], loop: true, controls: true, caption: ['Exploded view', '00:20'], label: '기타 총의 부품이 떨어졌다가 순서대로 다시 조립되는 영상' }]
        },
        { type: 'spec' }
      ]
    },

    girlandsnake: {
      name: 'Girl and a Snake',
      title: ['Girl and', 'a Snake'],
      group: 'Moving Image',
      hero: { kind: 'cover', video: 'media/stage/girlandsnake.mp4', poster: 'media/stage/girlandsnake.jpg', position: '40% 50%' },
      og: 'media/works/girlandsnake/film.jpg',
      thumb: 'media/works/girlandsnake/film.jpg',
      sub: '직접 그린 일러스트를 소녀와 뱀으로 분리해 이미지 레퍼런스로 넣고, Higgsfield의 Seedance 2.6으로 생성한 12초 AI 영상',
      sections: [
        { type: 'stills', eyebrow: 'Illustration', heading: 'Hand-drawn original', layout: 'pair wk-stills--below', note: '영상의 출발점이 된 손그림. 어두운 버전과 밝은 버전.', items: [{ image: 'media/works/girlandsnake/illustration-dark-2.jpg' }, { image: 'media/works/girlandsnake/illustration-light-2.jpg' }] },
        { type: 'stills', eyebrow: 'Reference', heading: 'Girl, snake', layout: 'pair wk-stills--below', note: '일러스트를 AI로 소녀와 뱀으로 분리한 이미지. 영상을 생성할 때 두 장을 레퍼런스로 넣었습니다.', items: [{ image: 'media/works/girlandsnake/reference-girl.jpg' }, { image: 'media/works/girlandsnake/reference-snake.jpg' }] },
        {
          type: 'film', eyebrow: 'Film', heading: 'Drawing in motion', note: '소리는 꺼진 채 재생됩니다. 플레이어에서 켤 수 있습니다.',
          videos: [{ src: 'media/works/girlandsnake/film.mp4', poster: 'media/works/girlandsnake/film.jpg', ratio: [16, 9], loop: true, controls: true, caption: ['AI film · Seedance 2.6', '00:12'], label: '뱀이 누운 소녀의 입으로 들어가 눈으로 빠져나오는 영상' }]
        },
        { type: 'spec' }
      ]
    },

    foodtruck: {
      name: 'Neo Tokyo: Food Truck',
      title: ['Neo Tokyo:', 'Food Truck'],
      clearTitle: true, // the truck stands low and left, right where a full-size title would sit
      group: 'Worlds & Objects',
      hero: { kind: 'cover', video: 'media/stage/foodtruck.mp4' + V, poster: 'media/stage/foodtruck.jpg' + V },
      og: 'media/works/food-truck-ue5-poster.jpg',
      thumb: 'media/works/food-truck-final.jpg',
      finals: [{ image: 'media/works/food-truck-final.jpg', label: 'Final render' }, 'media/works/food-truck-front.jpg', 'media/works/food-truck-back.jpg'],
      sub: 'ArtStation 커뮤니티 챌린지 ‘Neo Tokyo: Exponential Reality’(2023)에 나온 Otis Nyiti의 컨셉아트를, 기계적으로 개연성 있는 구조로 재해석해 3D로 옮긴 푸드트럭',
      breakAfter: '집중했습니다.',
      tools: ['Maya', 'ZBrush', 'Substance Painter', 'Photoshop', 'V-Ray', 'Unreal Engine 5'], // the copy names Photoshop; the dialog's list leaves it out
      sections: [
        {
          type: 'build', heading: 'Wire to render', frame: 'object',
          frames: [
            { label: 'Wireframe', short: 'Wire', src: 'media/process/foodtruck/build-wire.jpg', alt: '푸드트럭의 와이어프레임 렌더', note: '씬 전체 약 220k tris. 컨셉의 드로잉을 기계적으로 개연성 있는 구조로 옮긴 토폴로지.' },
            { label: 'Clay', short: 'Clay', src: 'media/process/foodtruck/build-clay.jpg', alt: '푸드트럭의 클레이 렌더', note: '형태와 실루엣 확인. 문어는 ZBrush에서 디테일을 올린 뒤 로우폴리로 베이킹했습니다.' },
            { label: 'Final render', short: 'Final', src: 'media/process/foodtruck/build-final.jpg', alt: '수족관과 문어 요리사가 있는 푸드트럭의 최종 렌더', note: '데칼과 핸드 페인팅으로 컨셉아트의 느낌을 살린 2K / 4K PBR 텍스처.' }
          ],
          notes: [
            { x: 46.5, y: 40, title: '문어 요리사', text: 'ZBrush 스컬프트 → 하이-로우 폴리 베이킹' },
            { x: 78.5, y: 70, title: '차체 그래피티', text: '데칼 + Photoshop · Substance Painter 핸드 페인팅' },
            { x: 32, y: 22.5, title: '루프 배관과 힌지', text: '드로잉을 기계적으로 개연성 있는 구조로 재설계' }
          ]
        },
        {
          type: 'stills', eyebrow: 'Process', heading: 'Color maps', layout: 'maps wk-stills--five',
          note: '차체, 소품 두 장, 문어, 작은 문어와 물고기의 컬러 맵입니다.',
          items: ['color'].flatMap(map => ['body', 'props-1', 'props-2', 'octopus', 'small-creatures'].map(set => ({ image: `media/process/foodtruck/map-${set}-${map}.jpg` })))
        },
        {
          type: 'stills', eyebrow: 'Turnaround', heading: 'Every side', layout: 'lead',
          items: [
            { video: 'media/works/food-truck.mp4', poster: 'media/works/food-truck-poster.jpg', ratio: [1400, 976], caption: ['360° render', '00:11'], label: '푸드트럭 360도 턴테이블 렌더' },
            { image: 'media/works/food-truck-front.jpg', caption: 'Front' },
            { image: 'media/works/food-truck-back.jpg', caption: 'Back' }
          ]
        },
        {
          type: 'film', eyebrow: 'In engine', heading: 'Unreal Engine 5', note: '완성한 에셋을 Unreal Engine 5로 옮겨 만든 시네마틱.',
          videos: [{ src: 'media/works/food-truck-ue5.mp4' + V, poster: 'media/works/food-truck-ue5-poster.jpg' + V, ratio: [16, 9], loop: true, caption: ['Unreal Engine 5 · Cinematic', '00:11'], label: 'Unreal Engine 5 시네마틱' }]
        },
        { type: 'spec', extra: [['Concept art', 'Otis Nyiti · ArtStation Community Challenge “Neo Tokyo: Exponential Reality” (2023)']] }
      ]
    },

    ritual: {
      name: 'Ritual of Data',
      group: 'Moving Image',
      hero: { kind: 'band', video: 'media/stage/ritual.mp4', poster: 'media/stage/ritual.jpg', ratio: [4, 1] },
      thumb: 'media/works/ritual-poster.jpg',
      sub: '국립아시아문화전당(ACC)의 미디어아트월을 위해, 종묘의 구조와 오방색의 순환을 Unreal Engine 나이아가라 파티클로 표현한 영상',
      breakAfter: '표현했습니다.',
      sections: [
        { type: 'film', eyebrow: 'Film', heading: 'Full length', videos: [{ src: 'media/works/ritual.mp4', ratio: [4, 1] }] },
        { type: 'spec' }
      ]
    },

    nyarlathotep: {
      name: 'Nyarlathotep',
      group: 'Worlds & Objects',
      hero: { kind: 'figure', image: 'media/nyarlathotep.jpg' },
      thumb: 'media/nyarlathotep.jpg',
      // The five renders of the sculpture from the Instagram post of 2025-02-22, in the order posted there (the sixth picture there is a photo of the rulebook page, not hers).
      // Square pictures on black, so the small ones are shown whole instead of cropped to the row.
      finals: [
        { image: 'media/works/nyarlathotep-01.jpg', label: 'Sculpture', alt: '검은 배경에서 옆으로 본 Nyarlathotep 조형. 고리처럼 휜 꼬리가 몸을 감싼다' },
        { image: 'media/works/nyarlathotep-02.jpg', label: 'Detail', alt: '아래에서 올려다본 Nyarlathotep 조형의 몸통과 손', whole: true },
        { image: 'media/works/nyarlathotep-03.jpg', label: 'Three-quarter', alt: '비스듬히 앞에서 본 Nyarlathotep 조형', whole: true },
        { image: 'media/works/nyarlathotep-04.jpg', label: 'Full figure', alt: '고리 전체가 보이는 Nyarlathotep 조형의 옆모습', whole: true },
        { image: 'media/works/nyarlathotep-05.jpg', label: 'Wide', alt: '멀리서 본 Nyarlathotep 조형', whole: true }
      ],
      sub: 'H. P. Lovecraft의 우주적 공포에서 출발해, 이유 없이 밀려오는 불안을 Nomad Sculpt와 iPad로 조형한 입체 스터디',
      sections: [
        { type: 'viewer', note: 'Nomad Sculpt에서 작업할 때의 클레이 매트캡 그대로 돌려 볼 수 있습니다.' },
        { type: 'spec' }
      ]
    },

    lantern: {
      name: 'Field Lamp',
      group: 'Worlds & Objects',
      hero: { kind: 'cover', image: 'media/works/lantern-desert.jpg' },
      thumb: 'media/works/lantern-desert.jpg',
      finals: [{ image: 'media/works/lantern-desert.jpg', label: 'Final render' }, { image: 'media/works/lantern-front.jpg', label: 'Studio render', whole: true }],
      sub: 'Barou Lamps의 스팀펑크 랜턴을 사진 레퍼런스로 재현하고, UDIM으로 근접 샷에서도 고해상도를 유지한 하드서피스 프롭',
      breakAfter: '프롭 에셋입니다.',
      sections: [
        {
          type: 'build', heading: 'Wire to render', frame: 'scene',
          frames: [
            { label: 'Wireframe', short: 'Wire', src: 'media/works/lantern-wire-scene.jpg', note: '씬 전체 약 186k tris. 서브디비전을 줄 물체와 주지 않을 물체를 나눠 정리했습니다.' },
            { label: 'Final render', short: 'Final', src: 'media/works/lantern-desert.jpg', note: 'UDIM 작업으로 근접 샷에서도 고해상도를 유지합니다.' }
          ],
          notes: 'highlights'
        },
        {
          type: 'stills', eyebrow: 'Stills', heading: 'Up close', layout: 'feature',
          items: ['media/works/lantern-detail.jpg', 'media/works/lantern-front.jpg', 'media/works/lantern-studio.jpg', 'media/works/lantern-studio-2.jpg', 'media/works/lantern-wire.jpg'].map(image => ({ image }))
        },
        { type: 'viewer' },
        {
          type: 'film', eyebrow: 'Assembly', heading: 'Apart to whole', note: '조립된 램프의 부품이 풀려나 떠 있다가, 거의 동시에 다시 맞물립니다. 움직임과 렌더는 제 연출에 맞춰 Claude가 Blender Cycles에서 만들었습니다. 소리가 없는 영상입니다.',
          videos: [{ src: 'media/works/lantern/exploded.mp4', poster: 'media/works/lantern/exploded.jpg', ratio: [16, 9], loop: true, controls: true, caption: ['Exploded view', '00:17'], label: '램프의 부품이 풀려나 떠 있다가 다시 맞물리는 영상' }]
        },
        { type: 'spec', highlights: false }
      ]
    },

    heavener: {
      name: 'Heavener',
      group: 'Moving Image',
      hero: { kind: 'cover', video: 'media/stage/heavener.mp4', poster: 'media/stage/heavener.jpg' },
      thumb: 'media/works/heavener-poster.jpg',
      sub: 'Invent Animate의 곡 〈Heavener〉에서 떠오른 심상을 Adobe Firefly로 만들고, TouchDesigner로 음악에 반응시킨 오디오비주얼 실험',
      breakAfter: '실험입니다.',
      notice: 'Invent Animate의 곡으로 만든 비공식 팬 작업입니다.',
      sections: [
        {
          type: 'film', eyebrow: 'Film', heading: 'Two cuts',
          videos: [{ src: 'media/works/heavener.mp4', ratio: [16, 9] }, { src: 'media/works/heavener-td.mp4', ratio: [1, 1] }]
        },
        {
          type: 'stills', eyebrow: 'Process', heading: 'Firefly source clips', layout: 'clips',
          note: '음악에서 떠올린 꽃과 불꽃, 물속 장면을 Adobe Firefly로 생성한 원본 클립. 각 5초.',
          items: Array.from({ length: 12 }, (_, index) => {
            const number = String(index + 1).padStart(2, '0');
            return {
              video: `media/process/heavener/firefly-${number}.mp4`, poster: `media/process/heavener/firefly-${number}.jpg`,
              ratio: index < 10 ? [1, 1] : [16, 9], caption: [number], label: `Adobe Firefly로 생성한 원본 클립 ${number}`
            };
          })
        },
        { type: 'spec' }
      ]
    },

    classroom: {
      name: 'Classroom',
      group: 'Worlds & Objects',
      hero: { kind: 'band', image: 'media/works/classroom-blue.jpg' },
      thumb: 'media/works/classroom-blue.jpg',
      finals: ['media/works/classroom-blue.jpg', 'media/works/classroom-green.jpg'],
      sub: '한국과 일본의 무속 문화에서 영감을 받아, 오래되고 으스스한 분위기로 새로 구성한 교실 환경',
      sections: [
        { type: 'spec' }
      ]
    },

    'game-controller': {
      name: 'VHS: Game Boy',
      title: ['VHS:', 'Game Boy'],
      group: 'Worlds & Objects',
      hero: { kind: 'cover', image: 'media/works/game-controller.jpg', position: '50% 64%' },
      thumb: 'media/works/game-controller.jpg',
      finals: [{ image: 'media/works/game-controller.jpg', label: 'Final render' }, 'media/works/game-controller-vhs.jpg'],
      sub: '신스웨이브 밴드 The Midnight에 대한 헌정으로, Aaron Campbell의 2D 일러스트를 3D로 재현하고 VHS 효과를 더한 방',
      sections: [
        {
          type: 'build', heading: 'Wire to tape', frame: 'scene',
          frames: [
            { label: 'Wireframe', short: 'Wire', src: 'media/works/game-controller-wire.jpg', note: '휴대용 게임기와 게임 팩, 스케이트보드, 딱지로 꾸민 공간.' },
            { label: 'Render', short: 'Render', src: 'media/works/game-controller.jpg', note: '원본 조명 렌더.' },
            { label: 'VHS', short: 'VHS', src: 'media/works/game-controller-vhs.jpg', note: 'VHS 효과를 더한 버전.' }
          ]
        },
        { type: 'viewer', note: '방 배경을 뺀 콘솔과 소품을 돌려 볼 수 있습니다.' },
        { type: 'stills', eyebrow: 'Study', heading: 'Texture & clay', layout: 'single', items: [{ image: 'media/works/game-controller-study.jpg' }] },
        { type: 'spec' }
      ]
    },

    keychain: {
      name: 'Frutiger Aero: Keychain',
      title: ['Frutiger Aero:', 'Keychain'],
      group: 'Worlds & Objects',
      hero: { kind: 'cover', image: 'media/works/keychain-alt.jpg', position: '50% 46%' },
      thumb: 'media/works/keychain-alt.jpg',
      finals: ['media/works/keychain-alt.jpg', 'media/works/keychain.jpg'],
      sub: '폴더폰과 키링을 Maya로 모델링하고 Substance Painter에서 UDIM으로 텍스처링해, 스튜디오와 Frutiger Aero 두 가지 무드로 렌더한 프롭',
      breakAfter: '렌더했습니다.',
      sections: [
        {
          type: 'build', heading: 'Wire to render', frame: 'scene',
          frames: [
            { label: 'Wireframe', short: 'Wire', src: 'media/works/keychain-wire.jpg', note: '폴더폰과 작은 키링의 와이어프레임. 모델 약 41k tris.' },
            { label: 'Studio', short: 'Studio', src: 'media/process/keychain/build-studio.jpg', from: 'media/works/keychain.jpg', note: '어두운 스튜디오에서 렌더한 버전.' },
            { label: 'Frutiger Aero', short: 'Aero', src: 'media/works/keychain-alt.jpg', note: '빛이 번지는 배경에서 렌더한 버전.' }
          ]
        },
        { type: 'viewer', note: '폴더폰과 키링을 돌려 볼 수 있습니다.' },
        { type: 'spec' }
      ]
    },

    jonglu: {
      name: 'Jonglu',
      group: 'Worlds & Objects',
      hero: { kind: 'cover', image: 'media/works/jonglu-textured.jpg' },
      thumb: 'media/works/jonglu-textured.jpg',
      finals: [{ image: 'media/works/jonglu-textured.jpg', label: 'Final render' }],
      sub: '게임 개발 동아리 Timelabs에 단기 참여하며, 기와지붕부터 내부의 종까지 모델링하고 텍스처링한 종루 에셋',
      sections: [
        { type: 'viewer', note: '지붕과 구조를 돌려 볼 수 있습니다.' },
        { type: 'stills', eyebrow: 'Stills', heading: 'Clay to texture', layout: 'pair', items: [{ image: 'media/works/jonglu.jpg' }, { image: 'media/works/jonglu-textured.jpg' }] },
        { type: 'stills', eyebrow: 'Statue', heading: 'Reworked by hand', layout: 'single', note: '3D AI로 만든 형태를 직접 재가공한 사신상.', items: [{ image: 'media/works/jonglu-statue.jpg' }] },
        { type: 'spec' }
      ]
    }
  }
};
