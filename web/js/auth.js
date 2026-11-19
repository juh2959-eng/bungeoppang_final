// ---------- login sheet (first launch, before language/name): Google / Kakao / Naver / guest ----------
// The choice is kept in P.auth={mode,at} and never asked again. Toss build skips it (Toss signs the player in itself).
// shortcut: provider sign-in is not wired yet; a provider button only says "coming soon" until its AUTH_READY flag is true
// and window.AuthProviders[k]() (resolves true on success) is supplied by the app shell.
const AUTH_READY={google:false,kakao:false,naver:false};
window.AuthProviders=window.AuthProviders||{};
Object.assign(L.ko,{auLead:'로그인하고 시작해요',auG:'Google로 계속하기',auK:'카카오로 계속하기',auN:'네이버로 계속하기',auGuest:'게스트로 시작',
  auGT:'게스트로 시작할까요?',auGD:'게스트 모드에서는 진행 기록이 저장되지 않아요. 계정에 보관되지 않아서 앱을 지우거나 기기를 바꾸면 사라져요.',
  auNo:'아니오',auYes:'예',auSoon:'곧 지원돼요! 지금은 게스트로 시작해 주세요',auFail:'로그인하지 못했어요. 다시 시도해 주세요'});
Object.assign(L.en,{auLead:'Log in to get started',auG:'Continue with Google',auK:'Continue with Kakao',auN:'Continue with Naver',auGuest:'Play as guest',
  auGT:'Start as a guest?',auGD:'Guest progress is not saved to an account. If you delete the app or change phones, it is gone.',
  auNo:'No',auYes:'Yes',auSoon:'Coming soon! Please start as a guest for now',auFail:'Could not log in. Please try again'});
Object.assign(L.ja,{auLead:'ログインして始めましょう',auG:'Googleで続ける',auK:'カカオで続ける',auN:'NAVERで続ける',auGuest:'ゲストで遊ぶ',
  auGT:'ゲストで始めますか？',auGD:'ゲストの進行状況はアカウントに保存されません。アプリを削除したり機種変更すると消えます。',
  auNo:'いいえ',auYes:'はい',auSoon:'近日対応！今はゲストで始めてください',auFail:'ログインできませんでした。もう一度お試しください'});
Object.assign(L.zh,{auLead:'登录后开始',auG:'使用 Google 继续',auK:'使用 Kakao 继续',auN:'使用 Naver 继续',auGuest:'以游客身份游玩',
  auGT:'以游客身份开始？',auGD:'游客进度不会保存到账号。删除应用或更换手机后将会丢失。',
  auNo:'否',auYes:'是',auSoon:'即将支持！请先以游客身份开始',auFail:'登录失败，请重试'});
Object.assign(L.es,{auLead:'Inicia sesión para empezar',auG:'Continuar con Google',auK:'Continuar con Kakao',auN:'Continuar con Naver',auGuest:'Jugar como invitado',
  auGT:'¿Empezar como invitado?',auGD:'El progreso de invitado no se guarda en una cuenta. Si borras la app o cambias de teléfono, se pierde.',
  auNo:'No',auYes:'Sí',auSoon:'¡Pronto! Por ahora empieza como invitado',auFail:'No se pudo iniciar sesión. Inténtalo de nuevo'});

let authNext=null;
function authGate(next){if(BUILD==='toss'||P.auth)return next();authNext=next;loginSheet()}
function loginSheet(){openSheet(`<div class="end auth"><img class="auimg" src="${bunDone('plain')}" alt=""><div class="ribbon">${t('title')}</div><p class="sub">${t('auLead')}</p>
  <button class="authbtn g" data-auth="google"><b>G</b>${t('auG')}</button><button class="authbtn k" data-auth="kakao"><b>💬</b>${t('auK')}</button>
  <button class="authbtn n" data-auth="naver"><b>N</b>${t('auN')}</button><button class="authbtn guest" data-auth="guest">${t('auGuest')}</button></div>`,true)}
function guestSheet(){openSheet(`<div class="end auth"><div class="ribbon">⚠️</div><p class="sub big">${t('auGT')}</p><p class="sub">${t('auGD')}</p>
  <div class="row3"><button class="gbtn ghost" data-auth="no">${t('auNo')}</button><button class="gbtn" data-auth="yes">${t('auYes')}</button></div></div>`,true)}
function authFinish(mode){P.auth={mode,at:Date.now()};savePref();closeSheet(true);const f=authNext;authNext=null;f&&f()}
async function authLogin(k){
  if(!AUTH_READY[k]||!window.AuthProviders[k])return toast(t('auSoon'));
  try{if(await window.AuthProviders[k]())return authFinish(k)}catch(e){}
  toast(t('auFail'));
}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-auth]');if(!b)return;const a=b.dataset.auth;
  if(a==='guest')guestSheet();else if(a==='no')loginSheet();else if(a==='yes')authFinish('guest');else authLogin(a)});
