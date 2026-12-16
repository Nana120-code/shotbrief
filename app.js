/* ShotBrief web app · UI/UX 기말평가
   Single-page app with hash routing. No build step, no dependencies. */
(() => {
'use strict';

/* ---------- icons ---------- */
const I = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15L6 16zM10 20a2 2 0 004 0"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21V3z"/></svg>',
  bookmarkF: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21V3z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
  heartF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
  comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 00-2 2v10"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>',
  zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4M11 8v6M8 11h6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6h-4v6H5a1 1 0 01-1-1v-9.5z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
  team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.6-5 6.5-5s5.5 1.5 6.5 5M16 4.5a3.5 3.5 0 010 7M18 15c2 .6 3.2 2.2 3.8 5"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M9 5l7 7-7 7"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" width="16" height="16"><path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7z"/></svg>',
  google: '<svg viewBox="0 0 48 48" width="20" height="20"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
};

/* ---------- data ---------- */
const IMG = k => /^https:\/\/i\.pinimg\.com\//.test(k) ? '/api/img?u=' + encodeURIComponent(k) : /^https?:/.test(k) ? k : `img/${k}.webp`;
const PAL = {"board-caramel":[["#101110",5],["#242526",27],["#6E6D5F",15],["#979085",31],["#C2C3B9",21]],"board-studio":[["#13120F",8],["#3E3834",5],["#665E57",19],["#7C736E",8],["#928782",60]],"board-winter":[["#121316",21],["#46474B",15],["#8A878A",20],["#B1A49C",24],["#DDCEC5",20]],"buckle":[["#161823",21],["#2E3446",18],["#77685B",5],["#A9A3A0",7],["#BFBAB6",49]],"denimshirt":[["#534F4B",10],["#566470",11],["#87674E",7],["#A2856B",21],["#CDB69F",51]],"diffuse":[["#585552",3],["#87817C",18],["#9A9792",19],["#BFBEBC",32],["#D6D7DB",28]],"fabric":[["#101723",3],["#202C3A",54],["#314153",18],["#54677E",17],["#6C8198",7]],"flatlay":[["#462511",20],["#2C343A",6],["#46494C",13],["#978A81",46],["#AAA199",14]],"jacket":[["#1B1613",7],["#49413B",26],["#6F665D",21],["#8B7D73",28],["#F2E5DC",18]],"leather":[["#5D2D17",5],["#804020",8],["#9D5C39",5],["#BA7F5F",6],["#B3AAA5",76]],"model":[["#705B46",4],["#83715D",5],["#A08A71",52],["#B9A082",8],["#CFB698",31]],"strap":[["#3B1E10",7],["#69351A",28],["#766B61",7],["#91867D",16],["#D7CDC5",43]],"studio":[["#524E43",5],["#7F7364",18],["#9C928A",41],["#C4BFBA",26],["#F8F5F0",11]],"watch":[["#281C16",9],["#2E3034",8],["#552E18",9],["#6C412A",15],["#9E948A",59]],"window":[["#2A221D",25],["#4C4642",20],["#83776A",14],["#A08974",20],["#E3DAD0",20]]};  // [hex, share%] · dark → light
const C = {
  fabric:     { title:'블루 원단 질감', img:'fabric', tags:['색감','질감'], tone:'딥 네이비 중심 · 저채도 · 차가운 톤', texture:'트윌 조직이 선명한 데님 · 굵은 결', light:'측광 45° · 결을 따라 부드러운 그림자', tTip:'매크로 렌즈로 15–30cm 근접 · 결 방향과 직각으로 빛', gear:'소프트박스 1 (45° 측면) + 반대편 블랙 플래그',
                comments:[['포','포토그래퍼','10분 전','결이 잘 보여서 메인 컷 배경으로 좋아요.'],['스','스타일리스트','1시간 전','카라멜 가죽과 톤이 잘 맞아요.']] },
  leather:    { title:'카라멜 가죽 가방', img:'leather', gallery:['leather','strap','flatlay'], tags:['소품','질감'], tone:'웜 그레이 배경 + 카라멜 브라운 포인트', texture:'세미 글로시 소가죽 · 스티치 디테일', light:'정면 소프트박스 · 바닥 그림자 약하게', tTip:'50–80cm · 가죽 광택이 날아가지 않게 노출 -1/3', gear:'대형 소프트박스 정면 위 + 바닥 화이트 반사판',
                comments:[['포','포토그래퍼','10분 전','가죽 결이 잘 보여서 히어로 컷 후보로 좋아요.']] },
  studio:     { title:'밝은 스튜디오', img:'studio', tags:['장소','조명'], tone:'밝은 웜 뉴트럴 · 화이트 하이라이트', texture:'매트한 페이퍼 배경 · 우드 플로어', light:'창가 자연광 · 오후 3시 사선광', tTip:'공간 전체가 보이게 24–35mm 광각', gear:'자연광 + 화이트 반사판, 필요하면 확산 천', comments:[] },
  buckle:     { title:'버클 디테일', img:'buckle', tags:['소품','색감'], tone:'네이비 웨빙 + 밝은 그레이 배경 · 브라운 포인트', texture:'캔버스 웨빙 · 광택 금속', light:'상단 확산광 · 금속 하이라이트', tTip:'100mm 매크로 · 금속 반사에 주의', gear:'스트립 소프트박스 상단 + 블랙 카드로 반사 조절', comments:[] },
  jacket:     { title:'측면광 레더 재킷', img:'jacket', tags:['조명','포즈','스타일링'], tone:'다크 브라운 · 토프 · 크림 하이라이트', texture:'워싱 데님 · 부드러운 가죽', light:'창문 측면광 · 벽에 창틀 그림자', tTip:'전신 85mm · 재킷 주름이 보이게 측면 포즈', gear:'창문 자연광 + 반대쪽 반사판 1', comments:[['스','스타일리스트','어제','가방은 어깨에 짧게 메는 게 좋아요.']] },
  flatlay:    { title:'데님·가죽 플랫레이', img:'flatlay', tags:['구도','색감'], tone:'초콜릿 브라운 + 차콜 데님 · 토프 배경', texture:'린넨 배경 · 데님 · 가죽', light:'위에서 내려오는 확산광', tTip:'탑뷰 정수직 촬영 · 50mm', gear:'오버헤드 확산광(대형 디퓨저) + 사방 화이트 보드', comments:[] },
  diffuse:    { title:'확산광 스튜디오', img:'diffuse', tags:['조명','장소','구도'], tone:'뉴트럴 그레이 · 화이트 · 무채색', texture:'호리존 페이퍼 · 콘크리트 바닥', light:'옥타박스 키라이트 + 실크 반사판', tTip:'배경과 바닥 경계가 안 보이게 로우앵글', gear:'옥타박스 키라이트 + 실크 반사판 + 배경 조명 1', comments:[] },
  watch:      { title:'손목 시계 디테일', img:'watch', tags:['포즈','소품'], tone:'코냑 브라운 · 차콜 · 웜 그레이', texture:'풀그레인 가죽 · 데님 커프', light:'창가 역광 · 손등 하이라이트', tTip:'85–100mm · 손목 피부 결과 가죽 대비', gear:'창가 역광 + 정면 작은 반사판', comments:[] },
  denimshirt: { title:'데님 셔츠 착용', img:'denimshirt', tags:['스타일링','색감'], tone:'크림 베이지 배경 · 그레이 데님 · 카멜', texture:'워싱 데님 · 코튼 치노', light:'정면 소프트라이트 · 벽 그림자 약하게', tTip:'상반신 50mm · 소매 롤업 디테일 강조', gear:'소프트박스 정면 + 필 라이트 약하게', comments:[['포','포토그래퍼','2일 전','소매 롤업 디테일이 예뻐요.'],['스','스타일리스트','2일 전','벨트는 브라운으로 고정할게요.']] },
  window:     { title:'창가 자연광', img:'window', tags:['조명','장소','포즈'], tone:'차콜 그림자 · 웜 베이지 · 고대비', texture:'데님 · 페인트 벽', light:'오후 창가 직사광 · 창틀 그림자', tTip:'35mm · 창틀 그림자가 인물에 걸치게', gear:'오후 직사광(조명 없음) · 그림자 대비 유지', comments:[] },
  strap:      { title:'가죽 스트랩 디테일', img:'strap', tags:['질감','소품'], tone:'카라멜 브라운 · 아이보리 배경', texture:'스티치 가죽 · 린넨 배경', light:'사선 측광 · 스티치 강조', tTip:'매크로 20–40cm · 스티치에 초점', gear:'사선 측광 1 + 반대편 반사판', comments:[['포','포토그래퍼','3일 전','스티치에 초점 맞춰서 매크로로 찍을게요.']] },
};
const B0 = {
  blue:    { title:'블루 룩 촬영', status:'progress', date:'12월 29일 촬영 · 팀원 3명', shoot:'2026-12-29', hero:'model', cands:['fabric','leather','studio','buckle','jacket','flatlay','diffuse','watch','denimshirt','window','strap'], sel:['fabric'], days:6 },
  caramel: { title:'캐러멜 백 클로즈업', status:'review', date:'12월 23일 촬영 · 팀원 3명', shoot:'2026-12-23', hero:'leather', cands:['leather','strap','watch','buckle'], sel:[], days:2 },
  winter:  { title:'윈터 데님 룩북', status:'done', date:'12월 8일 촬영 · 버전 2 발행', hero:'denimshirt', cands:['denimshirt','jacket','flatlay','window'], sel:['denimshirt','jacket','flatlay','window'], published:true, ver:2 },
  studio:  { title:'스튜디오 조명 테스트', status:'draft', date:'촬영일 미정 · 나 혼자', hero:'diffuse', cands:['studio','diffuse','window'], sel:[] },
};
const STATUS = { progress:['진행 중',''], review:['검토 중','review'], done:['발행됨','done'], draft:['초안','draft'] };
const CATS = ['색감','질감','조명','구도','스타일링','소품','포즈','장소'];
const CAT_IMG = { 색감:'fabric', 질감:'strap', 조명:'window', 구도:'flatlay', 스타일링:'denimshirt', 소품:'buckle', 포즈:'jacket', 장소:'studio' };
const MAX = 10;

const addExtra = id => { const e = S.extra[id]; C[id] = Object.assign({}, C[e.src], { title: e.title, gallery: null, comments: [], extra: true }, e.img ? Object.assign({ img: e.img, pin: e.pin, tone: '핀에서 가져온 사진', tags: ['핀'], pinPhoto: true, light: '', texture: '' }, e.ai ? { tone: e.ai.tone || '핀에서 가져온 사진', texture: e.ai.texture || '', tTip: e.ai.tTip || '', light: e.ai.light || '', gear: e.ai.gear || '', tags: (e.ai.tags || []).filter(t => CATS.includes(t)).concat('핀'), pinPhoto: false, aiDone: true } : {}) : {}); };
const analyzing = {};
async function analyzePin(id) {
  const e = S.extra && S.extra[id]; if (!e || !e.img || e.ai || analyzing[id]) return; analyzing[id] = true;
  for (let t = 0; t < 3 && !e.ai; t++) {
    if (t) await new Promise(r => setTimeout(r, 2500 * t));
    try { const r = await fetch('/api/analyze?u=' + encodeURIComponent(e.img)); if (r.ok) { const j = await r.json(); if (j && (j.texture || j.light)) { e.ai = j; save(); addExtra(id); } } } catch (er) {}
  }
  analyzing[id] = false; e.aiTried = true; save(); if (location.hash.startsWith('#/candidate/' + id) || location.hash.startsWith('#/board/')) render();
}
/* ---------- state ---------- */
const KEY = 'shotbrief-state-v1';
const fresh = () => ({ theme:'dark', loggedIn:false, boards: JSON.parse(JSON.stringify(B0)), favs:['fabric','studio','buckle'], my:{}, notes:{ fabric:'원단 결이 보이도록 측광으로 근접 촬영', denimshirt:'소매 롤업, 브라운 벨트 고정 · 정면 소프트라이트', jacket:'창문 측면광으로 재킷 질감 강조, 가방은 어깨에 짧게', flatlay:'탑뷰 확산광, 데님과 가죽 비율 6:4', window:'오후 3시 창가 사선광, 창틀 그림자 살리기' }, notifs:true, notifPrefs:{ comment:true, review:true, publish:false }, extraCount:0 });
let S;
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = fresh(); }
{ const F = fresh(); ['boards', 'notes', 'my', 'notifPrefs'].forEach(k => { if (!S[k] || typeof S[k] !== 'object' || Array.isArray(S[k])) S[k] = F[k]; }); if (!Array.isArray(S.favs)) S.favs = F.favs; if (!S.boards.blue) S.boards.blue = F.boards.blue; }
if (S.extra) Object.keys(S.extra).forEach(addExtra);
if (S.boards.winter && !S.boards.winter.ver) S.boards.winter.ver = 2;
{ const H = { caramel: ['board-caramel', 'leather'], winter: ['board-winter', 'denimshirt'], studio: ['board-studio', 'diffuse'] }; Object.entries(H).forEach(([k, [o, n]]) => { if (S.boards[k] && S.boards[k].hero === o) S.boards[k].hero = n; }); }
['denimshirt','jacket','flatlay','window'].forEach(k => { if (!S.notes[k]) S.notes[k] = fresh().notes[k]; });
['blue', 'caramel', 'winter'].forEach(k => { const b = S.boards[k]; if (b && /^11월/.test(b.date)) { b.date = B0[k].date; b.shoot = B0[k].shoot; } });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const bg = k => `style="background-image:url('${IMG(k)}')"`;
const go = (h) => { location.hash = h; };
const navStack = [];
const back = (fallback) => { if (navStack.length > 1) { navStack.pop(); const prev = navStack.pop(); go(prev); } else go(fallback); };
const allComments = id => [...C[id].comments, ...(S.my[id] || [])];
const boardOf = id => Object.keys(S.boards).find(b => S.boards[b].cands.includes(id)) || null;
let toastT;
const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2000); };

/* sheet / dialog */
const layer = $('#sheet');
const closeLayer = () => { layer.classList.remove('open'); setTimeout(() => { if (!layer.classList.contains('open')) layer.innerHTML = ''; }, 300); };
const openSheet = (title, body, head) => {
  layer.innerHTML = `<div class="scrim" data-act="close"></div><div class="sheet" role="dialog" aria-label="${esc(title)}"><div class="handle"></div><div class="hd">${head || `<h3 class="serif">${esc(title)}</h3>`}<button class="icon-btn" data-act="close" aria-label="닫기">${I.close}</button></div>${body}</div>`;
  requestAnimationFrame(() => layer.classList.add('open'));
};
const confirmDialog = (title, msg, okLabel, onOk, danger = true) => {
  layer.innerHTML = `<div class="scrim" data-act="close"></div><div class="dialog" role="alertdialog"><h3>${esc(title)}</h3><p>${msg}</p><div class="btns"><button class="btn ghost" data-act="close">취소</button><button class="btn ${danger ? 'danger' : ''}" id="dlgOk">${esc(okLabel)}</button></div></div>`;
  requestAnimationFrame(() => layer.classList.add('open'));
  $('#dlgOk').onclick = () => { closeLayer(); onOk(); };
};
layer.addEventListener('click', e => { const a = e.target.closest('[data-act="close"]'); if (a) closeLayer(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && layer.classList.contains('open')) closeLayer(); });

/* theme */
const applyTheme = () => {
  document.documentElement.dataset.theme = S.theme;
  document.querySelector('meta[name="theme-color"]').content = S.theme === 'dark' ? '#0E0E0F' : '#F5F6F8';
};
const tt = $('#themeToggle');
tt.querySelector('[data-t="light"]').innerHTML = I.sun; tt.querySelector('[data-t="dark"]').innerHTML = I.moon;
tt.onclick = () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); toast(S.theme === 'dark' ? '다크 모드로 바꿨어요' : '라이트 모드로 바꿨어요'); if (location.hash.startsWith('#/account')) render(); };

/* ---------- shared UI ---------- */
const tabbar = active => `<nav class="tabbar" aria-label="메뉴">${[['home','홈','#/home',I.home],['board','작업 보드','#/board/blue',I.grid],['fav','즐겨찾기','#/favorites',I.bookmark],['account','내 계정','#/account',I.user]].map(([k,l,h,ic]) => `<button class="${k===active?'on':''}" data-go="${h}" aria-label="${l}">${k==='fav'&&k===active?I.bookmarkF:ic}<span>${l}</span></button>`).join('')}</nav>`;
const finalPill = (bid, id) => { const on = S.boards[bid].sel.includes(id); return `<button class="pill ${on?'on':''}" data-act="pick" data-b="${bid}" data-id="${id}" aria-pressed="${on}">${on?I.check:I.plus}최종 후보</button>`; };
const bmBtn = id => { const on = S.favs.includes(id); return `<button class="bm" data-act="fav" data-id="${id}" aria-label="즐겨찾기" aria-pressed="${on}">${on?I.bookmarkF:I.bookmark}</button>`; };
const soonLink = () => Object.entries(S.boards).filter(([, x]) => x.days && !x.linkClosed).sort((a, b) => a[1].days - b[1].days)[0];
const dday = b => { if (!b.shoot) return ''; const t = new Date(); t.setHours(0, 0, 0, 0); const d = Math.round((new Date(b.shoot + 'T00:00:00') - t) / 86400000); return d > 0 ? ` · D-${d}` : d === 0 ? ' · 오늘 촬영' : ''; };
const ddayTag = b => { const t = dday(b).replace(' · ', ''); return t ? `<span class="tag dd">${t}</span>` : ''; };
const statusTag = s => `<span class="tag ${STATUS[s][1]}">${STATUS[s][0]}</span>`;
const empty = (icon, title, msg, btn) => `<div class="empty"><div class="ic">${icon}</div><b>${title}</b><p>${msg}</p>${btn||''}</div>`;

/* ---------- actions ---------- */
function togglePick(bid, id, silent) {
  const b = S.boards[bid]; const i = b.sel.indexOf(id);
  if (i >= 0) { b.sel.splice(i, 1); if (!silent) toast(`최종 후보에서 뺐어요 · ${b.sel.length} / ${MAX}장`); }
  else { if (b.sel.length >= MAX) { toast('최종 후보는 최대 10장까지 고를 수 있어요'); return false; } b.sel.push(id); if (!silent) toast(`최종 후보에 추가했어요 · ${b.sel.length} / ${MAX}장`); }
  save(); return true;
}
function toggleFav(id) { const i = S.favs.indexOf(id); if (i >= 0) { S.favs.splice(i, 1); toast('즐겨찾기에서 뺐어요'); } else { S.favs.push(id); toast('즐겨찾기에 저장했어요'); } save(); }

/* ---------- screens ---------- */
const R = {};

R.splash = () => {
  setTimeout(() => { if (location.hash === '#/splash' || location.hash === '') go(S.loggedIn ? '#/home' : '#/welcome'); }, 2600);
  return `<section class="screen splash" style="background:var(--bg)">
    <p class="eyebrow fade" style="letter-spacing:.3em;color:var(--text);position:absolute;top:62px;width:100%">SHOTBRIEF</p>
    <div class="arch" ${bg('model')}></div>
    <p class="eyebrow fade" style="margin-top:30px">Shot Reference Board</p>
    <h1 class="serif fade" style="font-size:56px;margin-top:6px">샷브리프</h1>
    <p class="sub fade2">촬영의 방향을, 한 장의 브리프로</p>
    <div class="loadbar"><i></i></div><p class="meta fade2">연결을 확인하고 있어요</p></section>`;
};

const WEL = [
  ['SHOT DIRECTION','촬영의 방향을<br>한곳에 모아요','레퍼런스를 모으고, 팀과 함께 고르고,<br>한 장의 브리프로 공유해요.','model'],
  ['PICK TOGETHER','팀이 함께<br>최종 후보를 골라요','로그인 없이 검토 링크로 의견을 남기고,<br>최대 10장까지 최종 후보를 정해요.','jacket'],
  ['ONE BRIEF','한 장의 브리프로<br>촬영팀에 전해요','사진마다 촬영 참고 요소를 적어<br>링크 하나로 공유해요.','flatlay'],
];
let welIdx = 0;
R.welcome = () => { const w = WEL[welIdx]; return `<section class="screen welcome">
  <div class="topbar" style="padding:0 20px"><b class="eyebrow" style="color:var(--text);letter-spacing:.3em">SHOTBRIEF</b><button class="text-btn" data-act="skip">건너뛰기</button></div>
  <div class="arch" ${bg(w[3])} data-act="welNext"><div class="mini"><span ${bg('fabric')}></span><span ${bg('leather')}></span><span ${bg('buckle')}></span></div></div>
  <div class="dots">${WEL.map((_,i) => `<i class="${i===welIdx?'on':''}"></i>`).join('')}</div>
  <div class="pad"><p class="eyebrow">${w[0]}</p><h1 class="serif h1" style="margin:8px 0 12px">${w[1]}</h1><p class="sub" style="font-size:15px">${w[2]}</p></div>
  <div class="wel-cta">
    ${welIdx < 2 ? `<button class="btn block" data-act="welNext">다음 ${I.arrow}</button>` : `<button class="btn block" data-go="#/login">이메일로 시작하기</button>`}
    <button class="text-btn" style="width:100%;color:var(--text)" data-go="#/login">이미 계정이 있어요</button></div></section>`; };

R.login = () => `<section class="screen">
  <div class="topbar"><button class="icon-btn" data-back="#/welcome" aria-label="뒤로">${I.back}</button></div>
  <div class="strip"><div ${bg('model')}></div><div ${bg('leather')}></div><div ${bg('fabric')}></div></div>
  <div class="pad" style="margin-top:24px"><p class="eyebrow">Login</p><h1 class="serif h1" style="margin:6px 0 8px">이메일로<br>시작하기</h1><p class="sub">비밀번호 없이, 메일로 받은 링크로 로그인해요.</p>
  <form id="loginForm" novalidate style="margin-top:22px"><label class="label" for="email">이메일</label>
    <input class="field" id="email" type="email" placeholder="name@studio.com" autocomplete="email" value="${esc(S.email||'')}" />
    <p class="helper" id="emailHelp">회사 이메일을 쓰면 팀 보드를 바로 볼 수 있어요.</p>
    <button class="btn block" style="margin-top:18px" type="submit">인증 링크 보내기 ${I.arrow}</button></form>
  <div class="or">또는</div>
  <button class="btn ghost block" data-act="google">${I.google} Google로 계속하기</button>
  <p class="meta" style="text-align:center;margin-top:22px;font-size:12px">계속하면 <button class="link" style="font-size:12px" data-go="#/terms">이용약관 및 개인정보 처리방침</button>에 동의하게 돼요.</p></div></section>`;

R['login-sent'] = () => `<section class="screen">
  <div class="topbar"><button class="icon-btn" data-back="#/login" aria-label="뒤로">${I.back}</button></div>
  <div class="pad" style="margin-top:8px"><p class="eyebrow">Verify</p><h1 class="serif h1" style="margin:6px 0 8px">인증 코드를<br>입력해 주세요</h1>
  <p class="sub"><b style="color:var(--text)">${esc(S.email||'')}</b>로<br>6자리 코드를 보냈어요.</p>
  <form id="otpForm" novalidate autocomplete="one-time-code"><div class="otp" id="otp">${[0,1,2,3,4,5].map(i => `<input inputmode="numeric" maxlength="1" aria-label="${i+1}번째 숫자" data-i="${i}" />`).join('')}</div>
  <p class="helper" id="otpHelp" style="text-align:center">코드는 <b id="otpTimer">3:00</b> 동안 유효해요.</p>
  <button class="btn block" style="margin-top:22px" type="submit" id="otpBtn" disabled>확인</button></form>
  <div style="display:flex;justify-content:center;gap:6px;margin-top:10px"><button class="text-btn" data-act="resend">코드 다시 받기</button><span class="meta" style="align-self:center">·</span><button class="text-btn" data-go="#/login">이메일 변경</button></div></div></section>`;

/* simulated inbox notification for the verification code */
let otpCode = '', otpExp = 0, otpTick;
function sendOtp() {
  otpCode = String(Math.floor(100000 + Math.random() * 900000)); otpExp = Date.now() + 180000;
  const old = document.querySelector('.mailnote'); if (old) old.remove();
  setTimeout(() => {
    const n = document.createElement('button'); n.className = 'mailnote'; n.type = 'button';
    n.innerHTML = `<span class="mn-ic">${I.mail}</span><span class="mn-tx"><b>샷브리프 <small>지금</small></b><span>[샷브리프] 인증 코드: <strong>${otpCode}</strong></span><small>탭하면 코드가 자동으로 입력돼요</small></span>`;
    n.onclick = () => { fillOtp(otpCode); n.classList.remove('show'); setTimeout(() => n.remove(), 300); };
    $('#phone').appendChild(n); requestAnimationFrame(() => n.classList.add('show'));
    setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 300); }, 9000);
  }, 1300);
}
function fillOtp(code) { const ins = [...document.querySelectorAll('#otp input')]; if (!ins.length) return; ins.forEach((el, i) => el.value = code[i] || ''); ins[5].focus(); ins[5].dispatchEvent(new Event('input', { bubbles: true })); }

let homeFilter = 'all';
const HERO_SLIDES = ['model', 'jacket', 'denimshirt', 'window', 'leather'];
let heroIdx = 0, heroTimer = null;
R.home = () => {
  const b = S.boards.blue;
  const others = Object.entries(S.boards).filter(([k]) => k !== 'blue' && (homeFilter === 'all' || S.boards[k].status === homeFilter));
  const counts = s => Object.values(S.boards).filter(x => s === 'all' || x.status === s).length;
  const opinions = b.cands.reduce((n, id) => n + allComments(id).length, 0);
  return `<section class="screen" style="padding-bottom:120px">
  <div class="hero tall slides">${HERO_SLIDES.map((k, i) => `<div class="slide ${i === heroIdx ? 'on' : ''}" ${bg(k)}></div>`).join('')}
    <div class="slide-dots" aria-hidden="true">${HERO_SLIDES.map((_, i) => `<i class="${i === heroIdx ? 'on' : ''}"></i>`).join('')}</div>
    <div class="topbar overlay" style="padding:0 8px 0 20px"><b style="letter-spacing:.3em;font-size:13px">SHOTBRIEF</b><div style="display:flex">
      <button class="icon-btn" data-go="#/search" aria-label="검색">${I.search}</button>
      <button class="icon-btn" data-go="#/notifications" aria-label="알림">${I.bell}${S.notifs?'<i class="dot"></i>':''}</button>
      <button class="icon-btn" data-go="#/new" aria-label="새 보드">${I.plus}</button></div></div>
    <div class="inner"><div class="row">${statusTag(b.status)}${ddayTag(b)}</div>
      <h1 class="serif">${esc(b.title)}</h1><p class="meta">${esc(b.date)}</p><p class="meta hstats">후보 ${b.cands.length}장 · 팀 의견 ${opinions}개 · 최종 ${b.sel.length}/${MAX}</p>
      <div class="hero-actions"><button class="btn" data-go="#/board/blue">보드 열기 ${I.arrow}</button></div></div></div>
  ${S.tourHidden ? '' : `<div class="tour-card" data-go="#/features"><img src="img/bri.webp" alt="" /><div><b>처음이라면, 기능 둘러보기</b><small>6가지 핵심 기능을 1분 만에 살펴봐요</small></div><button class="icon-btn" data-act="hideTour" aria-label="닫기">${I.close}</button></div>`}
  <div class="section"><div class="section-head"><div><p class="eyebrow">All boards</p><h2 class="serif h2" style="margin-top:4px">다른 보드</h2></div><button class="text-btn" style="padding:0" data-go="#/categories">카테고리 ›</button></div>
    <div class="chips" style="margin-bottom:14px">${[['all','전체'],['progress','진행'],['review','검토'],['done','발행'],['draft','초안']].map(([k,l]) => `<button class="chip ${homeFilter===k?'on':''}" data-act="homeFilter" data-f="${k}">${l} ${counts(k)}</button>`).join('')}</div>
    ${others.length ? `<div class="carousel">${others.map(([k,x]) => `<button class="bcard" ${bg(x.hero)} data-go="#/board/${k}">${statusTag(x.status)}<span class="txt">${esc(x.title)}<small>후보 ${x.cands.length}장 · 최종 ${x.sel.length}</small></span></button>`).join('')}</div>`
      : `<div class="empty" style="padding:26px"><p style="margin:0">위의 ‘${esc(b.title)}’ 말고 해당하는 보드가 없어요.</p></div>`}</div>
  <div class="section"><div class="section-head"><div><p class="eyebrow">Today</p><h2 class="serif h2" style="margin-top:4px">오늘 할 일</h2></div></div>
    <button class="todo" data-go="#/candidate/leather"><span class="n">${allComments('leather').length}</span><span><b>팀 의견에 답해 주세요</b><small>카라멜 가죽 가방 · 포토그래퍼</small></span></button>
    ${(() => { const L = soonLink(); if (!L) return ''; const [k, x] = L; return `<button class="todo" data-act="reviewLink" data-b="${k}"><span class="n">${x.days}일</span><span><b>${x.days <= 3 ? '검토 링크가 곧 만료돼요' : `검토 링크가 ${x.days}일 남았어요`}</b><small>${esc(x.title)} · 연장하거나 새로 만들 수 있어요</small></span></button>`; })()}
    <button class="todo" data-go="#/board/blue"><span class="n">${MAX - b.sel.length}</span><span><b>최종 후보를 ${MAX - b.sel.length}장 더 골라 주세요</b><small>블루 룩 촬영 · ${b.sel.length} / ${MAX}장 선택</small></span></button>
    <button class="todo bri-todo" data-act="ai" data-b="blue"><img src="img/bri.webp" alt="" /><span><b>브리에게 물어보세요</b><small>AI 촬영 도우미 · 후보 추천 · 의견 요약</small></span>${I.chev}</button></div>
  </section>${tabbar('home')}`;
};

let boardTab = 'all', boardView = 'grid', boardSort = 'recent';
R.board = (bid) => {
  const b = S.boards[bid]; if (!b) return R.notfound();
  let ids = b.cands.slice();
  if (boardTab === 'sel') ids = ids.filter(i => b.sel.includes(i));
  if (boardTab === 'fav') ids = ids.filter(i => S.favs.includes(i));
  if (boardTab === 'cm') ids = ids.filter(i => allComments(i).length);
  if (boardSort === 'comments') ids.sort((a, c) => allComments(c).length - allComments(a).length);
  if (boardSort === 'name') ids.sort((a, c) => C[a].title.localeCompare(C[c].title, 'ko'));
  const n = { all:b.cands.length, sel:b.sel.length, fav:b.cands.filter(i => S.favs.includes(i)).length, cm:b.cands.filter(i => allComments(i).length).length };
  const opinions = b.cands.reduce((s, id) => s + allComments(id).length, 0);
  const card = id => `<div class="card ${b.sel.includes(id)?'sel':''}" data-go="#/candidate/${id}?b=${bid}"><div class="ph" ${bg(C[id].img)}></div>${bmBtn(id)}<p class="t">${esc(C[id].title)}</p><div class="row">${finalPill(bid, id)}<span class="cm">${I.comment}${allComments(id).length}</span></div></div>`;
  const row = id => `<div class="listrow" data-go="#/candidate/${id}?b=${bid}"><div class="ph" ${bg(C[id].img)}></div><div class="t">${esc(C[id].title)}<small>의견 ${allComments(id).length}</small></div>${finalPill(bid, id)}</div>`;
  const emptyMsg = { all:['아직 후보가 없어요','Pinterest 핀 링크를 붙여 넣으면<br>사진과 정보를 자동으로 가져와요.', `<button class="btn" data-go="#/add/${bid}">+ 핀 링크 추가</button>`], sel:['아직 고른 최종 후보가 없어요','카드의 ‘+ 최종 후보’를 눌러<br>브리프에 넣을 사진을 골라 주세요.', ''], fav:['즐겨찾기한 후보가 없어요','북마크를 누르면 다시 볼 사진을<br>모아 둘 수 있어요.', ''], cm:['의견이 달린 후보가 없어요','검토 링크를 팀에 공유하면<br>로그인 없이 의견을 남길 수 있어요.', `<button class="btn" data-act="reviewLink" data-b="${bid}">검토 링크 만들기</button>`] }[boardTab];
  return `<section class="screen" style="padding-bottom:210px">
  <div class="hero" ${bg(b.hero)}>
    <div class="topbar overlay" style="padding:0 4px"><button class="back-link" data-back="#/home">${I.back}보드 목록</button><div style="display:flex">
      <button class="icon-btn" data-go="#/add/${bid}" aria-label="후보 추가">${I.plus}</button><button class="icon-btn" data-go="#/search" aria-label="검색">${I.search}</button><button class="icon-btn" data-act="boardMore" data-b="${bid}" aria-label="더보기">${I.more}</button></div></div>
    <div class="inner"><div class="row">${statusTag(b.status)}${ddayTag(b)}</div><h1 class="serif">${esc(b.title)}</h1><p class="meta">${esc(b.date)}</p><p class="meta hstats">후보 ${b.cands.length}장 · 의견 ${opinions}개${b.days ? ` · 검토 링크 ${b.days}일 남음` : b.published ? ' · 공유본 발행됨' : ''}</p></div></div>
  <div class="tabs" role="tablist">${[['all','전체'],['sel','최종 후보'],['fav','즐겨찾기'],['cm','의견 있음']].map(([k,l]) => `<button role="tab" class="${boardTab===k?'on':''}" data-act="boardTab" data-t="${k}">${l} ${n[k]}</button>`).join('')}</div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 8px 10px 14px">
    <button class="text-btn" style="display:flex;gap:6px;align-items:center;padding:12px 6px" data-act="boardSort">${I.sort}${{recent:'최근 추가순',comments:'의견 많은 순',name:'이름순'}[boardSort]}</button>
    <div style="display:flex"><button class="icon-btn" data-act="view" data-v="grid" aria-label="그리드 보기" style="${boardView==='grid'?'background:var(--surface2)':''}">${I.grid}</button><button class="icon-btn" data-act="view" data-v="list" aria-label="목록 보기" style="${boardView==='list'?'background:var(--surface2)':''}">${I.list}</button></div></div>
  ${ids.length ? (boardView === 'grid' ? `<div class="grid">${ids.map(card).join('')}</div>` : ids.map(row).join('')) : empty(I.plus, emptyMsg[0], emptyMsg[1], emptyMsg[2])}
  </section>
  ${b.cands.length ? `<button class="ai-bubble" data-act="ai" data-b="${bid}" aria-label="AI 도우미 브리에게 묻기"><img src="img/bri.webp" alt="" /><span>브리에게 묻기</span></button>` : ''}
  <div class="bar"><div class="count" style="flex:1"><small>최종 후보</small><b id="selCount">${b.sel.length} / ${MAX}장</b></div>
    ${b.published ? `<button class="btn" data-go="#/share/${bid}">공유본 보기 ${I.arrow}</button>` : `<button class="btn" data-act="toEdit" data-b="${bid}" ${b.sel.length ? '' : 'disabled'}>최종안 만들기 ${I.arrow}</button>`}</div>`;
};

let galIdx = 0, galFor = '';
R.candidate = (id, q) => {
  const c = C[id]; if (!c) return R.notfound();
  const bid = q.b && S.boards[q.b] && S.boards[q.b].cands.includes(id) ? q.b : boardOf(id); if (!bid) return R.notfound(); const b = S.boards[bid];
  if (galFor !== id) { galIdx = 0; galFor = id; }
  const gal = c.gallery || [c.img];
  const pos = b.cands.indexOf(id); const nextId = b.cands[(pos + 1) % b.cands.length];
  const on = b.sel.includes(id); const fav = S.favs.includes(id);
  const cm = allComments(id); const mine = S.my[id] || [];
  return `<section class="screen" style="padding-bottom:110px">
  <div class="gallery" ${bg(gal[galIdx])}>
    <div class="topbar overlay" style="padding:0 6px"><button class="icon-btn glass" data-back="#/board/${bid}" aria-label="뒤로">${I.back}</button><span class="title" style="font-size:14px">후보 ${pos+1} / ${b.cands.length}</span><button class="icon-btn glass" data-act="candShare" data-id="${id}" data-b="${bid}" aria-label="공유">${I.share}</button></div>
    <button class="zoom" data-act="zoom" data-id="${id}">${I.zoom}확대</button><span class="counter">${galIdx+1} / ${gal.length}</span></div>
  <div class="thumbs">${gal.map((g, i) => `<button class="${i===galIdx?'on':''}" ${bg(g)} data-act="gal" data-i="${i}" aria-label="사진 ${i+1}"></button>`).join('')}<span class="meta" style="margin-left:6px">${gal.length > 1 ? '전체 컷' : '대표 컷'}</span></div>
  <div class="pad" style="margin-top:20px"><div style="display:flex;justify-content:space-between;gap:12px"><div><p class="eyebrow">Candidate ${String(pos+1).padStart(2,'0')}</p><h1 class="serif" style="font-size:28px;margin:4px 0 4px">${esc(c.title)}</h1>
    <a class="link" href="${c.pin || 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(c.title)}" target="_blank" rel="noopener">원본 핀 보기 ${I.ext}</a></div>
    <button class="heart ${fav?'on':''}" data-act="favDetail" data-id="${id}" aria-label="즐겨찾기" aria-pressed="${fav}">${fav?I.heartF:I.heart}</button></div>
    <button class="select-btn ${on?'on':''}" style="margin-top:16px" data-act="pickDetail" data-id="${id}" data-b="${bid}">${on ? I.check + ' 최종 후보 선택됨' : '＋ 최종 후보로 선택'} <small>${b.sel.length} / ${MAX}</small></button>
    <div style="margin-top:22px" class="seg" role="tablist">${['색감','질감','조명'].map((t, i) => `<button class="${i===anaTab?'on':''}" data-act="ana" data-i="${i}">${t}</button>`).join('')}</div>
    <div class="panel">${anaTab === 0 ? (() => { const P = PAL[gal[galIdx]]; if (!P) return `<p class="meta">사진에서 대표 색을 추출하고 있어요…</p><div class="palette" style="margin-top:10px">${[0,1,2,3,4].map(() => '<div class="skel" style="height:44px"></div>').join('')}</div>`; return `<p class="meta" style="margin-bottom:10px">사진에서 추출한 대표 색 5가지 · 탭하면 색상 코드를 복사해요</p><div class="palette">${P.map(([h, p]) => `<button class="sw" data-act="copyHex" data-h="${h}" style="background:${h}" aria-label="${h} 복사"></button>`).join('')}</div><div class="palette" style="margin-top:2px">${P.map(([h, p]) => `<span>${h.slice(1)}<b>${p}%</b></span>`).join('')}</div><div class="pal-bar">${P.map(([h, p]) => `<i style="background:${h};flex:${p}"></i>`).join('')}</div><p class="meta" style="margin-top:10px">${esc(galIdx && C[gal[galIdx]] ? C[gal[galIdx]].tone : c.tone)}</p>`; })() : (c.pinPhoto ? (S.extra[id] && S.extra[id].aiTried && !analyzing[id] ? `<p style="font-size:15px;font-weight:500">사진을 분석하지 못했어요.</p><button class="btn ghost block" style="height:44px;margin-top:12px" data-act="reanalyze" data-id="${id}">✦ 다시 분석하기</button>` : `<div class="bri-row" style="align-items:center"><img src="img/bri-talk.webp" alt="" style="margin:0" /><p style="font-size:14px;font-weight:500">브리가 사진의 ${anaTab === 1 ? '질감' : '조명'}을 분석하고 있어요…</p></div><div class="skel" style="height:12px;margin-top:12px;width:80%"></div><div class="skel" style="height:10px;margin-top:8px;width:55%"></div>`) : `<p style="font-size:15px;font-weight:500">${esc(anaTab === 1 ? c.texture : c.light)}</p><p class="meta" style="margin-top:6px">${anaTab === 1 ? '촬영 팁 · ' + esc(c.tTip || '') : '추천 장비 · ' + esc(c.gear || '')}</p>${c.aiDone ? '<p class="meta" style="margin-top:8px;font-size:12px">✦ 브리가 사진을 보고 자동 분석했어요</p>' : ''}`)}</div>
    <h2 style="font-size:20px;font-weight:700;letter-spacing:-0.01em;margin-top:30px">팀 의견 ${cm.length}</h2>
    <div id="comments">${cm.length ? C[id].comments.map(x => `<div class="comment"><span class="av">${x[0]}</span><div><b>${x[1]}</b><small>· ${x[2]}</small><p>${esc(x[3])}</p></div></div>`).join('') + mine.map(x => `<div class="comment me"><span class="av">나</span><div><b>김민지 (나)</b><small>· ${x.t}</small><p>${esc(x.x)}</p></div></div>`).join('') : `<p class="meta" style="padding:12px 0">아직 의견이 없어요. 첫 의견을 남겨 보세요.</p>`}</div></div>
  <button class="next" data-go="#/candidate/${nextId}?b=${bid}"><span class="ph" ${bg(C[nextId].img)}></span><span style="flex:1"><small>NEXT · ${(pos+1) % b.cands.length + 1} / ${b.cands.length}</small><b>${esc(C[nextId].title)}</b></span>${I.chev}</button>
  </section>
  <form class="cbar" id="cform"><input id="cin" placeholder="의견을 남겨 주세요" maxlength="140" aria-label="의견" /><button class="send" id="csend" type="submit" disabled aria-label="의견 보내기">${I.arrowUp}</button></form>`;
};
let anaTab = 0;

R.add = (bid) => `<section class="screen">
  <div class="topbar"><button class="icon-btn" data-act="addClose" data-b="${bid}" aria-label="닫기">${I.close}</button><span class="title">후보 추가</span><span style="width:44px"></span></div>
  <div class="pad" style="padding-bottom:120px"><h1 class="serif" style="font-size:24px;margin:8px 0 8px">핀 링크를 붙여 넣어 주세요</h1><p class="sub">한 줄에 링크 하나씩, 최대 10개까지 한 번에 추가할 수 있어요.</p>
  <div style="display:flex;justify-content:space-between;margin:24px 0 8px"><label class="label" for="pins" style="margin:0">핀 링크</label><span class="meta" id="lineCount">0줄 / 10</span></div>
  <textarea class="field" id="pins" placeholder="https://pin.it/..."></textarea>
  <button class="text-btn" style="padding:10px 0" data-act="sample">예시 링크 넣기</button>
  <div id="addResult"></div></div></section>
  <div class="bar" style="padding-top:14px"><button class="btn block" id="addBtn" disabled>후보 추가하기</button></div>`;

R.edit = (bid) => {
  const b = S.boards[bid]; if (!b) return R.notfound();
  if (!b.sel.length) return `<section class="screen"><div class="topbar"><button class="back-link" data-back="#/board/${bid}">${I.back}작업 보드</button></div><div class="pad"><p class="eyebrow">Final edit</p><h1 class="serif h1" style="margin:4px 0 18px">최종안 편집</h1></div>${empty(I.check, '아직 고른 최종 후보가 없어요', '작업 보드에서 ‘+ 최종 후보’를 눌러<br>브리프에 넣을 사진을 골라 주세요.', `<button class="btn" data-go="#/board/${bid}">작업 보드로 가기</button>`)}</section>`;
  return `<section class="screen" style="padding-bottom:130px">
  <div class="topbar"><button class="back-link" data-back="#/board/${bid}">${I.back}작업 보드</button></div>
  <div class="pad"><p class="eyebrow">Final edit</p><h1 class="serif h1" style="margin:4px 0 6px">최종안 편집</h1><p class="sub" style="margin-bottom:22px">최종 후보 ${b.sel.length} / ${MAX}장 · 이 순서대로 브리프에 들어가요</p></div>
  ${b.sel.map((id, i) => `<div class="fcard" id="fc-${id}"><div class="top"><div class="ph" ${bg(C[id].img)}></div><div class="info"><p class="no">${String(i+1).padStart(2,'0')}</p><p class="ttl">${esc(C[id].title)}</p><p class="meta">${esc(C[id].pinPhoto ? '핀에서 가져온 사진' : C[id].light.split('·')[0])}</p></div>
    <button class="round" data-act="move" data-b="${bid}" data-i="${i}" data-d="-1" ${i===0?'disabled':''} aria-label="위로">${I.up}</button><button class="round" data-act="move" data-b="${bid}" data-i="${i}" data-d="1" ${i===b.sel.length-1?'disabled':''} aria-label="아래로">${I.down}</button></div>
    <label class="label" style="margin:14px 0 0;color:var(--sub)" for="n-${id}">촬영 참고 요소</label><input class="field note" id="n-${id}" data-id="${id}" value="${esc(S.notes[id]||'')}" placeholder="예: 가죽 광택이 살도록 사선 조명" /><p class="helper err" id="e-${id}" hidden>촬영 참고 요소를 입력해 주세요.</p></div>`).join('')}
  <button class="dashed" data-go="#/board/${bid}">${I.plus} 작업 보드에서 최종 후보 더 고르기</button></section>
  <div class="bar"><button class="btn ghost" style="flex:none;width:136px" data-act="preview" data-b="${bid}">${I.eye}미리보기</button><button class="btn" style="flex:1" data-act="publish" data-b="${bid}">${I.send}발행하기</button></div>`;
};

R.share = (bid, q) => {
  const b = S.boards[bid]; if (!b) return R.notfound();
  const preview = q.preview === '1', team = q.team === '1';
  return `<section class="screen" style="padding-bottom:130px">
  <div class="hero share-hero" ${bg(b.hero)}>
    <div class="topbar overlay" style="padding:0 6px">${team ? '<span></span>' : `<button class="icon-btn" data-back="${preview ? '#/edit/'+bid : '#/board/'+bid}" aria-label="뒤로">${I.back}</button>`}${team || preview ? '<span></span>' : `<button class="icon-btn" data-act="shareSheet" data-b="${bid}" aria-label="공유">${I.send}</button>`}</div>
    <div class="inner"><p class="eyebrow" style="color:${S.theme==='dark'?'#D7FF3A':'#F4E6D9'}">${preview ? 'Preview · 발행 전 미리보기' : team ? 'Shot brief · 촬영팀 공유본' : 'Shot brief · ver ' + (b.ver||1)}</p><h1 class="serif" style="font-size:40px;margin:6px 0 12px">${esc(b.title)}</h1>
      <div style="display:flex;gap:8px"><span class="chip-glass">${esc(b.date.split('·')[0])}</span><span class="chip-glass">이미지 ${b.sel.length}장</span></div></div></div>
  <div style="height:24px"></div>
  ${b.sel.map((id, i) => `<div class="shot"><div class="ph" ${bg(C[id].img)}><span class="no">${String(i+1).padStart(2,'0')}</span></div><h3>${esc(C[id].title)}</h3><p class="note">${esc(S.notes[id]||'참고 요소 없음')}</p><a class="link" href="${C[id].pin || 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(C[id].title)}" target="_blank" rel="noopener" style="margin-top:4px">원본 핀 열기 ${I.ext}</a></div>`).join('')}
  </section>
  <div class="bar">${preview ? `<button class="btn ghost" style="flex:none;width:130px" data-go="#/edit/${bid}">수정하기</button><button class="btn" style="flex:1" data-act="publish" data-b="${bid}">${I.send}발행하기</button>`
    : team ? `<button class="btn block" data-go="#/welcome">샷브리프로 브리프 만들기</button>`
    : `<button class="btn ghost" style="flex:none;width:150px" data-act="copyLink" data-b="${bid}">${I.copy}링크 복사</button><button class="btn" style="flex:1" data-go="#/board/${bid}">작업 보드로 ${I.arrow}</button>`}</div>`;
};

/* Self-contained brief link: the whole brief travels inside the URL, so it opens on any device without a server. */
const b64e = str => btoa(String.fromCharCode(...new TextEncoder().encode(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = str => new TextDecoder().decode(Uint8Array.from(atob(str.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
function briefHash(bid) {
  const b = S.boards[bid];
  const data = { t: b.title, d: b.date.split('·')[0].trim(), v: b.ver || 1, h: b.hero, i: b.sel.map(id => [C[id].title, C[id].img, S.notes[id] || '', C[id].pin || '']) };
  return '#/brief/' + b64e(JSON.stringify(data));
}
R.brief = (code) => {
  let D; try { D = JSON.parse(b64d(code || '')); } catch (e) { D = null; }
  if (!D || !Array.isArray(D.i)) return `<section class="screen">${empty(I.link, '브리프를 열 수 없어요', '링크가 잘렸거나 잘못된 주소예요.<br>공유한 사람에게 링크를 다시 받아 주세요.', `<button class="btn" data-go="#/welcome">샷브리프 둘러보기</button>`)}</section>`;
  return `<section class="screen" style="padding-bottom:130px">
  <div class="hero share-hero" ${bg(D.h || 'model')}>
    <div class="inner"><p class="eyebrow" style="color:${S.theme==='dark'?'#D7FF3A':'#F4E6D9'}">Shot brief · 촬영팀 공유본 · ver ${D.v}</p><h1 class="serif" style="font-size:40px;margin:6px 0 12px">${esc(D.t)}</h1>
      <div style="display:flex;gap:8px"><span class="chip-glass">${esc(D.d)}</span><span class="chip-glass">이미지 ${D.i.length}장</span></div></div></div>
  <div style="height:24px"></div>
  ${D.i.map(([t, img, note, pin], n) => `<div class="shot"><div class="ph" ${bg(img)}><span class="no">${String(n+1).padStart(2,'0')}</span></div><h3>${esc(t)}</h3><p class="note">${esc(note || '참고 요소 없음')}</p>${pin ? `<a class="link" href="${esc(pin)}" target="_blank" rel="noopener" style="margin-top:4px">원본 핀 열기 ${I.ext}</a>` : ''}</div>`).join('')}
  </section>
  <div class="bar"><button class="btn block" data-go="${S.loggedIn ? '#/home' : '#/welcome'}">${S.loggedIn ? '내 보드로 돌아가기' : '샷브리프로 브리프 만들기'}</button></div>`;
};

let favFilter = 'all';
R.favorites = () => {
  const favs = S.favs.filter(id => C[id] && boardOf(id));
  const ids = favs.filter(id => favFilter === 'all' || S.boards[favFilter].cands.includes(id));
  return `<section class="screen" style="padding-bottom:110px">
  <div class="pad" style="padding-top:64px"><p class="eyebrow">Favorites</p><h1 class="serif h1" style="margin:4px 0 6px">즐겨찾기</h1><p class="sub" style="margin-bottom:18px">다시 볼 사진 ${favs.length}장 · 공유본에는 최종 후보만 들어가요</p></div>
  ${favs.length ? `<div class="chips" style="margin-bottom:18px"><button class="chip ${favFilter==='all'?'on':''}" data-act="favFilter" data-f="all">전체 ${favs.length}</button>${Object.entries(S.boards).map(([k,x]) => { const n = favs.filter(i => x.cands.includes(i)).length; return n ? `<button class="chip ${favFilter===k?'on':''}" data-act="favFilter" data-f="${k}">${esc(x.title)} ${n}</button>` : ''; }).join('')}</div>
    <div class="grid">${ids.map(id => `<div class="card" data-go="#/candidate/${id}"><div class="ph" ${bg(C[id].img)}></div>${bmBtn(id)}<p class="t">${esc(C[id].title)}</p></div>`).join('')}</div>`
  : empty(I.bookmark, '즐겨찾기가 비어 있어요', '작업 보드에서 북마크를 누르면<br>다시 볼 사진을 여기에 모아 둘 수 있어요.', `<button class="btn" data-go="#/board/blue">작업 보드로 가기</button>`)}
  </section>${tabbar('fav')}`;
};

R.account = () => {
  const totalSel = Object.values(S.boards).reduce((n, b) => n + b.sel.length, 0);
  return `<section class="screen" style="padding-bottom:110px">
  <div class="pad" style="padding-top:64px"><p class="eyebrow">My account</p>
    <div style="display:flex;align-items:center;gap:14px;margin-top:14px"><div style="width:64px;height:64px;border-radius:32px;background:url('${IMG('model')}') center 15%/cover"></div><div><h1 class="serif" style="font-size:24px">${esc(S.name || (!S.email || S.email === 'minji@studio.com' ? '김민지' : S.email.split('@')[0]))}</h1><p class="meta">${esc(S.role || '포토 디렉터')}</p><p class="meta" style="font-size:12px">${esc(S.email || 'minji@studio.com')}</p></div><button class="pill" style="margin-left:auto;flex:none" data-act="profile">편집</button></div></div>
  <div class="stats"><div><b>${Object.keys(S.boards).length}</b><small>촬영 보드</small></div><div><b>${totalSel}</b><small>최종 후보</small></div><div><b>${Object.values(S.boards).filter(b => b.published).length}</b><small>공유한 브리프</small></div></div>
  <div class="menu">
    <div>${S.theme==='dark'?I.moon:I.sun}<span class="grow">화면 테마</span><span class="seg"><button class="${S.theme==='light'?'on':''}" data-act="setTheme" data-t="light">라이트</button><button class="${S.theme==='dark'?'on':''}" data-act="setTheme" data-t="dark">다크</button></span></div>
    <button data-go="#/settings/notify">${I.bell}<span class="grow">알림 설정</span>${I.chev}</button>
    <button data-act="team">${I.team}<span class="grow">팀 관리</span><span class="val">3명</span>${I.chev}</button>
    <button data-act="links">${I.link}<span class="grow">공유 링크 관리</span><span class="val">${Object.values(S.boards).filter(b => b.published).length}개</span>${I.chev}</button>
    <button data-go="#/features">${I.spark.replace('width="16" height="16"', '')}<span class="grow">기능 둘러보기</span>${I.chev}</button>
    <button data-go="#/help">${I.help}<span class="grow">도움말</span>${I.chev}</button>
    <button data-go="#/terms">${I.copy}<span class="grow">이용약관 · 개인정보 처리방침</span>${I.chev}</button></div>
  <button class="text-btn" style="width:100%;color:var(--danger);margin-top:14px" data-act="logout">로그아웃</button>
  <p class="meta" style="text-align:center;font-size:12px;opacity:.7">ShotBrief 1.0.0 · <button class="link" style="font-size:12px;min-height:36px" data-act="reset">데모 데이터 초기화</button></p>
  </section>${tabbar('account')}`;
};

R.search = () => `<section class="screen">
  <div class="topbar" style="gap:6px;padding-right:20px"><button class="icon-btn" data-back="#/home" aria-label="뒤로">${I.back}</button><input class="field" id="q" placeholder="촬영 보드, 후보 이름 검색" style="height:44px;border-radius:22px" autocomplete="off" /></div>
  <div id="results" style="padding-top:12px"></div></section>`;
const searchResults = q => {
  q = q.trim();
  const bs = Object.entries(S.boards).filter(([, b]) => !q || b.title.includes(q));
  const cs = Object.keys(C).filter(id => boardOf(id) && (!q || C[id].title.includes(q) || C[id].tags.some(t => t.includes(q))));
  if (!bs.length && !cs.length) return empty(I.search, `‘${esc(q)}’ 검색 결과가 없어요`, '다른 단어로 검색하거나<br>카테고리에서 찾아보세요.', `<button class="btn" data-go="#/categories">카테고리 보기</button>`);
  return `${bs.length ? `<p class="label pad">${q ? '촬영 보드' : '모든 보드'}</p>${bs.map(([k, b]) => `<div class="listrow" data-go="#/board/${k}"><div class="ph" ${bg(b.hero)}></div><div class="t">${esc(b.title)}<small>${STATUS[b.status][0]} · 후보 ${b.cands.length}장</small></div>${I.chev}</div>`).join('')}` : ''}
    ${cs.length ? `<p class="label pad" style="margin-top:16px">${q ? '후보' : '최근 본 후보'}</p>${cs.slice(0, q ? 20 : 4).map(id => `<div class="listrow" data-go="#/candidate/${id}"><div class="ph" ${bg(C[id].img)}></div><div class="t">${esc(C[id].title)}<small>${esc(S.boards[boardOf(id)].title)} · 의견 ${allComments(id).length}</small></div>${I.chev}</div>`).join('')}` : ''}`;
};

R.notifications = () => `<section class="screen">
  <div class="topbar" style="justify-content:space-between"><button class="icon-btn" data-back="#/home" aria-label="뒤로">${I.back}</button>${S.notifs ? '<button class="text-btn" data-act="clearNotifs">모두 읽음</button>' : ''}</div>
  <div class="pad"><h1 class="serif h1" style="margin-bottom:18px">알림</h1></div>
  ${S.notifs ? `<p class="label pad">오늘</p>
    <div class="listrow" data-go="#/candidate/fabric?b=blue"><span class="av">포</span><div class="t">포토그래퍼가 의견을 남겼어요<small>블루 원단 질감 · 10분 전</small></div>${I.chev}</div>
    ${(() => { const L = soonLink(); return L ? `<div class="listrow" data-act="reviewLink" data-b="${L[0]}"><span class="av">⏱</span><div class="t">검토 링크가 ${L[1].days}일 후 만료돼요<small>${esc(L[1].title)} · 1시간 전</small></div>${I.chev}</div>` : ''; })()}
    <p class="label pad" style="margin-top:16px">이전</p>
    <div class="listrow" data-go="#/share/winter"><span class="av">✓</span><div class="t">버전 2를 발행했어요<small>윈터 데님 룩북 · 12월 8일</small></div>${I.chev}</div>`
  : empty(I.bell, '새 알림이 없어요', '팀 의견이나 검토 링크 소식이 오면<br>여기에서 알려 드릴게요.', `<button class="btn ghost" data-go="#/settings/notify">알림 설정</button>`)}</section>`;

R['settings/notify'] = () => `<section class="screen"><div class="topbar"><button class="icon-btn" data-back="#/account" aria-label="뒤로">${I.back}</button></div>
  <div class="pad"><h1 class="serif h1">알림 설정</h1></div>
  <div class="menu">${[['comment','팀 의견','후보에 새 의견이 달리면'],['review','검토 링크 만료','만료 하루 전에'],['publish','브리프 발행','팀원이 공유본을 발행하면']].map(([k,t,d]) => `<button data-act="notifPref" data-k="${k}" role="switch" aria-checked="${S.notifPrefs[k]}"><span class="grow">${t}<small style="display:block;color:var(--sub);font-size:12px;font-weight:400">${d}</small></span><span class="switch ${S.notifPrefs[k]?'on':''}"></span></button>`).join('')}</div></section>`;

const FEATURES = [
  { k: '01', t: '핀 링크로 레퍼런스 모으기', d: 'Pinterest 핀 링크를 붙여 넣으면 사진·제목을 자동으로 가져와요. 잘못된 링크는 바로 알려 줘요.', img: 'leather', go: '#/add/blue', cta: '핀 추가해 보기' },
  { k: '02', t: '사진 자동 분석 · 색감 질감 조명', d: '대표 색 5가지와 비율을 뽑고, AI 브리가 사진을 보고 질감·조명·촬영 장비를 정리해요.', img: 'fabric', go: '#/candidate/fabric?b=blue', cta: '분석 화면 보기' },
  { k: '03', t: '팀과 함께 최종 후보 고르기', d: '‘+ 최종 후보’로 최대 10장까지 골라요. 남은 수가 실시간으로 보이고, 팀원은 사진마다 의견을 남겨요.', img: 'jacket', go: '#/board/blue', cta: '보드에서 골라 보기' },
  { k: '04', t: 'AI 촬영 도우미 브리', d: '보드의 사진과 팀 의견을 읽고 후보 추천, 의견 요약, 촬영 참고 요소 작성을 해 줘요. 버튼 한 번으로 바로 적용돼요.', img: 'bri', go: '#/board/blue', cta: '브리와 대화하기', bri: true },
  { k: '05', t: '한 장의 브리프로 발행', d: '최종 후보 순서를 정하고 사진마다 촬영 참고 요소를 적어요. 빠진 항목이 있으면 발행 전에 알려 줘요.', img: 'flatlay', go: '#/edit/blue', cta: '최종안 편집 보기' },
  { k: '06', t: '로그인 없이 보는 공유 링크', d: '링크 하나로 촬영팀 누구나 브리프를 열 수 있어요. 링크 안에 브리프가 담겨 어느 기기에서나 열려요.', img: 'window', go: '#/share/winter', cta: '공유 브리프 보기' },
];
R.features = () => `<section class="screen" style="padding-bottom:40px">
  <div class="topbar"><button class="icon-btn" data-back="#/home" aria-label="뒤로">${I.back}</button><span class="title">기능 둘러보기</span><span style="width:44px"></span></div>
  <div class="pad"><p class="eyebrow">How it works</p><h1 class="serif h1" style="margin:6px 0 8px">샷브리프로<br>할 수 있는 일</h1><p class="sub" style="margin-bottom:22px">레퍼런스 수집부터 촬영팀 공유까지, 한 흐름으로 이어져요.</p></div>
  ${FEATURES.map(f => `<div class="feat"><div class="feat-ph ${f.img === 'bri' ? 'bri' : ''}" ${f.img === 'bri' ? '' : bg(f.img)}>${f.img === 'bri' ? '<img src="img/bri-talk.webp" alt="" />' : ''}<span class="no">${f.k}</span></div>
    <div class="feat-tx"><h3>${f.t}</h3><p>${f.d}</p><button class="link" data-act="featGo" data-go2="${f.go}" ${f.bri ? 'data-bri="1"' : ''}>${f.cta} ${I.chev}</button></div></div>`).join('')}
  <div class="pad" style="margin-top:8px"><button class="btn block" data-go="#/home">시작하기</button></div></section>`;

R.help = () => `<section class="screen"><div class="topbar"><button class="icon-btn" data-back="#/account" aria-label="뒤로">${I.back}</button></div>
  <div class="pad"><h1 class="serif h1" style="margin-bottom:18px">도움말</h1>
  ${[['최종 후보와 즐겨찾기는 어떻게 다른가요?','즐겨찾기는 다시 볼 사진을 모아 두는 기능이에요. 공유본에는 최종 후보로 선택한 사진만 들어가요.'],['최종 후보는 몇 장까지 고를 수 있나요?','한 보드에서 최대 10장까지 고를 수 있어요. 순서는 최종안 편집에서 바꿀 수 있어요.'],['팀원도 로그인해야 하나요?','검토 링크를 받은 팀원은 로그인 없이 후보를 보고 의견을 남길 수 있어요.'],['발행하면 수정할 수 없나요?','발행 후에도 작업 보드에서 수정하고 다시 발행하면 새 버전이 만들어져요.']].map(([q,a]) => `<details class="panel" style="margin-bottom:10px"><summary style="font-weight:700;cursor:pointer">${q}</summary><p class="sub" style="margin-top:10px">${a}</p></details>`).join('')}</div></section>`;

R.terms = () => `<section class="screen"><div class="topbar"><button class="icon-btn" data-back="#/account" aria-label="뒤로">${I.back}</button></div>
  <div class="pad"><h1 class="serif h1" style="margin-bottom:18px">이용약관 · 개인정보</h1><div class="panel"><p class="sub">샷브리프는 촬영 레퍼런스를 정리하기 위한 서비스예요. 업로드한 핀 링크와 의견은 같은 보드의 팀원에게만 보여요. 이메일은 로그인 링크를 보내는 데만 사용해요.</p><p class="meta" style="margin-top:12px">이 화면은 UI/UX 기말평가용 데모예요.</p></div></div></section>`;

R.categories = () => `<section class="screen"><div class="topbar"><button class="icon-btn" data-back="#/home" aria-label="뒤로">${I.back}</button></div>
  <div class="pad"><p class="eyebrow">Category</p><h1 class="serif h1" style="margin:4px 0 6px">카테고리</h1><p class="sub" style="margin-bottom:22px">촬영 요소별로 레퍼런스를 모아 볼 수 있어요.</p></div>
  <div class="cats">${CATS.map(k => `<button class="cat" data-go="#/category/${encodeURIComponent(k)}"><div class="ph" ${bg(CAT_IMG[k])}></div>${k}</button>`).join('')}</div></section>`;
R.category = (k) => { k = decodeURIComponent(k); const ids = Object.keys(C).filter(id => C[id].tags.includes(k) && boardOf(id));
  return `<section class="screen"><div class="topbar"><button class="icon-btn" data-back="#/categories" aria-label="뒤로">${I.back}</button></div>
  <div class="pad"><p class="eyebrow">Category</p><h1 class="serif h1" style="margin:4px 0 6px">${esc(k)}</h1><p class="sub" style="margin-bottom:18px">‘${esc(k)}’ 참고 사진 ${ids.length}장</p></div>
  <div class="chips" style="margin-bottom:18px">${CATS.map(c => `<button class="chip ${c===k?'on':''}" data-go="#/category/${encodeURIComponent(c)}">${c}</button>`).join('')}</div>
  <div class="grid" style="padding-bottom:40px">${ids.map(id => `<div class="card" data-go="#/candidate/${id}"><div class="ph" ${bg(C[id].img)}></div>${bmBtn(id)}<p class="t">${esc(C[id].title)}</p></div>`).join('')}</div></section>`; };

R.new = () => `<section class="screen"><div class="topbar"><button class="icon-btn" data-back="#/home" aria-label="닫기">${I.close}</button><span class="title">새 촬영 보드</span><span style="width:44px"></span></div>
  <form class="pad" id="newForm" novalidate><p class="sub" style="margin:10px 0 24px">촬영 이름만 정하면 바로 시작할 수 있어요.</p>
  <label class="label" for="bname">촬영 이름</label><input class="field" id="bname" maxlength="20" placeholder="예: 봄 니트 룩북" /><p class="helper" id="bhelp">0 / 20</p>
  <label class="label" for="bdate" style="margin-top:18px">촬영일 <span class="meta">(선택)</span></label><input class="field" id="bdate" type="date" />
  <label class="label" style="margin-top:18px">팀원 <span class="meta">(선택)</span></label><input class="field" id="bteam" type="email" placeholder="팀원 이메일 · 나중에 초대해도 돼요" />
  <button class="btn block" style="margin-top:28px" type="submit">보드 만들기</button></form></section>`;

R.notfound = () => `<section class="screen"><div class="topbar"><button class="icon-btn" data-go="#/home" aria-label="홈">${I.back}</button></div>${empty(I.search,'페이지를 찾을 수 없어요','링크가 바뀌었거나 삭제된 보드예요.',`<button class="btn" data-go="#/home">홈으로</button>`)}</section>`;

/* ---------- router ---------- */
function parse() {
  const h = location.hash.replace(/^#\/?/, '') || 'splash';
  const [path, qs] = h.split('?'); const q = Object.fromEntries(new URLSearchParams(qs || ''));
  const parts = path.split('/');
  if (R[path]) return [R[path], [q], path];
  const fn = R[parts[0]]; return fn ? [fn, [parts[1], q], parts[0]] : [R.notfound, [], 'notfound'];
}
let lastRoute = '';
function render() {
  const [fn, args, name] = parse();
  const authFree = ['splash','welcome','login','login-sent','terms','brief'];
  const teamView = name === 'share' && /[?&]team=1/.test(location.hash);
  if (!S.loggedIn && !authFree.includes(name) && !teamView) { go('#/welcome'); return; }
  const prevScroll = name === lastRoute ? (app.querySelector('.screen')||{}).scrollTop : 0;
  app.innerHTML = fn(...args);
  const sc = app.querySelector('.screen'); if (sc && prevScroll) { sc.style.animation = 'none'; sc.scrollTop = prevScroll; }
  lastRoute = name;
  tt.classList.toggle('hidden', name === 'splash');
  tt.classList.remove('away');
  const scr = app.querySelector('.screen'); if (scr) { let lastY = 0; scr.addEventListener('scroll', () => { const y = scr.scrollTop; tt.classList.toggle('away', y > 60 && y > lastY); lastY = y; }, { passive: true }); }
  after(name, args);
}
const pushNav = () => { const h = location.hash || '#/splash'; if (navStack[navStack.length - 1] !== h) navStack.push(h); if (navStack.length > 50) navStack.shift(); };
window.addEventListener('hashchange', () => { pushNav(); closeLayer(); render(); });

/* ---------- per-screen wiring ---------- */
function after(name, args) {
  clearInterval(heroTimer);
  if (name === 'home' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroTimer = setInterval(() => {
      const sl = document.querySelectorAll('.slides .slide'), dots = document.querySelectorAll('.slide-dots i'); if (!sl.length) { clearInterval(heroTimer); return; }
      heroIdx = (heroIdx + 1) % sl.length;
      sl.forEach((x, i) => x.classList.toggle('on', i === heroIdx)); dots.forEach((x, i) => x.classList.toggle('on', i === heroIdx));
    }, 2500);
  }
  if (name === 'login') {
    $('#loginForm').onsubmit = e => { e.preventDefault(); const v = $('#email').value.trim(); const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      $('#email').classList.toggle('err', !ok); const h = $('#emailHelp'); h.classList.toggle('err', !ok); h.textContent = ok ? '회사 이메일을 쓰면 팀 보드를 바로 볼 수 있어요.' : (v ? '이메일 형식을 확인해 주세요. 예: name@studio.com' : '이메일을 입력해 주세요.');
      if (ok) { S.email = v; save(); sendOtp(); go('#/login-sent'); } };
  }
  if (name === 'login-sent') {
    if (!otpCode) sendOtp();
    const ins = [...document.querySelectorAll('#otp input')], btn = $('#otpBtn'), help = $('#otpHelp');
    const val = () => ins.map(x => x.value).join('');
    ins.forEach((el, i) => {
      el.oninput = () => { el.value = el.value.replace(/\D/g, '').slice(-1); if (el.value && i < 5) ins[i + 1].focus(); btn.disabled = val().length < 6; $('#otp').classList.remove('err'); if (help.classList.contains('err') && Date.now() < otpExp) { help.classList.remove('err'); help.innerHTML = '코드는 <b id="otpTimer">-</b> 동안 유효해요.'; } };
      el.onkeydown = e => { if (e.key === 'Backspace' && !el.value && i > 0) ins[i - 1].focus(); };
      el.onpaste = e => { const t = (e.clipboardData.getData('text') || '').replace(/\D/g, ''); if (t.length >= 6) { e.preventDefault(); fillOtp(t.slice(0, 6)); } };
    });
    setTimeout(() => ins[0] && ins[0].focus(), 300);
    clearInterval(otpTick); const tick = () => { const t = $('#otpTimer'); if (!t) { clearInterval(otpTick); return; } const r = Math.max(0, Math.ceil((otpExp - Date.now()) / 1000)); t.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; }; tick(); otpTick = setInterval(tick, 1000);
    $('#otpForm').onsubmit = e => { e.preventDefault(); const v = val();
      if (Date.now() > otpExp) { help.classList.add('err'); help.textContent = '코드가 만료됐어요. 코드를 다시 받아 주세요.'; return; }
      if (v !== otpCode) { $('#otp').classList.add('err'); help.classList.add('err'); help.textContent = '코드가 맞지 않아요. 메일의 6자리 코드를 확인해 주세요.'; ins.forEach(x => x.value = ''); ins[0].focus(); btn.disabled = true; return; }
      otpCode = ''; clearInterval(otpTick); S.loggedIn = true; save(); go('#/home'); toast('로그인했어요'); };
  }
  if (name === 'candidate') {
    const id = args[0];
    if (S.extra && S.extra[id] && S.extra[id].img && !S.extra[id].ai && !analyzing[id] && !analyzing['s:' + id]) { analyzing['s:' + id] = true; S.extra[id].aiTried = false; analyzePin(id); }
    const pk = C[id] && (C[id].gallery || [C[id].img])[galIdx];
    if (pk && !PAL[pk] && /^https?:/.test(pk)) {
      const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => { try { const cv = document.createElement('canvas'); cv.width = cv.height = 40; const cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, 40, 40); const d = cx.getImageData(0, 0, 40, 40).data; const px = [];
        for (let i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);
        const bk = {}; px.forEach(c => { const key = c.map(v => v >> 5).join(','); (bk[key] = bk[key] || { n: 0, r: 0, g: 0, b: 0 }); const o = bk[key]; o.n++; o.r += c[0]; o.g += c[1]; o.b += c[2]; });
        const cols = Object.values(bk).map(o => ({ c: [o.r / o.n, o.g / o.n, o.b / o.n].map(Math.round), n: o.n })).sort((a, b) => b.n - a.n); const out = [];
        cols.forEach(x => { const near = out.find(o => Math.hypot(o.c[0] - x.c[0], o.c[1] - x.c[1], o.c[2] - x.c[2]) <= 34); if (near) near.n += x.n; else if (out.length < 5) out.push({ c: x.c, n: x.n }); });
        out.sort((a, b) => (a.c[0] * .3 + a.c[1] * .59 + a.c[2] * .11) - (b.c[0] * .3 + b.c[1] * .59 + b.c[2] * .11)); const tot = out.reduce((t, o) => t + o.n, 0);
        PAL[pk] = out.map(o => ['#' + o.c.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase(), Math.round(o.n * 100 / tot)]);
        if (!C[id].aiDone) C[id].tone = '핀 사진에서 추출한 색감'; if (location.hash.startsWith('#/candidate/' + id)) render(); } catch (e) {} };
      im.src = IMG(pk);
    } const inp = $('#cin'), btn = $('#csend');
    inp.oninput = () => { btn.disabled = !inp.value.trim(); };
    $('#cform').onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; (S.my[id] = S.my[id] || []).push({ x: v, t: '방금' }); save(); toast('의견을 남겼어요'); render(); setTimeout(() => { const c = $('#comments'); if (c) c.lastElementChild.scrollIntoView({ behavior:'smooth', block:'center' }); }, 50); };
  }
  if (name === 'search') { const q = $('#q'); $('#results').innerHTML = searchResults(''); q.oninput = () => { $('#results').innerHTML = searchResults(q.value); }; setTimeout(() => q.focus(), 300); }
  if (name === 'add') {
    const bid = args[0]; const ta = $('#pins'), btn = $('#addBtn');
    const upd = () => { const n = ta.value.split('\n').filter(l => l.trim()).length; $('#lineCount').textContent = `${n}줄 / 10`; btn.disabled = !n || n > 10; };
    ta.oninput = upd;
    btn.onclick = () => {
      const lines = ta.value.split('\n').map(l => l.trim()).filter(Boolean);
      const good = lines.filter(l => /^https?:\/\/((?:[a-z0-9-]+\.)*pinterest\.[a-z.]+|pin\.it)\//i.test(l)); const bad = lines.length - good.length;
      btn.disabled = true; btn.textContent = '가져오는 중…';
      $('#addResult').innerHTML = `<div class="panel" style="display:flex;gap:12px;align-items:center"><div class="skel" style="width:52px;height:52px"></div><div style="flex:1"><div class="skel" style="height:12px;width:70%"></div><div class="skel" style="height:10px;width:45%;margin-top:8px"></div></div></div>`;
      (async () => {
        const b = S.boards[bid]; const added = []; let dup = 0, failed = 0;
        S.extra = S.extra || {};
        const srcs = ['window','studio','jacket','flatlay','strap','denimshirt','diffuse','watch'];
        for (const link of good) {
          let info = null;
          try { const r = await fetch('/api/pin?url=' + encodeURIComponent(link)); if (r.ok) info = await r.json(); } catch (e) {}
          const key = info && info.url || link.split('?')[0];
          if (Object.values(S.extra).some(x => x.pin === key && b.cands.includes(Object.keys(S.extra).find(k => S.extra[k] === x)))) { dup++; continue; }
          const n = Object.keys(S.extra).length + 1; const nid = 'pin' + Date.now().toString(36) + n;
          S.extra[nid] = info && info.image ? { src: 'studio', title: info.title || `핀 레퍼런스 ${n}`, img: info.image, pin: key } : { src: srcs[(n - 1) % srcs.length], title: `새 핀 레퍼런스 ${n}`, pin: key };
          if (!(info && info.image)) failed++;
          addExtra(nid); b.cands.push(nid); added.push(nid); if (info && info.image) analyzePin(nid);
        }
        save();
        $('#addResult').innerHTML = (added.length ? `<div class="panel" style="border-color:var(--success)"><b style="color:var(--success)">✓ ${added.length}개를 추가했어요.</b><div style="display:flex;gap:6px;margin-top:10px">${added.slice(0, 5).map(id => `<span style="width:52px;height:52px;border-radius:10px;background:url('${IMG(C[id].img)}') center/cover"></span>`).join('')}</div>${failed ? `<p class="meta" style="margin-top:8px">${failed}개는 핀 사진을 불러오지 못해 예시 사진으로 넣었어요.</p>` : ''}</div>` : '')
          + (dup ? `<div class="panel"><b>이미 보드에 있는 핀 ${dup}개는 건너뛰었어요.</b></div>` : '')
          + (bad ? `<div class="panel" style="border-color:var(--danger);background:var(--danger-bg)"><b style="color:var(--danger)">${bad}개 링크를 추가하지 못했어요</b><p class="meta" style="margin-top:4px">핀 링크 형식이 아니에요. pin.it 또는 pinterest.com 링크인지 확인해 주세요.</p></div>` : '');
        ta.value = lines.filter(l => !good.includes(l)).join('\n'); upd(); btn.textContent = '후보 추가하기';
        if (added.length && !bad) setTimeout(() => go('#/board/' + bid), 1400);
      })();
    };
  }
  if (name === 'edit') { app.querySelectorAll('.note').forEach(n => n.oninput = () => { S.notes[n.dataset.id] = n.value; save(); n.classList.remove('err'); $('#e-' + n.dataset.id).hidden = true; }); }
  if (name === 'new') {
    const nm = $('#bname'); nm.oninput = () => { $('#bhelp').textContent = `${nm.value.length} / 20`; nm.classList.remove('err'); $('#bhelp').classList.remove('err'); };
    $('#newForm').onsubmit = e => { e.preventDefault(); const v = nm.value.trim(); if (!v) { nm.classList.add('err'); const h = $('#bhelp'); h.classList.add('err'); h.textContent = '촬영 이름을 입력해 주세요.'; return; }
      const id = 'b' + Date.now().toString(36); const d = $('#bdate').value;
      S.boards[id] = { title: v, status:'draft', date: (d ? `${+d.slice(5,7)}월 ${+d.slice(8,10)}일 촬영` : '촬영일 미정') + ' · 나 혼자', shoot: d || null, hero:'board-studio', cands:[], sel:[] }; save(); toast('새 보드를 만들었어요'); go('#/board/' + id); };
  }
}

/* ---------- global click handling ---------- */
app.addEventListener('click', e => {
  const act = e.target.closest('[data-act]');
  if (act) { e.stopPropagation(); e.preventDefault(); handle(act.dataset.act, act.dataset, act); return; }
  const bk = e.target.closest('[data-back]'); if (bk) { back(bk.dataset.back); return; }
  const g = e.target.closest('[data-go]'); if (g) { if (g.closest('.tabbar') && g.classList.contains('on')) { const sc = app.querySelector('.screen'); if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' }); return; } go(g.dataset.go); }
});
layer.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { closeLayer(); go(g.dataset.go); return; } const a = e.target.closest('[data-act]:not([data-act="close"])'); if (a) handle(a.dataset.act, a.dataset, a); });

/* ---------- 브리 · AI chat ---------- */
const briChat = {};
const BRI_QUICK = ['최종 후보 추천해 줘', '팀 의견 요약해 줘', '촬영 참고 요소 써 줘', '조명은 어떻게 할까?'];
function briBoard(bid) {
  const b = S.boards[bid];
  return { title: b.title, date: b.date, max: MAX, selectedCount: b.sel.length,
    candidates: b.cands.map(id => ({ id, title: C[id].title, tags: C[id].tags, tone: C[id].tone, light: C[id].light,
      selected: b.sel.includes(id), favorite: S.favs.includes(id), note: S.notes[id] || '', comments: allComments(id).map(c => Array.isArray(c) ? `${c[1]}: ${c[3]}` : `나: ${c.x}`) })) };
}
function briMsgHtml(bid, m, k) {
  if (m.role === 'user') return `<div class="msg me">${esc(m.content)}</div>`;
  const act = m.action && m.action.type ? `<button class="btn block bri-act" style="height:44px;margin:-2px 0 12px" data-act="briAct" data-b="${bid}" data-k="${k}" ${m.done ? 'disabled' : ''}>${m.done ? '적용했어요 ✓' : esc(m.action.label || (m.action.type === 'select' ? '추천대로 선택하기' : '참고 요소 채우기'))}</button>` : '';
  return `<div class="bri-row"><img src="img/bri.webp" alt="" /><div class="msg">${esc(m.content).replace(/\n/g, '<br>')}</div></div>${act}`;
}
function briRender(bid) {
  const box = $('#briLog'); if (!box) return;
  const log = briChat[bid];
  box.innerHTML = log.map((m, k) => briMsgHtml(bid, m, k)).join('') + (log.busy ? `<div class="bri-row"><img src="img/bri-talk.webp" alt="" /><div class="msg typing"><span></span><span></span><span></span></div></div>` : '');
  box.scrollTop = box.scrollHeight;
  const q = $('#briQuick'); if (q) q.style.display = log.some(m => m.role === 'user') ? 'none' : '';
  const sb = $('#briSend'), inp = $('#briIn'); if (sb && inp) sb.disabled = log.busy || !inp.value.trim();
}
function openBri(bid) {
  const b = S.boards[bid];
  if (!briChat[bid]) { briChat[bid] = [{ role: 'assistant', content: `안녕하세요, 브리예요! ‘${b.title}’ 보드의 후보 ${b.cands.length}장과 팀 의견 ${b.cands.reduce((n, i) => n + allComments(i).length, 0)}개를 보고 있어요. 무엇이든 물어보세요.` }]; }
  openSheet('브리', `<div class="bri-log" id="briLog"></div>
    <div class="chips bri-chips" id="briQuick">${BRI_QUICK.map(q => `<button class="chip" data-act="briQuick" data-b="${bid}" data-q="${esc(q)}">✦ ${q}</button>`).join('')}</div>
    <form class="bri-form" id="briForm"><input id="briIn" placeholder="브리에게 물어보세요" maxlength="300" autocomplete="off" aria-label="브리에게 보낼 메시지" /><button class="send" id="briSend" type="submit" disabled aria-label="보내기">${I.arrowUp}</button></form>`,
    `<div class="bri-head"><img src="img/bri-talk.webp" alt="브리" /><div><h3 class="serif">브리</h3><p class="meta">AI 촬영 도우미 · ${esc(b.title)}</p></div></div>`);
  layer.querySelector('.sheet').classList.add('bri-sheet');
  briRender(bid);
  const inp = $('#briIn');
  inp.oninput = () => { $('#briSend').disabled = briChat[bid].busy || !inp.value.trim(); };
  $('#briForm').onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v || briChat[bid].busy) return; inp.value = ''; briSend(bid, v); };
}
async function briSend(bid, text) {
  const log = briChat[bid]; if (log.busy) return;
  log.push({ role: 'user', content: text }); log.busy = true; briRender(bid);
  let reply, action = null;
  try {
    const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 25000);
    const r = await fetch('/api/bri', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
      body: JSON.stringify({ board: briBoard(bid), messages: log.filter(m => m.role === 'user' || m.role === 'assistant').map(m => ({ role: m.role, content: m.content })) }) });
    clearTimeout(t);
    if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json(); reply = j.reply; action = j.action;
  } catch (e) { const f = briOffline(bid, text); reply = f.reply; action = f.action; }
  const b = S.boards[bid];
  if (action && action.type === 'select') { action.ids = (action.ids || []).filter(id => b.cands.includes(id) && !b.sel.includes(id)).slice(0, MAX - b.sel.length); if (!action.ids.length) action = null; else action.label = `추천 후보 ${action.ids.length}장 선택하기`; }
  if (action && action.type === 'notes') { const n = {}; Object.entries(action.notes || {}).forEach(([id, v]) => { if (b.cands.includes(id) && v) n[id] = String(v).slice(0, 120); }); action.notes = n; if (!Object.keys(n).length) action = null; }
  log.busy = false; log.push({ role: 'assistant', content: reply || '음… 다시 한 번 말해 줄래요?', action });
  briRender(bid);
}
function briOffline(bid, text) {
  const b = S.boards[bid];
  const rest = b.cands.filter(i => !b.sel.includes(i)).sort((x, y) => allComments(y).length - allComments(x).length).slice(0, Math.min(3, MAX - b.sel.length));
  if (/추천|골라|선택/.test(text) && rest.length) return { reply: `지금은 연결이 불안정해서 간단히 볼게요. 팀 의견이 많은 순으로 이 ${rest.length}장을 추천해요.\n${rest.map(i => '· ' + C[i].title).join('\n')}`, action: { type: 'select', ids: rest, label: `추천대로 ${rest.length}장 선택하기` } };
  if (/참고|요소|노트/.test(text) && b.sel.length) { const n = {}; b.sel.forEach(i => n[i] = C[i].pinPhoto ? '정면 소프트라이트로 핵심 디테일 강조' : C[i].light.split('·')[0].trim() + '으로 ' + C[i].texture.split('·')[0].trim() + ' 강조'); return { reply: '최종 후보마다 촬영 참고 요소를 정리했어요.', action: { type: 'notes', notes: n, label: '참고 요소 채우기' } }; }
  return { reply: '지금은 연결이 불안정해요. 잠시 후 다시 물어봐 주세요.', action: null };
}
function briApply(bid, k) {
  const m = briChat[bid][k]; if (!m || !m.action || m.done) return; const b = S.boards[bid];
  if (m.action.type === 'select') { let n = 0; m.action.ids.forEach(id => { if (!b.sel.includes(id) && b.sel.length < MAX) { b.sel.push(id); n++; } }); save(); toast(`최종 후보에 ${n}장 추가했어요 · ${b.sel.length} / ${MAX}장`); }
  if (m.action.type === 'notes') { Object.entries(m.action.notes).forEach(([id, v]) => S.notes[id] = v); save(); toast('촬영 참고 요소를 채웠어요'); }
  m.done = true; briRender(bid);
  render();
}

function handle(a, d, el) {
  const bid = d.b;
  switch (a) {
    case 'skip': S.loggedIn = true; save(); go('#/home'); break;
    case 'welNext': if (welIdx < 2) { welIdx++; render(); } else go('#/login'); break;
    case 'google': openSheet('Google 계정 선택', `<p class="sub" style="margin-bottom:10px">사용할 계정을 선택해 주세요.</p><button class="opt" data-act="googlePick" data-email="minji@studio.com"><span style="display:flex;align-items:center;gap:12px"><span class="av">김</span><span>김민지<small style="display:block;color:var(--sub);font-size:12px;font-weight:400">minji@studio.com</small></span></span>${I.chev}</button><button class="opt" data-act="googleOther"><span style="display:flex;align-items:center;gap:12px"><span class="av">${I.plus}</span>다른 계정 사용</span>${I.chev}</button>`); break;
    case 'googleOther': openSheet('다른 Google 계정', `<p class="sub" style="margin-bottom:16px">로그인할 Google 계정의 이메일을 입력해 주세요.</p><form id="gForm" novalidate><label class="label" for="gEmail">이메일</label><input class="field" id="gEmail" type="email" placeholder="name@gmail.com" autocomplete="email" /><p class="helper" id="gHelp">이 계정으로 샷브리프에 로그인해요.</p><button class="btn block" style="margin-top:16px" type="submit">Google로 계속하기</button></form><button class="text-btn" style="width:100%" data-act="google">← 계정 목록으로</button>`);
      setTimeout(() => { const f = $('#gForm'); if (!f) return; $('#gEmail').focus(); $('#gEmail').oninput = () => { $('#gEmail').classList.remove('err'); $('#gHelp').classList.remove('err'); $('#gHelp').textContent = '이 계정으로 샷브리프에 로그인해요.'; };
        f.onsubmit = ev => { ev.preventDefault(); const v = $('#gEmail').value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { $('#gEmail').classList.add('err'); const h = $('#gHelp'); h.classList.add('err'); h.textContent = v ? '이메일 형식을 확인해 주세요. 예: name@gmail.com' : '이메일을 입력해 주세요.'; return; }
          closeLayer(); S.loggedIn = true; S.email = v; save(); go('#/home'); toast(`${v} 계정으로 로그인했어요`); }; }, 350); break;
    case 'googlePick': closeLayer(); S.loggedIn = true; S.email = d.email || 'minji@studio.com'; save(); go('#/home'); toast('로그인했어요'); break;
    case 'resend': sendOtp(); toast('새 인증 코드를 보냈어요'); document.querySelectorAll('#otp input').forEach(x => x.value = ''); $('#otpBtn').disabled = true; $('#otpHelp').classList.remove('err'); break;
    case 'homeFilter': homeFilter = d.f; render(); break;
    case 'boardTab': boardTab = d.t; render(); break;
    case 'view': boardView = d.v; render(); break;
    case 'boardSort': openSheet('정렬', [['recent','최근 추가순'],['comments','의견 많은 순'],['name','이름순']].map(([k,l]) => `<button class="opt" data-act="setSort" data-s="${k}">${l}${boardSort===k?`<span class="check">${I.check.replace('<svg','<svg width="20" height="20"')}</span>`:''}</button>`).join('')); break;
    case 'setSort': boardSort = d.s; closeLayer(); render(); break;
    case 'pick': { if (togglePick(bid, d.id)) { render(); const c = $('#selCount'); if (c) c.classList.add('bump'); } break; }
    case 'fav': toggleFav(d.id); render(); break;
    case 'favDetail': toggleFav(d.id); render(); break;
    case 'pickDetail': if (togglePick(bid, d.id)) render(); break;
    case 'gal': galIdx = +d.i; render(); break;
    case 'ana': anaTab = +d.i; render(); break;
    case 'zoom': { const c = C[d.id]; const gal = c.gallery || [c.img];
      layer.innerHTML = `<div class="zoomview"><div class="zt"><span>${galIdx+1} / ${gal.length} · ${esc(c.title)}</span><button class="icon-btn" style="color:#fff" data-act="close" aria-label="닫기">${I.close}</button></div><div class="zimg" id="zimg" style="background-image:url('${IMG(gal[galIdx])}')"></div><p class="hint">탭해서 확대 · 다시 탭하면 원래 크기</p></div>`;
      requestAnimationFrame(() => layer.classList.add('open')); $('#zimg').onclick = ev => ev.currentTarget.classList.toggle('big'); break; }
    case 'candShare': openSheet('후보 공유', `<p class="sub" style="margin-bottom:6px">이 후보를 팀에 바로 보여 줄 수 있어요.</p><button class="opt" data-act="copyCand">후보 링크 복사 ${I.copy.replace('<svg','<svg width="20" height="20"')}</button><a class="opt" href="${C[d.id].pin || 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(C[d.id].title)}" target="_blank" rel="noopener">원본 핀 열기 ${I.ext}</a><button class="opt danger" data-act="delCand" data-id="${d.id}" data-b="${bid}">이 후보 삭제 ${I.trash.replace('<svg','<svg width="20" height="20"')}</button>`); break;
    case 'copyCand': closeLayer(); copy(location.href); toast('후보 링크를 복사했어요'); break;
    case 'delCand': confirmDialog('이 후보를 삭제할까요?', `${esc(C[d.id].title)}이(가) 보드에서 빠지고,<br>최종 후보 목록에서도 사라져요.`, '삭제', () => { const b = S.boards[bid]; b.cands = b.cands.filter(x => x !== d.id); b.sel = b.sel.filter(x => x !== d.id); save(); toast('후보를 삭제했어요'); go('#/board/' + bid); }); break;
    case 'boardMore': { const b = S.boards[bid]; openSheet(b.title, `<button class="opt" data-act="reviewLink" data-b="${bid}">검토 링크 관리 ${I.chev}</button>${b.published ? `<button class="opt" data-go="#/share/${bid}">공유본 보기 ${I.chev}</button>` : ''}<button class="opt" data-act="toEdit" data-b="${bid}">최종안 편집 ${I.chev}</button><button class="opt" data-go="#/home">보드 목록으로 ${I.chev}</button><button class="opt danger" data-act="delBoard" data-b="${bid}">보드 삭제 ${I.trash.replace('<svg','<svg width="20" height="20"')}</button>`); break; }
    case 'delBoard': confirmDialog('이 보드를 삭제할까요?', `후보 ${S.boards[bid].cands.length}장과 팀 의견이 함께 삭제되고,<br>공유한 링크도 더 이상 열리지 않아요.`, '삭제', () => { if (bid === 'blue') { toast('데모 보드는 삭제할 수 없어요 · 다른 보드로 해 보세요'); return; } delete S.boards[bid]; save(); toast('보드를 삭제했어요'); go('#/home'); }); break;
    case 'reviewLink': { const b = S.boards[bid]; const open = !b.linkClosed;
      openSheet('검토 링크', open ? `<p class="sub">로그인 없이 후보를 보고 의견을 남길 수 있어요.</p><div class="panel" style="display:flex;align-items:center;gap:8px"><span style="flex:1;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">shotbrief.app/r/${bid}-7f3k</span><button class="pill on" data-act="copyReview">복사</button></div><p class="meta" style="margin:10px 0 4px">만료까지 ${b.days || 7}일 · 의견 ${b.cands.reduce((n,i)=>n+allComments(i).length,0)}개</p><button class="opt" data-act="extend" data-b="${bid}">7일 연장하기 ${I.chev}</button><button class="opt" data-act="teamView" data-b="${bid}">검토자 화면 미리 보기 ${I.chev}</button><button class="opt danger" data-act="closeLink" data-b="${bid}">링크 종료</button>`
        : `<p class="sub">검토 링크를 종료했어요. 기존 링크로는 더 이상 볼 수 없어요.</p><button class="btn block" style="margin-top:16px" data-act="newLink" data-b="${bid}">새 검토 링크 만들기</button>`); break; }
    case 'copyReview': copy('https://shotbrief.app/r/' + (bid||'blue') + '-7f3k'); toast('검토 링크를 복사했어요'); break;
    case 'extend': S.boards[bid].days = (S.boards[bid].days || 0) + 7; save(); closeLayer(); toast(`검토 링크를 7일 연장했어요`); render(); break;
    case 'closeLink': confirmDialog('검토 링크를 종료할까요?', '종료하면 팀원이 더 이상 이 링크로<br>후보를 보거나 의견을 남길 수 없어요.', '링크 종료', () => { S.boards[bid].linkClosed = true; S.boards[bid].days = 0; save(); toast('검토 링크를 종료했어요'); render(); }); break;
    case 'newLink': S.boards[bid].linkClosed = false; S.boards[bid].days = 7; save(); closeLayer(); toast('새 검토 링크를 만들었어요'); render(); break;
    case 'teamView': closeLayer(); go(briefHash(bid)); break;
    case 'toEdit': { const b = S.boards[bid]; if (!b.sel.length) { closeLayer(); toast('최종 후보를 1장 이상 골라 주세요'); return; } closeLayer(); go('#/edit/' + bid); break; }
    case 'move': { const b = S.boards[bid]; const i = +d.i, j = i + +d.d; if (j < 0 || j >= b.sel.length) return; [b.sel[i], b.sel[j]] = [b.sel[j], b.sel[i]]; save(); render(); toast('순서를 바꿨어요'); break; }
    case 'preview': go(`#/share/${bid}?preview=1`); break;
    case 'publish': { const b = S.boards[bid]; const miss = b.sel.filter(id => !(S.notes[id] || '').trim());
      if (miss.length) { if (!location.hash.startsWith('#/edit')) { go('#/edit/' + bid); setTimeout(() => handle('publish', d), 350); return; }
        miss.forEach(id => { $('#n-' + id).classList.add('err'); $('#e-' + id).hidden = false; }); $('#fc-' + miss[0]).scrollIntoView({ behavior:'smooth', block:'center' }); toast(`참고 요소가 빠진 후보가 ${miss.length}장 있어요`); return; }
      b.published = true; b.status = 'done'; b.ver = (b.ver || 0) + 1; save(); go('#/share/' + bid); setTimeout(() => toast(`버전 ${b.ver}을 발행했어요`), 300); break; }
    case 'shareSheet': openSheet('결과 링크 공유', `<p class="sub">촬영팀은 로그인 없이 브리프를 볼 수 있어요.</p><button class="opt" data-act="copyLink" data-b="${bid}">링크 복사 ${I.copy.replace('<svg','<svg width="20" height="20"')}</button><button class="opt" data-act="teamView" data-b="${bid}">촬영팀 화면으로 보기 ${I.chev}</button>`); break;
    case 'copyLink': closeLayer(); copy(location.origin + location.pathname + briefHash(bid)); toast('결과 링크를 복사했어요 · 누구나 열 수 있어요'); break;
    case 'ai': openBri(bid); break;
    case 'briQuick': briSend(bid, d.q); break;
    case 'briAct': briApply(bid, +d.k); break;
    case 'addClose': { const ta = $('#pins'); if (ta && ta.value.trim()) confirmDialog('입력을 그만둘까요?', '붙여 넣은 링크는 저장되지 않아요.', '나가기', () => back('#/board/' + bid), false); else back('#/board/' + bid); break; }
    case 'sample': { const ta = $('#pins'); ta.value = 'https://pin.it/blue-shirt\nhttps://pin.it/caramel-bag\npinterest 링크 아님'; ta.dispatchEvent(new Event('input')); break; }
    case 'favFilter': favFilter = d.f; render(); break;
    case 'setTheme': S.theme = d.t; save(); applyTheme(); render(); break;
    case 'notifPref': S.notifPrefs[d.k] = !S.notifPrefs[d.k]; save(); render(); toast('알림 설정을 저장했어요'); break;
    case 'clearNotifs': S.notifs = false; save(); render(); break;
    case 'team': openSheet('팀 관리', `${[['포','포토그래퍼','park@studio.com'],['스','스타일리스트','lee@studio.com'],['나','김민지 (나)','minji@studio.com']].map(([a,n,m]) => `<div class="comment"><span class="av">${a}</span><div><b>${n}</b><p class="meta">${m}</p></div></div>`).join('')}<form id="invite" style="display:flex;gap:8px;margin-top:12px"><input class="field" style="height:48px" type="email" id="invEmail" placeholder="팀원 이메일" /><button class="btn" style="height:48px">초대</button></form>`);
      setTimeout(() => { const f = $('#invite'); if (f) f.onsubmit = ev => { ev.preventDefault(); const v = $('#invEmail').value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { $('#invEmail').classList.add('err'); return; } closeLayer(); toast(`${v}에게 초대를 보냈어요`); }; }, 50); break;
    case 'links': openSheet('공유 링크 관리', Object.entries(S.boards).map(([k, b]) => `<button class="opt" data-act="reviewLink" data-b="${k}">${esc(b.title)}<span class="meta">${b.published ? '결과 링크 · ' : ''}${b.linkClosed ? '검토 종료' : '검토 ' + (b.days || 7) + '일'}</span></button>`).join('')); break;
    case 'profile': openSheet('프로필 편집', `<form id="pf" novalidate><label class="label" for="pfName">이름</label><input class="field" id="pfName" maxlength="12" value="${esc(S.name || (!S.email || S.email === 'minji@studio.com' ? '김민지' : S.email.split('@')[0]))}" /><p class="helper" id="pfHelp">팀원에게 보이는 이름이에요.</p>
      <label class="label" for="pfRole" style="margin-top:16px">역할</label><input class="field" id="pfRole" maxlength="16" value="${esc(S.role || '포토 디렉터')}" />
      <button class="btn block" style="margin-top:22px" type="submit">저장하기</button></form><button class="text-btn" style="width:100%;color:var(--danger);margin-top:6px" data-act="delAccount">계정 삭제</button>`);
      setTimeout(() => { const f = $('#pf'); if (f) f.onsubmit = ev => { ev.preventDefault(); const n = $('#pfName').value.trim(); if (!n) { $('#pfName').classList.add('err'); const h = $('#pfHelp'); h.classList.add('err'); h.textContent = '이름을 입력해 주세요.'; return; } S.name = n; S.role = $('#pfRole').value.trim() || '포토 디렉터'; save(); closeLayer(); render(); toast('프로필을 저장했어요'); }; }, 50); break;
    case 'delAccount': confirmDialog('계정을 삭제할까요?', '모든 보드, 최종 후보, 의견이 삭제되고<br>되돌릴 수 없어요.', '계정 삭제', () => { const t = S.theme; S = fresh(); S.theme = t; save(); welIdx = 0; Object.keys(briChat).forEach(k => delete briChat[k]); go('#/welcome'); setTimeout(() => toast('계정을 삭제했어요'), 300); }); break;
    case 'copyHex': copy(d.h); toast(`${d.h} 복사했어요`); break;
    case 'reanalyze': if (S.extra[d.id]) { S.extra[d.id].aiTried = false; render(); analyzePin(d.id); } break;
    case 'hideTour': S.tourHidden = true; save(); render(); toast('내 계정 › 기능 둘러보기에서 다시 볼 수 있어요'); break;
    case 'featGo': go(d.go2); if (d.bri) setTimeout(() => openBri('blue'), 450); break;
    case 'logout': confirmDialog('로그아웃할까요?', '다시 로그인하면 보드와 즐겨찾기를<br>그대로 볼 수 있어요.', '로그아웃', () => { S.loggedIn = false; save(); welIdx = 0; go('#/welcome'); }); break;
    case 'reset': confirmDialog('데모 데이터를 초기화할까요?', '보드, 최종 후보, 의견, 즐겨찾기가<br>처음 상태로 돌아가요.', '초기화', () => { const t = S.theme; S = fresh(); S.theme = t; S.loggedIn = true; save(); Object.keys(briChat).forEach(k => delete briChat[k]); homeFilter = 'all'; boardTab = 'all'; boardView = 'grid'; boardSort = 'recent'; favFilter = 'all'; toast('처음 상태로 돌렸어요'); go('#/home'); }); break;
  }
}
function copy(text) {
  const fallback = () => { try { const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); } catch (e) {} };
  try { navigator.clipboard.writeText(text).catch(fallback); } catch (e) { fallback(); }
}

/* demo guide (desktop side panel) */
document.querySelectorAll('[data-side]').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('[data-side]').forEach(x => x.classList.toggle('on', x === t));
  $('#sideSteps').hidden = t.dataset.side !== 'steps'; $('#sideFeats').hidden = t.dataset.side !== 'feats';
}));
document.querySelectorAll('[data-demo]').forEach(l => l.addEventListener('click', e => {
  e.preventDefault(); if (!S.loggedIn) { S.loggedIn = true; save(); }
  const h = l.getAttribute('href'); if (location.hash === h) render(); else go(h);
  if (l.hasAttribute('data-bri')) setTimeout(() => openBri('blue'), 450);
}));

/* ---------- boot ---------- */
applyTheme();
if (!location.hash) location.replace('#/splash');
pushNav();
render();
})();
