# Kakee 포트폴리오 인수인계

## 바로 열기

ZIP을 통째로 풀고 `Kakee-Portfolio/OPEN-PORTFOLIO.html`을 Edge 또는 Chrome에서 엽니다. Windows에서는 `START-LOCAL.cmd`도 같은 페이지를 엽니다. 기본 실행에 필요한 영상, 이미지, Three.js, 3D 모델과 직접 실행용 번들이 들어 있습니다. `LOCAL-SETUP.md`에 조작 방법을 정리했습니다.

## 수정하고 다시 빌드하기

| 바꿀 부분 | 수정할 파일 |
|---|---|
| 홈 스테이지(다섯 컷)의 내용과 배치 | `public/index.html`, `public/stage.css` |
| 컷 전환 안무, 휠·스와이프·키 입력, 작품 자동 순환 | `public/stage.js` |
| 포인트, 영상 재생, 카메라 | `public/hero-field.js`, `public/hero.css` |
| 들어가는 복도 | `public/revenant-room.js`, `public/assets/revenant-room/` |
| 홈 배경용 루프 영상 | `public/media/stage/` |
| 작품 카드와 카테고리 | `public/works.html`, `public/main.js`, `public/works.css` |
| 작품 데이터(소개글·툴·스펙·이미지 설명) | `public/works-data.js` |
| 작품별 페이지의 구성과 추가 문구 | `scripts/work-pages/pages.cjs` (고친 뒤 `npm run build` 또는 `node scripts/work-pages/build.cjs`) |
| 작품별 페이지의 공통 스타일과 동작 | `public/work/work.css`, `public/work/work.js`, `public/work/work-viewer.js` |
| 작품별 페이지의 과정 자료 | `public/media/process/<작품 키>/`, 목록은 `PROCESS-ASSETS.md` |
| 회전·확대, Clay·Wire 모드 | `public/project-viewer.js`와 `public/assets/*.glb` |
| 영상과 이미지 | `public/media/` |

`public/OPEN-PORTFOLIO.html`, `public/OPEN-WORKS.html`, `public/app-local.js`, 모델별 `.kmd`와 `*-pack.js`(난독화된 GLB)는 빌드 결과물입니다. 수정은 위의 소스에 적용합니다. 새 3D 작품을 넣을 때는 HTML의 `data-project`, `works-data.js`의 작품 키, `scripts/work-pages/pages.cjs`의 항목을 일치시키고, 원본 GLB를 git에 올라가지 않는 `models/`에 둔 뒤 `npm run build`를 실행합니다.

Node.js 18 이상이 설치된 Windows x64에서는 ZIP에 포함된 빌드 도구를 사용합니다. 폴더 루트에서 바로 실행할 수 있습니다.

```shell
npm run build
```

macOS, Linux 또는 다른 Windows 아키텍처에서는 처음 한 번 `npm ci`로 해당 플랫폼용 빌드 도구를 설치합니다.

```shell
npm ci
npm run build
```

개발 중에는 루트에서 `npm start`를 실행하고 `http://127.0.0.1:8080/`에서 편집한 원본 파일을 확인할 수 있습니다. 직접 열기 버전을 전달하기 전에는 `npm run build`를 실행합니다. 서버가 열릴 포트는 `PORT` 환경 변수로 바꿀 수 있습니다.

## 현재 구현

- 홈은 문서 스크롤이 없는 고정 스테이지입니다. 휠 한 번, 스와이프, 방향키로 한 컷씩 넘어가며 순서는 Film → Kakee(소개) → Moving Image → Worlds & Objects → Contact입니다. 왼쪽 레일과 `#about`, `#moving-image`, `#worlds`, `#contact` 주소로 바로 이동할 수 있습니다. 소개 컷에서는 Revenant 영상이 20초의 어두운 프레임에 멈춥니다(글이 섬광에 묻히지 않게, `hero-field.js`의 `ABOUT_FRAME`).
- Film과 Kakee, Contact는 같은 복도 안에서 카메라 위치만 다릅니다(`stage.js`의 `POSE`). 큰 "Kakee" 글자는 복도 캔버스와 포인트 캔버스 사이에 놓여 형상 뒤에 서 있는 것처럼 보입니다. (2026-12-25: 이 큰 이름 글자는 화면을 너무 가려서 껐습니다. `stage.css`의 `.word { display: none; }` 한 줄을 지우면 돌아옵니다.)
- Moving Image(3점)와 Worlds & Objects(5점)는 작품을 담은 릴입니다. 활성 작품의 영상이나 렌더가 화면 전체를 채우고 6.5초마다 다음 작품으로 넘어가며, 카드에 마우스를 올리면 그 작품으로 바뀝니다. 작품을 바꾸려면 `index.html`의 카드(`data-work`, `data-desc` 등)와 `.backdrops` 안의 같은 `data-work` 레이어를 함께 고칩니다.
- 배경 루프는 원본 영상에서 잘라 만듭니다. 예: `ffmpeg -ss 37 -t 8 -i public/media/works/ritual.mp4 -an -vf scale=1600:-2 -c:v libx264 -crf 28 -movflags +faststart public/media/stage/ritual.mp4`

- 모든 작품이 자기 페이지(`work/<작품 키>.html`, 11개)를 가집니다. Work 카드, 홈 카드, 예전 `works.html?work=<작품>` 링크 모두 그 페이지로 갑니다. `public/work/*.html`은 `scripts/work-pages/build.cjs`가 쓰는 결과물이라 직접 고치지 않습니다. 소개글·툴·스펙·이미지 설명은 `public/works-data.js`의 `projectData`에서 읽어 오고, 작품별 구성(히어로, 구간 순서, 한 줄 요약, 스크롤 구간의 단계 설명과 주석)만 `scripts/work-pages/pages.cjs`에 있습니다. 둘 중 하나를 고친 뒤에는 `npm run build`(작품 페이지 생성 포함)를 실행합니다.
- 페이지는 작품이 가진 재료에 따라 구간이 다릅니다. 같은 카메라의 와이어와 렌더가 있으면 스크롤로 넘어가는 고정 구간(Food Truck, Shinjuku, Field Lamp, Game Boy, Keychain), 3D 모델이 있으면 3D 뷰어(Field Lamp, Game Boy, Keychain, Jonglu, Nyarlathotep), 영상 작품은 소리 있는 본편(Revenant, Ritual of Data, Heavener)이 들어갑니다. 고정 구간의 전환 위치는 `work.js`의 `PLAN`, 주석 점의 위치는 `pages.cjs`의 `x`, `y`(프레임 기준 %)입니다. 버전 태그(`?v=`)는 `pages.cjs` 맨 위의 `V` 한 곳에 있습니다. Food Truck과 Shinjuku, Classroom은 GLB가 없어 3D 뷰어가 없습니다.
- `npm run build`가 각 작품 페이지의 직접 열기용 사본 `work/OPEN-<작품>.html`과 3D 뷰어 묶음 `work/work-viewer-local.js`도 만듭니다.
- Work 페이지(`works.html`, `works.css`)는 큰 제목, 분야 필터 한 줄, 12칸 그리드로 짠 작품 목록입니다. 3D(Worlds & Objects)를 먼저, 오디오비주얼(Moving Image)을 다음에 둡니다. 한 줄의 폭은 `work-item--c3/c4/c5/c6/c7`(합이 12), 가로로 긴 작품은 `work-item--band`로 정합니다. 필터를 고르면 고른 2열로 바뀝니다. 영상 작품은 카드의 `video[data-src]`가 마우스를 올렸을 때만 재생됩니다. 작품을 더하면 `scripts/work-pages/pages.cjs`의 `order`와 순서, 번호를 맞춥니다.
- 예전에는 열자마자 카테고리 타일과 같은 크기의 카드가 보였습니다. 예전의 작품 팝업과 상단 "Selected work" 리본 연출은 2026-12-01에 없앴습니다(필요하면 git 기록에서 되살릴 수 있습니다).
- 검색 노출을 막으려고 모든 페이지에 `<meta name="robots" content="noindex, …">`를 넣었습니다. 작품 페이지는 `scripts/work-pages/build.cjs`의 템플릿에 있습니다. 다시 검색에 나오게 하려면 이 줄을 지웁니다.
- 공유 미리보기용 `og:` 주소와 `404.html`은 `https://sfinert.github.io/kakee-portfolio/` 기준입니다. 도메인을 옮기면 `index.html`, `works.html`, `404.html`의 주소를 함께 바꿉니다.

- 홈은 60fps Revenant 영상에서 원본 Blender 카메라와 정렬한 복도 안으로 들어갑니다. 복도는 형상 없이 렌더한 빈 복도(조명별 정지 화면 14장과 기본 조명 1장)를 매 프레임 영상의 조명 비율대로 섞어 실제 깊이 위에 그리고, 형상과 잔상은 재생 중인 영상에서 떼어 옵니다. 곡 전체의 조명 순서는 `film.json`에 프레임별로 적혀 있어서, 지금 올라간 컷의 `revenant.mp4`에만 맞습니다. 영상의 구간이나 조명이 바뀌면 다시 측정해야 합니다(작업 파일은 Soro PC의 `Revenant_Loathe/_scroll_test`). 휴대폰은 `small/`의 작은 그림을 씁니다. 복도 파일을 못 읽으면(파일로 직접 열 때 포함) 영상만 보이고 안으로 들어가지 않습니다. 복도 중앙의 Revenant 형상에서 샘플링한 24,000개 포인트가 커서와 사운드에 반응합니다. 소리 있는 자동재생이 차단되면 영상이 무음으로 시작하고 스피커 버튼으로 소리를 켤 수 있습니다.
- Work는 총 11개이며 3D 10개, AI 1개, TouchDesigner 2개가 있습니다. 일부 작품은 두 분류에 포함됩니다. Nowhere2Run 내용은 Revenant 항목에 통합했습니다.
- Nyarlathotep은 `Project niala 2.obj`로 교체한 네 파트 모델입니다. Nyarlathotep, Field Lamp, Keychain, Game Controller, Jonglu, Guitar에 3D 뷰어가 있습니다. Keychain과 Game Controller의 완성 텍스처는 렌더 이미지에서 볼 수 있습니다.

## 다시 설계한 미리보기 (`public/next/`)

지금 사이트와 따로 놓인 새 디자인 시안입니다. 주소는 `…/kakee-portfolio/next/`이고, 지금 사이트의 어느 페이지에서도 연결하지 않습니다. 글과 미디어는 지금 사이트의 것(`public/works-data.js`, `scripts/work-pages/pages.cjs`, `public/media/`)을 그대로 읽으므로, 그쪽을 고친 뒤 `npm run build:next`를 실행하면 시안도 따라옵니다.

- `scripts/next/build.cjs`가 `public/next/index.html`과 `public/next/work/<작품 키>.html`을 씁니다. 홈의 순서와 배치는 그 파일의 `HERO`, `ROWS`에 있습니다.
- 스타일은 `public/next/next.css`, 동작은 `public/next/next.js`에 손으로 썼습니다. 라이브러리는 쓰지 않습니다.
- 렌더와 같은 카메라의 와이어프레임이 있는 작품(`build.cjs`의 `PASS`)은 커서를 올리면 그 자리의 와이어가 보이고, `W` 키나 아래 바의 Final / Wire로 화면 전체가 바뀝니다. 와이어 컷을 더하려면 렌더와 비율이 같은 파일을 `PASS`에 적습니다.
- 글꼴(Pretendard, Instrument Serif, DM Mono, 모두 SIL OFL)은 `public/next/fonts/`에 들어 있어 외부 서버에 기대지 않습니다.
- 3D 뷰어는 지금 사이트의 `project-viewer.js`를 그대로 씁니다.

## 3D 원본과 변환 도구

`source-assets/`에는 Revenant Blender 씬, 새 Nyarlathotep OBJ, Keychain·Game Controller·Jonglu·Guitar·Field Lamp의 모델 입력 파일과 SHA-256 목록이 있습니다. 웹에서 사용하는 영상과 렌더는 `public/media/`에 있습니다. Blender·Maya 전체 제작 폴더, 외부 텍스처, 원본 영상 전체를 모은 아카이브는 별도 보관 대상입니다. `public/assets/Rev_1.115.toe`를 TouchDesigner에서 열 때도 원래 미디어 경로를 다시 연결해야 할 수 있습니다.

웹 코드만 이어받을 때는 위의 빌드 명령까지 사용하면 됩니다. 3D를 다시 내보낼 때는 Blender에서 원본을 열거나 `scripts/asset-prep/`의 도구를 사용할 수 있습니다. 아래 명령은 이 폴더 루트에서 실행하며 `blender` 실행 파일이 PATH에 등록돼 있다고 가정합니다.

```shell
blender -b --factory-startup --disable-autoexec --python scripts/asset-prep/export-maya-work-assets.py -- --output exports --previews keychain game-controller guitar jonglu-scene jonglu
node scripts/asset-prep/reduce-niala-obj.cjs "source-assets/nyarlathotep/Project niala 2.obj" exports/niala-reduced.obj
blender -b --factory-startup --disable-autoexec --python scripts/asset-prep/export-niala-obj.py -- exports/niala-reduced.obj exports/nyarlathotep.glb
```

`exports/jonglu-scene.glb`는 `public/assets/jonglu.glb`에 대응합니다. Field Lamp를 다시 내보낼 때는 `export-work-models.py`에 입력 FBX와 출력 GLB 경로를 전달합니다. 변환 결과를 확인한 뒤 웹용 파일을 교체하고 다시 빌드합니다.

Revenant 영상의 새 마스터가 나오면 아래 한 줄로 사이트의 Revenant 파일을 모두 다시 만듭니다. 본편(1080p), 휴대폰용 본편(720p), 포스터, 홈 배경 루프, loathe-hero 루프와 포스터, 사운드 분석 데이터가 대상입니다. 사이트가 쓰는 94.86초 구간은 사운드트랙을 맞춰 자동으로 찾고, `exports/revenant-check-*.jpg`에 이전·새 프레임을 나란히 남깁니다. 구간을 직접 정하려면 `--start <초>`를 붙입니다.

```shell
node scripts/asset-prep/replace-revenant.cjs "/path/to/Revenant_4K_final.mp4"
```

포인트의 형상과 복도 범위(`revenant-corridor-data.js`)를 갱신할 때는 아래처럼 Blender 5.2 프로젝트를 사용합니다. `exports/`가 없다면 먼저 만듭니다. 홈 영상을 바꾼 뒤 사운드 반응도 바꿀 때는 FFmpeg가 PATH에 있는 상태에서 `node scripts/asset-prep/build-audio-bands.cjs`를 실행합니다.

```shell
blender -b --disable-autoexec source-assets/revenant/Revenant1.blend --python scripts/asset-prep/export-revenant-corridor.py -- exports/revenant-corridor.json
blender -b --disable-autoexec source-assets/revenant/Revenant1.blend --python scripts/asset-prep/add-revenant-fixtures.py -- exports/revenant-corridor.json
node scripts/asset-prep/write-corridor-script.cjs exports/revenant-corridor.json
```

## 전달 전 확인

홈에서 영상, 스크롤과 소개 카드를 확인합니다. Work에서 3D·AI·TouchDesigner 필터를 눌러보고, 작품을 열어 영상과 3D 조작을 확인합니다. `IMPORT-STATUS.md`에 작품별 변경 내역이 있습니다.
