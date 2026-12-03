/* Taleeq add-on: مذكرة الطلاقة (parent evening diary). Loaded after tfx.js; shares the app globals (S, save, ar, esc, head, go, render, route). */
(function(){
'use strict';
if(window.__tqd)return;window.__tqd=1;

var QA=['كان الكلام سهلًا','كان الكلام عاديًّا','كان فيه صعوبة أكثر من المعتاد'];
var QB=['طلب شيئًا بنفسه','حكى لنا شيئًا من يومه','شارك في حديث العائلة'];
var NOTE_SAFE='هذه ملاحظاتك أنتِ في المساء، وليست قياسًا ولا تشخيصًا. تُقرأ مع الطبيب.';

function DD(){S.tq=S.tq||{};S.tq.diary=S.tq.diary||{};return S.tq.diary}
DD();

function dkey(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function daysAgo(n){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return dkey(d)}
function entry(k){return DD()[k]||null}
var DRAFT=null;

/* entries inside a window of 7 days: from (start) days ago to (start+6) days ago */
function win(start){var out=[];for(var i=start;i<start+7;i++){var e=entry(daysAgo(i));if(e&&e.a!=null)out.push(e)}return out}
function msa(n){return n===1?'مساءً واحدًا':n===2?'مساءين':ar(n)+' مساءات'}
function cnt(list,f){return list.filter(f).length}
function mean(list){return list.length?list.reduce(function(s,e){return s+e.a},0)/list.length:0}

function summary(){
 var w=win(0),p=win(7),n=w.length,l1,l2;
 if(!n){return ['لم تُسجَّل مساءات هذا الأسبوع بعد. دقيقة واحدة في المساء تكفي.','بعد ٣ مساءات أو أكثر يظهر هنا اتجاه الأسبوع.']}
 var x=cnt(w,function(e){return e.a===0}),y=cnt(w,function(e){return e.a===1}),z=cnt(w,function(e){return e.a===2});
 var parts=[];
 if(x)parts.push('سهلًا في '+ar(x));
 if(y)parts.push('عاديًّا في '+ar(y));
 if(z)parts.push('فيه صعوبة في '+ar(z));
 l1='سجّلتِ '+msa(n)+' من أصل ٧، وكان الكلام '+parts.join('، و')+'.';
 if(n<3){l2='بعد ٣ مساءات أو أكثر يظهر هنا اتجاه الأسبوع.'}
 else if(p.length>=3){
  var d=mean(p)-mean(w);
  if(d>=0.3)l2='هذا الأسبوع أقرب إلى السهل مقارنةً بالأسبوع الماضي.';
  else if(d<=-0.3)l2='هذا الأسبوع أصعب قليلًا من الأسبوع الماضي. الأيام تتفاوت، وهذا مألوف، وتُعرَض الصورة كاملة على الطبيب.';
  else l2='هذا الأسبوع قريب من الأسبوع الماضي.';
 } else {
  var bc=[0,0,0];w.forEach(function(e){if(e.b!=null)bc[e.b]++});
  var bi=bc.indexOf(Math.max(bc[0],bc[1],bc[2]));
  l2=bc[bi]?'أكثر لحظة تكرّرت: «'+QB[bi]+'».':'لا لحظات مميّزة مسجّلة هذا الأسبوع، وهذا لا بأس به.';
 }
 return [l1,l2];
}

/* ---------- screen ---------- */
function opt(code,v,label,on){
 return '<button class="opt'+(on?' on':'')+'" data-dq="'+code+'" data-v="'+v+'" style="margin-top:10px"><span class="dot"></span><span class="grow"><b>'+label+'</b></span></button>'}
function vDiary(){
 var k=dkey(),e=entry(k);
 if(!DRAFT||DRAFT.k!==k)DRAFT={k:k,a:e?e.a:null,b:e?e.b:null};
 var ready=DRAFT.a!=null;
 return head('مذكرة الطلاقة','سؤالان في المساء، دقيقة واحدة','#/home')+
 '<main><div class="note">تُجاب في المساء بعيدًا عن الطفل، فلا يشعر أنه مُراقَب. المهم الاتجاه على مدى الأسبوع، لا يومٌ واحد.</div>'+
 '<div class="card"><div class="h2">١. كيف كان الكلام اليوم؟</div>'+
 QA.map(function(t,i){return opt('a',i,t,DRAFT.a===i)}).join('')+'</div>'+
 '<div class="card"><div class="h2">٢. ما أجمل لحظة في كلامه اليوم؟</div><p class="mut" style="margin-top:4px">اختياري. يمكن تركه إن لم تكن هناك لحظة.</p>'+
 QB.map(function(t,i){return opt('b',i,t,DRAFT.b===i)}).join('')+'</div>'+
 (ready?'<button class="btn" data-dq="save">'+(e?'حفظ التعديل':'حفظ مساء اليوم')+'</button>':'<button class="btn alt" data-dq="need">اختاري إجابة السؤال الأول أولًا</button>')+
 '<div class="note v" style="margin-top:12px">'+NOTE_SAFE+'</div></main>'}

/* ---------- cards ---------- */
function homeCard(){
 var e=entry(dkey());
 return '<button class="card tap" data-go="#/diary"><div class="row"><div class="grow"><div class="b2">مذكرة الطلاقة</div>'+
 '<div class="mut">'+(e?'سُجِّل مساء اليوم. اضغطي للتعديل.':'سؤالان في المساء عن كلام اليوم')+'</div></div>'+(e?ic('check','ic big'):ic('cal','ic big'))+'</div></button>'}
function weekCard(){
 var s=summary();
 return '<div class="card"><div class="row"><div class="grow"><div class="b2">مذكرة الأسبوع</div></div>'+ic('cal','ic big')+'</div>'+
 '<p style="margin-top:8px;line-height:1.9">'+s[0]+'</p><p class="mut" style="margin-top:4px;line-height:1.9">'+s[1]+'</p>'+
 '<button class="btn alt sm" data-go="#/diary" style="margin-top:10px">سجّلي مساء اليوم</button>'+
 '<p class="mut" style="margin-top:8px;font-size:12.5px">'+NOTE_SAFE+'</p></div>'}
function reportCard(){
 var rows='';
 for(var wk=0;wk<4;wk++){var w=win(wk*7);
  rows+='<div class="row" style="padding:9px 0;border-bottom:1px solid #EEF3F2"><span class="mut grow">'+(wk===0?'آخر ٧ أيام':'قبلها بـ '+ar(wk)+' '+(wk===1?'أسبوع':'أسابيع'))+'</span><b style="text-align:end">'+
  (w.length?msa(w.length)+': سهل '+ar(cnt(w,function(e){return e.a===0}))+' · عادي '+ar(cnt(w,function(e){return e.a===1}))+' · صعوبة '+ar(cnt(w,function(e){return e.a===2})):'—')+'</b></div>'}
 var s=summary();
 return '<div class="card"><div class="b2">مذكرة الطلاقة (آخر ٢٨ يومًا)</div><p class="mut" style="margin:6px 0">ما سجّله الوالد في المساء. للقراءة مع الطبيب.</p>'+rows+
 '<p class="mut" style="margin-top:8px;line-height:1.9">'+s[0]+' '+s[1]+'</p></div>'}

/* ---------- view wrappers ---------- */
var _vHome=vHome;
vHome=function(){
 if(S.name&&route()==='diary')return vDiary();
 var h=_vHome();
 if(route()!=='home'&&route()!=='')return h;
 var m='<button class="card tap" data-go="#/mission">';
 if(h.indexOf(m)>=0)return h.replace(m,homeCard()+m);
 return h.replace(/<\/main>\s*$/,homeCard()+'</main>')};
var _vMeter=vMeter;
vMeter=function(){var h=_vMeter();
 var m='<div class="grid2"><div class="stat">';
 var i=h.indexOf(m);
 if(i>=0)return h.slice(0,i)+weekCard()+h.slice(i);
 return h.replace('</main>',weekCard()+'</main>')};
var _vReport=vReport;
vReport=function(){var h=_vReport();
 var m='<div class="note">الأرقام تقديرية';
 var i=h.indexOf(m);
 if(i>=0)return h.slice(0,i)+reportCard()+h.slice(i);
 return h.replace('</main>',reportCard()+'</main>')};
var _navHtml=navHtml;
navHtml=function(){var h=_navHtml();return h};

/* ---------- clicks ---------- */
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-dq]');if(!t)return;
 var a=t.getAttribute('data-dq'),v=+t.getAttribute('data-v');
 if(a==='a'){DRAFT.a=v;render();return}
 if(a==='b'){DRAFT.b=(DRAFT.b===v)?null:v;render();return}
 if(a==='need'){return}
 if(a==='save'){if(!DRAFT||DRAFT.a==null)return;
  DD()[DRAFT.k]={a:DRAFT.a,b:DRAFT.b,t:Date.now()};save();DRAFT=null;go('#/home');render();return}
});
})();
