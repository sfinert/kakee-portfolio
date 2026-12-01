# 과정 자료 목록

작품별 페이지에 쓰는 제작 과정 자료입니다. 웹용으로 줄인 파일만 `public/media/process/<작품 키>/`에 두고, 원본과 프로젝트 파일은 레포에 넣지 않습니다. 작품 키는 `public/main.js`의 `projectData` 키와 같습니다.

## foodtruck

| 파일 | 내용 | 원본 |
|---|---|---|
| `build-wire.jpg` | 와이어프레임 렌더. 빌드 시퀀스 1단계 | `public/media/works/food-truck-wire.jpg` |
| `build-clay.jpg` | 클레이 렌더. 빌드 시퀀스 2단계 | `public/media/works/food-truck-clay.jpg` |
| `build-final.jpg` | 최종 렌더. 빌드 시퀀스 3단계, 주석이 올라가는 프레임 | `public/media/works/food-truck-final.jpg` |

세 파일은 `scripts/asset-prep/align-foodtruck-build.py`가 만듭니다. 원본 렌더와 다른 점은 세 가지입니다.

- 최종 렌더는 와이어·클레이보다 약 5% 넓게 찍혀 있어 1.052배 확대하고 (-56, -40)px 옮겨 같은 카메라에 맞췄습니다.
- 렌더마다 위치가 다른 NEO TOKYO 챌린지 배지를 지웠습니다. 화면이 넘어갈 때 배지만 튀기 때문입니다. 배지가 있는 원본은 `public/media/works/`에 그대로 있고, 페이지의 Turnaround 구간은 원본을 씁니다.
- 배경 밝기를 페이지 배경(#050505)에 맞췄습니다.

## keychain

| 파일 | 내용 | 원본 |
|---|---|---|
| `build-studio.jpg` | 스튜디오 렌더. 빌드 시퀀스 2단계 | `public/media/works/keychain.jpg` |

`scripts/asset-prep/align-build-frames.py`가 만듭니다. 스튜디오 렌더만 와이어·Frutiger Aero 렌더보다 약 4% 넓게 찍혀 있어 1.0397배 확대하고 (10, 34)px 옮겨 같은 카메라에 맞췄습니다.

Shinjuku, Field Lamp, Game Boy의 빌드 시퀀스는 렌더들이 이미 같은 카메라라 `public/media/works/`의 원본을 그대로 씁니다.

## 아직 없는 자료

아래는 Soro-pc에만 있어서 수집하지 못했습니다. 만들어 넣지 않았습니다.

- Food Truck: UV·UDIM 배치, 텍스처 맵, ZBrush 하이폴리, 레퍼런스 보드, 3D 뷰어용 GLB(Maya 프로젝트의 FBX에서 내보내야 함)
- Revenant: 라이트 패스 이미지, TouchDesigner 네트워크 캡처, 복도와 크리처의 와이어·클레이 뷰
- Ritual of Data: 언리얼 파티클 시스템과 뷰포트 캡처
- Heavener: TouchDesigner 네트워크 캡처
- Field Lamp, Shinjuku 등 나머지 Maya 작업의 UV·텍스처·하이폴리·레퍼런스
