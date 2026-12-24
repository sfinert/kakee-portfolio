// What each work's page is made of. The words about a work (copy, tools, specs, highlights, labels,
// alt text) are read from projectData in public/works-data.js, so they are written once; this file only
// decides the layout and adds the few lines each page needs beyond that data.
// Paths are relative to public/. Run `node scripts/work-pages/build.cjs` after changing anything here.

const V = '?v=20261201'; // the tag main uses for the re-rendered food truck clips

module.exports = {
  // The order of the Work grid; "Next" follows it and wraps around.
  order: ['revenant', 'keychain', 'station', 'foodtruck', 'ritual', 'nyarlathotep', 'lantern', 'heavener', 'classroom', 'game-controller', 'jonglu'],

  pages: {
    revenant: {
      name: 'Revenant',
      group: 'Moving Image',
      hero: { kind: 'cover', video: 'media/stage/revenant.mp4', poster: 'media/stage/revenant.jpg' },
      thumb: 'media/works/revenant-poster.jpg',
      lead: '신곡을 처음 들었을 때 머릿속에 떠오른 이미지를 그대로.',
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
      lead: '사진과 최대한 비슷한 실사풍 텍스처를 목표로.',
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
        { type: 'spec', highlights: false } // both highlights are already said in the build steps
      ]
    },

    foodtruck: {
      name: 'Neo Tokyo: Food Truck',
      title: ['Neo Tokyo:', 'Food Truck'],
      group: 'Worlds & Objects',
      hero: { kind: 'cover', video: 'media/stage/foodtruck.mp4' + V, poster: 'media/stage/foodtruck.jpg' + V },
      og: 'media/works/food-truck-ue5-poster.jpg',
      thumb: 'media/works/food-truck-final.jpg',
      finals: [{ image: 'media/works/food-truck-final.jpg', label: 'Final render' }, 'media/works/food-truck-front.jpg', 'media/works/food-truck-back.jpg'],
      lead: '간단한 핸드 드로잉이던 컨셉을, 기계적으로 개연성 있는 구조로.',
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
        { type: 'spec', extra: [['Reference', 'ArtStation Neo Tokyo challenge concept art']] }
      ]
    },

    ritual: {
      name: 'Ritual of Data',
      group: 'Moving Image',
      hero: { kind: 'band', video: 'media/stage/ritual.mp4', poster: 'media/stage/ritual.jpg', ratio: [4, 1] },
      thumb: 'media/works/ritual-poster.jpg',
      lead: '데이터가 하나의 의식처럼 반복되고 갱신되는 순간.',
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
      lead: '이유 없이 밀려오는 불안정한 감각을 조형으로.',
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
      finals: [{ image: 'media/works/lantern-desert.jpg', label: 'Final render' }, 'media/works/lantern-studio.jpg'],
      lead: '근접 샷에서도 고해상도를 유지하도록.',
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
        { type: 'viewer' },
        {
          type: 'stills', eyebrow: 'Stills', heading: 'Up close', layout: 'feature',
          items: ['media/works/lantern-detail.jpg', 'media/works/lantern-front.jpg', 'media/works/lantern-studio.jpg', 'media/works/lantern-studio-2.jpg', 'media/works/lantern-wire.jpg'].map(image => ({ image }))
        },
        { type: 'spec', highlights: false }
      ]
    },

    heavener: {
      name: 'Heavener',
      group: 'Moving Image',
      hero: { kind: 'cover', video: 'media/stage/heavener.mp4', poster: 'media/stage/heavener.jpg' },
      thumb: 'media/works/heavener-poster.jpg',
      lead: '음악을 들었을 때 떠오른 심상을 이미지와 영상으로.',
      breakAfter: '실험입니다.',
      notice: 'Invent Animate의 곡으로 만든 비공식 팬 작업입니다.',
      sections: [
        {
          type: 'film', eyebrow: 'Film', heading: 'Two cuts',
          videos: [{ src: 'media/works/heavener.mp4', ratio: [16, 9] }, { src: 'media/works/heavener-td.mp4', ratio: [1, 1] }]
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
      lead: '여러 컨셉을 섞어, 상상한 무속적인 교실을 새로.',
      sections: [
        { type: 'stills', eyebrow: 'Lighting', heading: 'Second light', layout: 'single', items: [{ image: 'media/works/classroom-green.jpg' }] },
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
      lead: '원본 조명 렌더와 VHS 효과를 더한 버전을 함께.',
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
      lead: '어두운 스튜디오와 빛이 번지는 배경에서 각각.',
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
        { type: 'stills', eyebrow: 'Still', heading: 'In motion', layout: 'single', items: [{ image: 'media/works/keychain-motion.jpg' }] },
        { type: 'spec' }
      ]
    },

    jonglu: {
      name: 'Jonglu',
      group: 'Worlds & Objects',
      hero: { kind: 'cover', image: 'media/works/jonglu-textured.jpg' },
      thumb: 'media/works/jonglu-textured.jpg',
      finals: [{ image: 'media/works/jonglu-textured.jpg', label: 'Final render' }],
      lead: '기와지붕, 계단과 난간, 내부에 걸린 종까지.',
      sections: [
        { type: 'viewer', note: '지붕과 구조를 돌려 볼 수 있습니다.' },
        { type: 'stills', eyebrow: 'Stills', heading: 'Clay to texture', layout: 'pair', items: [{ image: 'media/works/jonglu.jpg' }, { image: 'media/works/jonglu-textured.jpg' }] },
        { type: 'spec' }
      ]
    }
  }
};
