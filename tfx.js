/* Taleeq add-on: five value features. Loaded after the inline app script (shares its globals). */
(function(){
'use strict';
if(window.__tfx)return;window.__tfx=1;

/* ---------- styles ---------- */
var st=document.createElement('style');
st.textContent=
'.tqov{position:fixed;inset:0;background:rgba(20,40,45,.5);display:grid;place-items:center;z-index:70;padding:20px}'+
'.tqovc{background:#FFFDF8;border-radius:26px;padding:24px 18px;max-width:340px;width:100%;text-align:center;box-shadow:0 18px 40px rgba(0,0,0,.25);animation:tqpop .35s ease;max-height:92vh;overflow-y:auto}'+
'@keyframes tqpop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}'+
'.tqburst{position:relative;width:120px;height:120px;margin:0 auto 8px;display:grid;place-items:center}'+
'.tqburst img{width:76px;height:76px}'+
'.tqdot{position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:50%;margin:-4px;animation:tqfly 1.5s ease-out infinite}'+
'@keyframes tqfly{0%{transform:translate(0,0) scale(.4);opacity:1}80%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1);opacity:0}}'+
'.tqbanner{background:linear-gradient(150deg,#FDF0D7,#FBE3B8);border:1.5px solid #F0D49A;border-radius:20px;padding:14px}'+
'.tqtip{border-inline-start:4px solid var(--violet)}'+
'.tqmouth svg{width:100%;max-width:230px;display:block;margin:6px auto 0}'+
'.tqm-tongue{transform-origin:100px 84px}'+
'.tqm-jaw{transform-origin:100px 96px}'+
'.tqgo .tqm-tongue{animation:tqtongue 2.4s ease-in-out}'+
'.tqgo .tqm-jaw{animation:tqjaw 2.4s ease-in-out}'+
'@keyframes tqjaw{0%,18%{transform:translateY(0)}36%,52%{transform:translateY(7px)}66%,80%{transform:translateY(2px)}100%{transform:translateY(0)}}'+
'@keyframes tqtongue{0%,18%{transform:translateY(0) rotate(0deg)}36%,52%{transform:translateY(-9px) rotate(-7deg)}66%,80%{transform:translateY(-3px) rotate(0deg)}100%{transform:translateY(0) rotate(0deg)}}'+
'.tqcert{width:100%;border-radius:18px;box-shadow:0 8px 20px rgba(0,0,0,.15)}'+
'.tqcrow{display:flex;gap:8px;margin-top:12px}'+
'.tqcrow .btn{font-size:14px;padding:12px 10px}';
document.head.appendChild(st);

/* ---------- overlay helpers ---------- */
function tqOv(html){tqCloseOv();var d=document.createElement('div');d.className='tqov';d.id='tqov';d.innerHTML='<div class="tqovc">'+html+'</div>';document.body.appendChild(d)}
function tqCloseOv(){var d=document.getElementById('tqov');if(d)d.remove()}
window.addEventListener('hashchange',function(){tqCloseOv()});
function tqBurst(){var cols=['#FFC83D','#15968C','#3A6FD8','#6B57C8','#E39A16','#E8735A'];var d='';for(var i=0;i<12;i++){var a=i/12*Math.PI*2,r=62+(i%3)*14;d+='<i class="tqdot" style="background:'+cols[i%6]+';--dx:'+Math.round(Math.cos(a)*r)+'px;--dy:'+Math.round(Math.sin(a)*r*.8)+'px;animation-delay:'+(i%4)*.12+'s"></i>'}
 return '<div class="tqburst">'+d+ic('star')+'</div>'}

/* ---------- state ---------- */
S.tq=S.tq||{};
if(S.tq.stageCeleb==null){S.tq.stageCeleb=S.stage;save()}
if(S.tq.sesSeen==null){S.tq.sesSeen=S.sessions;save()}

/* ---------- 3) stage-complete celebration + certificate ---------- */
function tqTrack(){
 if(S.sessions>S.tq.sesSeen){S.tq.sesSeen=S.sessions;S.tq.lastSesDay=today();save()}
 if(S.stage>(S.tq.stageCeleb||0)){S.tq.stageCeleb=S.stage;save();
  setTimeout(function(){
   var nm=STAGES[S.stage-1]?STAGES[S.stage-1][0]:'';
   tqOv(tqBurst()+'<h2 style="margin:0 0 6px">مَرحلة مُكتَمِلة!</h2>'+
   '<p class="mut" style="margin:0 0 4px">أَتمَّ '+esc(S.name||'الطفل')+' مَرحلة «'+nm+'»</p>'+
   '<p class="mut" style="margin:0 0 14px">'+ar(S.stage)+' من '+ar(12)+' مَرحلة في رِحلة طُليق</p>'+
   '<button class="btn" data-tq="cert">شَهادَتي</button>'+
   '<button class="btn alt" data-tq="close" style="margin-top:8px">أُكمل</button>')},700)}
}

function tqCertText(){
 var nm=S.stage>0?STAGES[S.stage-1][0]:'';
 return 'شهادة طليق: أكمل '+(S.name||'الطفل')+' مرحلة «'+nm+'» ('+ar(S.stage)+' من '+ar(12)+'). الجلسات: '+ar(S.sessions)+' · النجوم: '+ar(S.stars)+'.'}
function tqDrawCert(cv){
 var x=cv.getContext('2d'),W=cv.width,H=cv.height;
 var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#FDF6E4');g.addColorStop(1,'#E8F4F1');
 x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle='#15968C';x.lineWidth=6;
 if(x.roundRect){x.beginPath();x.roundRect(18,18,W-36,H-36,26);x.stroke();}else{x.strokeRect(18,18,W-36,H-36)}
 x.strokeStyle='#F0D49A';x.lineWidth=2;
 if(x.roundRect){x.beginPath();x.roundRect(30,30,W-60,H-60,20);x.stroke();}else{x.strokeRect(30,30,W-60,H-60)}
 /* star */
 function star(cx,cy,R,r){x.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r:R;var px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr;if(i)x.lineTo(px,py);else x.moveTo(px,py)}x.closePath();
  var sg=x.createLinearGradient(cx,cy-R,cx,cy+R);sg.addColorStop(0,'#FFE194');sg.addColorStop(1,'#E39A16');x.fillStyle=sg;x.fill()}
 star(W/2,150,58,26);
 x.textAlign='center';x.direction='rtl';
 x.fillStyle='#0A5F59';x.font='800 44px Tahoma,Arial';x.fillText('شهادة اجتهاد',W/2,260);
 x.fillStyle='#1F2D3D';x.font='800 38px Tahoma,Arial';x.fillText(S.name||'الطفل',W/2,330);
 x.fillStyle='#5F6E7E';x.font='700 26px Tahoma,Arial';
 var nm=S.stage>0?STAGES[S.stage-1][0]:'';
 x.fillText('أتمّ مرحلة «'+nm+'» من رحلة طليق',W/2,390);
 x.fillText('المرحلة '+ar(S.stage)+' من '+ar(12),W/2,440);
 x.fillStyle='#0E7C74';x.font='700 24px Tahoma,Arial';
 x.fillText('الجلسات: '+ar(S.sessions)+'   ·   النجوم: '+ar(S.stars),W/2,495);
 x.fillStyle='#8A99A6';x.font='700 22px Tahoma,Arial';
 var d=new Date();x.fillText(ar(d.getDate())+'/'+ar(d.getMonth()+1)+'/'+ar(d.getFullYear()),W/2,548);
 x.fillStyle='#15968C';x.font='800 28px Tahoma,Arial';x.fillText('طُليق',W/2,H-52)}
function tqCertOv(){
 tqOv('<h2 style="margin:0 0 10px">شَهادة الإنجاز</h2>'+
 '<canvas id="tqcvc" class="tqcert" width="640" height="640"></canvas>'+
 '<div class="tqcrow"><button class="btn" data-tq="certdl">حِفظ الصورة</button>'+
 '<button class="btn alt" data-tq="certwa">واتساب</button></div>'+
 '<button class="btn alt" data-tq="close" style="margin-top:8px">إغلاق</button>'+
 '<a id="tqwal" href="https://wa.me/?text='+encodeURIComponent(tqCertText())+'" target="_blank" rel="noopener" style="display:none">w</a>');
 var cv=document.getElementById('tqcvc');if(cv)tqDrawCert(cv)}

/* ---------- 4) daily-session reminder ---------- */
function tqRemCard(){
 return '<div class="card"><div class="row"><div class="grow"><div class="b2">تذكير جلسة اليوم</div>'+
 '<p class="mut">بطاقة على الصفحة الرئيسية تذكّر بالجلسة إذا لم تُنجَز بعد.</p></div>'+ic('cal','ic big')+'</div>'+
 '<button class="btn alt sm" data-tq="rem" style="margin-top:10px">'+(S.tq.rem?'مُفعَّل · اضغط للإيقاف':'مُوقَف · اضغط للتفعيل')+'</button></div>'}
function tqRemBanner(){
 if(!S.tq.rem)return '';
 if(S.tq.lastSesDay===today())return '';
 return '<div class="tqbanner"><div class="b2" style="color:#8A5A1B">جلسة اليوم لم تُنجَز بعد</div>'+
 '<p class="mut" style="margin:4px 0 10px">عشر دقائق هادئة تكفي. الهدوء أهم من الإنجاز.</p>'+
 '<button class="btn sm" data-go="#/session">لنبدأ الجلسة</button></div>'}

/* ---------- 5) tip of the day for parents (from FAQ) ---------- */
function tqTip(){
 var doy=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
 var f=FAQ[doy%FAQ.length];
 return '<div class="card flat tqtip"><div class="b2">نصيحة اليوم للوالدين</div>'+
 '<p class="mut" style="margin-top:4px"><b>'+f[0]+'</b></p>'+
 '<p class="mut" style="margin-top:4px">'+f[1]+'</p></div>'}

/* ---------- 2) animated mouth demo before speaking steps ---------- */
function tqMouth(){
 return '<div class="card tqmouth"><div class="b2">شاهد الفم أوّلًا</div>'+
 '<svg viewBox="0 0 200 140" aria-hidden="true">'+
 '<defs><linearGradient id="tqlip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E89B90"/><stop offset="1" stop-color="#C96A5E"/></linearGradient>'+
 '<linearGradient id="tqtg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2A9A0"/><stop offset="1" stop-color="#D97B72"/></linearGradient></defs>'+
 '<circle cx="100" cy="70" r="64" fill="#FBE9D8"/>'+
 '<path d="M52 66 Q100 46 148 66 Q100 62 52 66 Z" fill="url(#tqlip)"/>'+
 '<g class="tqm-jaw">'+
 '<path d="M52 66 Q100 116 148 66 Q100 84 52 66 Z" fill="#8A3B34"/>'+
 '<path class="tqm-tongue" d="M76 84 Q100 72 124 84 Q118 102 100 102 Q82 102 76 84 Z" fill="url(#tqtg)"/>'+
 '<path d="M52 66 Q100 116 148 66 Q100 78 52 66 Z" fill="none" stroke="url(#tqlip)" stroke-width="7" stroke-linecap="round"/>'+
 '</g>'+
 '<rect x="70" y="60" width="60" height="10" rx="5" fill="#FFFDF8"/>'+
 '</svg>'+
 '<div class="mut" id="tqmcap" style="text-align:center;margin-top:8px;font-weight:700">الشفتان مرتاحتان</div>'+
 '<button class="btn alt sm" data-tq="mouth" style="margin-top:8px">أُعيد الحركة</button></div>'}
var TQCAPS=['الشفتان مرتاحتان','اللسان يهدأ خلف الأسنان','البداية خفيفة بلا دفع'];
function tqMouthPlay(){
 var box=document.querySelector('.tqmouth');if(!box)return;
 box.classList.remove('tqgo');void box.offsetWidth;box.classList.add('tqgo');
 var cap=document.getElementById('tqmcap');
 TQCAPS.forEach(function(c,k){setTimeout(function(){var el=document.getElementById('tqmcap');if(el)el.textContent=c},k*850)})}

/* ---------- view wrappers ---------- */
var _vHome=vHome;
vHome=function(){var h=_vHome();tqTrack();
 var b=tqRemBanner();if(b)h=h.replace('<main>','<main>'+b);
 return h};
var _vSession=vSession;
vSession=function(){var h=_vSession();tqTrack();
 var n=S.steps.today||0;
 if(n>=2&&n<=4)h=h.replace('<button class="btn" data-step',tqMouth()+'<button class="btn" data-step');
 h=h.replace(/<\/main>\s*$/,tqTip()+'</main>');
 setTimeout(tqMouthPlay,400);
 return h};
var _vMic=vMic;
vMic=function(){var h=_vMic();tqTrack();return h};
var _vJourney=vJourney;
vJourney=function(){var h=_vJourney();tqTrack();
 if(S.stage>0)h=h.replace('</main>','<button class="btn alt" data-tq="cert" style="margin-top:2px">شهادة المرحلة '+ar(S.stage)+'</button></main>');
 return h};
var _vPar=vPar;
vPar=function(){var h=_vPar();tqTrack();
 h=h.replace('<button class="btn alt" id="reset">',tqRemCard()+'<button class="btn alt" id="reset">');
 return h};

/* ---------- 1) recording auto-playback + instant feedback ---------- */
var tqMO=new MutationObserver(function(){
 var a=document.querySelector('#recplay audio:not([data-tqp])');
 if(a){a.setAttribute('data-tqp','1');
  try{var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}
  S.stars++;save();
  setTimeout(function(){
   tqOv(tqBurst()+'<h2 style="margin:0 0 6px">أَحسَنت!</h2>'+
   '<p class="mut" style="margin:0 0 14px">سَمِعنا صَوتَك. نَجمة جَديدة في رَصيدك</p>'+
   '<button class="btn" data-tq="close">أُكمل</button>')},300)}});
tqMO.observe(document.body,{childList:true,subtree:true});

/* ---------- clicks ---------- */
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-tq]');if(!t)return;
 var a=t.getAttribute('data-tq');
 if(a==='close'){tqCloseOv();return}
 if(a==='cert'){tqCertOv();return}
 if(a==='certdl'){var cv=document.getElementById('tqcvc');if(!cv)return;
  var l=document.createElement('a');l.download='shahadat-taleeq.png';l.href=cv.toDataURL('image/png');l.click();return}
 if(a==='certwa'){var w=document.getElementById('tqwal');if(w)w.click();return}
 if(a==='mouth'){tqMouthPlay();return}
 if(a==='rem'){S.tq.rem=!S.tq.rem;save();render();return}
});
})();

;(function(){try{var s=document.createElement('script');s.src='care.js?v=1';document.body.appendChild(s)}catch(e){}})();
