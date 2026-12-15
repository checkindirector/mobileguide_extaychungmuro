# EXTAY Mansion Chungmuro

익스테이 맨션 충무로의 모바일 홈페이지와 투숙 안내입니다. 어나더하우스 모바일 가이드의 UI를 바탕으로 하며 스테이네모하다의 다국어와 설치형 웹앱 동작을 반영했습니다.

```sh
npm run build
npm start
```

로컬 주소는 `http://127.0.0.1:8798`입니다. 빌드 결과는 `dist/`에 모입니다. 별도 설치나 외부 API 키는 필요하지 않습니다.

- `assets/data.js`에 주소, 예약 플랫폼, 언어별 메뉴, 사진 분류가 있습니다.
- `assets/guide.js`와 `assets/local.js`에서 투숙 안내와 주변 장소를 수정합니다.
- `assets/reference.css`는 어나더하우스 레이아웃입니다. 충무로 색상과 사진 설정은 `assets/styles.css`에 있습니다.
- 컨시어지는 사이트에 수록된 안내에서 답변을 찾습니다.
- 출입 코드는 예약 메시지로만 안내합니다. 게스트용 Wi-Fi 정보는 와이파이 메뉴에 표시하며 검색용 FAQ와 외부 모델 프롬프트에는 비밀번호를 넣지 않습니다.

Vercel 프로젝트는 `extaychungmuro-guide`이며 `main`의 `npm run build` 결과를 배포합니다.
