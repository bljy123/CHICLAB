# CHIC Lab 홈페이지

**Computing Hardware & Innovative Circuits**. GitHub Pages로 운영하는 정적 홈페이지예요. 주소는 https://jooyoung.com 입니다.

## 폴더 구성
```
index.html          페이지 뼈대 (수정할 일 거의 없음)
assets/data.js      ✏️ 내용 전부 (소개, 연구, 소식, 구성원, 논문, 수업)
assets/style.css    디자인
assets/main.js      애니메이션, 동작
assets/img/         사진 넣는 폴더
CNAME               도메인 설정 (jooyoung.com)
```

## 1. GitHub에 올리기 (최초 1회)
1. https://github.com 에 가입하고 로그인한 뒤, 오른쪽 위 **+ → New repository**를 누릅니다.
2. 저장소 이름은 아무거나 정하고(예: `chic-lab`), **Public**으로 선택한 뒤 Create를 누릅니다.
3. **uploading an existing file**을 누르고, 이 폴더 안의 파일과 폴더를 **전부** 끌어다 놓은 다음 **Commit changes**를 누릅니다.
   - `CNAME`, `.nojekyll`도 꼭 함께 올려야 합니다. 숨김 파일이 보이지 않으면 `.nojekyll`은 없어도 괜찮아요.
4. 저장소에서 **Settings → Pages**로 갑니다.
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)** → Save
5. 1~2분 뒤 `https://<아이디>.github.io/chic-lab` 주소로 사이트가 열립니다.

## 2. 도메인 jooyoung.com 연결
1. 가비아, Cloudflare, Namecheap 같은 곳에서 `jooyoung.com`을 구입합니다. 먼저 구입할 수 있는 주소인지 확인하세요.
2. 도메인 관리 화면의 **DNS 설정**에 아래 레코드를 추가합니다.

| 타입 | 호스트 | 값 |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<깃허브아이디>.github.io` |

3. GitHub **Settings → Pages → Custom domain**에 `jooyoung.com`을 입력하고 Save를 누릅니다.
4. DNS가 반영되면(보통 몇 분, 길면 24시간) **Enforce HTTPS**에 체크합니다.

## 3. 내용 수정하는 법
- GitHub 저장소에서 `assets/data.js`를 열고 ✏️(연필) 아이콘을 눌러 수정한 뒤 **Commit changes**를 누르면, 1분 안에 사이트에 반영됩니다.
- `[예시]`라고 표시된 항목은 모두 샘플입니다. 실제 내용으로 바꿔주세요.
- 사진은 `assets/img/`에 올린 다음 `photo: "assets/img/파일명.jpg"`처럼 적습니다. 정사각형 사진을 권장해요.
- 논문 저자 중 연구실 사람은 `**이름**`처럼 감싸면 굵게 표시됩니다.
- 소식이나 논문을 새로 추가할 때는 맨 위에 한 줄 복사해 붙여넣고 내용만 바꾸면 됩니다.

## 영어 / 한글 전환
- 오른쪽 위의 **EN | 한글** 버튼으로 언어를 바꿀 수 있어요. 방문자가 고른 언어는 다음 방문 때도 기억됩니다.
- `https://jooyoung.com/?lang=ko` 처럼 주소 뒤에 `?lang=ko`를 붙이면 한글판으로 바로 열려요.
- 내용 수정: `assets/data.js`에서 영어는 `text`, 한글은 `textKo`처럼 **Ko** 붙은 칸에 씁니다. 한글 칸이 없으면 영어가 그대로 나와요.
- 기본 언어는 `data.js` 맨 위 `defaultLang`("en" 또는 "ko")에서 바꿀 수 있어요.
