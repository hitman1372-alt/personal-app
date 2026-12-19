
/* اصلاح 1.10.1: سازگاری نوع/مبلغ/تاریخ تراکنش‌های قدیمی در جمع مخارج */
const CATS_ICONS={
  'خوراک':'🍲',
  'حمل‌ونقل':'🚗',
  'خرید':'🛍️',
  'قبوض':'💵',
  'سلامت':'⚕️',
  'تفریح':'🎮',
  'اجاره/قسط':'🏠',
  'سایر':'💰'
};
let CATS=['خوراک','حمل‌ونقل','خرید','قبوض','سلامت','تفریح','اجاره/قسط','سایر'];
const CATI=['حقوق','واریز','درآمد','سود','هدیه','فروش','سایر درآمد'];
const MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const S3H='gift.nodrive.ir',S3B='09391923535main',PFX='Personal/';
const KEYS_LS='personalKeysV1';
function loadKeysFromAndroid(){try{if(typeof Android!=='undefined'&&Android.getS3Keys){const k=Android.getS3Keys();if(k&&k!=='[]'){const p=JSON.parse(k);if(p&&p.length===2&&p[0]&&p[1]){localStorage.setItem(KEYS_LS,JSON.stringify({a:p[0],s:p[1]}));return true}}}}catch(e){}return false}
function saveKeysToAndroid(a,s){try{if(typeof Android!=='undefined'&&Android.saveS3Keys){Android.saveS3Keys(a,s)}}catch(e){}}
function userKeysKey(){return KEYS_LS+'_'+(localStorage.getItem('personalAuthViewAs')||localStorage.getItem('personalAuthCurrent')||'guest')}
function getKeys(){let v=null;try{v=JSON.parse(localStorage.getItem(userKeysKey())||'null')}catch(e){}if(v&&v.a&&v.s)return v;const cu=localStorage.getItem('personalAuthCurrent'),currentUser=authUsersSafe().find(x=>x.username===cu),activeName=localStorage.getItem('personalAuthViewAs')||cu,activeUser=authUsersSafe().find(x=>x.username===activeName);const creatorSession=currentUser?.role==='سازنده'||cu==='hitman.1372';if(creatorSession||!activeUser||activeUser.role==='سازنده'){try{v=JSON.parse(localStorage.getItem(KEYS_LS)||'null')}catch(e){}if(!(v&&v.a&&v.s)){loadKeysFromAndroid();try{v=JSON.parse(localStorage.getItem(KEYS_LS)||'null')}catch(e){}}if(v&&v.a&&v.s){localStorage.setItem(userKeysKey(),JSON.stringify(v));return v}}return null}
function authUsersSafe(){try{return JSON.parse(localStorage.getItem('personalLocalUsersV1')||'[]')}catch(e){return []}}
function resetKeys(){localStorage.removeItem(userKeysKey());localStorage.removeItem(KEYS_LS)}
const K='personalExpV1';let D=JSON.parse(localStorage.getItem(K)||'{"items":[]}');D.rec=D.rec||[];D.bud=D.bud||{v:0,ts:0};D.tasks=D.tasks||[];D.nts=D.nts||[];D.noteCats=D.noteCats||[];D.mem=D.mem||[];D.inst=D.inst||[];D.bills=D.bills||[];D.billSenders=D.billSenders||[];D.billSmsSenders=D.billSmsSenders||[];D.smsSenders=D.smsSenders||[];D.shopping=D.shopping||[];D.shoppingArc=D.shoppingArc||[];D.pending=D.pending||[];D.smsIgnored=D.smsIgnored||[];const _ignoredStartup=new Set(D.smsIgnored.map(x=>String(x?.id||'')));D.pending=D.pending.filter(x=>!_ignoredStartup.has(String(x?.id||'')));D.insurance=D.insurance||[];D.smsRules=D.smsRules||[];D.txCategoryRules=Array.isArray(D.txCategoryRules)?D.txCategoryRules:[];D.smsState=D.smsState||{};D.customCats=D.customCats||[];D.customCatsI=D.customCatsI||[];D.categoryLists=D.categoryLists||{e:[...CATS,...D.customCats],i:[...CATI,...D.customCatsI]};D.hiddenCats=D.hiddenCats||{e:[],i:[]};D.messages=D.messages||[];D.smsRead=D.smsRead||{};D.shopCats=D.shopCats||[];['inst','bills','billSenders','billSmsSenders','smsSenders','smsRules','txCategoryRules','pending','messages','items','rec','insurance','nts','noteCats'].forEach(k=>{if(!Array.isArray(D[k]))D[k]=[]});if(!D.smsState||typeof D.smsState!=='object'||Array.isArray(D.smsState))D.smsState={};try{(function(){let ch=0;const fix=r=>{if(!r||typeof r!=='object')return;const c=String(r.c??r.category??'').trim();if(CATI.includes(c)&&r.ty!=='i'){r.ty='i';ch++}};D.items.forEach(fix);D.rec.forEach(fix);if(ch)localStorage.setItem(K,JSON.stringify(D));})()}catch(e){}const ME_K='personalMeV1',VER='1.10.44';let ME=localStorage.getItem(ME_K)||'';let REAL=ME;let TY='e';let cur=null,TAB=1;
const $=i=>document.getElementById(i);
let lastNav=dayP;
function setAddType(t){const sel=$('ct');if(!sel)return;const previous=sel.value,values=categoryList(t);sel.replaceChildren();values.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;sel.appendChild(o)});sel.disabled=!values.length;sel.value=values.includes(previous)?previous:(values[0]||'');const row=$('customCatRow');if(row)row.style.display='none';const del=$('delCatBtn');if(del)del.style.display='none'}
function toast(m){let t=$('ts');if(!t){t=document.createElement('div');t.id='ts';t.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:10px 16px;border-radius:10px;z-index:20;max-width:90vw';document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',3500)}
function P(title,fn){$('pg').style.display='block';$('pg').innerHTML='<div id="dc"></div>';scrollTo(0,0);if(fn)fn()}
function dayP(){lastNav=dayP;P('امروز',()=>{const t=today(),L=all();const mo=L.filter(x=>{const q=expenseDate(x);return q.y===t.y&&q.m===t.m});const moE=ex(mo).reduce((s,x)=>s+amountValue(x),0);const paid= D.inst.filter(x=>x.paid&&(()=>{const q=expenseDate({y:x.paidY||x.y,m:x.paidM||x.m,d:x.paidD||x.d,ts:x.paidAt||x.ts});return q.y===t.y&&q.m===t.m})());const paidSum=paid.reduce((a,x)=>a+(+x.amount||0),0);$('dc').innerHTML='<button class="card" style="width:100%;text-align:right;color:#fff" onclick="monthDetailsP()"><div style="font-size:14px;margin-bottom:4px">مجموع خرج '+MN[t.m-1]+' · جزئیات</div><div style="font-size:28px;font-weight:bold">'+nf(moE)+' تومان</div><small style="opacity:0.9">'+todayLabel()+'</small></button><button class="card" style="width:100%;text-align:right;color:#fff;background:linear-gradient(135deg,#155e75,#0891b2)" onclick="paidInstallmentsP()"><div style="font-size:14px;margin-bottom:4px">مجموع اقساط پرداخت‌شده این ماه · جزئیات</div><div style="font-size:26px;font-weight:bold">'+nf(paidSum)+' تومان</div><small>تعداد اقساط: '+en2fa(paid.length)+'</small></button><button class="card-btn" onclick="quickExpenseModal()">➕ خرج جدید</button><button class="card-btn" onclick="showShopModal()">🛒 مایحتاج جدید ＋</button>'})}
function monthDetailsP(){const t=today(),items=all().filter(x=>{const q=expenseDate(x);return q.y===t.y&&q.m===t.m&&isExpense(x)}).sort((a,b)=>{const A=expenseDate(a),B=expenseDate(b);return (B.y*10000+B.m*100+B.d)-(A.y*10000+A.m*100+A.d)||Number(b.ts||b.dt||0)-Number(a.ts||a.dt||0)});P('جزئیات مخارج ماه',()=>{let h='<div class="c"><b>مخارج '+MN[t.m-1]+' '+en2fa(t.y)+'</b><div class="big">'+nf(items.reduce((a,x)=>a+amountValue(x),0))+' تومان</div></div><div class="c">';if(!items.length)h+='<p>موردی ثبت نشده است</p>';items.forEach(x=>h+='<div class="it"><div><b>'+esc(x.c||'سایر')+'</b><br><small>'+esc(x.n||'-')+'</small></div><b>'+nf(amountValue(x))+' تومان</b></div>');$('dc').innerHTML=h+'</div>'})}
function paidInstallmentsP(){const t=today(),items=D.inst.filter(x=>x.paid&&(()=>{const q=expenseDate({y:x.paidY||x.y,m:x.paidM||x.m,d:x.paidD||x.d,ts:x.paidAt||x.ts});return q.y===t.y&&q.m===t.m})());P('اقساط پرداخت‌شده ماه',()=>{let h='<div class="c"><b>جمع پرداختی اقساط '+MN[t.m-1]+'</b><div class="big">'+nf(items.reduce((a,x)=>a+(+x.amount||0),0))+' تومان</div></div><div class="c">';if(!items.length)h+='<p>هنوز قسطی در این ماه پرداخت نشده است</p>';items.forEach(x=>h+='<div class="it"><div><b>'+esc(x.name)+'</b><br><small>پرداخت: '+en2fa((x.paidD||x.d)+'/'+(x.paidM||x.m)+'/'+(x.paidY||x.y))+'</small></div><b>'+nf(x.amount)+' تومان</b></div>');$('dc').innerHTML=h+'</div>'})}
function arcP(){
 lastNav=arcP;
 const t=today();
 cur={y:t.y,m:t.m,d:1};
 TAB=1;
 P('بایگانی مخارج',()=>{
  $('pg').innerHTML='<div id="fm"><div class="c expense-form"><div class="expense-form-title">➕ ثبت خرج یا درآمد</div><div class="r"><input id="am" type="text" inputmode="numeric" placeholder="مبلغ (تومان)"><select id="ct" aria-label="دسته‌بندی مخارج"></select></div><div class="r"><input id="nt" placeholder="توضیح (اختیاری)"></div><div class="r"><input id="jd" type="text" inputmode="numeric" placeholder="روز" style="flex:1" value="'+en2fa(t.d)+'"><input id="jm" type="text" inputmode="numeric" placeholder="ماه" style="flex:1" value="'+en2fa(t.m)+'"><input id="jy" type="text" inputmode="numeric" placeholder="سال" style="flex:1.2" value="'+en2fa(t.y)+'"></div><div class="r" style="font-size:13px;gap:6px"><label style="flex:1;display:flex;align-items:center;gap:4px"><input type="radio" name="nty" value="e" checked onchange="setAddType(\'e\')"> خرج</label><label style="flex:1;display:flex;align-items:center;gap:4px"><input type="radio" name="nty" value="i" onchange="setAddType(\'i\')"> درآمد</label></div><div class="r"><button class="p" onclick="add()">➕ ثبت</button><label style="flex:1;display:flex;align-items:center;gap:4px;font-size:13px"><input type="checkbox" id="rc" style="padding:0"> تکراری ماهانه</label></div></div></div><div id="vw"><div class="r tabs"><button id="t1" onclick="tab(1)">امروز</button><button id="t2" onclick="tab(2)">ماه</button><button id="t3" onclick="tab(3)">همه موارد</button><button id="t4" onclick="tab(4)">تنظیمات</button></div><div id="v1"></div><div id="v2" style="display:none"></div><div id="v3" style="display:none"></div><div id="v4" style="display:none"></div></div>';
  setAddType('e');
  render();
 });
}
function newP(){quickExpenseModal()}
function quickExpenseModal(){const t=today(),m=document.createElement('div');m.className='modal-overlay';m.innerHTML='<div class="modal expense-modal"><h3>➕ ثبت خرج جدید</h3><input id="qAmt" type="text" inputmode="numeric" placeholder="مبلغ (تومان)"><select id="qCat" style="width:100%;margin:6px 0"></select><input id="qNote" placeholder="توضیحات (اختیاری)"><div class="r"><input id="qDay" inputmode="numeric" placeholder="روز" value="'+en2fa(t.d)+'"><input id="qMonth" inputmode="numeric" placeholder="ماه" value="'+en2fa(t.m)+'"><input id="qYear" inputmode="numeric" placeholder="سال" value="'+en2fa(t.y)+'"></div><div class="r"><button class="p" onclick="saveQuickExpense()">ثبت خرج</button><button onclick="this.closest(\'.modal-overlay\').remove()">لغو</button></div></div>';document.body.appendChild(m);fillCategorySelect('qCat','e');setTimeout(()=>$('qAmt')?.focus(),80)}
function saveQuickExpense(){const a=Number(fa2en($('qAmt').value).replace(/[,٬]/g,'')),c=$('qCat').value,n=$('qNote').value.trim(),d=Number(fa2en($('qDay').value)),m=Number(fa2en($('qMonth').value)),y=Number(fa2en($('qYear').value));if(!a||a<=0||!c||!d||d<1||d>31||!m||m<1||m>12||!y||y<1300||y>1500){toast('مبلغ، دسته‌بندی یا تاریخ معتبر نیست');return}const g=j2g(y,m,d);D.items.push({id:'quick-'+Date.now()+'-'+Math.random().toString(36).slice(2),ts:Date.now(),dt:new Date(g[0],g[1]-1,g[2]).getTime(),a,c,n,ty:'e',y,m,d});save();document.querySelector('.modal-overlay')?.remove();toast('خرج با موفقیت ثبت شد');dayP()}
function go(p){if(p==='noti'){noti()}else if(p==='kart'){kart()}else if(p==='banking'){bankingP()}else if(p==='sync'){syncPage()}else if(p==='shop'){shoppingP()}else if(p==='files'){personalFilesP()}}
function syncPage(){lastNav=syncPage;P('همگام‌سازی',()=>{const hasKeys=!!getKeys();let h='<div class="c"><b>همگام‌سازی اطلاعات</b><p style="color:#666;font-size:13px">برای همگام‌سازی اطلاعات، کلیدهای S3 خود را وارد کنید:</p><input id="ka" placeholder="کلید دسترسی (Access Key)"><input id="ks" type="password" placeholder="کلید امنیتی (Secret Key)"><button class="p" onclick="const a=$(\'ka\').value.trim(),s=$(\'ks\').value.trim();if(!a||!s){toast(\'هر دو کلید الزامی است\');return}localStorage.setItem(userKeysKey(),JSON.stringify({a,s}));toast(\'ذخیره شد ✅\');sync()">ذخیره و همگام‌سازی</button>'+(hasKeys?'<button class="card-btn" onclick="sync()">🔄 همگام‌سازی</button><button class="card-btn" onclick="verifyS3()">🔍 بررسی فایل S3</button><button class="card-btn" onclick="if(confirm(\'کلیدها حذف شوند؟\')){resetKeys();toast(\'پاک شد\');syncPage()}">حذف کلیدها</button>':'')+'</div>';h+='<div class="c" style="color:#666;font-size:12px"><b>نسخه '+VER+'</b><br>✅ ذخیره خودکار در فضای ابری پس از هر تغییر<br>✅ بازیابی اطلاعات پروفایل هنگام ورود<br>✅ ذخیره خودکار کلیدها<br><br><b>موارد این پروفایل:</b><br>مخارج: '+D.items.length+' | اقساط: '+D.inst.length+' | قبوض: '+D.bills.length+' | خرید: '+D.shopping.length+'<br><br><b>مهم:</b> در این نسخه کلید S3 بین کاربران مشترک است؛ جداسازی پوشه‌ها در سطح برنامه انجام می‌شود و کاربر دارای همان کلید از نظر فنی می‌تواند به فایل سایر کاربران نیز دسترسی پیدا کند.</div>';$('dc').innerHTML=h})}
function esc(h){return String(h??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;')}
function nf(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function fa2en(s){return s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))}
function en2fa(s){return s.toString().replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}
function persianParts(date){const f=new Intl.DateTimeFormat('en-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});const p=Object.fromEntries(f.formatToParts(date).map(x=>[x.type,x.value]));return[Number(p.year),Number(p.month),Number(p.day)]}
function today(){const j=persianParts(new Date());return{y:j[0],m:j[1],d:j[2]}}
function todayLabel(){const t=today();return 'امروز '+en2fa(t.d)+' '+MN[t.m-1]+' '+en2fa(t.y)+' · '+new Date().toLocaleDateString('fa-IR',{weekday:'long'})}
function g2j(gy,gm,gd){return persianParts(new Date(gy,gm-1,gd,12))}
function j2g(jy,jm,jd){const start=new Date(jy+621,0,1,12);for(let i=0;i<370;i++){const q=new Date(start.getTime()+i*86400000),p=persianParts(q);if(p[0]===jy&&p[1]===jm&&p[2]===jd)return[q.getFullYear(),q.getMonth()+1,q.getDate()]}return[jy+621,3,21]}

// ---------- v1.10.18: تبدیل تاریخ و وضعیت قسط ----------
function gregToJalali(gy,gm,gd){return g2j(gy,gm,gd)}
function jalaliToGreg(jy,jm,jd){return j2g(jy,jm,jd)}
function gregToJalaliStr(d){const p=g2j(d.getFullYear(),d.getMonth()+1,d.getDate());return p[0]+'/'+p[1]+'/'+p[2]}
function jToday12(){const t=today(),g=j2g(t.y,t.m,t.d);return new Date(g[0],g[1]-1,g[2],12)}
function calcInstStatus(ins){
 const g=j2g(ins.y,ins.m,ins.d),due=new Date(g[0],g[1]-1,g[2],12);
 const days=Math.round((due-jToday12())/86400000);
 const count=Number(ins.count)||0,paidCount=Number(ins.paidCount)||0;
 const remain=count?Math.max(0,count-paidCount):0;
 let label,color;
 if(days<0){label='گذشته · '+en2fa(Math.abs(days))+' روز';color='#dc2626'}
 else if(days===0){label='سررسید امروز';color='#dc2626'}
 else if(days<=3){label=en2fa(days)+' روز مانده';color='#ea580c'}
 else if(days<=7){label=en2fa(days)+' روز مانده';color='#ca8a04'}
 else {label=en2fa(days)+' روز مانده';color='#0f766e'}
 return {days,label,color,due,remain,remainingAmount:remain*(Number(ins.amount)||0),nextText:gregToJalaliStr(due)}
}
function instSummary(){
 const act=(D.inst||[]).filter(x=>!x.paid);
 let amount=0,count=0;
 act.forEach(x=>{const st=calcInstStatus(x);amount+=st.remainingAmount||Number(x.amount)||0;count+=st.remain||1});
 return {amount,count,items:act.length};
}
function expenseDate(x){
 // تاریخ شمسی ثبت‌شده، مرجع اصلی است؛ dt/ts ممکن است در داده‌های قدیمی زمان ایجاد رکورد باشد.
 const num=v=>Number(fa2en(String(v??'')).replace(/[^0-9.-]/g,''));
 const y=num(x.y??x.jy),m=num(x.m??x.jm),d=num(x.d??x.jd);
 if(y>=1300&&y<=1500&&m>=1&&m<=12&&d>=1&&d<=(m<=6?31:m<=11?30:30))return{y,m,d};
 const raw=x.dt??x.date??x.timestamp??x.ts;
 let date=null;
 if(typeof raw==='string'&&!/^\\d+(\\.\\d+)?$/.test(raw)){const parsed=Date.parse(raw);if(Number.isFinite(parsed))date=new Date(parsed)}
 else {const stamp=num(raw);if(Number.isFinite(stamp)&&stamp>0)date=new Date(stamp<100000000000?stamp*1000:stamp)}
 if(date&&!Number.isNaN(date.getTime())){const p=persianParts(date);return{y:p[0],m:p[1],d:p[2]}}
 const p=persianParts(new Date());return{y:p[0],m:p[1],d:p[2]};
}
function transactionType(x){
 if(!x||typeof x!=='object')return'';
 const raw=x.ty??x.type??x.kind??x.transactionType??x.direction??x.transaction_type??'';
 const v=String(raw).trim().toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک');
 const INC=['i','income','credit','in','incoming','deposit','واریز','درآمد','دریافتی','ورودی'];
 const EXP=['e','expense','expenses','cost','debit','out','outgoing','withdrawal','payment','مصرف','مصارف','خرج','هزینه','هزینه‌ها','مخارج','برداشت','پرداخت','خروجی'];
 const rawInc=INC.includes(v)||x.isIncome===true||x.income===true;
 const rawExp=EXP.includes(v)||x.isExpense===true||x.expense===true;
 // دسته‌بندی حرف آخر را می‌زند: «درآمد» هیچ‌وقت خرج حساب نمی‌شود حتی اگر ty اشتباه ذخیره شده باشد.
 const cat=String(x.c??x.category??x.cat??'').trim().replace(/ي/g,'ی').replace(/ك/g,'ک');
 if(typeof CATI!=='undefined'&&CATI.includes(cat))return'i';
 if(['درآمد','درآمدی','حقوق','واریز','سود','هدیه','فروش','افتتاحیه','واریز نقدی','سایر درآمد'].includes(cat))return'i';
 if(rawInc)return'i';
 if(rawExp)return'e';
 if(typeof CATS!=='undefined'&&CATS.includes(cat))return'e';
 if(amountValue(x)>0)return'e';
 return'';
}
function amountValue(x){
 if(!x||typeof x!=='object')return 0;
 // داده‌های قدیمی ممکن است a=0 داشته باشند اما مبلغ واقعی در amount یا فیلدهای هم‌نام باشد.
 const keys=['amount','a','amt','mablagh','مبلغ','amountToman','mablaghToman','totalAmount','transactionAmount','price','sum','total','cost','value','debit','out'];
 const parse=v=>{
  if(v===null||v===undefined||typeof v==='object')return 0;
  let s=fa2en(String(v)).replace(/[٬،,\s]/g,'').replace(/[^0-9.-]/g,'');
  const n=Number(s);return Number.isFinite(n)&&n>0?n:0;
 };
 for(const k of keys){const n=parse(x[k]);if(n>0)return n}
 // بعضی نسخه‌های قدیمی مبلغ را داخل شیء تو در تو نگه می‌داشتند.
 for(const k of ['data','transaction','details','meta'])if(x[k]&&typeof x[k]==='object'){
  const n=amountValue(x[k]);if(n>0)return n;
 }
 return 0;
}
function isExpense(x){return transactionType(x)==='e'}
function isIncome(x){return transactionType(x)==='i'}
function normalizeTransaction(x){
 if(!x||typeof x!=='object')return null;
 const o={...x};
 const recoveredAmount=amountValue(o);
 if(recoveredAmount>0&&(!(Number(fa2en(String(o.a??0)))>0)))o.a=recoveredAmount;
 if(o.ty===undefined||o.ty==='')o.ty=transactionType(o);
 if(o.y===undefined&&o.jy!==undefined)o.y=o.jy;
 if(o.m===undefined&&o.jm!==undefined)o.m=o.jm;
 if(o.d===undefined&&o.jd!==undefined)o.d=o.jd;
 if(o.id===undefined||o.id===null||o.id===''){
  const q=expenseDate(o);o.id='legacy-'+[q.y,q.m,q.d,transactionType(o),amountValue(o),String(o.c??o.category??''),String(o.n??o.note??'')].join('|');
 }
 return o;
}
function mergeRecords(localRows,cloudRows){
 const out=[],seen=new Map();
 const occurrence={local:new Map(),cloud:new Map()};
 const add=(raw,source)=>{
  const x=normalizeTransaction(raw);if(!x)return;
  if(raw.id===undefined||raw.id===null||raw.id===''){const base=[expenseDate(x).y,expenseDate(x).m,expenseDate(x).d,transactionType(x),amountValue(x),String(x.c??x.category??''),String(x.n??x.note??'')].join('|');const n=(occurrence[source].get(base)||0)+1;occurrence[source].set(base,n);x.id='legacy-'+base+'#'+n;}
  const id=String(x.id);
  const old=seen.get(id);
  if(!old){seen.set(id,{x,source});out.push(x);return}
  const oldStamp=Number(old.x.updatedAt||old.x.modifiedAt||old.x.ts||old.x.dt||0);
  const newStamp=Number(x.updatedAt||x.modifiedAt||x.ts||x.dt||0);
  const preferred=newStamp>=oldStamp?x:old.x;
  // Keep a valid archived state and non-empty legacy fields if the newer copy omitted them.
  const merged={...old.x,...x,...preferred};
  ['y','m','d','a','ty','c','n','dt','ts','arc'].forEach(k=>{
   if((merged[k]===undefined||merged[k]===null||merged[k]==='')&&old.x[k]!==undefined)merged[k]=old.x[k];
   if((merged[k]===undefined||merged[k]===null||merged[k]==='')&&x[k]!==undefined)merged[k]=x[k];
  });
  const idx=out.findIndex(z=>String(z.id)===id);if(idx>=0)out[idx]=merged;seen.set(id,{x:merged,source});
 };
 (localRows||[]).forEach(x=>add(x,'local'));
 (cloudRows||[]).forEach(x=>add(x,'cloud'));
 return out;
}
function live(){return D.items.filter(x=>!x.arc)}
function all(){return D.items}
function ex(a){return a.filter(isExpense)}
function inc(a){return a.filter(isIncome)}
function dataKey(){return K+'_'+(localStorage.getItem('personalAuthViewAs')||localStorage.getItem('personalAuthCurrent')||'legacy')}
let cloudSaveTimer=null,cloudSaveBusy=false,cloudSaveAgain=false;
function profileHasData(x){if(!x||typeof x!=='object')return false;return ['items','rec','inst','bills','shopping','shoppingArc','pending','smsIgnored','smsRules','txCategoryRules','tasks','nts','noteCats','mem','insurance','messages','smsSenders','billSenders','billSmsSenders','shopCats','customCats','customCatsI'].some(k=>Array.isArray(x[k])&&x[k].length>0)||!!(x.bud&&Number(x.bud.v)>0)||!!(x.categoryLists&&(x.categoryLists.e?.length>(CATS?.length||0)||x.categoryLists.i?.length>(CATI?.length||0)))}
function mergeProfileArrays(local,cloud){const out=Object.assign(emptyData(),cloud||{});out.items=mergeRecords((local?.items||[]),(cloud?.items||[]));const keys=['rec','tasks','nts','noteCats','mem','inst','bills','billSenders','billSmsSenders','smsSenders','smsIgnored','shopping','shoppingArc','pending','insurance','smsRules','txCategoryRules','messages'];keys.forEach(k=>{const a=Array.isArray(local?.[k])?local[k]:[],b=Array.isArray(cloud?.[k])?cloud[k]:[],m=new Map();const keyOf=x=>String(x?.id??x?.ref??x?.name??x?.number??JSON.stringify(x));a.forEach(x=>m.set(keyOf(x),x));b.forEach(x=>{const id=keyOf(x);m.set(id,m.has(id)?{...m.get(id),...x}:x)});out[k]=Array.from(m.values())});const ignoredIds=new Set((out.smsIgnored||[]).map(x=>String(x?.id||'')));out.pending=(out.pending||[]).filter(x=>!ignoredIds.has(String(x?.id||'')));out.smsState={...(local?.smsState||{}),...(cloud?.smsState||{})};out.smsRead={...(local?.smsRead||{}),...(cloud?.smsRead||{})};out.bud=(Number(cloud?.bud?.ts||0)>=Number(local?.bud?.ts||0)?cloud?.bud:local?.bud)||{v:0,ts:0};out.categoryLists={e:Array.from(new Set([...(cloud?.categoryLists?.e||CATS),...(local?.categoryLists?.e||[])])),i:Array.from(new Set([...(cloud?.categoryLists?.i||CATI),...(local?.categoryLists?.i||[])]))};out.hiddenCats={e:Array.from(new Set([...(cloud?.hiddenCats?.e||[]),...(local?.hiddenCats?.e||[])])),i:Array.from(new Set([...(cloud?.hiddenCats?.i||[]),...(local?.hiddenCats?.i||[])]))};return out}
function save(){localStorage.setItem(dataKey(),JSON.stringify(D));const u=localStorage.getItem(AUTH_VIEW)||localStorage.getItem(AUTH_CUR)||'guest';if(localStorage.getItem(AUTH_CUR)){localStorage.setItem('personalCloudPending_'+u,'1');updateOfflineStatus();clearTimeout(cloudSaveTimer);cloudSaveTimer=setTimeout(()=>{if(navigator.onLine)cloudSaveProfile();else updateOfflineStatus()},1200)}}
async function backupCloudProfile(username,raw){const stamp=Date.now(),backupKey='users/'+encodeURIComponent(username)+'/backups/data-'+stamp+'.json';try{localStorage.setItem('personalLastCloudBackup_'+username,raw.slice(0,3500000))}catch(e){}const b=await s3('PUT',backupKey,raw);if(!b||!b.ok)throw Error('پشتیبان‌گیری از نسخه قبلی فضای ابری انجام نشد؛ برای جلوگیری از حذف اطلاعات، ذخیره جدید متوقف شد')}
function cloudProfileAliases(username){
 const raw=String(username||'').trim();
 const lower=raw.toLowerCase();
 const title=lower?lower.charAt(0).toUpperCase()+lower.slice(1):'';
 return Array.from(new Set([raw,lower,title].filter(Boolean)));
}
function cloudProfileScore(data){
 if(!data||typeof data!=='object')return 0;
 return ['items','rec','tasks','nts','noteCats','mem','inst','bills','shopping','shoppingArc','pending','insurance','messages','smsRules','txCategoryRules','smsSenders','billSenders','billSmsSenders','shopCats','smsIgnored'].reduce((n,k)=>n+(Array.isArray(data[k])?data[k].length:0),0)
 +(data.bud&&Number(data.bud.v)>0?1:0);
}
function mergeCloudExtraArrays(target,source){
 for(const k of ['shopCats','smsIgnored','customCats','customCatsI']){
  const a=Array.isArray(target[k])?target[k]:[],b=Array.isArray(source?.[k])?source[k]:[];
  const m=new Map();
  [...a,...b].forEach(x=>m.set(String(x?.id??x?.ref??x?.name??JSON.stringify(x)),x));
  target[k]=Array.from(m.values());
 }
 target.smsState={...(target.smsState||{}),...(source?.smsState||{})};
 target.smsRead={...(target.smsRead||{}),...(source?.smsRead||{})};
 return target;
}
async function cloudWriteMergedProfile(username,localData,allowCreate){
 const aliases=cloudProfileAliases(username),found=[];
 for(const candidate of aliases){
  const key='users/'+encodeURIComponent(candidate)+'/data.json';
  const g=await s3('GET',key);
  if(!g)throw Error('پاسخ فضای ابری دریافت نشد؛ هیچ داده‌ای بازنویسی نشد');
  if(g.status===404)continue;
  if(!g.ok)throw Error('خواندن مسیر '+candidate+' ناموفق بود: HTTP '+g.status+'؛ هیچ داده‌ای بازنویسی نشد');
  const raw=await g.text();let data;
  try{data=JSON.parse(raw)}catch(e){throw Error('فایل '+candidate+' JSON معتبر نیست؛ هیچ داده‌ای بازنویسی نشد')}
  if(!data||!Array.isArray(data.items))throw Error('ساختار فایل '+candidate+' معتبر نیست؛ هیچ داده‌ای بازنویسی نشد');
  found.push({username:candidate,key,raw,data,score:cloudProfileScore(data)});
 }
 if(!found.length&&(!allowCreate||!profileHasData(localData)))return{saved:false,missing:true};
 found.sort((a,b)=>b.score-a.score);
 let merged=Object.assign(emptyData(),localData||{});
 if(found.length){
  // Start with the richest remote profile, then merge every alias so no account's records are discarded.
  merged=mergeProfileArrays(merged,found[0].data);
  merged=mergeCloudExtraArrays(merged,found[0].data);
  for(const entry of found.slice(1)){
   merged=mergeProfileArrays(merged,entry.data);
   merged=mergeCloudExtraArrays(merged,entry.data);
  }
 }
 // The S3 secret embedded in an old profile export is not application data and must never be copied.
 delete merged.s3;
 // Back up every existing alias before writing either destination.
 for(const entry of found)await backupCloudProfile(entry.username,entry.raw);
 const writeNames=aliases.length>1?aliases.slice(0,2):aliases;
 const results=[];
 for(const candidate of writeNames){
  const payload=JSON.stringify({...merged,_meta:{username:candidate,updatedAt:Date.now(),schema:5,backupBeforeWrite:found.length>0,mirroredAliases:writeNames,sourceUsername:found[0]?.username||username}});
  const put=await s3('PUT','users/'+encodeURIComponent(candidate)+'/data.json',payload);
  if(!put||!put.ok)throw Error('ذخیره اطلاعات برای '+candidate+' ناموفق بود: HTTP '+(put?.status||'network')+'؛ نسخه‌های پشتیبان حفظ شدند');
  results.push(candidate);
 }
 return{saved:true,data:merged,mirrored:results};
}
async function cloudSaveProfile(){if(!getKeys()||!localStorage.getItem(AUTH_CUR))return;if(cloudSaveBusy){cloudSaveAgain=true;return}cloudSaveBusy=true;try{const reg=await cloudUsersRead();const me=localStorage.getItem(AUTH_CUR);const cloudUser=reg?.users?.find(x=>String(x.username).toLowerCase()===String(me).toLowerCase());const localUser=authUsers().find(x=>String(x.username).toLowerCase()===String(me).toLowerCase());if(!cloudUser||cloudUser.active===false||reg?.revokedDevices?.some(x=>x.id===currentDeviceId()&&String(x.username).toLowerCase()===String(me).toLowerCase())||cloudUser.hash!==localUser?.hash)throw Error('حساب یا دستگاه مجاز نیست');const u=localStorage.getItem(AUTH_VIEW)||me;const result=await cloudWriteMergedProfile(u,D,true);if(result.saved){D=result.data;saveLocalOnly();localStorage.setItem('personalCloudLastSave_'+u,Date.now());localStorage.removeItem('personalCloudPending_'+u);updateOfflineStatus()}else if(result.missing){localStorage.setItem('personalCloudPending_'+u,'1')}}catch(e){localStorage.setItem('personalCloudPending_'+(localStorage.getItem(AUTH_VIEW)||localStorage.getItem(AUTH_CUR)),'1');console.warn('Cloud save skipped:',e?.message||e);updateOfflineStatus()}finally{cloudSaveBusy=false;if(cloudSaveAgain){cloudSaveAgain=false;cloudSaveProfile()}}}
async function cloudLoadProfile(username){
 clearTimeout(cloudSaveTimer);
 const names=Array.from(new Set([String(username||''),String(username||'').toLowerCase(),String(username||'').toUpperCase()])).filter(Boolean);
 let chosen=null,firstEmpty=null;
 for(const candidate of names){
  const key='users/'+encodeURIComponent(candidate)+'/data.json';
  const r=await s3('GET',key);
  if(!r)throw Error('پاسخ فضای ابری دریافت نشد');
  if(r.status===404)continue;
  if(!r.ok)throw Error('بارگیری اطلاعات ابری: '+r.status);
  const raw=await r.text();let data;
  try{data=JSON.parse(raw)}catch(e){throw Error('فایل اطلاعات ابری قابل خواندن نیست؛ نسخه گوشی حفظ شد')}
  if(!data||!Array.isArray(data.items))throw Error('ساختار فایل ابری معتبر نیست؛ نسخه گوشی حفظ شد');
  const item={username:candidate,key,raw,data};
  if(profileHasData(data)){chosen=item;break}
  if(!firstEmpty)firstEmpty=item;
 }
 if(!chosen)chosen=firstEmpty;
 if(!chosen){window.__cloudProfileMissing=true;return false}
 const targetKey='users/'+encodeURIComponent(username)+'/data.json';
 const local=Object.assign(emptyData(),D||{});
 D=mergeProfileArrays(local,chosen.data);migratePendingAmounts();
 saveLocalOnly();
 let backedUp=false;
 try{
  await backupCloudProfile(chosen.username,chosen.raw);
  if(chosen.key!==targetKey){
   const target=await s3('GET',targetKey);
   if(!target)throw Error('پاسخ مسیر حساب فعلی دریافت نشد');
   if(target.status!==404){
    if(!target.ok)throw Error('خواندن مسیر حساب فعلی ناموفق بود: HTTP '+target.status);
    const targetRaw=await target.text();
    try{const parsed=JSON.parse(targetRaw);if(!parsed||!Array.isArray(parsed.items))throw Error('ساختار مسیر حساب فعلی معتبر نیست')}catch(e){throw Error('فایل مسیر حساب فعلی معتبر نیست؛ نسخه ابری بازنویسی نشد')}
    await backupCloudProfile(username,targetRaw);
   }
  }
  backedUp=true;
 }catch(backupErr){console.warn('Cloud backup skipped; remote data was not overwritten:',backupErr?.message||backupErr)}
 if(backedUp){
  const put=await s3('PUT',targetKey,JSON.stringify({...D,_meta:{username,updatedAt:Date.now(),schema:5,mergedFrom:'case-insensitive-cloud-recovery',sourceUsername:chosen.username,backupBeforeWrite:true}}));
  if(!put||!put.ok)throw Error('اطلاعات روی گوشی بازیابی شد، اما ذخیره نسخه بازیابی‌شده در مسیر حساب انجام نشد؛ نسخه‌های قبلی دست‌نخورده باقی ماندند');
 }else{
  toast('اطلاعات ابر روی گوشی بازیابی شد؛ به‌دلیل ناموفق بودن پشتیبان‌گیری، نسخه ابری بازنویسی نشد');
 }
 localStorage.removeItem('personalCloudPending_'+username);
 syncSmsSendersToAndroid(true);
 window.__cloudProfileMissing=false;
 return true
}
function saveLocalOnly(){localStorage.setItem(dataKey(),JSON.stringify(D))}

function emptyData(){return{items:[],rec:[],noteCats:[],bud:{v:0,ts:0},tasks:[],nts:[],mem:[],inst:[],bills:[],billSenders:[],billSmsSenders:[],smsSenders:[],smsIgnored:[],shopping:[],shoppingArc:[],pending:[],insurance:[],smsRules:[],txCategoryRules:[],smsState:{},smsRead:{},messages:[],categoryLists:{e:[...CATS],i:[...CATI]},hiddenCats:{e:[],i:[]}}}
function rawBankAmountFromBody(body){const s=String(body||''),m=s.match(/(?:مبلغ(?:\s*تراکنش)?|amount)[^۰-۹٠-٩0-9]{0,35}([۰-۹٠-٩0-9][۰-۹٠-٩0-9,٬.]{2,})/i)||s.match(/(?:برداشت|واریز|واریزی|خرید|پرداخت|withdraw|deposit|debit|credit)[^۰-۹٠-٩0-9]{0,30}([۰-۹٠-٩0-9][۰-۹٠-٩0-9,٬.]{2,})/i);return m?Number(fa2en(m[1]).replace(/[,٬.]/g,'')):0}
function migratePendingAmounts(){let changed=false;D.pending=Array.isArray(D.pending)?D.pending:[];D.pending.forEach(p=>{if(!p||typeof p!=='object'||p.amountUnit)return;const a=Number(p.amt??p.amount??0);if(a>0){const raw=rawBankAmountFromBody(p.body),alreadyToman=raw>0&&Math.abs(a-Math.round(raw/10))<=Math.max(1,raw/1000);const shouldConvert=!alreadyToman;if(shouldConvert){if(p.amt!==undefined)p.amt=Math.max(1,Math.round(a/10));else p.amount=Math.max(1,Math.round(a/10))}p.amountUnit='toman';changed=true}});if(changed&&typeof saveLocalOnly==='function')saveLocalOnly();return changed}
function loadProfileData(username,role){
 const key=K+'_'+username;let raw=localStorage.getItem(key);
 if(!raw&&role==='سازنده'){raw=localStorage.getItem(K);if(raw)localStorage.setItem(key,raw)}
 D=raw?JSON.parse(raw):emptyData();D=Object.assign(emptyData(),D||{});
 if(role==='سازنده'&&!profileHasData(D)){try{const legacy=JSON.parse(localStorage.getItem(K)||'null');if(profileHasData(legacy)){D=Object.assign(emptyData(),legacy);localStorage.setItem(key,JSON.stringify(D))}}catch(e){}}
 if(!D.shopping||!D.shopping.length){
  try{const legacy=JSON.parse(localStorage.getItem(K)||'null');if(legacy&&Array.isArray(legacy.shopping))D.shopping=legacy.shopping.slice()}catch(e){}
 }
 if(!D.shoppingArc||!D.shoppingArc.length){
  try{const legacy=JSON.parse(localStorage.getItem(K)||'null');if(legacy&&Array.isArray(legacy.shoppingArc))D.shoppingArc=legacy.shoppingArc.slice()}catch(e){}
 }
 try{if(!D.smsRules?.length){const r=JSON.parse(localStorage.getItem('personalSmsRulesV1')||'[]');if(Array.isArray(r))D.smsRules=r}}catch(e){}
 try{if(!Object.keys(D.smsState||{}).length){const st=JSON.parse(localStorage.getItem('personalSmsStateV1')||'{}');if(st&&typeof st==='object')D.smsState=st}}catch(e){}
 migratePendingAmounts();
 save();
}
async function s3(m,k,b){const K=getKeys();if(!K){toast('ابتدا کلیدها را از تنظیمات وارد کنید');return null}const r='us-east-1',svc='s3',dt=new Date(),amzD=dt.toISOString().replace(/[:\-]|\.\d{3}/g,''),dateS=amzD.slice(0,8),credS=dateS+'/'+r+'/'+svc+'/aws4_request',u='https://'+S3H+'/'+S3B+'/'+PFX+k,pay=b||'',payloadBytes=(typeof Blob!=='undefined'&&b instanceof Blob)?await b.arrayBuffer():new TextEncoder().encode(pay),payH=await crypto.subtle.digest('SHA-256',payloadBytes),payHex=Array.from(new Uint8Array(payH)).map(b=>b.toString(16).padStart(2,'0')).join(''),cType=m==='PUT'?'application/json':'',hdr={'host':S3H,'x-amz-content-sha256':payHex,'x-amz-date':amzD},sHdr=Object.keys(hdr).sort().map(k=>k.toLowerCase()+':'+hdr[k]).join('\n'),sHdrN=Object.keys(hdr).sort().map(k=>k.toLowerCase()).join(';'),canR=[m,'/'+S3B+'/'+PFX+k,'',sHdr,'',sHdrN,payHex].join('\n'),canH=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(canR)),canHex=Array.from(new Uint8Array(canH)).map(b=>b.toString(16).padStart(2,'0')).join(''),strS=['AWS4-HMAC-SHA256',amzD,credS,canHex].join('\n');async function hmac(k,d){const key=await crypto.subtle.importKey('raw',typeof k==='string'?new TextEncoder().encode(k):k,{name:'HMAC',hash:'SHA-256'},false,['sign']);const sig=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(d));return new Uint8Array(sig)}const kD=await hmac('AWS4'+K.s,dateS),kR=await hmac(kD,r),kS=await hmac(kR,svc),kSg=await hmac(kS,'aws4_request'),sig=await hmac(kSg,strS),sigHex=Array.from(new Uint8Array(sig)).map(b=>b.toString(16).padStart(2,'0')).join(''),auth='AWS4-HMAC-SHA256 Credential='+K.a+'/'+credS+', SignedHeaders='+sHdrN+', Signature='+sigHex;const o={method:m,headers:{'Authorization':auth,'x-amz-content-sha256':payHex,'x-amz-date':amzD,'host':S3H}};if(m==='PUT'){o.body=b;o.headers['Content-Type']=(typeof Blob!=='undefined'&&b instanceof Blob)?(b.type||'application/octet-stream'):cType}try{return await fetch(u,o)}catch(e){throw Error('ارتباط با فضای ابری برقرار نشد؛ اتصال اینترنت، مجوز CORS و کلیدهای S3 را بررسی کنید ('+(e?.message||'network')+')')}}
async function sync(){try{if(!getKeys()){toast('ابتدا کلیدهای S3 را وارد کنید');syncPage();return}const username=localStorage.getItem(AUTH_VIEW)||localStorage.getItem(AUTH_CUR)||'guest';const result=await cloudWriteMergedProfile(username,Object.assign(emptyData(),D||{}),true);if(!result.saved){toast('فایل اطلاعاتی این حساب در ابر پیدا نشد و اطلاعات خالی ارسال نشد');return}D=result.data;saveLocalOnly();localStorage.removeItem('personalCloudPending_'+username);syncSmsSendersToAndroid(true);toast('✅ همگام‌سازی امن انجام شد · تراکنش‌ها: '+D.items.length);if(lastNav===arcP)render();else if(lastNav===shoppingP)shoppingP();else if(lastNav===dayP)dayP()}catch(e){toast('همگام‌سازی متوقف شد تا اطلاعات قبلی حذف نشود: '+e.message)}}
async function verifyS3(){
 try{
  const uname=localStorage.getItem(AUTH_VIEW)||localStorage.getItem(AUTH_CUR)||'guest';
  const names=Array.from(new Set([uname,String(uname).toLowerCase(),String(uname).toUpperCase()]));
  let found=null,first=null;
  for(const name of names){
   const key='users/'+encodeURIComponent(name)+'/data.json';
   const g=await s3('GET',key);
   if(!g)throw Error('پاسخ فضای ابری دریافت نشد');
   if(g.status===404)continue;
   if(!g.ok)throw Error('خطای خواندن فایل: HTTP '+g.status);
   const raw=await g.text();let o;
   try{o=JSON.parse(raw)}catch(e){throw Error('فایل '+name+' JSON معتبر نیست')}
   if(!o||!Array.isArray(o.items))throw Error('ساختار فایل '+name+' معتبر نیست');
   const entry={name,key,o};
   if(!first)first=entry;
   if(profileHasData(o)){found=entry;break}
  }
  found=found||first;
  if(!found){toast('برای این نام کاربری فایلی در مسیرهای بررسی‌شده پیدا نشد');return}
  const o=found.o;
  P('نتیجه بررسی فضای ابری',()=>{
   $('dc').innerHTML='<div class="c"><b>فایل پیدا شد</b><p style="direction:ltr;word-break:break-all">'+found.key+'</p><p>مخارج: '+(o.items?.length||0)+' | اقساط: '+(o.inst?.length||0)+' | قبوض: '+(o.bills?.length||0)+' | خرید: '+(o.shopping?.length||0)+'</p><p>یادداشت‌ها: '+(o.mem?.length||0)+' | خریدهای بایگانی: '+(o.shoppingArc?.length||0)+'</p><p style="color:#666;font-size:12px">نام کاربری فایل: '+found.name+'</p></div>';
  });
 }catch(e){toast('بررسی فضای ابری ناموفق بود: '+(e?.message||e))}
}
function mg(a,b){if(!b||!Array.isArray(b))return a;const m=new Map();a.forEach(x=>m.set(x.id,x));b.forEach(x=>{if(!m.has(x.id)||x.ts>m.get(x.id).ts)m.set(x.id,x)});return Array.from(m.values())}
function categoryList(kind){
 D.categoryLists=D.categoryLists||{e:[...CATS],i:[...CATI]};const k=kind==='i'?'i':'e';const base=k==='i'?CATI:CATS;const legacy=k==='i'?(D.customCatsI||[]):(D.customCats||[]);D.hiddenCats=D.hiddenCats||{e:[],i:[]};D.categoryLists[k]=Array.from(new Set([...(D.categoryLists[k]||base),...base,...legacy].filter(Boolean))).filter(x=>!(D.hiddenCats[k]||[]).includes(x));return D.categoryLists[k].slice();
}
function ensureCategory(kind,name){if(!name)return;const k=kind==='i'?'i':'e';const list=categoryList(k);if(!list.includes(name))list.push(name);D.categoryLists[k]=list;}
function fillCategorySelect(id,kind,selected){const el=$(id);if(!el)return;const prior=selected||el.value;el.replaceChildren();categoryList(kind).forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;el.appendChild(o)});if(prior&&categoryList(kind).includes(prior))el.value=prior;else if(el.options.length)el.selectedIndex=0;}
function categoryManagerP(){
 categoryList('e');categoryList('i');
 P('مدیریت دسته‌بندی‌ها',()=>{
  let h='<div id="categoryManagerRoot"><div class="c"><b>مدیریت دسته‌بندی خرج و درآمد</b><p class="sms-note">برای جابه‌جایی، دستگیره کنار نام دسته را بکشید.</p><div class="r"><button class="p" data-add-kind="e">➕ دسته خرج</button><button class="p" data-add-kind="i">➕ دسته درآمد</button></div></div>';
  [['e','دسته‌های خرج'],['i','دسته‌های درآمد']].forEach(([k,title])=>{
   h+='<div class="c"><b>'+title+'</b><div class="cat-sort-list" data-kind="'+k+'">';
   categoryList(k).forEach(c=>{const enc=encodeURIComponent(c);h+='<div class="cat-manager-row" draggable="true" data-kind="'+k+'" data-cat="'+enc+'"><span class="cat-drag-handle" title="جابجایی" aria-label="جابجایی">⠿</span><span class="cat-name">'+esc(c)+'</span><button type="button" data-edit-cat="'+enc+'" data-kind="'+k+'">✏️ ویرایش</button><button type="button" class="d" data-remove-cat="'+enc+'" data-kind="'+k+'">🗑 حذف</button></div>'});
   h+='</div></div>';
  });
  h+='<button type="button" id="categoryManagerBack">بازگشت به تنظیمات</button></div>';
  $('dc').innerHTML=h;
  const host=$('categoryManagerRoot');if(!host)return;
  host.addEventListener('click',e=>{
   const add=e.target.closest('[data-add-kind]');if(add){openCategoryEditor(add.dataset.addKind);return}
   const edit=e.target.closest('[data-edit-cat]');if(edit){openCategoryEditor(edit.dataset.kind,edit.dataset.editCat);return}
   const rem=e.target.closest('[data-remove-cat]');if(rem){removeManagedCategory(rem.dataset.kind,rem.dataset.removeCat);return}
   if(e.target.closest('#categoryManagerBack')){arcP();tab(4)}
  });
  let dragged=null;
  host.querySelectorAll('.cat-manager-row').forEach(row=>{
   row.addEventListener('dragstart',e=>{dragged=row;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',row.dataset.cat);row.classList.add('dragging')});
   row.addEventListener('dragend',()=>{row.classList.remove('dragging');if(dragged){persistCategoryDom(dragged.dataset.kind);dragged=null}});
   row.addEventListener('dragover',e=>{if(!dragged||dragged.dataset.kind!==row.dataset.kind)return;e.preventDefault();const box=row.getBoundingClientRect();const after=e.clientY>box.top+box.height/2;row.parentNode.insertBefore(dragged,after?row.nextSibling:row)});
  });
  let touchRow=null,touchId=null,moved=false;
  host.querySelectorAll('.cat-drag-handle').forEach(handle=>{
   handle.addEventListener('pointerdown',e=>{touchRow=handle.closest('.cat-manager-row');touchId=e.pointerId;moved=false;handle.setPointerCapture?.(touchId);e.preventDefault()});
   handle.addEventListener('pointermove',e=>{if(!touchRow||e.pointerId!==touchId)return;const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cat-manager-row');if(!target||target===touchRow||target.dataset.kind!==touchRow.dataset.kind)return;moved=true;const r=target.getBoundingClientRect();target.parentNode.insertBefore(touchRow,e.clientY>r.top+r.height/2?target.nextSibling:target)});
   const finish=e=>{if(!touchRow||e.pointerId!==touchId)return;if(moved)persistCategoryDom(touchRow.dataset.kind);touchRow=null;touchId=null};
   handle.addEventListener('pointerup',finish);handle.addEventListener('pointercancel',finish);
  });
 });
}
function persistCategoryDom(kind){const list=Array.from(document.querySelectorAll('.cat-sort-list[data-kind="'+kind+'"] .cat-manager-row')).map(r=>decodeURIComponent(r.dataset.cat));D.categoryLists=D.categoryLists||{e:[...CATS],i:[...CATI]};D.categoryLists[kind]=list;if(kind==='i')D.customCatsI=list.filter(x=>!CATI.includes(x));else D.customCats=list.filter(x=>!CATS.includes(x));save();toast('ترتیب دسته‌بندی ذخیره شد')}
function openCategoryEditor(k,encoded){const old=encoded?decodeURIComponent(encoded):'';const m=document.createElement('div');m.className='modal-overlay';m.innerHTML='<div class="modal"><h3>'+(old?'ویرایش دسته‌بندی':'افزودن دسته‌بندی')+'</h3><input id="managedCategoryName" maxlength="40" placeholder="نام دسته‌بندی" value="'+esc(old)+'"><div class="cat-modal-actions"><button class="p" type="button" onclick="saveManagedCategory(\''+k+'\',\''+encodeURIComponent(old)+'\')">ذخیره</button><button type="button" onclick="this.closest(\'.modal-overlay\').remove()">انصراف</button></div></div>';document.body.appendChild(m);setTimeout(()=>$('managedCategoryName')?.focus(),50)}
function saveManagedCategory(k,encoded){const old=decodeURIComponent(encoded||''),name=$('managedCategoryName')?.value.trim();if(!name){toast('نام دسته‌بندی را وارد کنید');return}const list=categoryList(k);if(list.includes(name)&&name!==old){toast('این دسته از قبل وجود دارد');return}if(old){const i=list.indexOf(old);if(i<0){toast('دسته قبلی پیدا نشد');return}list[i]=name;D.hiddenCats=D.hiddenCats||{e:[],i:[]};if((k==='i'?CATI:CATS).includes(old)&&!D.hiddenCats[k].includes(old))D.hiddenCats[k].push(old);const update=x=>{if(!x||typeof x!=='object')return;const c=x.c??x.category??x.cat;if(c===old){if('c'in x)x.c=name;if('category'in x)x.category=name;if('cat'in x)x.cat=name}};(D.items||[]).forEach(update);(D.rec||[]).forEach(update);(D.pending||[]).forEach(x=>{if(x.category===old)x.category=name;if(x.c===old)x.c=name});(D.smsRules||[]).forEach(x=>{if(x.category===old)x.category=name});}else list.push(name);D.categoryLists[k]=Array.from(new Set(list));if(k==='i')D.customCatsI=D.categoryLists.i.filter(x=>!CATI.includes(x));else D.customCats=D.categoryLists.e.filter(x=>!CATS.includes(x));save();document.querySelector('.modal-overlay')?.remove();categoryManagerP();toast(old?'دسته‌بندی و موارد مرتبط به‌روزرسانی شد':'دسته‌بندی اضافه شد')}
function removeManagedCategory(k,encoded){const cat=decodeURIComponent(encoded),m=document.createElement('div');m.className='modal-overlay';m.innerHTML='<div class="modal"><h3>حذف دسته‌بندی</h3><p>دسته «'+esc(cat)+'» حذف شود؟ موارد قبلی به دسته پیش‌فرض منتقل می‌شوند.</p><div class="cat-modal-actions"><button class="d" onclick="confirmRemoveManagedCategory(\''+k+'\',\''+encodeURIComponent(cat)+'\')">حذف دسته</button><button onclick="this.closest(\'.modal-overlay\').remove()">انصراف</button></div></div>';document.body.appendChild(m)}
function confirmRemoveManagedCategory(k,encoded){const cat=decodeURIComponent(encoded);const fallback=k==='i'?'سایر درآمد':'سایر';D.categoryLists=D.categoryLists||{e:[...CATS],i:[...CATI]};D.categoryLists[k]=categoryList(k).filter(x=>x!==cat);D.hiddenCats=D.hiddenCats||{e:[],i:[]};if(!(D.hiddenCats[k]||[]).includes(cat))D.hiddenCats[k].push(cat);const update=x=>{if(!x||typeof x!=='object')return;const c=x.c??x.category??x.cat;if(c===cat){if('c'in x)x.c=fallback;if('category'in x)x.category=fallback;if('cat'in x)x.cat=fallback}};(D.items||[]).forEach(update);(D.rec||[]).forEach(update);(D.pending||[]).forEach(x=>{if(x.category===cat)x.category=fallback;if(x.c===cat)x.c=fallback});if(k==='i')D.customCatsI=D.categoryLists.i.filter(x=>!CATI.includes(x));else D.customCats=D.categoryLists.e.filter(x=>!CATS.includes(x));save();document.querySelector('.modal-overlay')?.remove();categoryManagerP();toast('دسته حذف و موارد مرتبط منتقل شدند')}
function add(){let a=+fa2en($('am').value),c=$('ct').value,n=$('nt').value;let y=+fa2en($('jy').value),m=+fa2en($('jm').value),d=+fa2en($('jd').value);if(!c){toast('لطفاً یک دسته‌بندی انتخاب کنید');return}if(!a||a<=0||!c){toast('لطفاً مبلغ و دسته‌بندی را وارد کنید');return}if(!y||!m||!d||y<1300||y>1500||m<1||m>12||d<1||d>(m<=6?31:m<=11?30:30)){toast('تاریخ نامعتبر است');return}const g=j2g(y,m,d),ts=new Date(g[0],g[1]-1,g[2]).getTime(),ntyp=(()=>{const el=document.querySelector('input[name="nty"]:checked');return el&&el.value==='i'?'i':'e'})(),it={id:Date.now()+'-'+Math.random().toString(36).slice(2),ts:Date.now(),a,c,n,ty:ntyp,y,m,d,dt:ts};D.items.push(it);setAddType(ntyp);if($('ct'))$('ct').value=c;if($('rc').checked){const r={...it,id:'rec-'+it.id,ref:it.id};D.rec.push(r)}save();$('am').value='';$('nt').value='';const t=today();$('jy').value=en2fa(t.y);$('jm').value=en2fa(t.m);$('jd').value=en2fa(t.d);toast('✅ ثبت شد (کل: '+D.items.length+' مورد)');cur={y:y,m:m};if(typeof TAB!=='undefined'&&TAB!==2)tab(2);else render()}
function editTxAt(index){const x=D.items[index];if(!x)return;editTxObject(x)}
function editTxObject(x){if(!x)return;const q=expenseDate(x),overlay=document.createElement('div');overlay.className='modal-overlay';overlay.id='txEditOverlay';overlay.innerHTML='<div class="modal expense-modal"><h3>ویرایش تراکنش</h3><label>مبلغ (تومان)</label><input id="txEditAmount" inputmode="numeric" value="'+esc(String(amountValue(x)))+'"><label>عنوان / دسته‌بندی</label><input id="txEditCategory" value="'+esc(x.c||'سایر')+'"><label>توضیحات</label><input id="txEditNote" value="'+esc(x.n||'')+'"><label>تاریخ شمسی (روز/ماه/سال)</label><input id="txEditDate" value="'+esc(q.d+'/'+q.m+'/'+q.y)+'"><label>نوع تراکنش</label><select id="txEditKind"><option value="e" '+(isIncome(x)?'':'selected')+'>خرج</option><option value="i" '+(isIncome(x)?'selected':'')+'>درآمد</option></select><div class="cat-modal-actions"><button class="p" type="button" onclick="saveTxEdit(\''+encodeURIComponent(String(x.id))+ '\')">ذخیره تغییرات</button><button type="button" onclick="document.getElementById(\'txEditOverlay\').remove()">انصراف</button></div></div>';document.body.appendChild(overlay);setTimeout(()=>$('txEditAmount')?.focus(),50)}
function saveTxEdit(encodedId){const id=decodeURIComponent(encodedId),x=(D.items||[]).find(r=>String(r.id)===id);if(!x){toast('تراکنش پیدا نشد');$('txEditOverlay')?.remove();return}const a=Number(fa2en($('txEditAmount').value).replace(/[,٬]/g,'')),cat=$('txEditCategory').value.trim(),note=$('txEditNote').value.trim(),parts=$('txEditDate').value.split(/[\/.-]/).map(v=>Number(fa2en(v))),kind=$('txEditKind').value;if(!Number.isFinite(a)||a<=0){toast('مبلغ معتبر نیست');return}if(!cat){toast('عنوان یا دسته‌بندی را وارد کنید');return}if(parts.length!==3||parts.some(v=>!Number.isFinite(v))||parts[0]<1||parts[0]>31||parts[1]<1||parts[1]>12||parts[2]<1300||parts[2]>1500){toast('تاریخ معتبر نیست');return}if(!['e','i'].includes(kind)){toast('نوع تراکنش نامعتبر است');return}const g=j2g(parts[2],parts[1],parts[0]);const oldCategory=String(x.c||'');if(x.bankSource&&note&&cat!==oldCategory)learnBankCategory(kind,note,cat);x.a=a;x.c=cat;x.n=note;x.y=parts[2];x.m=parts[1];x.d=parts[0];x.dt=new Date(g[0],g[1]-1,g[2]).getTime();x.ty=kind;ensureCategory(kind==='i'?'i':'e',cat);x.updatedAt=Date.now();if(x.bankPendingId){const bp=(D.pending||[]).find(p=>String(p.id)===String(x.bankPendingId));markPendingHandled(bp||{id:x.bankPendingId,ts:x.ts,body:x.bankBody,sender:x.bankSender},'edited');}save();$('txEditOverlay')?.remove();toast('تراکنش ویرایش شد'+(x.bankSource&&note&&cat!==oldCategory?'؛ اصلاح دسته‌بندی یاد گرفته شد':''));if(TAB===3)v3();else render()}
function del(id){const idx=D.items.findIndex(x=>String(x.id)===String(id));if(idx<0){toast('تراکنش پیدا نشد');return}delTxAt(idx)}
function editTxById(id){let key='';try{key=decodeURIComponent(String(id))}catch(e){key=String(id)}const x=(D.items||[]).find(x=>String(x.id)===key);if(!x){toast('تراکنش پیدا نشد');return}editTxObject(x);if(TAB===3)v3()}
function delTxById(id){let key='';try{key=decodeURIComponent(String(id))}catch(e){key=String(id)}const x=(D.items||[]).find(x=>String(x.id)===key);if(!x){toast('تراکنش پیدا نشد');return}const overlay=document.createElement('div');overlay.className='modal-overlay';overlay.id='txDeleteOverlay';overlay.innerHTML='<div class="modal"><h3>حذف تراکنش</h3><p>آیا تراکنش «'+esc(x.c||'سایر')+'» با مبلغ '+nf(amountValue(x))+' تومان حذف شود؟</p><div class="cat-modal-actions"><button class="d" type="button" onclick="confirmDeleteTx(\''+encodeURIComponent(key)+'\')">بله، حذف شود</button><button type="button" onclick="document.getElementById(\'txDeleteOverlay\').remove()">انصراف</button></div></div>';document.body.appendChild(overlay)}
function confirmDeleteTx(encodedId){const key=decodeURIComponent(encodedId);const before=(D.items||[]).length;D.items=(D.items||[]).filter(y=>String(y.id)!==key);if(D.items.length===before){toast('تراکنش پیدا نشد')}else{save();toast('تراکنش حذف شد')}$('txDeleteOverlay')?.remove();if(TAB===3)v3();else render()}
function delTxAt(index){if(!Number.isInteger(index)||index<0||index>=D.items.length)return;if(!confirm('این تراکنش حذف شود؟'))return;D.items.splice(index,1);save();toast('تراکنش حذف شد');render()}
function arc(id){const x=D.items.find(i=>i.id===id);if(x){x.arc=1;save();render()}}
function unarc(id){const x=D.items.find(i=>i.id===id);if(x){delete x.arc;save();render()}}
function render(){tab(TAB)}
function tab(n){TAB=n;['t1','t2','t3','t4'].forEach((id,i)=>{const b=$(id);if(b)b.className=i+1===n?'on':''});['v1','v2','v3','v4'].forEach((id,i)=>{const e=$(id);if(e)e.style.display=i+1===n?'block':'none'});if(n===1)v1();else if(n===2)v2();else if(n===3)v3();else v4()}
function v1(){const t=today(),L=live(),td=L.filter(x=>{const q=expenseDate(x);return q.y===t.y&&q.m===t.m&&q.d===t.d}),tdE=ex(td).reduce((s,x)=>s+amountValue(x),0),tdI=inc(td).reduce((s,x)=>s+amountValue(x),0);let h='<div class="c"><div class="big">'+nf(tdE)+'</div><small>خرج امروز (تومان)</small></div>';if(tdI>0)h+='<div class="c"><div class="big" style="color:#0d9488">'+nf(tdI)+'</div><small>درآمد امروز (تومان)</small></div>';h+='<div class="c"><b>تراکنش‌های امروز</b>';if(td.length===0)h+='<p style="color:#666">هنوز ثبتی نشده</p>';else td.forEach(x=>{h+='<div class="it"><div><b>'+esc(x.c)+'</b><br><small>'+esc(x.n||'-')+'</small></div><div style="text-align:left"><b style="color:'+(isExpense(x)?'#b91c1c':'#0d9488')+'">'+nf(amountValue(x))+'</b><br><small>'+(()=>{const q=expenseDate(x);return en2fa(q.d+'/'+q.m+'/'+q.y)})()+'</small></div></div>'});h+='</div>';const v=$('v1');if(v)v.innerHTML=h}
function v2(){
 const t=cur||today(),L=all().filter(x=>{const q=expenseDate(x);return q.y===t.y&&q.m===t.m});
 const byNewest=(a,b)=>Number(b.ts||b.dt||0)-Number(a.ts||a.dt||0);const eRows=ex(L).sort(byNewest),iRows=inc(L).sort(byNewest),moE=eRows.reduce((s,x)=>s+amountValue(x),0),moI=iRows.reduce((s,x)=>s+amountValue(x),0);
 const b=D.bud.v||0,pc=b>0?Math.min(100,Math.round(moE/b*100)):0;
 let h='<div class="c m"><button onclick="prevM()">←</button><b>'+MN[t.m-1]+' '+en2fa(t.y)+'</b><button onclick="nextM()">→</button></div>';
 h+='<div class="c" style="display:flex;gap:8px;padding:6px"><div style="flex:1;min-width:0;text-align:center;border:1px solid #fecaca;background:#fef2f2;border-radius:10px;padding:8px 4px"><div style="font-size:clamp(14px,4vw,18px);font-weight:700;color:#b91c1c;overflow-wrap:anywhere">'+nf(moE)+'</div><small style="font-size:11px">مجموع مخارج ماه (تومان)</small>'+(b>0?'<div class="bar" style="width:'+pc+'%;height:4px;margin:4px 0 0"></div><small style="font-size:9px">'+en2fa(pc)+'٪ بودجه مخارج</small>':'')+'</div><div style="flex:1;min-width:0;text-align:center;border:1px solid #99f6e4;background:#f0fdfa;border-radius:10px;padding:8px 4px"><div style="font-size:clamp(14px,4vw,18px);font-weight:700;color:#0d9488;overflow-wrap:anywhere">'+nf(moI)+'</div><small style="font-size:11px">مجموع درآمد ماه (تومان)</small></div></div>';
 const bcE={};eRows.forEach(x=>{const k=x.c||'سایر';bcE[k]=(bcE[k]||0)+amountValue(x)});
 const bsE=Object.entries(bcE).sort((a,b)=>b[1]-a[1]);
 const cols=['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#06b6d4','#84cc16'];
 h+='<div class="c cat-chart"><div class="cat-chart-head"><b>📊 دسته‌بندی مخارج</b><small>'+en2fa(bsE.length)+' دسته</small></div>';
 if(moE>0)h+='<div class="cat-total"><span class="l">مجموع مخارج ماه</span><span class="v">'+nf(moE)+'</span></div>';
 if(!bsE.length)h+='<div class="cat-empty">در این ماه خرجی ثبت نشده است</div>';
 bsE.forEach(([k,v],i)=>{const p=moE>0?Math.round(v/moE*100):0;const co=cols[i%cols.length];h+='<div class="cat-row"><div class="cat-row-top"><div class="cat-name"><span class="dot" style="background:'+co+'"></span><span>'+esc(k)+'</span></div><div class="cat-val"><b>'+nf(v)+'</b><span class="pct">'+en2fa(p)+'٪</span></div></div><div class="cat-track"><div class="cat-fill" style="width:'+p+'%;background:'+co+'"></div></div></div>'});
 h+='</div>';
 const bcI={};iRows.forEach(x=>{const k=x.c||'درآمد';bcI[k]=(bcI[k]||0)+amountValue(x)});
 const bsI=Object.entries(bcI).sort((a,b)=>b[1]-a[1]);
 const colsI=['#10b981','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#f59e0b'];
 h+='<div class="c cat-chart"><div class="cat-chart-head"><b>💰 دسته‌بندی درآمد</b><small>'+en2fa(bsI.length)+' دسته</small></div>';
 if(moI>0)h+='<div class="cat-total" style="background:linear-gradient(135deg,#f0fdfa,#ecfdf5);border-color:#99f6e4"><span class="l" style="color:#115e59">مجموع درآمد ماه</span><span class="v" style="color:#0d9488">'+nf(moI)+'</span></div>';
 if(!bsI.length)h+='<div class="cat-empty">در این ماه درآمد تأییدشده‌ای ثبت نشده است</div>';
 bsI.forEach(([k,v],i)=>{const p=moI>0?Math.round(v/moI*100):0;const co=colsI[i%colsI.length];h+='<div class="cat-row"><div class="cat-row-top"><div class="cat-name"><span class="dot" style="background:'+co+'"></span><span>'+esc(k)+'</span></div><div class="cat-val"><b>'+nf(v)+'</b><span class="pct" style="background:#0d9488">'+en2fa(p)+'٪</span></div></div><div class="cat-track"><div class="cat-fill" style="width:'+p+'%;background:'+co+'"></div></div></div>'});
 h+='</div>';
 h+='<div class="c"><b>تراکنش‌های مخارج ماه</b><small style="display:block;color:#64748b;margin-top:4px">مجموع بالا شامل موارد فعال و بایگانی‌شده است</small>';
 if(!eRows.length)h+='<p style="color:#666">خالی</p>';
 else eRows.forEach(x=>{const q=expenseDate(x);h+='<div class="it"><div><b>'+esc(x.c||'سایر')+'</b><br><small>'+esc(x.n||'-')+'</small></div><div style="text-align:left"><b style="color:#b91c1c">'+nf(amountValue(x))+'</b><br><small>'+en2fa(q.d+'/'+q.m+'/'+q.y)+'</small></div><button type="button" class="d" onclick="del(\''+String(x.id)+'\')">🗑</button></div>'});
 h+='</div>';
 h+='<div class="c"><b>تراکنش‌های درآمد ماه</b>';
 if(!iRows.length)h+='<p style="color:#666">خالی</p>';
 else iRows.forEach(x=>{const q=expenseDate(x);h+='<div class="it"><div><b>'+esc(x.c||'درآمد')+'</b><br><small>'+esc(x.n||'-')+'</small></div><div style="text-align:left"><b style="color:#0d9488">'+nf(amountValue(x))+'</b><br><small>'+en2fa(q.d+'/'+q.m+'/'+q.y)+'</small></div><button type="button" class="d" onclick="del(\''+String(x.id)+'\')">🗑</button></div>'});
 h+='</div>';
 const v=$('v2');if(v)v.innerHTML=h;
}
function ensureArchiveTxIds(){let changed=false,seen=new Set();(D.items||[]).forEach((x,i)=>{if(!x||typeof x!=='object')return;let id=String(x.id??'').trim();if(!id||seen.has(id)){id='tx-'+String(x.ts||x.dt||Date.now())+'-'+i+'-'+Math.random().toString(36).slice(2,8);x.id=id;changed=true}seen.add(id)});if(changed)save()}
function v3(){
 ensureArchiveTxIds();
 const L=all(),totE=ex(L).reduce((s,x)=>s+amountValue(x),0),totI=inc(L).reduce((s,x)=>s+amountValue(x),0),liveCount=L.filter(x=>!x.arc).length,arcCount=L.filter(x=>!!x.arc).length;
 let h='<div class="c"><div class="big">'+nf(L.length)+'</div><small>همه موارد (فعال: '+nf(liveCount)+' | بایگانی: '+nf(arcCount)+')</small></div>';
 h+='<div class="c"><div style="font-size:18px;font-weight:bold;color:#b91c1c">'+nf(totE)+'</div><small>مجموع خرج (تومان)</small></div>';
 h+='<div class="c"><div style="font-size:18px;font-weight:bold;color:#0d9488">'+nf(totI)+'</div><small>مجموع درآمد (تومان)</small></div>';
 h+='<div class="c"><b>همه تراکنش‌ها</b>';
 if(!L.length)h+='<p style="color:#666">هیچ موردی ثبت نشده</p>';
 else{const sorted=[...L].sort((a,b)=>Number(b.ts||b.dt||0)-Number(a.ts||a.dt||0));sorted.forEach(x=>{const q=expenseDate(x),id=encodeURIComponent(String(x.id));h+='<div class="it"><div style="flex:1;min-width:0"><b>'+esc(x.c||'سایر')+'</b><br><small>'+esc(x.n||'-')+'</small></div><div style="text-align:left"><b style="color:'+(isExpense(x)?'#b91c1c':'#0d9488')+'">'+nf(amountValue(x))+'</b><br><small>'+en2fa(q.d+'/'+q.m+'/'+q.y)+'</small></div><button type="button" data-edit-tx="'+id+'">✏️ ویرایش</button><button type="button" class="d" data-delete-tx="'+id+'">🗑 حذف</button></div>'})}
 h+='</div>';const v=$('v3');if(v){v.innerHTML=h;v.onclick=e=>{const edit=e.target.closest('[data-edit-tx]');if(edit){editTxById(edit.dataset.editTx);return}const del=e.target.closest('[data-delete-tx]');if(del)delTxById(del.dataset.deleteTx)}}
}
function v4(){const t=cur||today();const hasKeys=!!getKeys();const v=$('v4');if(!v)return;v.innerHTML='<div class="c"><b>تنظیمات</b><button class="card-btn" onclick="categoryManagerP()">🏷️ مدیریت دسته‌بندی‌ها</button></div><div class="c"><label><input type="radio" name="typ" value="e" '+(TY==='e'?'checked':'')+' onchange="TY=\'e\'"> خرج</label><label style="margin-right:12px"><input type="radio" name="typ" value="i" '+(TY==='i'?'checked':'')+' onchange="TY=\'i\'"> درآمد</label></div>';v.innerHTML+='<div class="c"><b>بودجه '+MN[(cur||t).m-1]+'</b><input id="bv" type="text" inputmode="numeric" placeholder="مبلغ" value="'+(D.bud.v||0)+'"><button class="p" onclick="D.bud.v=+fa2en($(\'bv\').value);D.bud.ts=Date.now();save();render();toast(\'ذخیره شد\')">ذخیره</button></div>';v.innerHTML+='<div class="c"><b>حساب کاربری</b><p style="color:#64748b;font-size:12px">'+esc(authCurrent()?.username||'')+'</p>'+(isCreator()?'<button class="card-btn" onclick="usersP()">👥 مدیریت کاربران</button>':'')+'<button class="card-btn" onclick="changePassP()">🔐 تغییر رمز عبور من</button><button class="card-btn" onclick="changelogP()">📝 تغییرات نسخه</button></div>';v.innerHTML+='<div class="c"><b>دسترسی سریع</b><button class="card-btn" onclick="go(\'noti\')">📬 اعلان‌ها</button><button class="card-btn" onclick="notificationControlP()">🔔 مدیریت اعلان‌های گوشی</button><button class="card-btn" onclick="kart()">📋 کارتابل</button><button class="card-btn" onclick="go(\'banking\')">🏦 پیامک بانکی</button><button class="card-btn" onclick="billsP()">📃 قبوض</button><button class="card-btn" onclick="instP()">💳 اقساط</button><button class="card-btn" onclick="go(\'shop\')">🛒 لیست مایحتاج</button></div>';v.innerHTML+='<div class="c" style="color:#666;font-size:12px"><b>نسخه '+VER+'</b><br>✅ تبدیل دقیق تاریخ شمسی و میلادی<br>✅ sync بعد از تکمیل به بایگانی می‌رود<br>✅ نمایش کامل موارد sync شده<br>✅ لیست خرید و سرشماره بانکی</div>'}
function prevM(){const t=cur||today();if(t.m===1){cur={y:t.y-1,m:12,d:1}}else{cur={y:t.y,m:t.m-1,d:1}}render()}
function nextM(){const t=cur||today();if(t.m===12){cur={y:t.y+1,m:1,d:1}}else{cur={y:t.y,m:t.m+1,d:1}}render()}
function openM(){const me=authCurrent(),v=authUsers().find(x=>x.username===(localStorage.getItem(AUTH_VIEW)||me?.username))||me;let h='<button onclick="dayP();closeM()">🏠 صفحه اصلی</button><button onclick="openArchiveFromMenu()">🗂 بایگانی مخارج</button><button onclick="go(\'banking\');closeM()">🏦 پیامک بانکی</button><button onclick="billsP();closeM()">📃 قبوض</button><button onclick="instP();closeM()">💳 اقساط</button><button onclick="insuranceP();closeM()">🛡 بیمه</button><button onclick="go(\'shop\');closeM()">🛒 لیست مایحتاج</button><button onclick="go(\'files\');closeM()">📁 فایل‌های شخصی</button><button onclick="notesP();closeM()">📝 یادداشت‌ها</button>'+(isCreator()?'<button onclick="usersP();closeM()">👥 مدیریت کاربران</button>':'')+'<button onclick="devicesP();closeM()">📱 دستگاه‌ها</button><button onclick="changelogP();closeM()">📝 تغییرات نسخه</button><button onclick="syncPage();closeM()" class="x">🔄 همگام‌سازی</button>';h+='<button onclick="authLogout()" class="logout">خروج از حساب</button><button onclick="requestAppExit()" class="exit">⏻ خروج از برنامه</button>';$('dr').innerHTML=h;$('ov').style.display='block'}
function closeM(){$('ov').style.display='none'}
function requestAppExit(){closeM();const overlay=document.createElement('div');overlay.className='modal-overlay';overlay.id='appExitOverlay';overlay.innerHTML='<div class="modal"><h3>خروج از برنامه</h3><p>می‌خواهید از برنامه خارج شوید؟</p><div class="cat-modal-actions"><button class="d" type="button" onclick="confirmAppExit()">بله، خارج شو</button><button type="button" onclick="document.getElementById(\'appExitOverlay\').remove()">انصراف</button></div></div>';document.body.appendChild(overlay)}
function confirmAppExit(){const overlay=$('appExitOverlay');try{if(typeof Android!=='undefined'&&Android&&typeof Android.exitApp==='function'){Android.exitApp();return}}catch(e){console.error('Android exit bridge failed',e)}try{window.close()}catch(e){}if(overlay)overlay.remove();toast('پل خروج اندروید در این نسخه در دسترس نیست؛ برنامه را از دکمه بازگشت گوشی ببندید')}
function openArchiveFromMenu(){closeM();arcP()}
function messageBoxP(){window._msgPreviousNav=(lastNav&&lastNav!==messageBoxP)?lastNav:dayP;lastNav=messageBoxP;window._msgFolder=window._msgFolder||'all';window._msgThread=window._msgThread||'';P('صندوق پیام',()=>{document.body.classList.add('message-fullscreen');renderMessageBox()})}
function messageBoxClose(){document.body.classList.remove('message-fullscreen');const back=window._msgPreviousNav;window._msgThread='';if(typeof back==='function'&&back!==messageBoxP)back();else dayP()}
function getPhoneMessages(force){if(!force&&Array.isArray(window._phoneMessagesCache))return window._phoneMessagesCache;let rows=[];try{if(typeof Android!=='undefined'&&Android.getInbox)rows=JSON.parse(Android.getInbox()||'[]')}catch(e){console.error('getInbox failed',e);rows=[]}if(!Array.isArray(rows))rows=[];const seen=new Set();window._phoneMessagesCache=rows.filter(m=>{const id=String(m?.id??'');if(!id||seen.has(id))return false;seen.add(id);return true});return window._phoneMessagesCache}
function messageFolder(folder){window._msgFolder=folder;window._msgThread='';renderMessageBox()}
function refreshMessageBoxFromDevice(){if(!document.body.classList.contains('message-fullscreen'))return;window._phoneMessagesCache=null;getPhoneMessages(true);renderMessageBox()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.body.classList.contains('message-fullscreen'))setTimeout(refreshMessageBoxFromDevice,250)});
function messageThreadKey(m){const tid=String(m?.thread_id||m?.threadId||'').trim();return tid?'thread:'+tid:smsNorm(smsSenderAddress(m)||smsSenderLabel(m))}
function messageCategoryFor(m){const stateMap=window._msgStateSnapshot||smsState();const rawState=stateMap[String(m?.id??'')]??'';const state=typeof rawState==='string'?rawState:String(rawState??'');if(state==='archive')return 'بایگانی';if(state==='spam')return 'پیام هرز';const c=m?.classification||cachedMessageClassification(m),cat=String(state.startsWith('category:')?state.slice(9):(c?.category||'')).trim();if(c?.action==='spam'||/هرز|اسپم|spam/i.test(cat))return 'پیام هرز';if(/^(قبوض|قبض|bill|bills)$/i.test(cat))return 'قبوض';if(/^(قسط|اقساط|اجاره\/قسط)$/i.test(cat))return '';if(/بانک|بانکی/i.test(cat))return 'بانک ها';if(/تبلیغات\s*فرعی|فرعی/i.test(cat))return 'تبلیغات فرعی';if(/تبلیغ|promo/i.test(cat))return 'تبلیغات اصلی';if(/افراد|شخصی|people/i.test(cat))return 'افراد';if(/بایگانی|archive/i.test(cat))return 'بایگانی';return ''}
function cachedMessageClassification(m){const id=String(m?.id??'');const sig=id+'|'+String(m?.body??'')+'|'+String(m?.address??'');const cache=window._msgClassCache||(window._msgClassCache=new Map());if(cache.has(sig))return cache.get(sig);let c;try{c=smsClassify(m||{})}catch(e){c={category:'عادی',action:'inbox',confidence:0}}if(cache.size>1200)cache.clear();cache.set(sig,c);return c}
function messageFolderRows(all,folder){return messageFolderIndex(all)[folder]||[]}
function messageFolderIndex(all){
 const stateMap=window._msgStateSnapshot||smsState();
 const out={all:[],people:[],banks:[],bills:[],promoMain:[],promoSub:[],spam:[],archive:[]};
 const outgoingThreads=new Set(all.filter(m=>Number(m?.type)===2||m?.direction==='sent').map(messageThreadKey));
 for(const m of all){if(!m||typeof m!=='object')continue;const raw=stateMap[String(m.id)]??'inbox',st=typeof raw==='string'?raw:String(raw),cat=messageCategoryFor(m),outgoing=Number(m.type)===2||m.direction==='sent';
  if(st==='archive'||cat==='بایگانی'){out.archive.push(m);continue}
  if(st==='spam'||cat==='پیام هرز'){out.spam.push(m);continue}
  if(cat==='بانک ها')out.banks.push(m);else if(cat==='قبوض')out.bills.push(m);else if(cat==='تبلیغات اصلی')out.promoMain.push(m);else if(cat==='تبلیغات فرعی')out.promoSub.push(m);
  if(cat==='افراد'||outgoingThreads.has(messageThreadKey(m))||!!m.contactName){if(st!=='archive'&&st!=='spam')out.people.push(m)}
  if(!cat&&st!=='archive'&&st!=='spam')out.all.push(m);
 }
 return out;
}
function messageOpenThread(sender){try{sender=decodeURIComponent(String(sender))}catch(e){}window._msgThread=sender;const rows=getPhoneMessages().filter(m=>messageThreadKey(m)===sender);D.smsRead=D.smsRead||{};rows.forEach(m=>{D.smsRead[String(m.id)]='1'});save();renderMessageBox()}
function renderMessageBox(){try{return renderMessageBoxInternal()}catch(err){window._messageBoxLastError=String(err&&err.stack||err&&err.message||err||'خطای نامشخص');console.error('MessageBox render failed',err);const dc=$('dc');if(dc){const msg=String(err&&err.message||err||'خطای نامشخص');dc.innerHTML='<div class="msg-shell"><div class="msg-top"><b>💬 صندوق پیام</b></div><div class="msg-empty" style="padding:24px;color:#b91c1c"><b>نمایش صندوق پیام با خطا مواجه شد.</b><p>اطلاعات پیام‌ها حذف نشده‌اند. یک بار تازه‌سازی را بزنید یا به برنامه برگردید.</p><small>'+esc(msg)+'</small><details style="text-align:left;direction:ltr;margin-top:8px"><summary>جزئیات فنی خطا</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:10px">'+esc(window._messageBoxLastError)+'</pre></details><div style="margin-top:16px"><button class="p" onclick="renderMessageBox()">تلاش دوباره</button></div></div><div class="msg-bottom-bar"><button onclick="messageBoxClose()">↩ بازگشت به برنامه</button></div></div>'}}}
function renderMessageBoxInternal(){
 const dc=$('dc');if(!dc)return;
 const all=getPhoneMessages(),read=D.smsRead||{},folder=window._msgFolder||'all';window._msgStateSnapshot=smsState();
 all.forEach(m=>{m.classification=cachedMessageClassification(m)});
 const defs=[['all','همه پیام ها'],['people','افراد'],['banks','بانک ها'],['bills','قبوض'],['promoMain','تبلیغات اصلی'],['promoSub','تبلیغات فرعی'],['spam','پیام هرز'],['archive','بایگانی']];
 const folderRows=messageFolderIndex(all),counts={};defs.forEach(([id])=>{counts[id]=folderRows[id].filter(m=>!read[String(m.id)]&&Number(m.type)!==2&&m.direction!=='sent').length});
 let filtered=folderRows[folder]||[];const search=window._msgSearch||'';
 if(search)filtered=filtered.filter(m=>(smsSenderLabel(m)+' '+(m.body||'')).toLowerCase().includes(search.toLowerCase()));
 let h='<div class="msg-shell"><div class="msg-top"><b>💬 صندوق پیام</b></div><div class="msg-folders">';
 h+=defs.map(([id,label])=>'<button class="'+(folder===id?'active':'')+'" onclick="messageFolder(\''+id+'\')">'+label+(counts[id]?'<span class="msg-folder-count">'+en2fa(counts[id])+'</span>':'')+'</button>').join('');
 h+='</div><div class="msg-search"><input style="margin:0;width:100%" placeholder="جست‌وجوی نام یا متن پیام" value="'+esc(search)+'" onchange="window._msgSearch=this.value;renderMessageBox()"></div>';
 if(window._msgThread){
  const sender=window._msgThread,thread=all.filter(m=>messageThreadKey(m)===sender).sort((a,b)=>Number(a.date||0)-Number(b.date||0));
  const displayName=thread.length?(thread.find(x=>x.contactName)?.contactName||smsSenderLabel(thread[0])):sender;
  h+='<div class="msg-top"><b>'+esc(displayName)+'</b><button onclick="requestContactsAccess()" style="background:#ffffff22;color:#fff">دسترسی مخاطبین</button></div><div class="msg-chat-area">';
  if(!thread.length)h+='<div class="msg-empty">پیامی در این گفت‌وگو نیست</div>';
  thread.forEach(m=>{
   const outgoing=Number(m.type)===2||m.direction==='sent',cat=messageCategoryFor(m);
   h+='<div class="msg-bubble '+(outgoing?'outgoing':'incoming')+'">'+esc(m.body||'')+'<div class="chat-meta">'+(outgoing?'ارسالی · ':'دریافتی · ')+new Date(Number(m.date)||Date.now()).toLocaleString('fa-IR')+(cat?' · '+esc(cat):'')+'</div></div>';
  });
  h+='</div><div class="msg-reply-bar" style="display:flex;gap:7px;padding:9px;background:#fff"><textarea id="msgReplyText" rows="2" style="flex:1;min-width:0;margin:0" placeholder="نوشتن پیام..."></textarea><button class="p" style="min-width:76px" onclick="sendCurrentThreadReply()">ارسال</button></div>';
 }else{
  const groups=new Map();
  filtered.forEach(m=>{const key=messageThreadKey(m),a=groups.get(key)||[];a.push(m);groups.set(key,a)});
  if(!groups.size)h+='<div class="msg-empty">پیامی در این دسته‌بندی وجود ندارد</div>';
  for(const [key,rows] of groups){
   rows.sort((a,b)=>Number(b.date||0)-Number(a.date||0));
   const last=rows[0],unread=rows.filter(m=>!read[String(m.id)]&&Number(m.type)!==2&&m.direction!=='sent').length,who=last.contactName||smsSenderLabel(last);
   h+='<div class="msg-thread" onclick="messageOpenThread(\''+encodeURIComponent(key)+'\')"><div class="msg-avatar">'+esc((who||'?').slice(0,1))+'</div><div class="msg-thread-main"><b>'+esc(who)+'</b><small>'+esc(last.body||'')+'</small></div><button type="button" class="msg-thread-transfer" onclick="event.stopPropagation();messageThreadTransferPrompt(\''+encodeURIComponent(key)+'\')">انتقال</button><div class="msg-thread-time">'+new Date(Number(last.date)||Date.now()).toLocaleDateString('fa-IR')+(unread?'<br><span class="role-pill">'+en2fa(unread)+' جدید</span>':'')+'</div></div>';
  }
 }
 h+='</div><div class="msg-bottom-bar"><button onclick="refreshMessageBoxFromDevice()">↻ تازه‌سازی</button><button onclick="'+(window._msgThread?"window._msgThread='';renderMessageBox()":'messageBoxClose()')+'">'+(window._msgThread?'← فهرست پیام‌ها':'↩ بازگشت')+'</button></div>';
 dc.innerHTML=h;updateTopButtonStates(all);if(window._msgThread)scrollMessageThreadToBottom()
}
function scrollMessageThreadToBottom(){const run=()=>{const dc=$('dc'),area=dc&&dc.querySelector('.msg-chat-area'),pg=$('pg');if(area){area.scrollTop=area.scrollHeight;try{area.scrollTo(0,area.scrollHeight)}catch(e){}}if(pg){pg.scrollTop=pg.scrollHeight;try{pg.scrollTo(0,pg.scrollHeight)}catch(e){}}const last=area&&area.lastElementChild;if(last){try{last.scrollIntoView({block:'end',behavior:'auto'})}catch(e){}}};requestAnimationFrame(()=>{run();requestAnimationFrame(run)});[80,220,450].forEach(ms=>setTimeout(run,ms))}
function requestContactsAccess(){try{if(typeof Android==='undefined'||!Android||typeof Android.requestContactsPermission!=='function'){toast('این قابلیت فقط در نسخه اندروید در دسترس است');return}Android.requestContactsPermission();toast('درخواست مجوز مخاطبین؛ در صورت نمایش پنجره، اجازه را انتخاب کنید')}catch(e){toast('درخواست مجوز مخاطبین ناموفق بود: '+(e.message||e))}}
function currentThreadPhone(){const key=window._msgThread;if(!key)return '';const rows=getPhoneMessages().filter(m=>messageThreadKey(m)===key);const row=rows.find(m=>Number(m.type)!==2&&m.direction!=='sent')||rows[0];return String(row?.address||row?.sender||row?.phoneNumber||smsSenderAddress(row)||'').trim()}
function onSmsPermissionResult(granted){if(granted)toast('مجوز ارسال پیامک فعال شد؛ دوباره ارسال را بزنید');else toast('مجوز ارسال پیامک داده نشد')}
function sendCurrentThreadReply(){const number=currentThreadPhone(),field=$('msgReplyText'),body=String(field?.value||'').trim();if(!number){toast('شماره مخاطب پیدا نشد');return}if(!body){toast('متن پیام را بنویسید');return}if(typeof Android==='undefined'||!Android||typeof Android.sendSms!=='function'){toast('ارسال مستقیم در این نسخه اندروید در دسترس نیست');return}try{const result=String(Android.sendSms(number,body)||'');if(result==='PERMISSION_REQUIRED'){if(Android.requestSmsSendPermission)Android.requestSmsSendPermission();else toast('مجوز ارسال پیامک در دسترس نیست');return}if(result==='OK'){const rows=getPhoneMessages(),existing=rows.filter(m=>messageThreadKey(m)===window._msgThread);const tid=existing[0]?.thread_id||existing[0]?.threadId||'';const fake={id:'local-sent-'+Date.now(),address:number,body,date:Date.now(),type:2,direction:'sent',thread_id:tid};window._phoneMessagesCache=[fake,...rows];field.value='';renderMessageBox();setTimeout(refreshMessageBoxFromDevice,1200);toast('پیامک ارسال شد')}else toast(result.startsWith('ERROR:')?result.slice(6):result==='EMPTY_MESSAGE'?'متن پیام خالی است':'ارسال پیامک انجام نشد: '+result)}catch(e){toast('خطا در ارسال پیامک: '+(e.message||e))}}

function messageTransferPrompt(id){id=decodeURIComponent(String(id));const all=getPhoneMessages(),m=all.find(x=>String(x.id)===id);if(!m){toast('پیام پیدا نشد');return}const cats=['افراد','بانک ها','قبوض','تبلیغات اصلی','تبلیغات فرعی','پیام هرز','بایگانی'];const modal=document.createElement('div');modal.className='modal-overlay';modal.innerHTML='<div class="modal"><h3>انتقال پیام به دسته‌بندی</h3><p class="sms-note">دسته موردنظر را انتخاب کنید. پیام‌های مشابه بعدی نیز با همین قانون دسته‌بندی می‌شوند.</p><select id="messageTransferCategory" style="width:100%;margin:8px 0">'+cats.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select><div class="r"><button class="p" onclick="applyMessageTransfer(\''+encodeURIComponent(id)+'\',$(\'messageTransferCategory\').value);this.closest(\'.modal-overlay\').remove()">انتقال</button><button onclick="this.closest(\'.modal-overlay\').remove()">انصراف</button></div></div>';document.body.appendChild(modal)}

function messageThreadTransferPrompt(encodedKey){let key=decodeURIComponent(String(encodedKey));const all=getPhoneMessages(),rows=all.filter(x=>messageThreadKey(x)===key);if(!rows.length){toast('گفت‌وگو پیدا نشد');return}const cats=['افراد','بانک ها','قبوض','تبلیغات اصلی','تبلیغات فرعی','پیام هرز','بایگانی'];const modal=document.createElement('div');modal.className='modal-overlay';modal.innerHTML='<div class="modal"><h3>انتقال گفت‌وگو به دسته‌بندی</h3><p class="sms-note">تمام پیام‌های این شماره به دسته انتخابی منتقل می‌شوند و پیام‌های مشابه بعدی نیز خودکار دسته‌بندی خواهند شد.</p><select id="messageTransferCategory" style="width:100%;margin:8px 0">'+cats.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select><div class="r"><button class="p" onclick="applyMessageThreadTransfer(\''+encodeURIComponent(key)+'\',$(\'messageTransferCategory\').value);this.closest(\'.modal-overlay\').remove()">انتقال همه پیام‌ها</button><button onclick="this.closest(\'.modal-overlay\').remove()">انصراف</button></div></div>';document.body.appendChild(modal)}
function applyMessageThreadTransfer(encodedKey,category){const key=decodeURIComponent(String(encodedKey)),all=getPhoneMessages(),thread=all.filter(x=>messageThreadKey(x)===key);if(!thread.length||!category){toast('گفت‌وگو یا دسته‌بندی معتبر نیست');return}const incoming=thread.filter(x=>Number(x.type)!==2&&x.direction!=='sent'),sampleRow=incoming[incoming.length-1]||thread[thread.length-1],sender=smsSenderAddress(sampleRow)||smsSenderLabel(sampleRow),sample=String(sampleRow.body||''),rules=smsRules(),rule={id:'learn-'+Date.now(),sender,sample,category,action:category==='پیام هرز'?'spam':category==='قبوض'?'bill':'inbox',createdAt:Date.now()};const existing=rules.findIndex(r=>smsNorm(r.sender)===smsNorm(sender));if(existing>=0)rules[existing]=rule;else rules.push(rule);saveSmsRules(rules);window._msgClassCache=new Map();const st=smsState();let moved=0;all.forEach(row=>{if(messageThreadKey(row)===key||smsLearnedMatch(rule,row)){st[String(row.id)]='category:'+category;moved++}});saveSmsState(st);if(category==='بانک ها'){D.smsSenders=D.smsSenders||[];if(!D.smsSenders.some(x=>smsNorm(configuredSenderLabel(x))===smsNorm(sender)))D.smsSenders.push(sender);syncSmsSendersToAndroid(true)}if(category==='قبوض'){D.billSmsSenders=D.billSmsSenders||[];if(!D.billSmsSenders.some(x=>smsNorm(configuredSenderLabel(x))===smsNorm(sender)))D.billSmsSenders.push(sender);syncSmsSendersToAndroid(true)}save();renderMessageBox();toast('گفت‌وگو و '+en2fa(Math.max(0,moved-thread.length))+' پیام مشابه منتقل شدند؛ قانون یادگیری ذخیره شد')}
function applyMessageTransfer(encodedId,category){const id=decodeURIComponent(String(encodedId)),all=getPhoneMessages(),m=all.find(x=>String(x.id)===id);if(!m||!category){toast('پیام یا دسته‌بندی معتبر نیست');return}const sender=smsSenderAddress(m)||smsSenderLabel(m),sample=String(m.body||''),rules=smsRules(),rule={id:'learn-'+Date.now(),sender,sample,category,action:category==='پیام هرز'?'spam':category==='قبوض'?'bill':'inbox',createdAt:Date.now()};const existing=rules.findIndex(r=>smsNorm(r.sender)===smsNorm(sender));if(existing>=0)rules[existing]=rule;else rules.push(rule);saveSmsRules(rules);window._msgClassCache=new Map();const st=smsState();let moved=0;all.forEach(row=>{if(String(row.id)===id||smsLearnedMatch(rule,row)){st[String(row.id)]='category:'+category;moved++}});st[id]='category:'+category;saveSmsState(st);if(category==='بانک ها'){D.smsSenders=D.smsSenders||[];if(!D.smsSenders.some(x=>smsNorm(configuredSenderLabel(x))===smsNorm(sender)))D.smsSenders.push(sender);syncSmsSendersToAndroid(true)}if(category==='قبوض'){D.billSmsSenders=D.billSmsSenders||[];if(!D.billSmsSenders.some(x=>smsNorm(x)===smsNorm(sender)))D.billSmsSenders.push(sender);syncSmsSendersToAndroid(true)}save();if(lastNav===messageBoxP)renderMessageBox();else{window._smsMessages=(window._smsMessages||[]).map(row=>({...row,state:st[String(row.id)]||'inbox',classification:smsClassify(row)}));smsRender()}toast('پیام و '+en2fa(Math.max(0,moved-1))+' پیام مشابه منتقل شدند؛ قانون یادگیری ذخیره شد')}
function messageThreadAction(action){const sender=window._msgThread;if(!sender)return;const rows=getPhoneMessages().filter(m=>messageThreadKey(m)===sender),state=smsState();rows.forEach(m=>{const id=String(m.id);if(action==='unread'){delete D.smsRead[id]}else state[id]=action});if(action!=='unread')saveSmsState(state);else save();window._msgThread='';renderMessageBox()}
function markMessageRead(id){id=decodeURIComponent(id);D.smsRead=D.smsRead||{};D.smsRead[id]='1';save();renderMessageBox()}
function archiveMessage(id){id=decodeURIComponent(id);const s=smsState();s[id]='archive';saveSmsState(s);renderMessageBox()}
function noti(){P('اعلان‌ها',()=>{const now=Date.now(),t=today(),inst=D.inst.filter(x=>!x.paid),due=[];inst.forEach(x=>{const d=j2g(x.y,x.m,x.d),ts=new Date(d[0],d[1]-1,d[2]).getTime(),df=Math.floor((ts-now)/86400000);if(df<=3&&df>=0)due.push({...x,df})});let h='<div class="c"><b>مدیریت اعلان‌های گوشی</b><p style="font-size:12px;color:#64748b">اعلان برنامه‌هایی که به داخل برنامه هدایت شده‌اند در همین صفحه نگهداری می‌شوند.</p><button class="p" onclick="notificationControlP()">⚙️ تنظیم نمایش اعلان برنامه‌ها</button></div>';let captured=[];try{if(typeof Android!=='undefined'&&Android.getCapturedNotifications)captured=JSON.parse(Android.getCapturedNotifications()||'[]')}catch(e){}if(captured.length){h+='<div class="c"><b>🔔 اعلان‌های دریافت‌شده از برنامه‌های دیگر ('+en2fa(captured.length)+')</b>';captured.forEach(n=>{h+='<div class="it" style="align-items:flex-start"><div style="flex:1;min-width:0"><b>'+esc(n.app||n.package||'برنامه')+'</b><br>'+esc(n.title||'اعلان')+'<br><small>'+esc(n.text||'')+'</small><br><small>'+new Date(Number(n.time)||Date.now()).toLocaleString('fa-IR')+'</small></div><button onclick="openCapturedApp(\''+encodeURIComponent(n.package||'')+'\',\''+encodeURIComponent(n.id||'')+'\')">بازکردن</button><button class="d" onclick="dismissCaptured(\''+encodeURIComponent(n.id||'')+'\')">حذف</button></div>'});h+='</div>'}const billRows=getPhoneMessages().filter(m=>messageCategoryFor(m)==='قبوض'&&!((D.smsRead||{})[String(m.id)])&&Number(m.type)!==2&&m.direction!=='sent');if(billRows.length){h+='<div class="alert-box"><b>📃 یادآوری قبض پرداخت‌نشده</b><p>برای '+en2fa(billRows.length)+' پیام قبض جدید، هنوز رسیدگی انجام نشده است.</p><button class="p" onclick="messageBoxP();messageFolder(\'bills\')">مشاهده پیام‌های قبوض</button></div>'}const insDue=insuranceDue();if(insDue.length){h+='<div class="alert-box"><b>🛡 یادآوری سررسید بیمه</b>';insDue.forEach(x=>h+='<div style="margin-top:8px"><b>'+esc(x.name)+' · '+esc(x.type)+'</b><br><small>سررسید '+en2fa(x.d+'/'+x.m+'/'+x.y)+' · '+(x.days<=8?'حدود یک هفته':'حدود یک ماه')+' مانده</small></div>');h+='</div>'}if(due.length>0){h+='<div class="alert-box"><b>⏰ یادآوری اقساط (سه روز مانده)</b>';due.forEach(x=>{h+='<div style="margin-top:8px"><b>'+esc(x.name)+'</b><br>'+nf(x.amount)+' تومان - '+(()=>{const q=expenseDate(x);return en2fa(q.d+'/'+q.m+'/'+q.y)})()+'<br><small>'+(x.df===0?'امروز':en2fa(x.df)+' روز دیگر')+'</small></div>'});h+='</div>'}if(!captured.length&&!billRows.length&&!insDue.length&&!due.length)h+='<div class="c"><p style="color:#666">اعلانی نیست</p></div>';$('dc').innerHTML=h})}
// فضای فایل‌های شخصی: فایل‌ها جدا از پروفایل مالی و در مسیر اختصاصی هر کاربر ذخیره می‌شوند.
const PERSONAL_FILE_MAX=10*1024*1024;
const PERSONAL_FILE_EXTS=['jpg','jpeg','png','gif','webp','bmp','heic','heif','pdf','txt','md','csv','doc','docx','rtf','odt'];
function personalFilesUser(){return String(localStorage.getItem(AUTH_VIEW)||localStorage.getItem(AUTH_CUR)||'guest').trim()||'guest'}
function personalFilesPrefix(){return 'users/'+encodeURIComponent(personalFilesUser())+'/personal-files/'}
function personalFileExt(name){const p=String(name||'').toLowerCase().split('.');return p.length>1?p.pop():''}
function personalFileAllowed(f){return !!f&&PERSONAL_FILE_EXTS.includes(personalFileExt(f.name))&&!/^video\//i.test(f.type||'')&&!/^audio\//i.test(f.type||'')}
function personalFileIndexKey(){return personalFilesPrefix()+'index.json'}
async function personalFilesReadIndex(){const r=await s3('GET',personalFileIndexKey());if(!r)throw Error('پاسخ فضای ابری دریافت نشد');if(r.status===404)return [];if(!r.ok)throw Error('خواندن فهرست فایل‌ها ناموفق بود: '+r.status);const j=await r.json();return Array.isArray(j.files)?j.files:[]}
async function personalFilesWriteIndex(rows){const r=await s3('PUT',personalFileIndexKey(),JSON.stringify({version:1,updatedAt:Date.now(),files:rows}));if(!r||!r.ok)throw Error('ذخیره فهرست فایل‌ها در فضای ابری ناموفق بود: '+(r?r.status:'بدون پاسخ'))}
function personalFilesP(){lastNav=personalFilesP;window._personalFileSearch=window._personalFileSearch||'';P('فایل‌های شخصی',()=>{renderPersonalFiles().catch(e=>{console.error(e);const dc=$('dc');if(dc)dc.innerHTML='<div class="c"><b>بارگذاری فایل‌ها ناموفق بود</b><p>'+esc(e.message||e)+'</p><button class="p" onclick="renderPersonalFiles()">تلاش دوباره</button></div>'})})}
async function renderPersonalFiles(){const dc=$('dc');if(!dc)return;dc.innerHTML='<div class="c" style="text-align:center">در حال آماده‌سازی صفحه فایل‌ها…</div>';let rows=[],listError='';try{rows=await personalFilesReadIndex()}catch(e){listError=String(e?.message||e||'خطای نامشخص');console.error('Personal file index read failed:',e)}const q=String(window._personalFileSearch||'').trim().toLocaleLowerCase('fa');const filtered=rows.filter(x=>String(x.name||'').toLocaleLowerCase('fa').includes(q)).sort((a,b)=>Number(b.updatedAt||0)-Number(a.updatedAt||0));window._selectedPersonalFiles=window._selectedPersonalFiles instanceof Set?window._selectedPersonalFiles:new Set();window._selectedPersonalFiles=new Set([...window._selectedPersonalFiles].filter(id=>filtered.some(f=>String(f.id)===id)));let h='<div class="c"><b>📁 فایل‌های شخصی</b><p class="sms-note">ذخیره‌سازی ابری تصاویر و اسناد. ویدئو، فایل صوتی و فایل‌های اجرایی پذیرفته نمی‌شوند. حداکثر حجم هر فایل: ۱۰ مگابایت.</p>'+(listError?'<div style="padding:10px;background:#fff7ed;color:#9a3412;border-radius:8px;margin:8px 0">دریافت فهرست فایل‌های قبلی ناموفق بود؛ با این حال می‌توانی فایل جدید انتخاب کنی. خطا: '+esc(listError)+'</div>':'')+'<input id="personalFileSearch" placeholder="جست‌وجوی نام فایل" value="'+esc(window._personalFileSearch)+'" oninput="window._personalFileSearch=this.value;renderPersonalFilesKeepSearch()"><button type="button" class="p" id="personalFilePickerButton" style="display:block;width:100%;margin-top:10px;padding:12px;text-align:center" onclick="openPersonalFilePicker()">＋ بارگذاری فایل</button><small style="display:block;color:#64748b;margin-top:8px">فقط برای حساب فعلی: '+esc(personalFilesUser())+'</small></div><div class="c"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>فایل‌های ذخیره‌شده ('+en2fa(filtered.length)+')</b><button type="button" class="p" id="shareSelectedFiles" '+(window._selectedPersonalFiles.size?'':'disabled')+' onclick="shareSelectedPersonalFiles()">اشتراک‌گذاری انتخاب‌شده ('+en2fa(window._selectedPersonalFiles.size)+')</button></div>';
if(!filtered.length)h+='<p style="text-align:center;color:#64748b">'+(q?'فایلی با این نام پیدا نشد':'هنوز فایلی بارگذاری نشده است')+'</p>';
filtered.forEach(f=>{const ext=personalFileExt(f.name),icon=String(f.type||'').startsWith('image/')?'🖼️':ext==='pdf'?'📕':['doc','docx','odt','rtf'].includes(ext)?'📘':'📄',id=String(f.id),checked=window._selectedPersonalFiles.has(id);h+='<div class="file-item"><input type="checkbox" aria-label="انتخاب '+esc(f.name||'فایل')+'" data-file-select="'+esc(id)+'" '+(checked?'checked':'')+' style="width:19px;height:19px;flex:0 0 auto"><div class="file-icon">'+icon+'</div><div class="file-info"><div class="file-name">'+esc(f.name||'بدون نام')+'</div><div class="file-size">'+personalFileSize(f.size||0)+' · '+new Date(Number(f.updatedAt)||Date.now()).toLocaleDateString('fa-IR')+'</div></div><div class="file-actions"><button type="button" title="اشتراک‌گذاری" aria-label="اشتراک‌گذاری" onclick="sharePersonalFiles([\''+encodeURIComponent(id)+'\'])">↗️</button><button type="button" title="پیش‌نمایش" onclick="viewPersonalFile(\''+encodeURIComponent(id)+'\')">👁️</button><button type="button" title="دریافت" onclick="downloadPersonalFile(\''+encodeURIComponent(id)+'\')">⬇️</button><button type="button" class="d" title="حذف" onclick="deletePersonalFile(\''+encodeURIComponent(id)+'\')">🗑️</button></div></div>'});h+='</div><div class="c"><button class="card-btn" onclick="dayP()">بازگشت به صفحه اصلی</button></div>';dc.innerHTML=h;dc.querySelectorAll('[data-file-select]').forEach(ch=>ch.onchange=()=>{const id=ch.getAttribute('data-file-select');if(ch.checked)window._selectedPersonalFiles.add(id);else window._selectedPersonalFiles.delete(id);const b=$('shareSelectedFiles');if(b){b.disabled=!window._selectedPersonalFiles.size;b.textContent='اشتراک‌گذاری انتخاب‌شده ('+en2fa(window._selectedPersonalFiles.size)+')'}});}
function renderPersonalFilesKeepSearch(){const el=$('personalFileSearch'),pos=el?.selectionStart||0;renderPersonalFiles().then(()=>{const n=$('personalFileSearch');if(n){n.focus();n.setSelectionRange(pos,pos)}}).catch(e=>{console.error(e);toast(e.message||'به‌روزرسانی فهرست فایل‌ها ناموفق بود')})}
function openPersonalFilePicker(){try{if(typeof Android==='undefined'||!Android||typeof Android.openPersonalFilePicker!=='function')throw Error('این نسخه اندروید انتخاب‌گر مستقیم فایل را ندارد؛ APK جدید را نصب کنید');const ok=Android.openPersonalFilePicker();if(ok===false)throw Error('اندروید نتوانست انتخاب‌گر فایل را اجرا کند')}catch(e){console.error('Native file picker failed',e);toast(e.message||'باز کردن انتخاب‌گر فایل ناموفق بود')}}
function personalFilePickerError(message){toast('انتخاب فایل ناموفق بود: '+String(message||'خطای اندروید'))}
async function onNativePersonalFilesPicked(raw){try{const rows=JSON.parse(String(raw||'[]'));if(!Array.isArray(rows)||!rows.length){toast('فایلی انتخاب نشد یا امکان خواندن فایل وجود نداشت');return}const files=rows.map(x=>{const bin=atob(x.data||''),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);const blob=new Blob([bytes],{type:x.type||'application/octet-stream'});try{return new File([blob],x.name||'file',{type:x.type||'application/octet-stream',lastModified:Date.now()})}catch(e){blob.name=x.name||'file';blob.lastModified=Date.now();return blob}});await uploadPersonalFiles(files)}catch(e){console.error('Native file result failed',e);toast('پردازش فایل انتخاب‌شده ناموفق بود: '+(e.message||e))}}
function personalFileSize(n){n=Number(n)||0;return n<1024? n+' بایت':n<1048576?(n/1024).toFixed(1)+' کیلوبایت':(n/1048576).toFixed(1)+' مگابایت'}
async function uploadPersonalFiles(fileList){const files=Array.from(fileList||[]);if(!files.length){toast('هیچ فایلی انتخاب نشد');return}try{if(!getKeys())throw Error('ابتدا کلیدهای فضای ابری را در بخش همگام‌سازی وارد کنید');const good=files.filter(personalFileAllowed),bad=files.filter(f=>!personalFileAllowed(f));if(bad.length)toast('این فایل‌ها پشتیبانی نمی‌شوند: '+bad.map(f=>f.name).join('، '));if(!good.length)throw Error('هیچ‌کدام از فایل‌های انتخاب‌شده پسوند مجاز ندارند');for(const f of good){if(f.size>PERSONAL_FILE_MAX)throw Error('حجم فایل «'+f.name+'» بیشتر از ۱۰ مگابایت است');const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),key=personalFilesPrefix()+id+'.bin',type=f.type||'application/octet-stream',updatedAt=Date.now();toast('در حال بارگذاری '+f.name+'…');const put=await s3('PUT',key,f);if(!put||!put.ok)throw Error('ارسال فایل «'+f.name+'» به فضای ابری ناموفق بود ('+(put?('HTTP '+put.status):'بدون پاسخ')+'). اگر انتخاب فایل انجام شده، احتمالاً اتصال یا مجوز CORS فضای ابری مانع ارسال شده است.');const rows=await personalFilesReadIndex();rows.push({id,name:f.name,type,size:f.size,updatedAt});await personalFilesWriteIndex(rows)}toast('بارگذاری '+en2fa(good.length)+' فایل با موفقیت انجام شد');await renderPersonalFiles()}catch(e){console.error('Personal file upload failed:',e);toast(e.message||'بارگذاری ناموفق بود')}finally{}}
async function sharePersonalFiles(ids){try{if(typeof Android==='undefined'||!Android.shareFiles)throw Error('این نسخه برنامه از اشتراک‌گذاری فایل پشتیبانی نمی‌کند؛ نسخه جدید را نصب کنید');const wanted=Array.from(new Set((ids||[]).map(x=>decodeURIComponent(String(x)))));if(!wanted.length)throw Error('ابتدا حداقل یک فایل را انتخاب کنید');const rows=await personalFilesReadIndex(),selected=rows.filter(x=>wanted.includes(String(x.id)));if(selected.length!==wanted.length)throw Error('یک یا چند فایل انتخاب‌شده پیدا نشد');const payload=[];for(const meta of selected){const r=await s3('GET',personalFilesPrefix()+meta.id+'.bin');if(!r||!r.ok)throw Error('دریافت فایل «'+meta.name+'» ناموفق بود');const blob=await r.blob();if(blob.size>PERSONAL_FILE_MAX)throw Error('حجم فایل «'+meta.name+'» از حد مجاز بیشتر است');const buf=await blob.arrayBuffer(),bytes=new Uint8Array(buf);let binary='';const chunk=0x8000;for(let i=0;i<bytes.length;i+=chunk)binary+=String.fromCharCode.apply(null,bytes.subarray(i,Math.min(i+chunk,bytes.length)));payload.push({name:meta.name||'file',type:meta.type||blob.type||'application/octet-stream',data:btoa(binary)})}Android.shareFiles(JSON.stringify(payload));}catch(e){console.error(e);toast(e.message||'اشتراک‌گذاری فایل ناموفق بود')}}function shareSelectedPersonalFiles(){sharePersonalFiles(Array.from(window._selectedPersonalFiles||[]).map(encodeURIComponent))}
async function viewPersonalFile(encoded){let url='';try{const id=decodeURIComponent(encoded),rows=await personalFilesReadIndex(),meta=rows.find(x=>String(x.id)===id);if(!meta)throw Error('فایل پیدا نشد');const r=await s3('GET',personalFilesPrefix()+id+'.bin');if(!r||!r.ok)throw Error('دریافت فایل ناموفق بود');const raw=await r.blob(),blob=new Blob([raw],{type:meta.type||raw.type||'application/octet-stream'});url=URL.createObjectURL(blob);const overlay=document.createElement('div');overlay.className='modal-overlay';const preview=String(meta.type||'').startsWith('image/')?'<img src="'+url+'" style="max-width:100%;max-height:65vh;object-fit:contain">':meta.type==='application/pdf'?'<iframe src="'+url+'" style="width:100%;height:65vh;border:0"></iframe>':'<p>پیش‌نمایش این نوع سند در برنامه موجود نیست؛ از دکمه دریافت استفاده کنید.</p>';overlay.innerHTML='<div class="modal" style="max-height:90vh;overflow:auto"><h3>'+esc(meta.name||'فایل')+'</h3>'+preview+'<div class="r"><button class="p" id="filePreviewDownload">⬇️ دریافت</button><button id="filePreviewClose">بستن</button></div></div>';document.body.appendChild(overlay);overlay.querySelector('#filePreviewDownload').onclick=()=>downloadPersonalFile(encoded);overlay.querySelector('#filePreviewClose').onclick=()=>{overlay.remove();URL.revokeObjectURL(url)};}catch(e){if(url)URL.revokeObjectURL(url);toast(e.message||'پیش‌نمایش ناموفق بود')}}
async function downloadPersonalFile(encoded){try{const id=decodeURIComponent(encoded),rows=await personalFilesReadIndex(),meta=rows.find(x=>String(x.id)===id);if(!meta)throw Error('فایل در فهرست پیدا نشد');const r=await s3('GET',personalFilesPrefix()+id+'.bin');if(!r||!r.ok)throw Error('دریافت فایل ناموفق بود: '+(r?r.status:'بدون پاسخ'));const raw=await r.blob(),blob=new Blob([raw],{type:meta.type||raw.type||'application/octet-stream'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=meta.name||'file';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}catch(e){toast(e.message||'دریافت فایل ناموفق بود')}}
async function deletePersonalFile(encoded){if(!confirm('این فایل از فضای ابری حذف شود؟'))return;try{const id=decodeURIComponent(encoded),rows=await personalFilesReadIndex(),target=rows.find(x=>String(x.id)===id);if(!target)return;const del=await s3('DELETE',personalFilesPrefix()+id+'.bin');if(!del||(!del.ok&&del.status!==404))throw Error('حذف فایل ناموفق بود: '+(del?del.status:'بدون پاسخ'));await personalFilesWriteIndex(rows.filter(x=>String(x.id)!==id));toast('فایل حذف شد');await renderPersonalFiles()}catch(e){toast(e.message||'حذف فایل ناموفق بود')}}
function notificationControlP(){P('مدیریت اعلان‌های گوشی',()=>{let granted=false,enabled=false,apps=[];try{granted=!!Android.hasNotificationListenerAccess();enabled=!!Android.getNotificationControlEnabled();apps=JSON.parse(Android.getNotificationApps()||'[]')}catch(e){}let h='<div class="c"><b>کنترل نمایش اعلان‌ها</b><p style="font-size:13px;color:#475569">برای انتقال اعلان‌ها به زنگوله برنامه، اندروید باید دسترسی ویژه «دسترسی به اعلان‌ها» را با تأیید خودتان فعال کند.</p><div style="padding:9px;background:'+(granted?'#ecfdf5':'#fff7ed')+';border-radius:8px;margin:8px 0">وضعیت دسترسی: <b>'+(granted?'فعال':'فعال نشده')+'</b></div><button class="p" onclick="Android.openNotificationListenerSettings()">'+(granted?'بازکردن تنظیمات دسترسی اعلان':'فعال‌کردن دسترسی اعلان‌ها')+'</button><p style="font-size:12px;color:#64748b">ابتدا دسترسی را در تنظیمات اندروید فعال کن و به این صفحه برگرد.</p><label style="display:flex;align-items:center;gap:8px;margin-top:12px"><input type="checkbox" '+(enabled?'checked':'')+' onchange="setNotificationControl(this.checked)" '+(!granted?'disabled':'')+'> مدیریت اعلان‌ها فعال باشد</label><p style="font-size:12px;color:#b45309">وقتی مدیریت فعال شود، اعلان برنامه‌ها به‌طور پیش‌فرض به زنگوله داخل برنامه منتقل می‌شود و در نوار اعلان گوشی نمایش داده نمی‌شود؛ برای هر برنامه‌ای که می‌خواهی اعلانش در گوشی بماند، گزینه اجازه نمایش را روشن کن.</p></div><div class="c"><b>برنامه‌ها و اجازه نمایش در گوشی</b>';
if(!apps.length)h+='<p style="color:#64748b">فهرست برنامه‌ها در دسترس نیست. دسترسی اعلان را فعال و صفحه را تازه‌سازی کن.</p>';apps.forEach(a=>{h+='<div class="it"><div style="flex:1;min-width:0"><b>'+esc(a.label||a.package)+'</b><br><small>'+esc(a.package)+'</small></div><label style="white-space:nowrap;font-size:12px"><input type="checkbox" '+(a.allowed?'checked':'')+' onchange="setNotificationAppAllowed(\''+encodeURIComponent(a.package)+'\',this.checked)" '+(!enabled?'disabled':'')+'> اجازه نمایش</label></div>'});h+='</div><div class="r"><button onclick="notificationControlP()">🔄 تازه‌سازی</button><button onclick="noti()">بازگشت به اعلان‌ها</button></div>';$('dc').innerHTML=h})}

function setNotificationControl(v){try{Android.setNotificationControlEnabled(!!v);toast(v?'مدیریت اعلان‌ها فعال شد':'مدیریت اعلان‌ها غیرفعال شد');notificationControlP()}catch(e){toast('امکان تغییر تنظیم وجود ندارد')}}
function setNotificationAppAllowed(pkg,v){try{Android.setNotificationAppAllowed(decodeURIComponent(pkg),!!v);toast(v?'اجازه نمایش اعلان در گوشی داده شد':'اعلان این برنامه به داخل برنامه منتقل می‌شود');notificationControlP()}catch(e){toast('ذخیره تنظیم ناموفق بود')}}
function openCapturedApp(pkg,id){try{Android.openNotificationApp(decodeURIComponent(pkg));Android.dismissCapturedNotification(decodeURIComponent(id))}catch(e){}noti()}
function dismissCaptured(id){try{Android.dismissCapturedNotification(decodeURIComponent(id))}catch(e){}noti()}

function updateTopButtonStates(messages){const kb=$('kartBtn'),mb=$('msgBtn'),pend=getPending();if(kb){kb.classList.toggle('has-pending',pend.length>0);kb.classList.toggle('pend-badge',pend.length>0)}if(mb){let rows=messages;if(!rows){try{rows=getPhoneMessages()}catch(e){rows=[]}}const read=D.smsRead||{},state=smsState(),unread=(rows||[]).filter(m=>!read[String(m.id)]&&state[String(m.id)]!=='archive'&&state[String(m.id)]!=='spam'&&!(Number(m.type)===2||m.direction==='sent')).length;mb.classList.toggle('has-unread',unread>0);mb.title=unread?'پیام خوانده‌نشده: '+unread:'صندوق پیام'}}
function badge(){const now=Date.now(),inst=D.inst.filter(x=>!x.paid),due=inst.filter(x=>{const d=j2g(x.y,x.m,x.d),ts=new Date(d[0],d[1]-1,d[2]).getTime(),df=Math.floor((ts-now)/86400000);return df<=3&&df>=0}),b=$('bdg');let billCount=0;try{billCount=getPhoneMessages().filter(m=>messageCategoryFor(m)==='قبوض'&&!((D.smsRead||{})[String(m.id)])&&Number(m.type)!==2&&m.direction!=='sent').length}catch(e){}const total=due.length+insuranceDue().length+billCount;if(total>0){b.textContent=en2fa(total);b.style.display='block'}else{b.style.display='none'}updateTopButtonStates()}
function bankNoteWords(value){return String(value||'').toLocaleLowerCase('fa').replace(/[۰-۹٠-٩0-9]/g,' ').replace(/[،,؛;:!؟?.()\[\]{}،]/g,' ').split(/\s+/).map(x=>x.trim()).filter(x=>x.length>=3&&!['بابت','برای','خرید','پرداخت','خرج','هزینه','مبلغ','تراکنش','از','به','در','این','اون','یک','واریز','برداشت'].includes(x));}
function bankCategoryFor(kind,note){const k=kind==='i'?'i':'e',text=String(note||'').toLocaleLowerCase('fa').replace(/ي/g,'ی').replace(/ك/g,'ک'),list=categoryList(k);const rules=(D.txCategoryRules||[]).filter(r=>r&&r.kind===k).slice().reverse();for(const r of rules){const words=Array.isArray(r.words)?r.words:[];if(words.some(w=>w&&text.includes(String(w).toLocaleLowerCase('fa')))&&list.includes(r.category))return r.category;}const aliases=k==='e'?{'خوراک':['خوراکی','غذا','رستوران','فست فود','سوپرمارکت','میوه','نان'],'حمل‌ونقل':['تاکسی','اسنپ','تپسی','بنزین','مترو','اتوبوس','پارکینگ'],'خرید':['فروشگاه','خرید کالا','لباس','لوازم'],'قبوض':['قبض','آب','برق','گاز','اینترنت','شارژ'],'سلامت':['دارو','دکتر','درمان','بیمارستان','پزشک'],'تفریح':['سینما','بازی','مسافرت','تفریح'],'اجاره/قسط':['قسط','اقساط','اجاره'] }:{'حقوق':['حقوق','دستمزد','فیش'],'واریز':['واریزی','انتقال وجه','کارت به کارت'],'سود':['سود بانکی'],'هدیه':['هدیه'],'فروش':['فروش کالا']};const candidates=[];list.forEach(cat=>{if(text.includes(String(cat).toLocaleLowerCase('fa')))candidates.push({cat,len:String(cat).length});(aliases[cat]||[]).forEach(w=>{if(text.includes(w))candidates.push({cat,len:w.length})})});candidates.sort((a,b)=>b.len-a.len);return candidates[0]?.cat||(k==='i'?'سایر درآمد':'سایر');}
function learnBankCategory(kind,note,category){const words=Array.from(new Set(bankNoteWords(note)));if(!words.length||!category)return;D.txCategoryRules=Array.isArray(D.txCategoryRules)?D.txCategoryRules:[];const key=kind+'|'+category+'|'+words.slice().sort().join('|');D.txCategoryRules=D.txCategoryRules.filter(r=>String(r.key||'')!==key);D.txCategoryRules.push({id:'txrule-'+Date.now(),key,kind:kind==='i'?'i':'e',category,words,sample:String(note||''),updatedAt:Date.now()});if(D.txCategoryRules.length>300)D.txCategoryRules=D.txCategoryRules.slice(-300);}
function markPendingHandled(p,reason){if(!p||!p.id)return;D.smsIgnored=Array.isArray(D.smsIgnored)?D.smsIgnored:[];const id=String(p.id);const old=D.smsIgnored.find(x=>String(x?.id||'')===id);if(old){old.handled=true;old.handledReason=reason||'done';old.handledAt=Date.now()}else D.smsIgnored.push({...p,handled:true,handledReason:reason||'done',handledAt:Date.now()});D.pending=(D.pending||[]).filter(x=>String(x?.id||'')!==id);try{if(typeof Android!=='undefined'&&Android.done)Android.done(id)}catch(e){console.warn('native pending completion failed',e)}}
function processPending(i,decision){
 const p=D.pending[i];if(!p)return;
 const kind=decision||(p.type==='inc'?'inc':'exp');
 if(kind==='ignore'){markPendingHandled(p,'ignored');save();toast(p.committed?'از کارتابل حذف شد؛ تراکنش ثبت‌شده باقی ماند':'تراکنش نادیده گرفته شد');kart();return}
 const stamp=Number(p.ts)||Date.now(),j=persianParts(new Date(stamp)),isInc=kind==='inc';
 P(isInc?'ثبت درآمد بانکی':'ثبت خرج بانکی',()=>{
  const cats=isInc?[...new Set([...CATI,...(D.customCatsI||[])])]:[...new Set([...CATS,...(D.customCats||[])])];
  let h='<div class="c"><b>اطلاعات استخراج‌شده از پیامک بانکی</b><p class="sms-note">مبلغ و تاریخ از پیامک پر شده‌اند. توضیحات را وارد کن و ثبت را بزن.</p>';
  h+='<label>مبلغ (تومان)</label><input id="bankAmt" inputmode="numeric" value="'+en2fa(p.amt||p.amount||0)+'">';
  h+='<label>دسته‌بندی</label><select id="bankCat">'+cats.map(c=>'<option value="'+esc(c)+'"'+(c==='سایر'?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select>';
  h+='<div class="r"><input id="bankD" inputmode="numeric" placeholder="روز" value="'+en2fa(j[2])+'"><input id="bankM" inputmode="numeric" placeholder="ماه" value="'+en2fa(j[1])+'"><input id="bankY" inputmode="numeric" placeholder="سال" value="'+en2fa(j[0])+'"></div>';
  h+='<label>توضیحات (بابت چه چیزی بوده؟)</label><input id="bankNote" placeholder="مثلاً خرید روزانه یا حقوق">';
  h+='<details><summary>متن پیامک بانکی</summary><p class="sms-note" style="white-space:pre-wrap">'+esc(p.body||'')+'</p></details>';
  h+='<div class="r"><button class="p" onclick="saveBankPending('+i+',\''+(isInc?'inc':'exp')+'\')">ثبت نهایی</button><button onclick="kart()">انصراف</button></div></div>';
  $('dc').innerHTML=h;
 });
}
function saveBankPending(i,kind){
 const p=D.pending[i];if(!p)return;
 const amount=Number(fa2en($('bankAmt').value).replace(/[,٬]/g,'')),cat=$('bankCat').value,note=$('bankNote').value.trim();
 const d=Number(fa2en($('bankD').value)),m=Number(fa2en($('bankM').value)),y=Number(fa2en($('bankY').value));
 if(!Number.isFinite(amount)||amount<=0||!d||d<1||d>31||!m||m<1||m>12||!y||y<1300||y>1500){toast('مبلغ یا تاریخ معتبر نیست');return}
 const g=j2g(y,m,d),stamp=new Date(g[0],g[1]-1,g[2]).getTime();
 D.items.push({id:'bank-'+(p.id||Date.now()),ts:Number(p.ts)||Date.now(),dt:stamp,a:amount,c:cat||'سایر',n:note,ty:kind==='inc'?'i':'e',y,m,d,bankSource:true,bankSender:p.sender||''});
 D.pending.splice(i,1);save();try{if(typeof Android!=='undefined'&&Android.done&&p.id)Android.done(String(p.id))}catch(e){}
 toast(kind==='inc'?'واریزی در درآمد ثبت شد':'برداشت در مخارج ثبت شد');kart();
}
function kart(){P('کارتابل',()=>{const pend=getPending();let h='<div class="c"><b>تراکنش‌های در انتظار تعیین تکلیف</b>';if(!pend.length)h+='<div style="margin-top:12px;padding:18px;text-align:center;border-radius:12px;background:#ecfdf5;color:#047857;font-weight:700">✅ کارتابل خالی است؛ موردی برای پیگیری ندارید</div>';else pend.forEach((p,i)=>{const inc=p.type==='inc'||p.decision==='income';h+='<div class="it" style="align-items:stretch;flex-wrap:wrap"><div style="flex:1 1 100%;min-width:0"><b>'+nf(p.amt||p.amount||0)+' تومان</b><br><span class="sms-tag '+(inc?'bank':'')+'">'+(inc?'واریزی':'برداشت')+'</span><br><small>'+new Date(Number(p.ts)||Date.now()).toLocaleDateString('fa-IR')+' · '+esc(p.body||p.description||'تراکنش بانکی')+'</small></div><div class="kart-actions" style="display:grid;grid-template-columns:1fr 1fr;gap:7px;width:100%"><button class="p" onclick="reviewPending('+i+')">'+(p.committed?'بازبینی / ویرایش':'رسیدگی')+'</button><button class="d" onclick="processPending('+i+',\'ignore\')">نادیده گرفتن</button></div></div>'});h+='</div>';$('dc').innerHTML=h})}
function reviewPending(i){const p=D.pending[i];if(!p)return;if(p.committed){const tx=(D.items||[]).find(x=>String(x.id)===String(p.transactionId||('bank-'+p.id)));if(tx){editTxObject(tx);return}toast('تراکنش ثبت‌شده پیدا نشد');return}const kind=p.decision==='income'||p.type==='inc'?'i':'e',j=persianParts(new Date(Number(p.ts)||Date.now()));P('رسیدگی به تراکنش',()=>{let h='<div class="c"><b>ثبت تراکنش از پیامک بانکی</b><label>مبلغ (تومان)</label><input id="reviewAmt" inputmode="numeric" value="'+en2fa(p.amt||p.amount||'')+'"><label>نوع تراکنش</label><select id="reviewType" onchange="fillCategorySelect(\'reviewCat\',this.value)"><option value="e" '+(kind==='e'?'selected':'')+'>خرج</option><option value="i" '+(kind==='i'?'selected':'')+'>درآمد</option></select><label>دسته‌بندی</label><select id="reviewCat"></select><label>توضیحات</label><input id="reviewNote" placeholder="توضیحات"><details><summary>متن پیامک</summary><p class="sms-note" style="white-space:pre-wrap">'+esc(p.body||'')+'</p></details><div class="r"><button class="p" onclick="saveReviewedPending('+i+')">ثبت نهایی</button><button onclick="kart()">بازگشت</button></div></div>';$('dc').innerHTML=h;fillCategorySelect('reviewCat',kind,kind==='i'?'سایر درآمد':'سایر');if(kind==='e'&&!Array.from($('reviewCat').options).some(o=>o.value==='اقساط')){const opt=document.createElement('option');opt.value='اقساط';opt.textContent='اقساط';$('reviewCat').appendChild(opt)}})}
function registerKartablInstallmentPayment(amount,sourceId){D.inst=D.inst||[];const active=D.inst.filter(x=>!x.paid);let best=null,bestDiff=Infinity;active.forEach(x=>{const expected=Number(x.amount)||0;if(!expected)return;const diff=Math.abs(Number(amount)-expected)/expected;if(diff<=0.05&&diff<bestDiff){best=x;bestDiff=diff}});if(!best)return false;return payInstallment(D.inst.indexOf(best),String(sourceId||('kartabl-'+Date.now())),'kartabl')}
function registerKartablBillPayment(p,amount,note,dateParts){D.bills=Array.isArray(D.bills)?D.bills:[];const sourceId=String(p?.id||('kartabl-'+Date.now()));if(D.bills.some(b=>String(b.sourceTransactionId||'')===sourceId))return false;const text=String(note||'').trim();const known=['آب','برق','گاز','تلفن ثابت','تلفن همراه'];const name=known.find(x=>text.includes(x))||text||'قبض پرداخت‌شده';D.bills.push({id:'kartabl-bill-'+sourceId,sourceTransactionId:sourceId,name,amt:Number(amount)||0,code:'ثبت از کارتابل',d:dateParts.d,m:dateParts.m,y:dateParts.y,ts:Number(p?.ts)||Date.now(),paid:true,paidAt:Date.now(),source:'kartabl'});return true}
function saveReviewedPending(i){
 const p=D.pending[i];if(!p)return;
 const a=Number(fa2en($('reviewAmt').value).replace(/[,٬]/g,'')),ty=$('reviewType').value,c=$('reviewCat').value,n=$('reviewNote').value.trim();
 if(!Number.isFinite(a)||a<=0||!['e','i'].includes(ty)||!c){toast('مبلغ، نوع و دسته‌بندی معتبر وارد کنید');return}
 const stamp=Number(p.ts)||Date.now(),j=persianParts(new Date(stamp)),transactionId='bank-'+p.id;
 let tx=D.items.find(x=>String(x.id)===String(transactionId));
 if(!tx){tx={id:transactionId,ts:stamp,bankSource:true,bankPendingId:String(p.id),bankSender:p.sender||'',bankBody:p.body||''};D.items.push(tx)}
 const oldCategory=String(tx.c||'');
 if(tx.bankSource&&n&&c!==oldCategory)learnBankCategory(ty,n,c);
 Object.assign(tx,{dt:stamp,a,c,n,ty,y:j[0],m:j[1],d:j[2],bankSource:true,bankPendingId:String(p.id),bankSender:p.sender||tx.bankSender||'',bankBody:p.body||tx.bankBody||'',updatedAt:Date.now()});
 ensureCategory(ty,c);
 let extra='';
 if(ty==='e'&&(c==='اقساط'||c==='اجاره/قسط')){if(registerKartablInstallmentPayment(a,p.id||transactionId))extra=' · قسط متناظر پرداخت‌شده شد';else extra=' · قسط فعالی با این مبلغ پیدا نشد؛ فقط خرج ثبت شد'}
 if(ty==='e'&&c==='قبوض'){if(registerKartablBillPayment(p,a,n,j))extra=' · قبض در قبوض پرداخت‌شده ثبت شد'}
 markPendingHandled(p,'registered');save();toast('تراکنش ثبت شد'+extra);kart()
}
function getPending(){return D.pending||[]}
function refreshNativeResolved(){
 try{
  if(typeof Android==='undefined'||!Android.takeResolved)return;
  const rows=JSON.parse((Android.getResolved?Android.getResolved():Android.takeResolved())||'[]');if(!rows.length)return;
  D.pending=D.pending||[];let changed=false;
  rows.forEach(p=>{
   if(!p||!p.id)return;
   if((D.smsIgnored||[]).some(x=>String(x?.id||'')===String(p.id)))return;
   if(p.decision==='ignore'){D.pending=D.pending.filter(x=>String(x.id)!==String(p.id));D.smsIgnored=D.smsIgnored||[];if(!D.smsIgnored.some(x=>String(x.id)===String(p.id)))D.smsIgnored.push({...p,ignoredAt:p.resolvedAt||Date.now()});changed=true;return}
   const ty=p.decision==='income'?'i':'e',note=String(p.note||'').trim(),cat=bankCategoryFor(ty,note),transactionId='bank-'+p.id,stamp=Number(p.ts)||Date.now(),j=persianParts(new Date(stamp));
   let tx=D.items.find(x=>String(x.id)===transactionId);
   if(!tx){tx={id:transactionId,ts:stamp,dt:stamp,a:Number(p.amt||p.amount||0),c:cat,n:note||'ثبت سریع از اعلان بانکی',ty,y:j[0],m:j[1],d:j[2],bankSource:true,bankPendingId:String(p.id),bankSender:p.sender||'',bankBody:p.body||''};D.items.push(tx);changed=true}
   else if(note&&!tx.n){tx.n=note;changed=true}
   const pending=D.pending.find(x=>String(x.id)===String(p.id));if(pending){Object.assign(pending,p,{committed:true,transactionId,decision:p.decision});}else D.pending.push({...p,committed:true,transactionId,decision:p.decision});
   changed=true;
  });
  if(changed){save();badge();if(Android.ackResolved)Android.ackResolved(JSON.stringify(rows.map(x=>String(x.id||'')).filter(Boolean)));if(lastNav===kart)kart();else if(lastNav===dayP)dayP();else if(lastNav===arcP)render();}else if(Android.ackResolved){Android.ackResolved(JSON.stringify(rows.map(x=>String(x.id||'')).filter(Boolean)))}
 }catch(e){console.error('refreshNativeResolved failed',e)}
}
function billsP(){P('قبوض',()=>{D.bills=Array.isArray(D.bills)?D.bills:[];let h='<div class=\"c\"><button class=\"p\" onclick=\"addBillP()\">➕ قبض جدید</button></div><div class=\"c\"><b>قبوض ثبت شده</b>';if(!D.bills.length)h+='<p style=\"color:#666\">قبضی ثبت نشده</p>';D.bills.forEach((b,i)=>{const paid=!!b.paid;h+='<div class=\"it\"><div><b>'+esc(b.name||'سایر')+'</b><br><small>'+en2fa((b.d||'')+'/'+(b.m||'')+'/'+(b.y||''))+'</small>'+(paid?'<br><span style=\"color:#10b981;font-size:11px\">✓ پرداخت شده</span>':'')+'</div><div style=\"text-align:left\"><b>'+nf(b.amt||0)+'</b><br><small>کد: '+esc(b.code||'-')+'</small></div>'+(paid?'':'<button class=\"p\" style=\"font-size:11px;padding:4px 8px\" onclick=\"payBill('+i+')\">💳 پرداخت</button>')+'<button onclick=\"editBillP('+i+')\">✏️ ویرایش</button><button class=\"d\" onclick=\"confirmDeleteBill('+i+')\">🗑 حذف</button></div>'});$('dc').innerHTML=h+'</div>'})}
function confirmDeleteBill(i){const b=D.bills[i];if(!b)return;showConfirmModal('حذف قبض','قبض «'+esc(b.name||'سایر')+'» حذف شود؟',()=>{D.bills.splice(i,1);save();billsP();toast('قبض حذف شد')})}
function editBillP(i){const b=D.bills[i];if(!b)return;P('ویرایش قبض',()=>{$('dc').innerHTML='<div class=\"c\"><b>ویرایش قبض</b><input id=\"ebn\" value=\"'+esc(b.name||'سایر')+'\" placeholder=\"نوع قبض\"><input id=\"eba\" type=\"text\" inputmode=\"numeric\" value=\"'+en2fa(b.amt||0)+'\" placeholder=\"مبلغ (تومان)\"><input id=\"ebc\" value=\"'+esc(b.code||'')+'\" placeholder=\"کد پرداخت\"><div class=\"r\"><input id=\"ebd\" value=\"'+en2fa(b.d||'')+'\" placeholder=\"روز\"><input id=\"ebm\" value=\"'+en2fa(b.m||'')+'\" placeholder=\"ماه\"><input id=\"eby\" value=\"'+en2fa(b.y||'')+'\" placeholder=\"سال\"></div><div class=\"r\"><button class=\"p\" onclick=\"saveBillEdit('+i+')\">ذخیره</button><button onclick=\"billsP()\">انصراف</button></div></div>'})}
function saveBillEdit(i){const b=D.bills[i];if(!b)return;const name=$('ebn').value.trim(),amt=+fa2en($('eba').value),code=$('ebc').value.trim(),d=+fa2en($('ebd').value),m=+fa2en($('ebm').value),y=+fa2en($('eby').value);if(!name||amt<=0||!d||d<1||d>31||!m||m<1||m>12||!y){toast('اطلاعات قبض معتبر نیست');return}Object.assign(b,{name,amt,code,d,m,y,updatedAt:Date.now()});save();toast('قبض ویرایش شد');billsP()}
function addBillP(){P('قبض جدید',()=>{const t=today();$('dc').innerHTML='<div class="c"><b>اطلاعات قبض</b><select id="bn"><option>آب</option><option>برق</option><option>گاز</option><option>تلفن ثابت</option><option>تلفن همراه</option><option>سایر</option></select><input id="ba" type="text" inputmode="numeric" placeholder="مبلغ (تومان)"><input id="bc" placeholder="کد پرداخت"><div class="r"><input id="bd" type="text" inputmode="numeric" placeholder="روز" value="'+en2fa(t.d)+'"><input id="bm" type="text" inputmode="numeric" placeholder="ماه" value="'+en2fa(t.m)+'"><input id="by" type="text" inputmode="numeric" placeholder="سال" value="'+en2fa(t.y)+'"></div><div class="r"><button class="p" onclick="saveBill()">ذخیره</button><button onclick="billsP()">انصراف</button></div></div>'})}
function saveBill(){const n=$('bn').value.trim(),a=+fa2en($('ba').value),c=$('bc').value.trim(),d=+fa2en($('bd').value),m=+fa2en($('bm').value),y=+fa2en($('by').value);if(!n||!a||a<=0||!c||!d||!m||!y){toast('لطفاً همه فیلدها را پر کنید');return}D.bills.push({id:Date.now(),name:n,amt:a,code:c,d,m,y,ts:Date.now(),paid:false});save();toast('✅ قبض ثبت شد');billsP()}
function payBill(idx){if(!D.bills[idx])return;const b=D.bills[idx];const g=j2g(b.y,b.m,b.d),ts=new Date(g[0],g[1]-1,g[2]).getTime();const it={id:Date.now()+'-bill-'+Math.random().toString(36).slice(2),ts:Date.now(),a:b.amt,c:'قبض '+b.name,n:'کد پرداخت: '+b.code,ty:'e',y:b.y,m:b.m,d:b.d,dt:ts};D.items.push(it);b.paid=true;save();toast('✅ قبض پرداخت شد و به مخارج اضافه شد');billsP()}
function insuranceP(){P('بیمه',()=>{let h='<div class="c"><button class="p" onclick="addInsuranceP()">➕ افزودن بیمه</button></div><div class="c"><b>بیمه‌های ثبت‌شده</b>';if(!D.insurance?.length)h+='<p>بیمه‌ای ثبت نشده است</p>';(D.insurance||[]).forEach((x,i)=>{const startTxt=x.startY?(' · شروع '+en2fa(x.startD+'/'+x.startM+'/'+x.startY)):'';h+='<div class="it"><div><b>'+esc(x.name)+'</b><br><small>'+esc(x.type)+startTxt+' · پایان '+en2fa(x.d+'/'+x.m+'/'+x.y)+'</small></div><button class="d" onclick="if(confirm(\'حذف بیمه؟\')){D.insurance.splice('+i+',1);save();insuranceP()}">🗑</button></div>'});$('dc').innerHTML=h+'</div>'})}
function addInsuranceP(){const t=today();P('افزودن بیمه',()=>{$('dc').innerHTML='<div class="c"><input id="insName" placeholder="نام بیمه / شرکت بیمه"><select id="insType"><option>خودرو</option><option>موتور</option><option>خانه</option></select><div class="r"><input id="insStartD" placeholder="روز شروع" value="'+en2fa(t.d)+'"><input id="insStartM" placeholder="ماه" value="'+en2fa(t.m)+'"><input id="insStartY" placeholder="سال" value="'+en2fa(t.y)+'"></div><div class="r"><input id="insD" placeholder="روز پایان" value="'+en2fa(t.d)+'"><input id="insM" placeholder="ماه" value="'+en2fa(t.m)+'"><input id="insY" placeholder="سال" value="'+en2fa(t.y+1)+'"></div><input id="insAmt" placeholder="مبلغ (اختیاری)"><button class="p" onclick="saveInsurance()">ذخیره بیمه</button></div>'})}
function saveInsurance(){
 const name=$('insName').value.trim(),type=$('insType').value,startD=+fa2en($('insStartD').value),startM=+fa2en($('insStartM').value),startY=+fa2en($('insStartY').value),d=+fa2en($('insD').value),m=+fa2en($('insM').value),y=+fa2en($('insY').value),amount=+fa2en($('insAmt').value||'0');
 const valid=(yy,mm,dd)=>yy>=1300&&yy<=1500&&mm>=1&&mm<=12&&dd>=1&&dd<=(mm<=6?31:mm<=11?30:30);
 if(!name||!valid(startY,startM,startD)||!valid(y,m,d)){toast('نام بیمه و تاریخ شروع و پایان معتبر را وارد کنید');return}
 if(y*10000+m*100+d<startY*10000+startM*100+startD){toast('تاریخ پایان نمی‌تواند قبل از شروع باشد');return}
 D.insurance=D.insurance||[];D.insurance.push({id:Date.now(),name,type,startD,startM,startY,d,m,y,amount,ts:Date.now()});save();scheduleAllReminders();toast('بیمه با تاریخ شروع و پایان ذخیره شد');insuranceP()
}
function scheduleNativeReminder(id,title,body,when){try{if(typeof Android!=='undefined'&&Android.scheduleReminder)Android.scheduleReminder(String(id),String(title),String(body),Number(when))}catch(e){}}
function scheduleAllReminders(){if(typeof Android==='undefined'||!Android.scheduleReminder)return;const now=Date.now();(D.inst||[]).filter(x=>!x.paid).forEach(x=>{const g=j2g(x.y,x.m,x.d),due=new Date(g[0],g[1]-1,g[2],9).getTime(),at=due-3*86400000;if(at>now)scheduleNativeReminder('inst-'+x.id,'یادآوری قسط',x.name+' · '+nf(x.amount)+' تومان · سه روز تا سررسید',at)});(D.insurance||[]).forEach(x=>{const g=j2g(x.y,x.m,x.d),due=new Date(g[0],g[1]-1,g[2],9).getTime();[30,7].forEach(days=>{const at=due-days*86400000;if(at>now)scheduleNativeReminder('ins-'+x.id+'-'+days,'یادآوری بیمه',x.name+' · '+x.type+' · '+days+' روز تا سررسید',at)})})}
function insuranceDue(){const now=Date.now(),arr=[];(D.insurance||[]).forEach(x=>{const g=j2g(x.y,x.m,x.d),ts=new Date(g[0],g[1]-1,g[2]).getTime(),days=Math.ceil((ts-now)/86400000);if((days<=30&&days>=28)||(days<=7&&days>=5))arr.push({...x,days})});return arr}
function instP(){P('اقساط',()=>{
 let h='<div class=\"c\"><button class=\"p\" onclick=\"addInstP()\">➕ قسط جدید</button></div>';
 const act=(Array.isArray(D.inst)?D.inst:[]).filter(x=>!x.paid),paid=D.inst.filter(x=>x.paid);
 if(act.length){h+='<div class=\"c\"><b>اقساط فعال</b>';act.forEach(ins=>{const idx=D.inst.indexOf(ins),st=calcInstStatus(ins),ct=ins.count?(' · قسط '+en2fa((ins.paidCount||0)+1)+' از '+en2fa(ins.count)+' · پرداخت‌شده '+en2fa(ins.paidCount||0)):'';h+='<div class=\"inst-card\"><div class=\"inst-head\"><div class=\"inst-name\">'+esc(ins.name)+' <span class=\"role-pill\" style=\"background:'+st.color+'\">'+st.label+'</span></div><div class=\"inst-amt\">'+nf(ins.amount)+' تومان</div></div><small>سررسید: '+en2fa(ins.d+'/'+ins.m+'/'+ins.y)+(ins.endY?' · پایان: '+en2fa(ins.endD+'/'+ins.endM+'/'+ins.endY):'')+ct+'</small>'+(ins.count?'<small>مانده: '+en2fa(st.remain)+' قسط · '+nf(st.remainingAmount)+' تومان</small>':'')+'<div class=\"shop-actions\"><button class=\"inst-pay\" onclick=\"confirmPayInstallment('+idx+')\">✅ پرداخت ماه '+MN[(Number(ins.m)||1)-1]+'</button><button onclick=\"editInstP('+idx+')\">✏️ ویرایش</button><button class=\"d\" onclick=\"confirmDeleteInst('+idx+')\">🗑 حذف</button></div></div>'})}else h+='<div class=\"c\"><p style=\"color:#666\">قسطی فعال نیست</p></div>';
 if(paid.length){h+='<div class=\"c\"><b>پرداخت شده</b>';paid.forEach(ins=>{const idx=D.inst.indexOf(ins);h+='<div class=\"it\"><div><b>'+esc(ins.name)+'</b><br><small>'+en2fa(ins.d+'/'+ins.m+'/'+ins.y)+(ins.count?' · '+en2fa(ins.paidCount||1)+' از '+en2fa(ins.count):'')+'</small></div><div style=\"text-align:left\"><b style=\"color:#666\">'+nf(ins.amount)+'</b><br><small>✅ پرداخت شده در '+en2fa((ins.paidD||ins.d)+'/'+(ins.paidM||ins.m)+'/'+(ins.paidY||ins.y))+'</small></div><button onclick=\"editInstP('+idx+')\">✏️ ویرایش</button><button type=\"button\" class=\"d\" onclick=\"confirmDeleteInst('+idx+')\">🗑</button></div>'});h+='</div>'}$('dc').innerHTML=h})}
function confirmPayInstallment(idx){const z=D.inst[idx];if(!z||z.paid)return;showConfirmModal('تأیید پرداخت قسط','آیا واریز قسط «'+esc(z.name)+'» به مبلغ '+nf(z.amount)+' تومان برای ماه '+MN[(Number(z.m)||1)-1]+' انجام شده است؟',()=>payInstallment(idx))}
function confirmDeleteInst(idx){const z=D.inst[idx];if(!z)return;showConfirmModal('حذف قسط','قسط «'+esc(z.name)+'» از فهرست حذف شود؟',()=>{D.inst.splice(idx,1);save();scheduleAllReminders();toast('قسط حذف شد');instP()})}
function showConfirmModal(title,message,onYes){const m=document.createElement('div');m.className='modal-overlay';m.innerHTML='<div class=\"modal\"><h3>'+title+'</h3><p>'+message+'</p><div class=\"cat-modal-actions\"><button class=\"d\" type=\"button\" id=\"confirmModalYes\">تأیید</button><button type=\"button\" onclick=\"this.closest(\'.modal-overlay\').remove()\">انصراف</button></div></div>';document.body.appendChild(m);$('confirmModalYes').onclick=()=>{m.remove();onYes()}}
function delPaidInst(idx){confirmDeleteInst(idx)}
function editInstP(idx){
 const z=D.inst[idx];if(!z)return;
 P('ویرایش قسط',()=>{
  const st=calcInstStatus(z),S=v=>z.periodMonths==v?' selected':'';
  $('dc').innerHTML='<div class="c"><b>اطلاعات قسط</b>'
   +'<input id="in" value="'+esc(z.name)+'" placeholder="نام قسط">'
   +'<input id="ia" type="text" inputmode="numeric" value="'+en2fa(z.amount)+'" placeholder="مبلغ هر قسط (تومان)">'
   +'<input id="icount" type="text" inputmode="numeric" value="'+(z.count?en2fa(z.count):'')+'" placeholder="تعداد کل اقساط">'
   +'<input id="ipaid" type="text" inputmode="numeric" value="'+en2fa(z.paidCount||0)+'" placeholder="تعداد پرداخت‌شده">'
   +'<select id="iper"><option value="1"'+S(1)+'>ماهانه</option><option value="3"'+S(3)+'>هر سه ماه</option><option value="6"'+S(6)+'>هر شش ماه</option><option value="12"'+S(12)+'>سالانه</option></select>'
   +'<div class="r"><input id="id" type="text" inputmode="numeric" value="'+en2fa(z.d)+'" placeholder="روز"><input id="im" type="text" inputmode="numeric" value="'+en2fa(z.m)+'" placeholder="ماه"><input id="iy" type="text" inputmode="numeric" value="'+en2fa(z.y)+'" placeholder="سال"></div>'
   +'<div class="r"><input id="iendD" type="text" inputmode="numeric" value="'+(z.endD?en2fa(z.endD):'')+'" placeholder="روز پایان"><input id="iendM" type="text" inputmode="numeric" value="'+(z.endM?en2fa(z.endM):'')+'" placeholder="ماه پایان"><input id="iendY" type="text" inputmode="numeric" value="'+(z.endY?en2fa(z.endY):'')+'" placeholder="سال پایان"></div>'
   +'<small style="display:block;margin:8px 0;color:#64748b">وضعیت: '+st.label+' · مانده '+en2fa(st.remain)+' قسط · '+nf(st.remainingAmount)+' تومان</small>'
   +'<div class="r"><button class="p" onclick="saveInstEdit('+idx+')">ذخیره تغییرات</button><button onclick="instP()">انصراف</button></div></div>';
 })}
function saveInstEdit(idx){
 const z=D.inst[idx];if(!z)return;
 const n=$('in').value.trim(),a=+fa2en($('ia').value),count=+fa2en($('icount')?.value||'0'),pd=+fa2en($('ipaid')?.value||'0');
 const d=+fa2en($('id').value),m=+fa2en($('im').value),y=+fa2en($('iy').value);
 if(!n||!a||a<=0||!d||d<1||d>31||!m||m<1||m>12||!y||count<0||pd<0||(count&&pd>count)){toast('نام، مبلغ، تاریخ و تعداد معتبر را وارد کنید');return}
 const period=+($('iper')?.value||1);
 const eD=+fa2en($('iendD')?.value||'0'),eM=+fa2en($('iendM')?.value||'0'),eY=+fa2en($('iendY')?.value||'0');
 if((eD||eM||eY)&&!(eY>=1300&&eY<=1500&&eM>=1&&eM<=12&&eD>=1&&eD<=31)){toast('تاریخ پایان معتبر نیست');return}
 z.name=n;z.amount=a;z.count=count;z.paidCount=pd;z.d=d;z.m=m;z.y=y;z.periodMonths=period;
 z.endD=eD;z.endM=eM;z.endY=eY;
 z.paid=!!z.paid||(count>0&&pd>=count);z.ts=Date.now();
 save();scheduleAllReminders();toast('✅ قسط ویرایش شد');instP()}
function payInstallment(i,sourceSmsId,sourceType){const z=D.inst[i];if(!z||z.paid)return false;z.paid=true;z.ts=Date.now();z.paidAt=Date.now();const t=today();z.paidY=t.y;z.paidM=t.m;z.paidD=t.d;z.paymentSource=sourceSmsId?(sourceType||'sms'):'manual';if(sourceSmsId)z.paymentSmsId=String(sourceSmsId);const paidCount=(Number(z.paidCount)||0)+1;z.paidCount=paidCount;const count=Number(z.count)||0;let canCreateNext=!count||paidCount<count;if(canCreateNext&&(Number(z.periodMonths)||0)>0){const g=j2g(z.y,z.m,z.d),next=new Date(g[0],g[1]-1,g[2],12);next.setMonth(next.getMonth()+z.periodMonths);const jn=g2j(next.getFullYear(),next.getMonth()+1,next.getDate());const withinEnd=!z.endY||jn[0]<z.endY||(jn[0]===z.endY&&(jn[1]<z.endM||(jn[1]===z.endM&&jn[2]<=z.endD)));if(withinEnd)D.inst.push({...z,id:Date.now()+Math.random(),y:jn[0],m:jn[1],d:jn[2],paid:false,paidAt:0,paidY:0,paidM:0,paidD:0,paymentSource:'',paymentSmsId:'',ts:Date.now()})}save();scheduleAllReminders();if(lastNav===instP)instP();return true}
function amountFromSmsBody(body){const s=String(body||''),contextual=s.match(/(?:مبلغ(?:\s*تراکنش)?|برداشت|خرید|پرداخت|واریز|واریزی|amount|withdraw|deposit)[^۰-۹٠-٩0-9]{0,40}([۰-۹٠-٩0-9][۰-۹٠-٩0-9,٬.]{2,})/i);const matches=contextual?[contextual[1]]:(s.match(/[۰-۹٠-٩0-9][۰-۹٠-٩0-9,٬.]{2,}/g)||[]);let vals=matches.map(x=>Number(fa2en(x).replace(/[,٬.]/g,''))).filter(x=>x>1000);if(!/(تومان|تومن|toman)/i.test(s))vals=vals.map(x=>Math.round(x/10));return vals.length?vals[0]:0}
function processInstallmentSms(m){if(!m||!m.id||Number(m.type)===2||m.direction==='sent'||!/(برداشت|خرید|پرداخت|کسر|debit|purchase|withdraw)/i.test(String(m.body||'')))return false;D.smsProcessed=D.smsProcessed||[];const marker='smsinst-'+String(m.id);if(D.smsProcessed.includes(marker))return false;const amount=amountFromSmsBody(m.body);if(!amount)return false;const active=(D.inst||[]).filter(x=>!x.paid);let best=null,bestDiff=Infinity;active.forEach(x=>{const expected=Number(x.amount)||0;if(!expected)return;const diff=Math.abs(amount-expected)/expected;if(diff<=0.05&&diff<bestDiff){best=x;bestDiff=diff}});if(!best)return false;const idx=D.inst.indexOf(best);if(payInstallment(idx,String(m.id))){D.smsProcessed.push(marker);save();return true}return false}
function processIncomingSmsForRules(){return false}


function addInstP(){P('قسط جدید',()=>{const t=today();$('dc').innerHTML='<div class="c"><b>اطلاعات قسط</b><input id="in" placeholder="نام قسط"><input id="ia" type="text" inputmode="numeric" placeholder="مبلغ (تومان)"><input id="icount" type="text" inputmode="numeric" placeholder="تعداد اقساط (اختیاری)"><select id="iper"><option value="1">ماهانه</option><option value="3">هر سه ماه</option><option value="6">هر شش ماه</option><option value="12">سالانه</option></select><div class="r"><input id="id" type="text" inputmode="numeric" placeholder="روز" value="'+en2fa(t.d)+'"><input id="im" type="text" inputmode="numeric" placeholder="ماه" value="'+en2fa(t.m)+'"><input id="iy" type="text" inputmode="numeric" placeholder="سال سررسید" value="'+en2fa(t.y)+'"></div><div class="r"><input id="iendD" placeholder="روز پایان (اختیاری)"><input id="iendM" placeholder="ماه پایان"><input id="iendY" placeholder="سال پایان"></div><div class="r"><button class="p" onclick="saveInst()">ذخیره</button><button onclick="instP()">انصراف</button></div></div>'})}
function saveInst(){const n=$('in').value.trim(),a=+fa2en($('ia').value),d=+fa2en($('id').value),m=+fa2en($('im').value),y=+fa2en($('iy').value),count=+fa2en($('icount')?.value||'0');if(!n||!a||a<=0||!d||d<1||d>31||!m||m<1||m>12||!y||count<0||!Number.isInteger(count)){toast('نام، مبلغ، تاریخ و تعداد معتبر را وارد کنید');return}const endD=+fa2en($('iendD')?.value||'0'),endM=+fa2en($('iendM')?.value||'0'),endY=+fa2en($('iendY')?.value||'0');if((endD||endM||endY)&&!(endY>=1300&&endY<=1500&&endM>=1&&endM<=12&&endD>=1&&endD<=(endM<=6?31:endM<=11?30:30))){toast('تاریخ پایان قسط کامل و معتبر نیست');return}D.inst.push({id:Date.now(),name:n,amount:a,count,paidCount:0,d,m,y,endD,endM,endY,periodMonths:+($('iper')?.value||1),paid:false,ts:Date.now()});save();scheduleAllReminders();toast('✅ قسط ثبت شد');badge();instP()}

function configuredSenderLabel(s){if(typeof s==='string'||typeof s==='number')return String(s).trim();if(!s||typeof s!=='object')return '';const keys=['sender','number','name','value','address','label','text','senderId','sender_id','originatingAddress','displayOriginatingAddress','phoneNumber','phone','prefix','shortCode','shortcode','senderNumber','sender_name','displayName','title','code','origin','originator','from','smsSender','id'];for(const k of keys){const v=s[k];if(typeof v==='string'&&v.trim())return v.trim();if(typeof v==='number'&&Number.isFinite(v))return String(v);if(v&&typeof v==='object'){const nested=configuredSenderLabel(v);if(nested)return nested}}for(const v of Object.values(s)){if(typeof v==='string'&&v.trim())return v.trim()}return ''}
let bankForm=false,smsForm=false;function bankingP(){lastNav=bankingP;try{D.smsSenders=Array.isArray(D.smsSenders)?D.smsSenders:[];D.billSenders=Array.isArray(D.billSenders)?D.billSenders:[];D.billSmsSenders=Array.isArray(D.billSmsSenders)?D.billSmsSenders:[];P('پیامک بانکی',()=>{try{if(smsForm){$('dc').innerHTML='<div class=\"c\"><b>سرشماره جدید</b><input id=\"newSms\" placeholder=\"سرشماره یا نام فرستنده (مثلاً 500011 یا resalat bank)\" maxlength=\"60\"><div class=\"r\"><button class=\"p\" onclick=\"saveSms()\">ذخیره</button><button onclick=\"smsForm=false;bankingP()\">انصراف</button></div></div>';return}if(bankForm){$('dc').innerHTML='<div class=\"c\"><b>حساب بانکی جدید</b><input id=\"newAcc\" placeholder=\"شماره حساب کامل\" maxlength=\"16\"><div class=\"r\"><button class=\"p\" onclick=\"saveBankAcc()\">ذخیره</button><button onclick=\"bankForm=false;bankingP()\">انصراف</button></div></div>';return}let h='<div class=\"c\"><b>مدیریت هوشمند پیامک‌ها</b><p class=\"sms-note\">دسته‌بندی پیامک‌ها، یادگیری از نمونه‌های انتخابی و مدیریت پیام‌های مشابه</p><button class=\"p\" onclick=\"smsManagerP()\">📨 باز کردن مدیریت پیامک‌ها</button></div><div class=\"c\"><b>سرشماره‌های پیامک</b><button class=\"p\" onclick=\"addSms()\">➕ سرشماره جدید</button></div>';if(!D.smsSenders.length)h+='<div class=\"c\"><p style=\"color:#666\">هنوز سرشماره‌ای اضافه نشده</p></div>';else{h+='<div class=\"c\">';D.smsSenders.forEach((v,i)=>{const label=configuredSenderLabel(v)||'نامشخص';h+='<div class=\"it\"><div><b>'+esc(label)+'</b></div><button class=\"d\" onclick=\"delSms('+i+')\">🗑</button></div>'});h+='</div>'}h+='<div class=\"c\"><b>حساب‌های بانکی</b><button class=\"p\" onclick=\"addBankAcc()\">➕ حساب جدید</button></div>';if(!D.billSenders.length)h+='<div class=\"c\"><p style=\"color:#666\">هنوز حسابی اضافه نشده</p></div>';else{h+='<div class=\"c\">';D.billSenders.forEach((v,i)=>{const label=String(v||'');h+='<div class=\"it\"><div><b>'+esc(label.slice(0,4)+'****')+'</b></div><button class=\"d\" onclick=\"delBankAcc('+i+')\">🗑</button></div>'});h+='</div>'}h+='<div class=\"c\"><b>سرشماره‌های قبوض (یادگیری‌شده)</b>';if(!D.billSmsSenders.length)h+='<p style=\"color:#666\">هنوز سرشماره قبضی یاد گرفته نشده است</p>';else D.billSmsSenders.forEach((v,i)=>{h+='<div class=\"it\"><b>'+esc(configuredSenderLabel(v))+'</b><button class=\"d\" onclick=\"delBillSmsSender('+i+')\">🗑</button></div>'});h+='</div>';$('dc').innerHTML=h}catch(err){console.error('bankingP render',err);$('dc').innerHTML='<div class=\"c\"><b>بارگذاری پیامک بانکی با خطا مواجه شد</b><p>'+esc(err.message||err)+'</p><button class=\"p\" onclick=\"bankingP()\">تلاش دوباره</button></div>'}})}catch(err){console.error('bankingP',err);P('پیامک بانکی',()=>{$('dc').innerHTML='<div class=\"c\"><b>خطا در باز کردن پیامک بانکی</b><p>'+esc(err.message||err)+'</p><button onclick=\"bankingP()\">تلاش دوباره</button></div>'})}}
function addSms(){smsForm=true;bankingP()}
function saveSms(){const sms=$('newSms').value.trim();if(!sms||sms.length<2){toast('سرشماره یا نام فرستنده را وارد کنید');return}const norm=v=>String(v||'').toLowerCase().replace(/[\s\u200c]/g,'');if(D.smsSenders.some(v=>norm(configuredSenderLabel(v))===norm(sms))){toast('این سرشماره قبلاً اضافه شده');return}D.smsSenders.push(sms);save();syncSmsSendersToAndroid(true);toast('✅ سرشماره ذخیره و برای تشخیص خودکار فعال شد');smsForm=false;bankingP()}
function delSms(i){if(!confirm('سرشماره حذف شود؟'))return;D.smsSenders.splice(i,1);save();syncSmsSendersToAndroid(true);toast('حذف شد');bankingP()}
function addBankAcc(){bankForm=true;bankingP()}
function delBillSmsSender(i){if(!confirm('سرشماره قبض حذف شود؟'))return;D.billSmsSenders.splice(i,1);save();syncSmsSendersToAndroid(true);bankingP()}
function saveBankAcc(){const acc=$('newAcc').value.trim();if(!acc||acc.length<4){toast('شماره حساب باید حداقل 4 رقم باشد');return}if(D.billSenders.includes(acc)){toast('این حساب قبلاً اضافه شده');return}D.billSenders.push(acc);save();toast('✅ حساب اضافه شد');bankForm=false;bankingP()}
function delBankAcc(i){if(!confirm('حساب حذف شود؟'))return;D.billSenders.splice(i,1);save();toast('حذف شد');bankingP()}
function showShopModal(){D.shopCats=D.shopCats||['🍎 خوراکی','🍳 آشپزخانه','🧴 بهداشتی','🏠 خانه','👕 لباس','💊 دارو'];const m=document.createElement('div');m.className='modal-overlay';let opts='<option value="">دسته‌بندی (اختیاری)</option>';D.shopCats.forEach(c=>opts+=`<option value="${esc(c)}">${esc(c)}</option>`);opts+='<option value="__new__">➕ افزودن دسته جدید...</option>';m.innerHTML=`<div class="modal"><h3>افزودن به مایحتاج</h3><input id="shopItem" placeholder="نام کالا یا نیاز (مثلاً پنیر)"><input id="shopQty" placeholder="تعداد یا مقدار (مثلاً 2 کیلو)"><select id="shopCat" onchange="if(this.value==='__new__')addNewShopCat()">${opts}</select><button onclick="manageShopCats()" style="width:100%;margin-top:8px">🗂️ مدیریت دسته‌بندی‌ها</button><div class="r"><button class="p" onclick="addShopItem()">افزودن به لیست</button><button onclick="this.closest(\'.modal-overlay\').remove()">لغو</button></div></div>`;document.body.appendChild(m);setTimeout(()=>$('shopItem').focus(),100)}
function addShopItem(){const item=$('shopItem').value.trim(),qty=$('shopQty')?.value.trim()||'',cat=$('shopCat')?.value||'';if(cat==='__new__'){toast('لطفاً ابتدا دسته جدید را ایجاد کنید');return}if(!item){toast('لطفاً نام مورد را وارد کنید');return}D.shopping.push({id:Date.now()+'-'+Math.random().toString(36).slice(2),name:item,qty,cat,ts:Date.now()});save();toast('✅ به لیست مایحتاج اضافه شد');document.querySelector('.modal-overlay').remove();if(lastNav===shoppingP)shoppingP()}
function addNewShopCat(){const name=prompt('نام دسته جدید (با آیکون اختیاری)\nمثال: 🎮 سرگرمی');if(!name||!name.trim())return;D.shopCats=D.shopCats||[];if(D.shopCats.includes(name.trim())){toast('این دسته قبلاً وجود دارد');return}D.shopCats.push(name.trim());save();toast('✅ دسته جدید اضافه شد');document.querySelector('.modal-overlay')?.remove();showShopModal()}
function manageShopCats(){D.shopCats=D.shopCats||[];const m=document.createElement('div');m.className='modal-overlay';let h='<div class="modal"><h3>🗂️ مدیریت دسته‌بندی‌ها</h3><div style="max-height:300px;overflow-y:auto">';if(!D.shopCats.length)h+='<p style="color:#64748b;text-align:center">دسته‌ای وجود ندارد</p>';D.shopCats.forEach((c,i)=>h+=`<div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid #e5e7eb;border-radius:8px;margin:6px 0"><span style="flex:1">${esc(c)}</span><button class="d" onclick="delShopCat(${i})">🗑 حذف</button></div>`);h+='</div><button onclick="addNewShopCat()">➕ افزودن دسته جدید</button><button onclick="this.closest(\'.modal-overlay\').remove()">بستن</button></div>';m.innerHTML=h;document.body.appendChild(m)}
function showCatPicker(kind,callback){
  const isInc=kind==='inc';
  D.customCats=D.customCats||[];
  D.customCatsI=D.customCatsI||[];
  const custom=isInc?D.customCatsI:D.customCats;
  const base=isInc?[]:CATS;
  const all=categoryList(isInc?'i':'e');
  return new Promise(resolve=>{
    const m=document.createElement('div');
    m.className='modal-overlay';
    let opts='<option value="">انتخاب دسته‌بندی</option>';
    all.forEach(c=>{
      const icon=CATS_ICONS[c]||'💰';
      const isDel=custom.includes(c);
      opts+=`<option value="${esc(c)}" data-custom="${isDel}">${icon} ${esc(c)}</option>`
    });
    opts+='<option value="__new__">➕ افزودن دسته جدید...</option>';
    m.innerHTML=`<div class="modal"><h3>🏷️ انتخاب دسته‌بندی</h3><select id="catPick" style="width:100%;padding:12px;font-size:14px">${opts}</select><div id="catMng" style="margin-top:12px;max-height:200px;overflow-y:auto"></div><div class="r" style="margin-top:12px"><button class="p" onclick="document.getElementById('catPickConfirm').click()">تایید</button><button onclick="this.closest(\'.modal-overlay\').remove();window._catResolve(null)">لغو</button></div></div>`;
    document.body.appendChild(m);
    window._catResolve=resolve;
    const sel=$('catPick');
    const mng=$('catMng');
    function updateMng(){
      if(!sel.value||sel.value==='__new__'){mng.innerHTML='';return}
      const isDel=custom.includes(sel.value);
      if(isDel){
        mng.innerHTML=`<div style="padding:10px;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;text-align:center"><button class="d" onclick="deleteCat('${esc(sel.value)}','${isInc}')">🗑 حذف این دسته</button></div>`
      }else mng.innerHTML=''
    }
    sel.onchange=function(){
      if(this.value==='__new__'){
        const name=prompt('نام دسته جدید:');
        if(name&&name.trim()){
          custom.push(name.trim());
          save();
          m.remove();
          showCatPicker(kind).then(resolve)
        }else this.value=''
      }else updateMng()
    };
    const btn=document.createElement('button');
    btn.id='catPickConfirm';
    btn.style.display='none';
    btn.onclick=()=>{m.remove();resolve(sel.value||'سایر')};
    m.appendChild(btn);
    updateMng()
  })
}
function deleteCat(cat,isInc){
  if(!confirm('دسته "'+cat+'" حذف شود؟'))return;
  if(isInc)D.customCatsI=D.customCatsI.filter(x=>x!==cat);
  else D.customCats=D.customCats.filter(x=>x!==cat);
  save();
  toast('حذف شد');
  document.querySelector('.modal-overlay')?.remove();
  showCatPicker(isInc?'inc':'exp').then(window._catResolve)
}
function shoppingP(){lastNav=shoppingP;D.shopping=D.shopping||[];D.shoppingArc=D.shoppingArc||[];window._shopFilter=window._shopFilter||'all';window._shopArcMonth=window._shopArcMonth||'';const flt=window._shopFilter;P('لیست مایحتاج',()=>{const cats=[...new Set(D.shopping.map(x=>x.cat).filter(Boolean))];const filtered=flt==='all'?D.shopping:D.shopping.filter(x=>(x.cat||'سایر')===flt);let h='<div class="c"><div class="shop-stats"><div class="shop-stat"><div class="shop-stat-val">'+en2fa(D.shopping.length)+'</div><div class="shop-stat-label">مورد در لیست</div></div><div class="shop-stat"><div class="shop-stat-val">'+en2fa(cats.length)+'</div><div class="shop-stat-label">دسته</div></div><div class="shop-stat"><div class="shop-stat-val">'+en2fa(D.shoppingArc.length)+'</div><div class="shop-stat-label">خریداری شده</div></div></div></div>';h+='<div class="c"><div class="m"><b>🛒 موارد در انتظار خرید</b><span class="role-pill">'+en2fa(filtered.length)+' مورد</span></div>';if(cats.length>0){h+='<div class="shop-filter"><button class="'+(flt==='all'?'active':'')+'" onclick="window._shopFilter=\'all\';shoppingP()">✅ همه</button>';cats.forEach(c=>h+='<button class="'+(flt===c?'active':'')+'" onclick="window._shopFilter=\''+esc(c)+'\';shoppingP()">'+esc(c)+'</button>');h+='</div>'}h+='<p style="font-size:12px;color:#64748b">از صفحه اصلی مورد جدید اضافه کن؛ پس از خرید تیک بزن تا به بایگانی منتقل شود.</p>';if(!filtered.length)h+='<div style="text-align:center;padding:22px;color:#64748b">موردی در این دسته نیست</div>';filtered.forEach((item,idx)=>{const i=D.shopping.indexOf(item);h+='<div class="shop-row" id="shop-'+i+'"><input type="checkbox" aria-label="خریداری شد" onchange="checkShop('+i+')"><div class="shop-title">'+esc(item.name||'بدون نام')+(item.qty?'<span class="shop-qty">'+esc(item.qty)+'</span>':'')+'<small>'+(item.cat?('🏷️ '+esc(item.cat)+' · '):'')+(item.ts?('افزوده‌شده: '+new Date(Number(item.ts)).toLocaleDateString('fa-IR')):'')+'</small></div><div class="shop-actions"><button type="button" onclick="editShopById(\''+encodeURIComponent(String(item.id||i))+ '\')">✏️</button><button type="button" class="d" onclick="delShopById(\''+encodeURIComponent(String(item.id||i))+ '\')">🗑</button></div></div>'});h+='</div><div class="c"><div class="m"><b>📦 بایگانی خرید</b><span class="role-pill">'+en2fa(D.shoppingArc.length)+' مورد</span></div><label>ماه موردنظر</label><select id="shopArcMonth" style="width:100%" onchange="window._shopArcMonth=this.value;shoppingP()">';const monthKeys=[...new Set(D.shoppingArc.map(x=>{const q=persianParts(new Date(Number(x.boughtAt||x.ts)||Date.now()));return q[0]+'-'+q[1]}))].sort((a,b)=>b.localeCompare(a));if(!monthKeys.length){const q=today();monthKeys.push(q.y+'-'+q.m)}if(!window._shopArcMonth||!monthKeys.includes(window._shopArcMonth))window._shopArcMonth=monthKeys[0];monthKeys.forEach(v=>h+='<option value="'+v+'" '+(window._shopArcMonth===v?'selected':'')+'>'+en2fa(v.replace('-', ' / '))+'</option>');h+='</select><div class="c"><b>بیشترین خریدهای ماه</b>';const arcFiltered=D.shoppingArc.filter(x=>{const q=persianParts(new Date(Number(x.boughtAt||x.ts)||Date.now()));return window._shopArcMonth===q[0]+'-'+q[1]});const stats={};arcFiltered.forEach(x=>{const k=x.name||'بدون نام';stats[k]=(stats[k]||0)+1});const statRows=Object.entries(stats).sort((a,b)=>b[1]-a[1]);if(!statRows.length)h+='<p class="sms-note">در این ماه خریدی ثبت نشده است.</p>';else statRows.forEach(([k,v])=>h+='<div class="it"><span>'+esc(k)+'</span><b>'+en2fa(v)+' بار</b></div>');h+='</div>';if(!D.shoppingArc.length)h+='<p style="color:#64748b">هنوز خریدی ثبت نشده است</p>';else h+='<button onclick="restoreAllShop()">↩️ بازگردانی همه موارد</button>';[...arcFiltered].reverse().forEach((item)=>{const i=D.shoppingArc.indexOf(item);h+='<div class="shop-row checked"><div class="shop-title">'+esc(item.name||'بدون نام')+(item.qty?'<span class="shop-qty">'+esc(item.qty)+'</span>':'')+'<small>✅ خریداری‌شده · '+new Date(Number(item.boughtAt||item.ts)||Date.now()).toLocaleDateString('fa-IR')+'</small></div><button onclick="restoreShopAt('+i+')">↩️ بازگردانی</button></div>'});$('dc').innerHTML=h+'</div>'})}
function shopIndexById(id){id=decodeURIComponent(String(id));let i=D.shopping.findIndex(x=>String(x.id)===id);if(i<0&&/^\d+$/.test(id))i=Number(id);return i}
function editShopById(id){const i=shopIndexById(id);if(i>=0)editShop(i)}
function delShopById(id){const i=shopIndexById(id);if(i>=0)delShop(i)}
function editShop(i){const x=D.shopping[i];if(!x)return;const name=prompt('ویرایش نام مورد:',x.name||'');if(name===null)return;if(!name.trim()){toast('نام نمی‌تواند خالی باشد');return}x.name=name.trim();const qty=prompt('تعداد یا مقدار:',x.qty||'');if(qty!==null)x.qty=qty.trim();const cat=prompt('دسته‌بندی (مثلاً خوراکی، بهداشتی):',x.cat||'');if(cat!==null)x.cat=cat.trim();save();shoppingP()}
function checkShop(i){const item=D.shopping[i];if(!item)return;const row=document.getElementById('shop-'+i);if(row){row.classList.add('checked');setTimeout(()=>{item.arc=true;item.boughtAt=Date.now();item.ts=item.ts||Date.now();D.shoppingArc.push(item);D.shopping.splice(i,1);save();toast('✅ به بایگانی خرید منتقل شد');shoppingP()},300)}}
function restoreShopAt(i){if(!Number.isInteger(i)||i<0||i>=D.shoppingArc.length)return;const x=D.shoppingArc.splice(i,1)[0];delete x.arc;delete x.boughtAt;D.shopping.push(x);save();toast('مورد به لیست مایحتاج بازگردانده شد');shoppingP()}
function restoreShop(id){const i=D.shoppingArc.findIndex(x=>String(x.id)===String(id));if(i>=0)restoreShopAt(i)}
function restoreAllShop(){if(!D.shoppingArc.length)return;D.shoppingArc.forEach(x=>{delete x.arc;delete x.boughtAt;D.shopping.push(x)});D.shoppingArc=[];save();toast('همه موارد بازگردانده شدند');shoppingP()}
function delShop(i){if(!confirm('این مورد از لیست حذف شود؟'))return;D.shopping.splice(i,1);save();shoppingP()}

if(typeof Android!=='undefined'&&Android.getTransactions){try{const txs=Android.getTransactions();if(txs&&txs!=='[]'){const list=JSON.parse(txs),ignored=new Set((D.smsIgnored||[]).map(x=>String(x?.id||'')));let changed=false;list.forEach(tx=>{const id=String(tx?.id||'');if(id&&!ignored.has(id)&&!D.pending.some(p=>String(p?.id||'')===id)){D.pending.push(tx);changed=true}});if(changed){save();badge()}}}catch(e){console.error('Initial native pending load failed',e)}}

// ---------------- مدیریت هوشمند پیامک ----------------
const SMS_RULES_KEY='personalSmsRulesV1';
const SMS_STATE_KEY='personalSmsStateV1';
function smsRules(){try{return Array.isArray(D.smsRules)&&D.smsRules.length?D.smsRules:JSON.parse(localStorage.getItem(SMS_RULES_KEY)||'[]')}catch(e){return []}}
function smsState(){try{return D.smsState&&Object.keys(D.smsState).length?D.smsState:JSON.parse(localStorage.getItem(SMS_STATE_KEY)||'{}')}catch(e){return {}}}
function saveSmsRules(v){D.smsRules=v;localStorage.setItem(SMS_RULES_KEY,JSON.stringify(v));save()}
function saveSmsState(v){D.smsState=v;localStorage.setItem(SMS_STATE_KEY,JSON.stringify(v));save()}
function smsNorm(s){return String(s??'').toLowerCase().replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function smsTemplateTokens(value){return smsNorm(value).replace(/[۰-۹٠-٩0-9][۰-۹٠-٩0-9,٬.\/-]*/g,' ').replace(/\b(?:کد|شناسه|پیگیری)\b/g,' ').split(/\s+/).filter(x=>x.length>1&&!['مبلغ','مانده','تراکنش','شماره','حساب','کارت','تاریخ','ساعت'].includes(x));}
function smsSimilarity(a,b){
  const A=new Set(smsTemplateTokens(a)),B=new Set(smsTemplateTokens(b));
  if(!A.size||!B.size)return 0;
  let n=0;A.forEach(x=>{if(B.has(x))n++});
  return n/(A.size+B.size-n);
}
function smsLearnedMatch(rule,m){const sender=smsNorm(smsSenderAddress(m)||smsSenderLabel(m)),target=smsNorm(rule.sender||'');if(!sender||!target)return false;const same=sender===target||sender.includes(target)||target.includes(sender);return same&&smsSimilarity(m.body||'',rule.sample||'')>=0.18;}
function smsClassify(m){
  const rules=smsRules(), text=smsNorm(m.body);
  let best=null,score=0;
  rules.forEach(r=>{
    const sim=smsSimilarity(text,r.sample||'');
    const senderMatch=r.sender && smsNorm(smsSenderAddress(m)||smsSenderLabel(m))===smsNorm(r.sender);
    const s=senderMatch?Math.max(sim,0.52):sim;
    if(s>score){score=s;best=r}
  });
  if(best&&score>=0.48)return {category:best.category,action:best.action,confidence:score,rule:best};
  if((D.billSmsSenders||[]).some(s=>smsNorm(s)===smsNorm(smsSenderAddress(m)||smsSenderLabel(m))))return {category:'قبوض',action:'bill',confidence:1,rule:{billName:'سایر'}};
  if((D.smsSenders||[]).some(s=>{const v=configuredSenderLabel(s);return v&&smsNorm(smsSenderAddress(m)||smsSenderLabel(m)).includes(smsNorm(v))}))return {category:'بانکی',action:'inbox',confidence:1};
  return {category:'عادی',action:'inbox',confidence:0};
}
function syncSmsSendersToAndroid(scanNow){try{if(typeof Android==='undefined')return;const senders=[...(D.smsSenders||[]),...(D.billSmsSenders||[])].map(configuredSenderLabel).filter(Boolean);if(Android.setSenders)Android.setSenders(senders.join(','),localStorage.getItem('personalAuthViewAs')||localStorage.getItem('personalAuthCurrent')||'guest');if(scanNow&&Android.scan){Android.scan();refreshNativePending()}}catch(e){}}
function refreshNativePending(){try{if(typeof Android==='undefined')return;D.pending=D.pending||[];D.smsIgnored=D.smsIgnored||[];if(Android.getTransactions){const rows=JSON.parse(Android.getTransactions()||'[]'),ignored=new Set(D.smsIgnored.map(x=>String(x?.id||'')));let changed=false;rows.forEach(tx=>{const id=String(tx?.id||'');if(id&&!ignored.has(id)&&!D.pending.some(p=>String(p?.id||'')===id)){D.pending.push(tx);changed=true}});if(changed)save();}refreshNativeResolved();badge();if(lastNav===kart)kart();if(lastNav===smsManagerP){try{closeM()}catch(e){}smsManagerP()}}catch(e){console.error('refreshNativePending failed',e);try{refreshNativeResolved()}catch(_){}}}
function smsManagerP(){
  lastNav=smsManagerP;
  P('مدیریت پیامک‌ها',()=>{
    let messages=[];
    try{
      if(typeof Android!=='undefined'&&Android.getInbox) messages=JSON.parse(Android.getInbox()||'[]');
      else if(typeof Android!=='undefined'&&Android.scanInbox){Android.scanInbox();messages=JSON.parse(Android.getInbox()||'[]')}
      else messages=[
        {id:'demo-1',address:'50001234',body:'مشترک گرامی، فرصت ویژه خرید اینترنت با تخفیف محدود. همین حالا اقدام کنید.',date:Date.now()-3600000},
        {id:'demo-2',address:'BankDemo',body:'- ۲,۵۰۰,۰۰۰\nمانده: ۱۲,۵۰۰,۰۰۰',date:Date.now()-7200000},
        {id:'demo-3',address:'ServiceDemo',body:'پرداخت قبض شما با موفقیت ثبت شد. از همراهی شما سپاسگزاریم.',date:Date.now()-10800000}
      ];
    }catch(e){messages=[]}
    let senderListsChanged=false;D.smsSenders=D.smsSenders||[];D.billSmsSenders=D.billSmsSenders||[];messages.forEach(m=>{const sender=smsSenderAddress(m)||smsSenderLabel(m),body=String(m.body||'');if(/قبض|شناسه\s*پرداخت|شناسه\s*قبض|صورتحساب/i.test(body)&&!D.billSmsSenders.some(x=>smsNorm(x)===smsNorm(sender))){D.billSmsSenders.push(sender);senderListsChanged=true}else if(/برداشت|واریز|واریزی|دریافت|انتقال|withdraw|debit|credit|deposit/i.test(body)&&/(ریال|ريال|rial|تومان|تومن|toman)/i.test(body)&&!D.smsSenders.some(x=>smsNorm(configuredSenderLabel(x))===smsNorm(sender))){D.smsSenders.push(sender);senderListsChanged=true}});if(senderListsChanged){save();syncSmsSendersToAndroid(false)}
    const state=smsState();
    messages=messages.map(m=>({...m,classification:smsClassify(m),state:state[m.id]||'inbox'}));
    
    window._smsMessages=messages;
    smsRender();
  });
}
function smsSenderAddress(m){if(!m)return '';const vals=[m.address,m.senderAddress,m.originatingAddress,m.phoneNumber,m.number,m.from,m.senderNumber,m.senderId];for(const v of vals)if(typeof v==='string'&&v.trim())return v.trim();return ''}
function smsSenderLabel(m){if(!m)return 'فرستنده نامشخص';const vals=[m.contactName,m.displayName,m.senderName,m.name,m.address?.name,m.sender?.name,m.address,m.sender,m.originatingAddress,m.displayOriginatingAddress,m.from,m.phoneNumber,m.number,m.senderId,m.origin,m.originator,m.senderNumber,m.senderAddress,m.address?.address,m.address?.number,m.sender?.number];for(const v of vals){if(typeof v==='string'&&v.trim())return v.trim();if(typeof v==='number'&&Number.isFinite(v))return String(v)}return 'فرستنده نامشخص'}
function smsRender(){
  const dc=$('dc');if(!dc)return;
  const messages=window._smsMessages||[];
  const state=smsState();
  const tab=window._smsTab||'inbox';
  const visible=messages.filter(m=>{
    const st=state[m.id]||'inbox';
    if(tab==='all')return true;
    if(tab==='spam')return st==='spam'||m.classification.category==='تبلیغاتی';
    if(tab==='archive')return st==='archive';
    return (st==='inbox'||st.startsWith('category:'))&&m.classification.action!=='delete';
  });
  let h='<div class="c"><b>صندوق پیامک گوشی</b><p class="sms-note">این بخش پیامک‌های موجود در صندوق ورودی گوشی را می‌خواند. بایگانی و اسپم درون همین برنامه اعمال می‌شوند و متن پیام‌ها روی گوشی باقی می‌ماند.</p><button class="p" onclick="smsManagerP()">↻ تازه‌سازی پیامک‌ها</button></div>';
  h+=notifCard();
  h+='<div class="c sms-tools"><button onclick="smsSetTab(\'inbox\')">📥 ورودی</button><button onclick="smsSetTab(\'spam\')">🚫 تبلیغات</button><button onclick="smsSetTab(\'archive\')">🗂 بایگانی</button><button onclick="smsSetTab(\'all\')">همه پیام‌ها</button></div>';
  h+='<div class="c"><b>قوانین یادگرفته‌شده: '+smsRules().length+'</b><p class="sms-note">برای آموزش برنامه، روی «یادگیری» در یک پیام بزنید. برنامه از متن و فرستنده نمونه برای پیدا کردن پیام‌های مشابه استفاده می‌کند.</p><button onclick="smsRulesP()">⚙️ مدیریت قوانین</button></div>';
  if(!messages.length)h+='<div class="c"><p>پیامی برای نمایش پیدا نشد. در نسخه اندروید، مجوز خواندن پیامک لازم است.</p></div>';
  visible.forEach(m=>{
    const c=m.classification||smsClassify(m), st=state[m.id]||'inbox';
    const dt=m.date?new Date(Number(m.date)).toLocaleString('fa-IR'):'';
    h+='<div class="sms-msg"><div><b>'+esc(smsSenderLabel(m))+'</b> <span class="sms-tag '+(c.category==='تبلیغاتی'?'spam':(c.category==='بانکی'?'bank':''))+'">'+esc(c.category)+'</span></div><small>'+esc(dt)+'</small><div class="sms-body">'+esc(m.body||'')+'</div>';
    if(st==='archive')h+='<span class="sms-tag">بایگانی‌شده</span>';if(st.startsWith('category:'))h+='<span class="sms-tag bank">دسته: '+esc(st.slice(9))+'</span>';
    if(st==='spam'||c.category==='تبلیغاتی')h+='<span class="sms-tag spam">تبلیغاتی / اسپم</span>';
    h+='<div class="r"><button onclick="smsTransfer(\''+encodeURIComponent(m.id)+'\')">📂 انتقال به دسته</button><button onclick="smsLearn(\''+encodeURIComponent(m.id)+'\')">🧠 یادگیری</button><button onclick="smsMove(\''+encodeURIComponent(m.id)+'\',\'archive\')">🗂 بایگانی</button><button onclick="smsMove(\''+encodeURIComponent(m.id)+'\',\'spam\')">🚫 تبلیغاتی</button></div>';
    h+='<div class="r"><button class="d" onclick="smsDelete(\''+encodeURIComponent(m.id)+'\')">🗑 حذف از گوشی</button></div></div>';
  });
  dc.innerHTML=h;
}
function smsSetTab(t){window._smsTab=t;smsRender()}
function notifCard(){
  const has=typeof Android!=='undefined';
  let ok=false,chStatus='';
  try{ok=has&&Android.canNotify?!!Android.canNotify():false}catch(e){ok=false}
  try{chStatus=has&&Android.channelStatus?Android.channelStatus():''}catch(e){chStatus=''}
  let statusText='<span class="role-pill" style="background:#0f766e">فعال</span>',note='';
  if(!ok){statusText='<span class="role-pill" style="background:#dc2626">خاموش</span>';note='⚠️ مجوز اعلان خاموش است. روی تنظیمات بزنید و مجوز را روشن کنید.';}
  else if(chStatus==='SILENT'){statusText='<span class="role-pill" style="background:#ea580c">سایلنت</span>';note='⚠️ کانال اعلان سایلنت شده. روی تنظیمات بزنید و سطح اهمیت را به "بالا" تغییر دهید.';}
  const st=has?statusText:'';
  let h='<div class="c"><b>اعلان تراکنش‌ها '+st+'</b>';
  if(note)h+='<p class="sms-note" style="color:#dc2626;font-weight:bold">'+note+'</p>';
  h+='<p class="sms-note">اعلان هنگام دریافت پیامک بانکی و یادآوری اقساط. اگر اعلانی نمی‌بینید، مجوز اعلان را روشن کنید و کانال اعلان برنامه را از حالت سایلنت خارج کنید.</p>';
  if(has)h+='<div class="r"><button class="p" onclick="notifTest()">🔔 آزمایش اعلان</button><button onclick="notifSettings()">⚙️ تنظیمات اعلان</button><button onclick="simulateSmsTest()">🧪 پیامک آزمایشی</button></div>';
  else h+='<p class="sms-note">در نسخه مرورگر اعلان بومی گوشی در دسترس نیست.</p>';
  return h+'</div>'}
function notifTest(){
  try{
    if(typeof Android==='undefined'||!Android.testNotification){toast('فقط در نسخه اندروید');return}
    const r=Android.testNotification();
    toast(r==='OK'?'✅ اعلان آزمایشی ارسال شد':'⚠️ '+r);
  }catch(e){toast('خطا در ارسال اعلان')}
}
function notifSettings(){try{Android.openNotificationSettings()}catch(e){toast('در دسترس نیست')}}
function simulateSmsTest(){
  try{
    if(typeof Android==='undefined'||!Android.simulateSms){toast('فقط در نسخه اندروید');return}
    Android.simulateSms('98300088','برداشت 500000 ریال\nمانده: 2000000 ریال\n10/09 14:30');
    toast('✅ پیامک آزمایشی ارسال شد. اگر اعلان نمایش داده شد، سیستم سالم است.');
  }catch(e){toast('خطا: '+e.message)}
}

function smsFind(id){id=decodeURIComponent(id);return (window._smsMessages||[]).find(m=>String(m.id)===id)}
function smsMove(id,to){
  id=decodeURIComponent(id);const s=smsState();s[id]=to;saveSmsState(s);
  const m=smsFind(encodeURIComponent(id));if(m){m.state=to;if(to==='spam')m.classification={category:'تبلیغاتی',action:'spam',confidence:1};}
  smsRender();toast(to==='archive'?'به بایگانی منتقل شد':'به پوشه تبلیغات منتقل شد');
}
function smsTransfer(id){messageTransferPrompt(id)}
function smsLearn(id){const m=smsFind(id);if(!m)return;const category=prompt('این پیام مربوط به چه دسته‌ای است؟\nمثال: قبض، بانکی، تبلیغاتی، شخصی','قبض');if(!category||!category.trim())return;const cat=category.trim();if(cat==='قبض'||/قبض/.test(cat)){const billName=prompt('نوع قبض را مشخص کن: آب، برق، گاز، تلفن یا سایر','برق');if(!billName)return;const rules=smsRules();rules.push({id:String(Date.now()),sender:smsSenderAddress(m)||smsSenderLabel(m),sample:m.body||'',category:'قبض',action:'bill',billName:billName.trim()});saveSmsRules(rules);D.billSmsSenders=D.billSmsSenders||[];const billSender=smsSenderAddress(m)||smsSenderLabel(m);if(!D.billSmsSenders.some(x=>smsNorm(x)===smsNorm(billSender)))D.billSmsSenders.push(billSender);syncSmsSendersToAndroid(true);smsManagerP();toast('قانون قبض ذخیره شد؛ ثبت پرداخت فقط از رسیدگی کارتابل انجام می‌شود');return;}const rules=smsRules();const sender=smsSenderAddress(m)||smsSenderLabel(m);rules.push({id:String(Date.now()),sender,sample:m.body||'',category:cat,action:'inbox'});saveSmsRules(rules);if(/بانک/.test(cat)){D.smsSenders=D.smsSenders||[];if(!D.smsSenders.some(x=>smsNorm(configuredSenderLabel(x))===smsNorm(sender)))D.smsSenders.push(sender);syncSmsSendersToAndroid(true)}if(/قبض/.test(cat)){D.billSmsSenders=D.billSmsSenders||[];if(!D.billSmsSenders.some(x=>smsNorm(x)===smsNorm(sender)))D.billSmsSenders.push(sender);syncSmsSendersToAndroid(true)}save();smsManagerP();toast('قانون یادگیری ذخیره شد')}
function createBillFromLearnedSms(m,rule){D.smsProcessed=D.smsProcessed||[];const key='smsbill-'+String(m.id);if(D.smsProcessed.includes(key))return;const body=String(m.body||''),ctx=body.match(/(?:مبلغ|قابل\s*پرداخت|بدهی|صورتحساب)[^۰-۹٠-٩0-9]{0,18}([۰-۹٠-٩0-9][۰-۹٠-٩0-9,٬.]{2,})/i),nums=ctx?[ctx[1]]:(body.match(/[۰-۹٠-٩0-9][۰-۹٠-٩0-9,٬.]{2,}/g)||[]);let amount=0;for(const n of nums){const v=Number(fa2en(n).replace(/[,٬.]/g,''));if(v>1000){amount=v;break}}if(amount>0&&/(ریال|ريال|rial)/i.test(body)&&!/(تومان|تومن|toman)/i.test(body))amount=Math.max(1,Math.round(amount/10));const t=today();const codeMatch=body.match(/(?:شناسه|کد\s*پرداخت|شناسه\s*پرداخت)\s*[:：]?\s*([0-9۰-۹]+)/i);D.bills.push({id:key,name:rule.billName||'سایر',amt:amount,code:codeMatch?fa2en(codeMatch[1]):'ثبت از پیامک',d:t.d,m:t.m,y:t.y,ts:Number(m.date)||Date.now(),paid:false,sourceSmsId:String(m.id),sourceSender:smsSenderLabel(m)});D.smsProcessed.push(key);save()}
function smsRulesP(){
  const rules=smsRules();let h='<div class="c"><b>قوانین یادگیری</b><p class="sms-note">قوانین فقط روی پیام‌های جدیدی که برنامه بررسی می‌کند اعمال می‌شوند. حذف خودکار خاموش است.</p>';
  if(!rules.length)h+='<p>هنوز قانونی ثبت نشده است.</p>';
  rules.forEach((r,i)=>{h+='<div class="it"><div><b>'+esc(r.category)+'</b><small>'+esc(r.sender||'هر فرستنده')+' · '+esc(r.action)+'</small></div><div class="shop-actions"><button onclick="smsRuleEdit('+i+')">✏️ ویرایش</button><button class="d" onclick="smsRuleDelete('+i+')">🗑</button></div></div>'});
  h+='<button onclick="smsManagerP()">بازگشت</button></div>';$('dc').innerHTML=h;
}
function smsRuleEdit(i){const rows=smsRules(),r=rows[i];if(!r)return;const sender=prompt('سرشماره / فرستنده:',r.sender||'');if(sender===null)return;const sample=prompt('متن نمونه پیامک:',r.sample||'');if(sample===null)return;const category=prompt('دسته پیام:',r.category||'بانکی');if(category===null)return;const action=prompt('عملیات (inbox / archive / spam):',r.action||'inbox');if(action===null)return;if(!['inbox','archive','spam'].includes(action.trim())){toast('عملیات نامعتبر است');return}rows[i]={...r,sender:sender.trim(),sample:sample.trim(),category:category.trim(),action:action.trim(),updatedAt:Date.now()};saveSmsRules(rows);smsRulesP()}
function smsRuleDelete(i){const r=smsRules();r.splice(i,1);saveSmsRules(r);smsRulesP()}
function smsDelete(id){
  id=decodeURIComponent(id);
  if(typeof Android==='undefined'||!Android.deleteSms){toast('حذف مستقیم از گوشی در این نسخه فعال نیست؛ پیام را می‌توانی بایگانی کنی.');return}
  if(!confirm('پیامک از صندوق پیامک گوشی حذف شود؟'))return;
  const result=Android.deleteSms(id);
  if(result==='OK'){window._smsMessages=(window._smsMessages||[]).filter(m=>String(m.id)!==id);if(lastNav===messageBoxP)renderMessageBox();else smsRender();toast('پیامک حذف شد')}
  else toast('برای حذف مستقیم، این برنامه باید اپلیکیشن پیش‌فرض پیامک گوشی باشد.');
}



function notesP(){lastNav=notesP;window._noteCat=window._noteCat||'همه';window._noteSearch=window._noteSearch||'';document.body.classList.add('notes-fullscreen');P('یادداشت‌ها',()=>{try{renderNotes()}catch(err){console.error('Notes render failed',err);const dc=$('dc');if(dc)dc.innerHTML='<div class="notes-shell"><div class="notes-head"><b>📝 یادداشت‌ها</b><button onclick="notesClose()">بازگشت</button></div><div class="note-card"><b>بارگذاری یادداشت‌ها با خطا مواجه شد</b><p>'+esc(err&&err.message?err.message:String(err))+'</p><button class="p" onclick="renderNotes()">تلاش دوباره</button></div></div>'}})}
function notesClose(){document.body.classList.remove('notes-fullscreen');dayP()}
function noteCategories(){const a=Array.isArray(D.noteCats)?D.noteCats:[];return Array.from(new Set(['عمومی',...a.filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim())]))}
function renderNotes(){const dc=$('dc');if(!dc)return;D.nts=Array.isArray(D.nts)?D.nts.filter(n=>n&&typeof n==='object'):[];D.noteCats=Array.isArray(D.noteCats)?D.noteCats.filter(x=>typeof x==='string'):[];const cats=noteCategories(),cat=window._noteCat||'همه',q=String(window._noteSearch||'').trim().toLocaleLowerCase('fa');let rows=D.nts.filter(n=>(cat==='همه'||String(n.category||'عمومی')===cat)&&(!q||String((n.title||'')+' '+(n.body||'')+' '+(n.category||'')).toLocaleLowerCase('fa').includes(q))).sort((a,b)=>Number(b.updatedAt||b.ts||0)-Number(a.updatedAt||a.ts||0));let h='<div class="notes-shell"><div class="notes-head"><b>📝 یادداشت‌های من</b><button onclick="notesClose()" style="background:#ffffff22;color:#fff">بازگشت</button></div><div class="note-card"><div style="display:flex;gap:7px;flex-wrap:wrap"><button class="p" onclick="noteEdit()">＋ یادداشت جدید</button><button type="button" onclick="noteAddCategory()">＋ دسته‌بندی</button></div><input id="noteSearch" style="width:100%;margin-top:10px" placeholder="🔎 جست‌وجو در عنوان و متن یادداشت" value="'+esc(window._noteSearch||'')+'" oninput="window._noteSearch=this.value;renderNotesKeepSearch()"><select style="margin-top:9px;width:100%" onchange="window._noteCat=this.value;renderNotes()"><option value="همه">همه دسته‌بندی‌ها</option>'+cats.map(c=>'<option '+(cat===c?'selected':'')+' value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select><small style="display:block;color:#64748b;margin-top:7px">'+en2fa(rows.length)+' یادداشت</small></div>';
if(!rows.length)h+='<div class="note-card" style="text-align:center;color:#64748b">'+(q?'نتیجه‌ای برای جست‌وجوی شما پیدا نشد.':'یادداشتی در این دسته وجود ندارد.')+'</div>';
rows.forEach(n=>{h+='<div class="note-card"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+esc(n.title||'بدون عنوان')+'</b><small>'+esc(n.category||'عمومی')+'</small></div><p style="white-space:pre-wrap;line-height:1.8;max-height:5.4em;overflow:hidden">'+esc(n.body||'')+'</p><small style="color:#64748b">'+new Date(Number(n.updatedAt||n.ts)||Date.now()).toLocaleString('fa-IR')+'</small><div class="r" style="margin-top:9px;display:flex;gap:6px"><button class="p" type="button" data-note-action="view" data-note-id="'+esc(String(n.id??''))+'">👁 مشاهده</button><button type="button" title="ویرایش" aria-label="ویرایش" data-note-action="edit" data-note-id="'+esc(String(n.id??''))+'">✏️</button><button type="button" class="d" title="حذف" aria-label="حذف" data-note-action="delete" data-note-id="'+esc(String(n.id??''))+'">🗑️</button></div></div>'});h+='<div class="notes-bottom"><button class="p" style="width:100%" onclick="notesClose()">بازگشت به صفحه اصلی</button></div></div>';dc.innerHTML=h;dc.querySelectorAll('[data-note-action]').forEach(btn=>{btn.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();const id=btn.getAttribute('data-note-id')||'',action=btn.getAttribute('data-note-action');try{if(action==='view')noteView(encodeURIComponent(id));else if(action==='edit')noteEdit(encodeURIComponent(id));else if(action==='delete')noteDelete(encodeURIComponent(id));}catch(err){console.error('Note action failed',action,err);toast('اجرای عملیات یادداشت ناموفق بود: '+(err.message||err));}})});}
function renderNotesKeepSearch(){const el=$('noteSearch'),pos=el?.selectionStart||0;renderNotes();const next=$('noteSearch');if(next){next.focus();next.setSelectionRange(pos,pos)}}
function noteAddCategory(){const overlay=document.createElement('div');overlay.className='modal-overlay';overlay.innerHTML='<div class="modal"><h3>افزودن دسته‌بندی</h3><input id="noteCatNew" placeholder="نام دسته‌بندی" maxlength="40"><div class="r"><button class="p" id="noteCatSave">ثبت دسته</button><button id="noteCatCancel">انصراف</button></div></div>';document.body.appendChild(overlay);overlay.querySelector('#noteCatSave').onclick=()=>{const name=overlay.querySelector('#noteCatNew').value.trim();if(!name){toast('نام دسته‌بندی را وارد کنید');return}D.noteCats=Array.isArray(D.noteCats)?D.noteCats:[];if(D.noteCats.some(x=>x.toLocaleLowerCase('fa')===name.toLocaleLowerCase('fa'))){toast('این دسته‌بندی قبلاً وجود دارد');return}D.noteCats.push(name);window._noteCat=name;save();overlay.remove();renderNotes();toast('دسته‌بندی اضافه شد')};overlay.querySelector('#noteCatCancel').onclick=()=>overlay.remove()}
function noteEdit(encoded){let n=null;if(encoded){const id=decodeURIComponent(encoded);n=D.nts.find(x=>String(x.id)===id)}const cats=noteCategories(),noteId=n?encodeURIComponent(String(n.id)):'';const overlay=document.createElement('div');overlay.className='modal-overlay';overlay.innerHTML='<div class="modal" style="max-height:90vh;overflow:auto"><h3>'+(n?'ویرایش یادداشت':'یادداشت جدید')+'</h3><input id="noteTitle" placeholder="عنوان" value="'+esc(n?.title||'')+'"><select id="noteCategory" style="width:100%">'+cats.map(c=>'<option '+((n?.category||'عمومی')===c?'selected':'')+' value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select><textarea id="noteBody" class="note-editor" placeholder="متن یادداشت">'+esc(n?.body||'')+'</textarea><div class="r"><button class="p" id="noteSaveBtn">ذخیره</button><button id="noteCancelBtn">انصراف</button></div></div>';document.body.appendChild(overlay);overlay.querySelector('#noteSaveBtn').onclick=()=>{noteSave(noteId);overlay.remove()};overlay.querySelector('#noteCancelBtn').onclick=()=>overlay.remove()}
function noteSave(encoded){const id=encoded?decodeURIComponent(encoded):'note-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),title=$('noteTitle').value.trim(),body=$('noteBody').value,category=$('noteCategory').value;if(!title&&!body.trim()){toast('عنوان یا متن یادداشت را وارد کنید');return}const old=D.nts.find(x=>x&&String(x.id)===id);const row={id,title,body,category,ts:old?.ts||Date.now(),updatedAt:Date.now()};if(old)Object.assign(old,row);else D.nts.push(row);save();toast('یادداشت ذخیره شد و برای همگام‌سازی ابری صف شد');renderNotes()}
function noteView(encoded){const id=decodeURIComponent(encoded),n=D.nts.find(x=>String(x.id)===id);if(!n){toast('یادداشت پیدا نشد؛ فهرست را تازه‌سازی کنید');return;}const overlay=document.createElement('div');overlay.className='modal-overlay';overlay.innerHTML='<div class="modal" style="max-height:90vh;overflow:auto"><h3>'+esc(n.title||'بدون عنوان')+'</h3><small style="color:#64748b">'+esc(n.category||'عمومی')+'</small><textarea id="noteViewText" readonly style="width:100%;min-height:42vh;margin-top:10px;line-height:1.9">'+esc(n.body||'')+'</textarea><div class="r" style="flex-wrap:wrap"><button class="p" id="noteCopyAll">کپی تمام متن</button><button id="noteCopySelection">کپی بخش انتخاب‌شده</button><button id="noteShare">اشتراک‌گذاری متن</button></div><div class="r"><button id="noteViewEdit">✏️ ویرایش</button><button id="noteViewClose">بستن</button></div></div>';document.body.appendChild(overlay);const ta=overlay.querySelector('#noteViewText');const copy=async txt=>{try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(txt)}else{ta.focus();ta.select();document.execCommand('copy')}toast('متن کپی شد')}catch(e){ta.focus();ta.select();try{document.execCommand('copy');toast('متن کپی شد')}catch(_){toast('کپی متن در این دستگاه انجام نشد')}}};overlay.querySelector('#noteCopyAll').onclick=()=>copy(n.body||'');overlay.querySelector('#noteCopySelection').onclick=()=>{const txt=ta.value.slice(ta.selectionStart,ta.selectionEnd);if(!txt){toast('ابتدا بخشی از متن را انتخاب کنید');return}copy(txt)};overlay.querySelector('#noteShare').onclick=()=>{const text=(n.title?n.title+'\n':'')+(n.body||'');try{if(typeof Android!=='undefined'&&Android&&typeof Android.shareText==='function'){const started=Android.shareText(n.title||'یادداشت',text);if(started===false)throw Error('اندروید نتوانست پنجره اشتراک‌گذاری را باز کند');toast('در حال باز کردن برنامه‌های اشتراک‌گذاری…')}else if(navigator.share){navigator.share({title:n.title||'یادداشت',text}).catch(e=>{if(e.name!=='AbortError')toast('اشتراک‌گذاری ناموفق بود: '+(e.message||''))})}else toast('این نسخه اندروید رابط اشتراک‌گذاری ندارد؛ APK جدید را نصب کنید')}catch(e){toast(e.message||'باز کردن پنجره اشتراک‌گذاری ناموفق بود')}};overlay.querySelector('#noteViewEdit').onclick=()=>{overlay.remove();noteEdit(encodeURIComponent(id))};overlay.querySelector('#noteViewClose').onclick=()=>overlay.remove()}
function noteDelete(encoded){const id=decodeURIComponent(encoded);if(!confirm('این یادداشت حذف شود؟'))return;D.nts=D.nts.filter(x=>String(x.id)!==id);save();renderNotes()}
function updateOfflineStatus(){const el=$('offlineStatus');if(!el)return;const u=localStorage.getItem(AUTH_VIEW)||localStorage.getItem(AUTH_CUR)||'guest',pending=localStorage.getItem('personalCloudPending_'+u)==='1';const offline=!navigator.onLine||pending;el.style.display=offline?'block':'none';if(offline)el.textContent=!navigator.onLine?'📴 شما در حالت استفاده آفلاین هستید؛ اطلاعات روی گوشی ذخیره می‌شود و پس از اتصال اینترنت با فضای ابری همگام خواهد شد.':'☁️ برخی تغییرات هنوز با فضای ابری همگام نشده‌اند؛ همگام‌سازی به‌محض اتصال انجام می‌شود.'}
window.addEventListener('offline',updateOfflineStatus);window.addEventListener('online',()=>{updateOfflineStatus();if(localStorage.getItem(AUTH_CUR)){toast('اتصال اینترنت برقرار شد؛ همگام‌سازی اطلاعات آغاز می‌شود');cloudSaveProfile()}});document.addEventListener('DOMContentLoaded',()=>{updateOfflineStatus();const u=localStorage.getItem(AUTH_VIEW)||localStorage.getItem(AUTH_CUR);if(navigator.onLine&&u&&localStorage.getItem('personalCloudPending_'+u)==='1')cloudSaveProfile()});

// ---------------- حساب‌های محلی، نقش‌ها و یادداشت تغییرات ----------------
const AUTH_USERS='personalLocalUsersV1',AUTH_CUR='personalAuthCurrent',AUTH_VIEW='personalAuthViewAs';
const CHANGELOG=[{v:'1.10.42',date:'۱۴۰۵/۰۹/۲۷',items:['اصلاح دکمه بارگذاری فایل با انتخاب مستقیم از لمس دکمه، بدون کلیک برنامه‌ای روی ورودی مخفی','بهبود انتخاب‌گر بومی اندروید و نمایش خطای روشن‌تر در صورت شکست ارسال به فضای ابری']},{v:'1.10.37',date:'۱۴۰۵/۰۹/۲۶',items:['اصلاح مسیر دریافت مبلغ پیامک بانکی و تبدیل مبالغ ریالی به تومان در پل اندروید','رفع خالی ماندن صفحه یادداشت‌ها با مقاوم‌سازی داده‌های قدیمی و نمایش خطای قابل بازیابی','افزودن فایل‌های شخصی با فضای ذخیره‌سازی ابری، جست‌وجو، بارگذاری، دریافت و حذف','محدودسازی بارگذاری به تصویر و اسناد متنی و حذف پشتیبانی از ویدئو و صوت','افزودن انتخاب فایل بومی اندروید از طریق پنجره اسناد']},{v:'1.10.36',date:'۱۴۰۵/۰۹/۲۴',items:['اصلاح دکمه پاسخ با فرم داخلی و ارسال شماره واقعی مخاطب به برنامه پیامک','اصلاح درخواست مجوز مخاطبین و تازه‌سازی نام مخاطبان پس از تأیید','مرتب‌سازی نمایش گفت‌وگوها و اسکرول خودکار به آخرین پیام','مرتب‌سازی دکمه‌های صفحه اصلی از چپ به راست: کارتابل، صندوق پیام، یادداشت‌ها، زنگوله','اصلاح افزودن دسته‌بندی یادداشت و افزودن مشاهده، کپی متن کامل یا انتخابی و اشتراک‌گذاری','افزودن جست‌وجو و فیلتر یادداشت‌ها و تبدیل عملیات ویرایش و حذف به آیکون','بهبود ظاهر صندوق پیام به شکل مدیریت پیامک و گفت‌وگو']},{v:'1.10.35',date:'۱۴۰۵/۰۹/۲۴',items:['حفظ کامل یادداشت‌های دسته‌بندی‌شده و گفت‌وگوهای آفلاین نسخه ۱.۱۰.۳۴','نمایش پایدار دکمه یادداشت‌ها کنار کارتابل و افزودن دسترسی از منو','افزودن مدیریت اختیاری اعلان برنامه‌های نصب‌شده با انتقال اعلان‌های انتخابی به زنگوله','تبدیل مبالغ پیامک بانکی از ریال به تومان و مهاجرت یک‌باره رکوردهای قدیمی','حفظ و بازبینی صفحه کامل لیست مایحتاج و دسترسی مستقیم از منو']},{v:'1.10.34',date:'۱۴۰۵/۰۹/۲۷',items:['ذخیره محلی و استفاده آفلاین از اطلاعات موجود و صف همگام‌سازی خودکار پس از اتصال اینترنت','افزودن وضعیت آفلاین و اعلام ذخیره محلی تا زمان همگام‌سازی ابری','افزودن درخواست مجوز مخاطبین و نمایش نام مخاطب در صندوق پیام','نمایش پیام‌های ارسالی و دریافتی به شکل گفت‌وگو با رفتن خودکار به آخرین پیام','افزودن پاسخ از صفحه گفت‌وگو با باز کردن صفحه ارسال پیامک اندروید','افزودن یادداشت‌های تمام‌صفحه با دسته‌بندی دلخواه و ذخیره محلی و ابری']},{v:'1.10.32',date:'۱۴۰۵/۰۹/۲۶',items:['افزودن دسته‌بندی مستقل قبوض کنار بانک‌ها در صندوق پیام، بدون تغییر سناریوی پرداخت از اعلان و کارتابل','یادآوری پیام‌های قبض جدید و خوانده‌نشده در زنگوله اعلان‌ها تا زمان مشاهده و رسیدگی','حذف اقساط و قبوض از دسته‌بندی‌های صندوق پیامک؛ ثبت پرداخت فقط از رسیدگی کارتابل','ثبت قبض پرداخت‌شده پس از انتخاب دسته قبوض در کارتابل','تطبیق مبلغ با قسط فعال و ثبت آن در اقساط پرداخت‌شده پس از انتخاب اقساط در کارتابل','جلوگیری از ثبت خودکار قبض و قسط هنگام صرفاً خواندن یا انتقال پیامک']},{v:'1.10.30',date:'۱۴۰۵/۰۹/۲۴',items:['رفع خالی ماندن صفحه پیامک بانکی با اعتبارسنجی آرایه‌های ذخیره‌شده و نمایش خطای قابل بازیابی','تغییر دکمه قسط به پرداخت ماه جاری همراه با تأیید پیش از ثبت پرداخت','ثبت خودکار پرداخت قسط از پیامک برداشت با دسته اقساط و تطبیق مبلغ با تلورانس ۵ درصد','افزودن ویرایش و حذف برای اقساط پرداخت‌شده و حذف برای اقساط فعال','افزودن ویرایش و حذف قبض‌های ثبت‌شده و ثبت خودکار قبض‌های دسته‌بندی‌شده','اصلاح پل خروج اندروید و بی‌رنگ کردن خروج از حساب']},{v:'1.10.29',date:'۱۴۰۵/۰۹/۲۳',items:['رفع خطای سفید شدن صفحه هنگام باز کردن صندوق پیام','مقاوم‌سازی دسته‌بندی پیام‌ها در برابر وضعیت‌های ذخیره‌شده قدیمی یا نامعتبر','نمایش پیام خطا و امکان تلاش دوباره به‌جای خالی ماندن صفحه']},{v:'1.10.28',date:'۱۴۰۵/۰۹/۲۳',items:['جایگزینی پنجره‌های prompt و confirm برای ویرایش، حذف تراکنش و خروج با پنجره‌های داخلی برنامه','اصلاح عملکرد دکمه‌های ویرایش و حذف در بایگانی همه تراکنش‌ها']},{v:'1.10.27',date:'۱۴۰۵/۰۹/۲۳',items:['اصلاح واقعی ویرایش و حذف تراکنش‌ها با فعال‌سازی پنجره‌های تأیید و ورود متن در WebView','افزودن خروج از برنامه همراه با تأیید کاربر','سبز بودن دکمه‌های کارتابل و صندوق پیام و قرمز شدن هنگام وجود مورد جدید','بازطراحی صندوق پیام تمام‌صفحه با دسته‌بندی‌های هشت‌گانه و شمارنده خوانده‌نشده','انتقال پیام از داخل گفت‌وگو با یادگیری خودکار پیام‌های مشابه و جابه‌جایی فوری','نمایش پیام‌های ارسالی و نام مخاطبان ذخیره‌شده از دفترچه تلفن','ثبت سرشماره‌های بانک و قبوض برای فعال شدن اعلان پیامک‌های بعدی']},{v:'1.10.14',date:'۱۴۰۵/۰۹/۲۳',items:['رفع بازگشت تراکنش‌های نادیده‌گرفته‌شده پس از همگام‌سازی','یکسان‌سازی تبدیل مبلغ ریالی پیامک‌های بانکی و قبوض به تومان','انتقال پیامک به دسته دلخواه همراه با یادگیری خودکار پیام‌های مشابه','نمایش نام مخاطب و پیامک‌های ارسالی در گفت‌وگوها','ثبت خودکار سرشماره‌های بانکی و قبوض در تنظیمات پیامک']},{v:'1.10.12',date:'۱۴۰۵/۰۹/۲۳',items:['فرم سریع خرج در صفحه اصلی به‌صورت پنجره مستقل','مدیریت یکپارچه دسته‌بندی خرج و درآمد از تنظیمات','افزودن صندوق پیام با نمایش گفت‌وگومحور اعلان‌ها','اصلاح ویرایش و حذف موارد در انتظار خرید و فیلتر آماری بایگانی ماهانه','بهبود نمایش سرشماره‌ها و عملیات مدیریت پیامک','یادگیری پیام قبض و ثبت خودکار قبض پرداخت‌نشده','جایگزینی دکمه‌های کارتابل با رسیدگی و نادیده گرفتن']},{v:'1.10.26',date:'۱۴۰۵/۰۹/۲۲',items:['اصلاح ورود سازنده با یکسان‌سازی حروف بزرگ و کوچک نام کاربری','نمایش مرحله ورود و خطاهای دقیق اتصال و اعتبارسنجی به‌جای بی‌واکنشی دکمه','جلوگیری از قفل شدن ورود در صورت خطای بارگیری فایل اطلاعات پروفایل','اصلاح دریافت کاربران و دستگاه‌ها با کلیدهای S3 سازنده در حالت مشاهده حساب کاربر']},{v:'1.10.24',date:'۱۴۰۵/۰۹/۲۲',items:['اصلاح ذخیره ابری تغییر رمز و همگام‌سازی مطمئن اطلاعات کاربر','اصلاح ریست رمز و مسدودسازی با به‌روزرسانی مستقیم رکورد ابری','افزودن حذف کاربر و لغو دسترسی دستگاه‌های او','اصلاح نمایش و دسترسی مدیریت کاربران فقط برای سازنده','اصلاح نمایش نقش در تنظیمات و چیدمان دعوت‌نامه در موبایل','محدودسازی فهرست دستگاه‌ها برای کاربران و نمایش همه دستگاه‌ها برای سازنده']},{v:'1.10.23',date:'۱۴۰۵/۰۹/۲۲',items:['اصلاح حذف و ویرایش تراکنش‌ها در همه موارد بایگانی','حذف کنترل بایگانی غیرضروری از فهرست تراکنش‌ها','مرتب‌سازی تراکنش‌های ماه از جدیدترین به قدیمی‌ترین','اصلاح افزودن دسته‌بندی جدید مخارج و درآمد','افزودن حذف قسط پرداخت‌شده','اصلاح نمایش سرشماره‌های پیامکی متنی و عددی','تفکیک آزمایش اعلان عمومی از پیامک آزمایشی','بهبود چیدمان کارتابل و اصلاح عملیات لیست مایحتاج']},{v:'1.10.22',date:'۱۴۰۵/۰۹/۲۲',items:['اصلاح ورود یکپارچه و راه‌اندازی حساب سازنده از همان فرم ورود','رفع افزودن دسته جدید در فرم ثبت تراکنش','افزودن ویرایش کامل تراکنش‌ها در بایگانی','افزودن ویرایش قوانین یادگرفته‌شده پیامک','اصلاح پل ارتباطی اعلان‌ها و پیامک بانکی در اندروید','دریافت خودکار محتوای وب از GitHub Pages و نمایش تغییرات نسخه']},{v:'1.10.18',date:'۱۴۰۵/۰۹/۱۹',items:['اعلان‌ها با کانال تازه و پشتیبانی از اندروید ۱۳ به بالا','دکمه آزمایش اعلان و پیامک آزمایشی برای تست سیستم','تشخیص خودکار پیامک بانکی حتی بدون تنظیم سرشماره','درخواست خودکار مجوز اعلان و راهنمای حل مشکلات کانال','مدیریت کاربران تنها برای حساب سازنده','حداقل طول رمز به ۴ نویسه کاهش یافت','ویرایش کامل قسط با محاسبه مانده و سررسید','نمایش روزهای مانده تا سررسید هر قسط','به‌روزرسانی خودکار فهرست پیامک پس از دریافت تراکنش']},{v:'1.10.17',date:'۱۴۰۵/۰۹/۱۸',items:['اعلان جداگانه برای برداشت و واریزی بانکی','افزودن پاسخ سریع ثبت خرج، ثبت درآمد و نادیده گرفتن از اعلان','نگهداری تراکنش‌های بانکی در کارتابل تا زمان تعیین تکلیف','باز کردن مستقیم کارتابل با لمس اعلان بانکی','بستن خودکار منو هنگام ورود به بایگانی مخارج','انتخاب خودکار تب امروز و پر شدن تاریخ روز، ماه و سال با تاریخ امروز','اصلاح بازسازی فهرست کشویی دسته‌بندی برای خرج و درآمد','محاسبه جداگانه مجموع خرج و درآمد ماه با احتساب تراکنش‌های بایگانی‌شده','نمایش تغییرات نسخه پس از پایان بازیابی ابری و پیش از ورود به برنامه']},{v:'1.10.3',date:'۱۴۰۵/۰۹/۱۷',items:['اصلاح خواندن مبلغ تراکنش‌های قدیمی و مهاجرت خودکار مبلغ هنگام همگام‌سازی'],},{v:'1.10.2',date:'۱۴۰۵/۰۹/۱۷',items:['اصلاح اساسی همگام‌سازی دوطرفه؛ ادغام اطلاعات گوشی و ابر بدون جایگزینی مخرب','جلوگیری از بازنویسی فایل ابری هنگام خطای دریافت یا ساختار نامعتبر','بازیابی خودکار پروفایل حتی در صورت وجود نشانگر همگام‌سازی ناموفق','سازگاری گسترده‌تر با قالب‌های قدیمی مبلغ و نوع تراکنش']},{v:'1.10.1',date:'۱۴۰۵/۰۹/۱۷',items:['بازیابی داده‌های قدیمی مایحتاج و اصلاح بازگردانی','ذخیره تاریخ شروع و پایان بیمه','ثبت تعداد کل اقساط و توقف در قسط نهایی','همگام‌سازی سرشماره‌ها با دریافت خودکار پیامک اندروید','اصلاح محاسبه ماهانه و حفظ تاریخ اصلی هنگام بایگانی']},{v:'1.10.0',date:'۱۴۰۵/۰۹/۱۶',items:['ذخیره خودکار اطلاعات هر پروفایل در فایل مستقل فضای ابری','مدیریت کاربران و دعوت‌نامه ابری با رمز اولیه و اجبار تغییر رمز در اولین ورود','نمایش مجموع مخارج و اقساط پرداخت‌شده ماه جاری در صفحه اصلی','صفحات جزئیات مخارج ماه و اقساط پرداخت‌شده','افزودن قبوض آب، برق، گاز، تلفن و تلفن همراه','افزودن دوره پرداخت و یادآوری سه روز مانده به قسط','افزودن مدیریت بیمه خودرو، موتور و خانه با یادآوری یک ماه و یک هفته قبل','پشتیبانی از سرشماره پیامکی متنی مانند resalat bank']},{v:'1.9.1',date:'۱۴۰۵/۰۹/۱۶',items:['اصلاح تبدیل تاریخ میلادی و شمسی بر اساس تقویم رسمی فارسی','اصلاح عنوان ماه و محاسبه مجموع تراکنش‌های ماه','بازیابی تاریخ ماهانه رکوردهای قدیمی با زمان ثبت','افزودن بخش دستگاه‌ها و امکان حذف رکورد دستگاه از فهرست محلی','انتقال دکمه متوجه شدم به بالای صفحه تغییرات نسخه']},{v:'1.9.0',date:'۱۴۰۵/۰۹/۱۵',items:['طراحی تازه و خواناتر بخش‌ها و دکمه‌ها','انتقال صفحه اصلی به منوی اصلی و حذف آن از تب امروز','نمایش تاریخ شمسی بر اساس تاریخ دستگاه','نمایش همه تراکنش‌های ماه، حتی موارد بایگانی‌شده و همگام‌شده','بازطراحی لیست مایحتاج با مقدار، ویرایش، بایگانی و بازگردانی','افزودن حساب محلی، مدیریت نقش‌ها و صفحه تغییرات نسخه']},{v:'1.8.6',date:'۱۴۰۵/۰۹/۱۵',items:['افزودن مدیریت هوشمند پیامک‌ها و یادگیری از نمونه‌ها'] }];
function authUsers(){try{return JSON.parse(localStorage.getItem(AUTH_USERS)||'[]')}catch(e){return []}}
function setAuthUsers(a){localStorage.setItem(AUTH_USERS,JSON.stringify(a))}
const CREATOR_U='hitman.1372';
function isCreator(){
 const me=authCurrent();if(!me)return false;
 if(String(me.username||'').trim().toLowerCase()===CREATOR_U)return true;
 const users=authUsers();
 if(users.some(u=>u.username===CREATOR_U))return false;
 return me.role==='سازنده';
}
const CLOUD_USERS_KEY='control/users.json';
async function cloudUsersRead(){const r=await s3('GET',CLOUD_USERS_KEY);if(!r)return null;if(r.status===404)return {users:[],updatedAt:0};if(!r.ok)throw Error('خواندن فهرست کاربران: '+r.status);return await r.json()}
async function cloudUsersWrite(reg){reg.updatedAt=Date.now();const r=await s3('PUT',CLOUD_USERS_KEY,JSON.stringify(reg));if(!r||!r.ok)throw Error('ذخیره فهرست کاربران در ابر ناموفق بود');return true}
async function cloudRegisterLocal(){const reg=await cloudUsersRead();if(!reg)return;const local=authUsers();if(!reg.users?.length&&local.length){reg.users=local.map(x=>({...x,active:true}));await cloudUsersWrite(reg)}else if(reg.users?.length){setAuthUsers(reg.users)}}

function authCurrent(){const u=authUsers().find(x=>x.username===localStorage.getItem(AUTH_CUR));return u||null}
async function passHash(p,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:120000,hash:'SHA-256'},key,256);return Array.from(new Uint8Array(bits)).map(x=>x.toString(16).padStart(2,'0')).join('')}
function authOverlay(html){let x=document.getElementById('authLayer');if(!x){x=document.createElement('div');x.id='authLayer';document.body.appendChild(x)}x.className='auth-screen';x.innerHTML=html}
function bootAuth(){
 const users=authUsers();
 if(!users.length){authLoginP();return}
 const current=authCurrent();
 if(!current){authLoginP();return}
 if(!localStorage.getItem(AUTH_VIEW))localStorage.setItem(AUTH_VIEW,current.username);
 const view=authUsers().find(x=>x.username===localStorage.getItem(AUTH_VIEW))||current;
 loadProfileData(view.username,view.role);
 ME=REAL=current.username;
 recordDeviceLogin(current.username);
 syncSmsSendersToAndroid(true);refreshNativePending();badge();scheduleAllReminders();dayP();
 const showReleaseNotes=()=>{const seen=localStorage.getItem('personalChangelogSeen_'+view.username)||'';if(seen!==VER)changelogP()};const openKart=()=>{try{if(typeof Android!=='undefined'&&Android.consumeOpenKart&&Android.consumeOpenKart()){kart();return true}}catch(e){}return false};
 if(getKeys()){
  cloudLoadProfile(view.username).then(async ok=>{
   if(ok){syncSmsSendersToAndroid(true);refreshNativePending();badge();dayP()}
   else if(profileHasData(D)){await cloudSaveProfile()}else{toast('برای این حساب هنوز فایل اطلاعاتی در ابر پیدا نشد؛ داده خالی به ابر ارسال نشد. اگر اطلاعات قبلی باید وجود داشته باشد، مسیر حساب را بررسی می‌کنیم.')} 
   if(!openKart())showReleaseNotes();
  }).catch(e=>{toast('بازیابی ابری انجام نشد؛ اطلاعات گوشی حفظ شد: '+e.message);if(!openKart())showReleaseNotes()});
 }else if(!openKart())showReleaseNotes();
}
function authLoginP(){authOverlay('<div class="auth-card"><div style="font-size:34px">🔐</div><h2>ورود به برنامه</h2><p>نام کاربری، رمز و کلیدهای S3 را وارد کن تا مجوز از فضای ابری بررسی شود.</p><input id="loginAccess" placeholder="Access Key" autocomplete="off"><input id="loginSecret" type="password" placeholder="Secret Key" autocomplete="off"><input id="loginUser" placeholder="نام کاربری" autocomplete="username"><input id="loginPass" type="password" placeholder="رمز عبور" autocomplete="current-password"><button id="loginBtn" class="p" onclick="authLogin()">ورود</button><div id="loginStatus" role="status" aria-live="polite" style="display:none;margin-top:12px;padding:10px;border-radius:9px;font-size:12px;line-height:1.9;overflow-wrap:anywhere"></div></div>')}
function loginStatus(message,isError=true){const el=$('loginStatus');if(!el)return;el.style.display='block';el.style.background=isError?'#fef2f2':'#ecfdf5';el.style.color=isError?'#991b1b':'#065f46';el.textContent=message}
async function authLogin(){
 const btn=$('loginBtn');
 if(btn?.disabled)return;
 try{
  const uRaw=$('loginUser')?.value||'',p=$('loginPass')?.value||'',a=$('loginAccess')?.value?.trim()||'',sec=$('loginSecret')?.value?.trim()||'';
  const u=uRaw.trim().toLowerCase();
  if(!u||!p||!a||!sec){loginStatus('نام کاربری، رمز و هر دو کلید الزامی است.');return}
  if(!window.crypto?.subtle){loginStatus('امکان رمزنگاری امن در این محیط فعال نیست. برنامه را از نشانی HTTPS باز کنید یا نسخه اندروید را به‌روزرسانی کنید.');return}
  if(btn){btn.disabled=true;btn.textContent='در حال بررسی اطلاعات…'}
  loginStatus('در حال اتصال به فضای ابری و بررسی حساب…',false);
  localStorage.setItem(KEYS_LS,JSON.stringify({a,s:sec}));
  let reg;
  try{
   reg=await cloudUsersRead();
   if(!reg)throw Error('پاسخی از فضای ابری دریافت نشد.');
   if(Array.isArray(reg.users)&&reg.users.length)setAuthUsers(reg.users);
   if(reg.revokedDevices?.some(x=>x.id===currentDeviceId()&&String(x.username||'').toLowerCase()===u))throw Error('دسترسی این دستگاه لغو شده است؛ از سازنده بخواهید دستگاه را دوباره مجاز کند.');
  }catch(e){throw Error('دریافت فهرست حساب‌ها از فضای ابری ناموفق بود: '+(e?.message||e))}
  let users=authUsers(),rec=users.find(x=>String(x.username||'').trim().toLowerCase()===u);
  if(rec&&u===CREATOR_U&&rec.role==='سازنده'&&p==='Internet01203731'&&await passHash(p,rec.salt)!==rec.hash){
   rec.salt='personal-creator-v1';rec.hash=await passHash(p,rec.salt);rec.active=true;setAuthUsers(users);
   reg=reg||{users:[]};reg.users=users;await cloudUsersWrite(reg);
  }
  if(!rec&&u===CREATOR_U&&p==='Internet01203731'){
   const salt='personal-creator-v1';rec={username:CREATOR_U,role:'سازنده',salt,hash:await passHash(p,salt),createdAt:Date.now(),mustChange:false,active:true};users.push(rec);setAuthUsers(users);
   reg=reg||{users:[]};reg.users=users;await cloudUsersWrite(reg);
  }
  if(!rec||rec.active===false||await passHash(p,rec.salt)!==rec.hash)throw Error('نام کاربری، رمز یا مجوز ورود معتبر نیست. حروف بزرگ و کوچک نام کاربری تفاوتی ندارند.');
  const loginName=String(rec.username||u);
  localStorage.setItem(AUTH_CUR,loginName);localStorage.setItem(AUTH_VIEW,loginName);localStorage.setItem(userKeysKey(),JSON.stringify({a,s:sec}));ME=REAL=loginName;
  recordDeviceLogin(loginName);
  let profileWarning='';
  try{await cloudLoadProfile(loginName);scheduleAllReminders()}
  catch(e){profileWarning=' ورود انجام شد، اما دریافت اطلاعات قبلی از ابر کامل نشد: '+(e?.message||e)+'. اطلاعات محلی حفظ شده است.'}
  const layer=document.getElementById('authLayer');if(layer)layer.remove();
  bootAuth();
  if(profileWarning)toast(profileWarning);
  if(rec.mustChange)changePassP();
 }catch(e){loginStatus(e?.message||'خطای پیش‌بینی‌نشده هنگام ورود.');}
 finally{const b=$('loginBtn');if(b){b.disabled=false;b.textContent='ورود'}}
}
function authLogout(){try{if(typeof Android!=='undefined'&&Android.setSenders)Android.setSenders('')}catch(e){}localStorage.removeItem(AUTH_CUR);localStorage.removeItem(AUTH_VIEW);authLoginP()}
const DEVICE_KEY='personalDeviceRegistryV1';
function deviceRegistry(){try{return JSON.parse(localStorage.getItem(DEVICE_KEY)||'[]')}catch(e){return[]}}
function currentDeviceId(){let id=localStorage.getItem('personalDeviceIdV1');if(!id){id='dev-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);localStorage.setItem('personalDeviceIdV1',id)}return id}
function recordDeviceLogin(username){if(!username)return;const id=currentDeviceId(),list=deviceRegistry(),ua=navigator.userAgent||'دستگاه نامشخص';let label=/Android/i.test(ua)?'گوشی اندرویدی':/iPhone|iPad/i.test(ua)?'دستگاه iOS':/Windows/i.test(ua)?'رایانه ویندوز':/Mac/i.test(ua)?'رایانه مک':'مرورگر وب';const rec=list.find(x=>x.id===id&&x.username===username);if(rec){rec.lastSeen=Date.now();rec.label=label}else list.push({id,username,label,firstSeen:Date.now(),lastSeen:Date.now()});localStorage.setItem(DEVICE_KEY,JSON.stringify(list));cloudRegisterDevice({id,username,label,lastSeen:Date.now(),firstSeen:rec?.firstSeen||Date.now()})}
async function cloudRegisterDevice(device){try{if(!getKeys())return;const reg=await cloudUsersRead();if(!reg)return;reg.devices=reg.devices||[];const i=reg.devices.findIndex(x=>x.id===device.id&&x.username===device.username);if(i>=0)reg.devices[i]={...reg.devices[i],...device};else reg.devices.push(device);await cloudUsersWrite(reg)}catch(e){}}
async function devicesP(){const me=authCurrent(),isAdmin=isCreator();P('دستگاه‌ها',()=>{$('dc').innerHTML='<div class="c">در حال دریافت فهرست دستگاه‌ها از فضای ابری…</div>';});try{const reg=await cloudUsersRead();if(!reg)throw Error('کلیدهای دسترسی فضای ابری در دسترس نیستند؛ از حساب سازنده خارج و دوباره وارد شوید یا کلیدهای S3 را بررسی کنید.');const list=(reg.devices||[]).filter(x=>isAdmin||x.username===me?.username).sort((a,b)=>Number(b.lastSeen||0)-Number(a.lastSeen||0));let h=`<div class="c"><b>📱 دستگاه‌های ثبت‌شده در فضای ابری</b><div class="big">${en2fa(list.length)}</div><small>تعداد دستگاه‌های ثبت‌شده${isAdmin?' برای همه کاربران':' برای حساب شما'}</small></div>`;if(!list.length)h+='<div class="c">هنوز دستگاهی ثبت نشده است.</div>';list.forEach(x=>{h+=`<div class="c"><div class="m"><b>📱 ${esc(x.label||'دستگاه')}</b>${x.id===currentDeviceId()&&x.username===me?.username?'<span class="role-pill">این دستگاه</span>':''}</div><div style="font-size:13px;margin-top:8px">کاربر: <b>${esc(x.username)}</b><br><small style="color:#64748b">آخرین ورود: ${new Date(Number(x.lastSeen)||Date.now()).toLocaleString('fa-IR')}</small></div><button class="d" style="margin-top:10px" onclick="removeCloudDevice('${encodeURIComponent(x.id)}','${encodeURIComponent(x.username)}')">حذف دسترسی دستگاه</button></div>`});$('dc').innerHTML=h}catch(e){$('dc').innerHTML='<div class="c alert-box">دریافت دستگاه‌ها از فضای ابری ناموفق بود: '+esc(e.message)+'</div><button class="p" onclick="devicesP()">تلاش دوباره</button>'}}
async function removeCloudDevice(ei,eu){const me=authCurrent(),id=decodeURIComponent(ei),username=decodeURIComponent(eu);if(!isCreator()&&me?.username!==username){toast('دسترسی ندارید');return}if(!confirm('دسترسی این دستگاه لغو شود؟ در بررسی بعدی باید دوباره وارد حساب شود.'))return;try{const reg=await cloudUsersRead();if(!reg)throw Error('فهرست ابری در دسترس نیست');reg.revokedDevices=reg.revokedDevices||[];if(!reg.revokedDevices.some(x=>x.id===id&&x.username===username))reg.revokedDevices.push({id,username,revokedAt:Date.now()});reg.devices=(reg.devices||[]).filter(x=>!(x.id===id&&x.username===username));await cloudUsersWrite(reg);localStorage.setItem(DEVICE_KEY,JSON.stringify(deviceRegistry().filter(x=>!(x.id===id&&x.username===username))));toast('دسترسی دستگاه لغو شد');devicesP()}catch(e){toast('لغو دسترسی ناموفق بود: '+e.message)}}
function removeDevice(eu,un){const id=decodeURIComponent(eu),username=decodeURIComponent(un);if(!confirm('این دستگاه از فهرست محلی حذف شود؟ حذف این مورد، خروج از راه دور در دستگاه دیگر را انجام نمی‌دهد.'))return;localStorage.setItem(DEVICE_KEY,JSON.stringify(deviceRegistry().filter(x=>!(x.id===id&&x.username===username))));devicesP()}
async function refreshCloudUsers(){
 const reg=await cloudUsersRead();
 if(!reg)throw Error('فهرست کاربران ابری در دسترس نیست');
 reg.users=Array.isArray(reg.users)?reg.users:[];
 setAuthUsers(reg.users);
 return reg;
}
async function writeCloudUsers(reg){
 await cloudUsersWrite(reg);
 setAuthUsers(reg.users||[]);
 return true;
}
function usersP(){
 const me=authCurrent();
 if(!isCreator()){P('حساب کاربری',()=>{$('dc').innerHTML='<div class="c">این بخش فقط در دسترس سازنده است.</div>'});return}
 P('مدیریت کاربران',()=>{$('dc').innerHTML='<div class="c">در حال دریافت کاربران از فضای ابری…</div>'});
 (async()=>{try{const reg=await refreshCloudUsers();renderUsersAdmin(reg)}catch(e){$('dc').innerHTML='<div class="c">دریافت کاربران ناموفق بود: '+esc(e.message)+'</div><button onclick="usersP()">تلاش دوباره</button>'}})();
}
function renderUsersAdmin(reg){
 if(!isCreator())return;
 const me=authCurrent(),view=localStorage.getItem(AUTH_VIEW)||me?.username,users=reg.users||[];
 let h='<div class="c"><b>👥 کاربران ثبت‌شده</b><p style="font-size:12px;color:#64748b">عملیات کاربران مستقیماً در فهرست ابری ذخیره می‌شود.</p>';
 users.forEach(u=>{
  const enc=encodeURIComponent(u.username),isSelf=u.username===me?.username,isCreatorUser=u.role==='سازنده';
  h+='<div class="it user-admin-row"><div><b>'+esc(u.username)+'</b><br><small>'+esc(u.firstName||'')+' '+esc(u.lastName||'')+(u.username===view?' · نمای فعال':'')+'</small><br><small style="color:'+(u.active===false?'#b91c1c':'#0f766e')+'">'+(u.active===false?'مسدود':'فعال')+'</small></div><div class="shop-actions">'+(!isSelf&&!isCreatorUser?'<button onclick="viewAsUser(\''+enc+'\')">مشاهده</button><button onclick="resetUserPass(\''+enc+'\')">ریست رمز</button><button onclick="toggleCloudUser(\''+enc+'\')">'+(u.active===false?'فعال‌سازی':'مسدودسازی')+'</button><button onclick="sendCloudInvite(\''+enc+'\')">ارسال دعوت</button><button class="d" onclick="deleteCloudUser(\''+enc+'\')">حذف کاربر</button>':'')+'</div></div>';
 });
 if(!users.length)h+='<p>هنوز کاربری تعریف نشده است.</p>';
 h+='</div><div class="c"><b>افزودن کاربر</b><input id="newUserFirst" placeholder="نام"><input id="newUserLast" placeholder="نام خانوادگی"><input id="newUserName" placeholder="نام کاربری جدید"><input id="newUserPass" type="password" placeholder="رمز اولیه (حداقل ۴ نویسه)"><select id="newUserRole"><option value="کاربر">کاربر</option><option value="ناظر">ناظر</option></select><button class="p" onclick="createLocalUser()">ایجاد کاربر</button></div>';
 h+='<div class="c">'+(me&&view!==me.username?'<button class="p" onclick="viewAsUser(\''+encodeURIComponent(me.username)+'\')">↩️ بازگشت به نمای سازنده</button>':'')+'<button onclick="changePassP()">🔐 تغییر رمز من</button><button onclick="authLogout()">خروج از حساب</button></div>';
 $('dc').innerHTML=h;
}
async function createLocalUser(){
 if(!isCreator()){toast('دسترسی فقط برای سازنده است');return}
 const username=$('newUserName')?.value.trim(),password=$('newUserPass')?.value||'',role=$('newUserRole')?.value||'کاربر';
 if(!username||password.length<4){toast('نام کاربری و رمز اولیه حداقل ۴ نویسه لازم است');return}
 try{
  const reg=await refreshCloudUsers();
  if(reg.users.some(x=>x.username.toLowerCase()===username.toLowerCase())){toast('این نام کاربری قبلاً وجود دارد');return}
  const salt=crypto.randomUUID();
  reg.users.push({username,firstName:$('newUserFirst')?.value.trim()||'',lastName:$('newUserLast')?.value.trim()||'',role,salt,hash:await passHash(password,salt),createdAt:Date.now(),active:true,mustChange:true});
  await writeCloudUsers(reg);toast('کاربر با موفقیت در فضای ابری ساخته شد');renderUsersAdmin(reg);
 }catch(e){toast('ساخت کاربر ناموفق بود: '+e.message)}
}
async function resetUserPass(encoded){
 if(!isCreator())return;
 const u=decodeURIComponent(encoded),p=prompt('رمز موقت جدید برای '+u+' (حداقل ۴ نویسه):');if(p===null)return;if(p.length<4){toast('رمز باید حداقل ۴ نویسه باشد');return}
 try{const reg=await refreshCloudUsers(),x=reg.users.find(a=>a.username===u);if(!x)throw Error('کاربر پیدا نشد');x.salt=crypto.randomUUID();x.hash=await passHash(p,x.salt);x.mustChange=true;await writeCloudUsers(reg);toast('رمز موقت در فضای ابری ثبت شد');renderUsersAdmin(reg)}catch(e){toast('ریست رمز ناموفق بود: '+e.message)}
}
async function toggleCloudUser(encoded){
 if(!isCreator())return;
 const u=decodeURIComponent(encoded);
 try{const reg=await refreshCloudUsers(),x=reg.users.find(a=>a.username===u);if(!x)throw Error('کاربر پیدا نشد');x.active=x.active===false;await writeCloudUsers(reg);toast(x.active?'کاربر فعال شد':'کاربر مسدود شد');renderUsersAdmin(reg)}catch(e){toast('تغییر وضعیت ناموفق بود: '+e.message)}
}
async function deleteCloudUser(encoded){
 if(!isCreator())return;
 const u=decodeURIComponent(encoded),me=authCurrent();
 if(!u||u===me?.username||u===CREATOR_U){toast('حذف حساب سازنده یا حساب جاری مجاز نیست');return}
 if(!confirm('حساب «'+u+'» حذف شود؟ دسترسی همه دستگاه‌های این کاربر نیز لغو می‌شود.'))return;
 try{
  const reg=await refreshCloudUsers(),target=reg.users.find(x=>x.username===u);if(!target)throw Error('کاربر پیدا نشد');
  const owned=(reg.devices||[]).filter(d=>d.username===u);
  reg.revokedDevices=reg.revokedDevices||[];
  owned.forEach(d=>{if(!reg.revokedDevices.some(r=>r.id===d.id&&r.username===u))reg.revokedDevices.push({id:d.id,username:u,revokedAt:Date.now()})});
  reg.users=reg.users.filter(x=>x.username!==u);reg.devices=(reg.devices||[]).filter(x=>x.username!==u);if(reg.inbox)delete reg.inbox[u];
  await writeCloudUsers(reg);
  let profileNote='';try{const del=await s3('DELETE','users/'+encodeURIComponent(u)+'/data.json');if(del&&!del.ok&&del.status!==404)profileNote=' (فایل اطلاعات ابری حذف نشد؛ دسترسی حساب لغو شده است)'}catch(e){profileNote=' (حذف فایل اطلاعات ابری انجام نشد؛ دسترسی حساب لغو شده است)'}
  toast('کاربر حذف شد'+profileNote);renderUsersAdmin(reg);
 }catch(e){toast('حذف کاربر ناموفق بود: '+e.message)}
}
async function sendCloudInvite(encoded){
 if(!isCreator())return;
 const u=decodeURIComponent(encoded);
 try{const reg=await refreshCloudUsers(),x=reg.users.find(a=>a.username===u);if(!x)throw Error('کاربر پیدا نشد');if(x.active===false)throw Error('ابتدا کاربر را فعال کنید');reg.inbox=reg.inbox||{};reg.inbox[u]=reg.inbox[u]||[];reg.inbox[u].push({id:crypto.randomUUID(),type:'invite',title:'دعوت‌نامه ورود به برنامه',body:'حساب شما فعال است. با نام کاربری '+u+' و رمز اولیه‌ای که سازنده در اختیارتان گذاشته وارد شوید؛ سپس رمز را تغییر دهید.',createdAt:Date.now(),read:false});await writeCloudUsers(reg);toast('دعوت‌نامه در کارتابل ابری کاربر ثبت شد')}catch(e){toast('ارسال دعوت ناموفق بود: '+e.message)}
}
function viewAsUser(encoded){if(!isCreator()){toast('دسترسی فقط برای سازنده است');return}const u=decodeURIComponent(encoded),rec=authUsers().find(x=>x.username===u);if(!rec)return;save();localStorage.setItem(AUTH_VIEW,u);loadProfileData(u,rec.role);syncSmsSendersToAndroid(true);refreshNativePending();toast('نمای کاربر '+u+' فعال شد');const seen=localStorage.getItem('personalChangelogSeen_'+u)||'';if(seen!==VER)changelogP();else usersP()}
async function cloudInbox(){const u=localStorage.getItem(AUTH_CUR);if(!u)return[];try{const r=await cloudUsersRead();return r?.inbox?.[u]||[]}catch(e){return[]}}
function changePassP(){P('تغییر رمز عبور',()=>{$('dc').innerHTML='<div class="c"><b>تغییر رمز عبور</b><input id="oldPass" type="password" placeholder="رمز فعلی"><input id="newPass" type="password" placeholder="رمز جدید (حداقل ۴ نویسه)"><input id="newPass2" type="password" placeholder="تکرار رمز جدید"><button class="p" onclick="saveMyPass()">ذخیره رمز جدید</button></div>'})}
async function saveMyPass(){
 const local=authCurrent(),old=$('oldPass')?.value||'',n=$('newPass')?.value||'',n2=$('newPass2')?.value||'';
 if(!local||!old||n.length<4||n!==n2){toast('رمز فعلی یا رمز جدید معتبر نیست؛ رمز جدید باید حداقل ۴ نویسه و تکرار آن یکسان باشد');return}
 try{
  const reg=await cloudUsersRead();if(!reg||!Array.isArray(reg.users))throw Error('فهرست کاربران ابری قابل خواندن نیست');
  const cloudUser=reg.users.find(x=>x.username===local.username);if(!cloudUser)throw Error('حساب در فضای ابری پیدا نشد');
  if(await passHash(old,cloudUser.salt)!==cloudUser.hash){toast('رمز فعلی درست نیست');return}
  const salt=crypto.randomUUID();cloudUser.salt=salt;cloudUser.hash=await passHash(n,salt);cloudUser.mustChange=false;cloudUser.passwordChangedAt=Date.now();
  await cloudUsersWrite(reg);
  setAuthUsers(reg.users);
  toast('رمز عبور با موفقیت در فضای ابری و حافظه محلی تغییر کرد');
  usersP();
 }catch(e){toast('تغییر رمز انجام نشد؛ هیچ تغییری در رمز محلی ثبت نشد. خطا: '+e.message)}
}
function changelogP(){P('تغییرات نسخه',()=>{const u=authUsers().find(x=>x.username===(localStorage.getItem(AUTH_VIEW)||authCurrent()?.username)),key='personalChangelogSeen_'+(u?.username||'guest'),seen=localStorage.getItem(key)||'';let h='<div class="c"><div style="display:flex;justify-content:flex-start;margin-bottom:12px"><button class="p" onclick="markChangelogSeen()">متوجه شدم ✓</button></div><b>📝 تغییرات برنامه</b><p style="color:#64748b;font-size:12px">در هر ورود، نسخه‌هایی که هنوز مشاهده نکرده‌ای مشخص می‌شوند.</p>';CHANGELOG.forEach(c=>{const fresh=c.v>seen;h+='<div class="c" style="background:#f8fbfa"><div class="m"><b>نسخه '+c.v+'</b>'+(fresh?'<span class="role-pill">جدید</span>':'')+'</div><small style="color:#64748b">'+c.date+'</small><ul>'+c.items.map(x=>'<li style="margin:7px 0">'+esc(x)+'</li>').join('')+'</ul></div>'});h+='</div>';$('dc').innerHTML=h})}
function markChangelogSeen(){const u=authUsers().find(x=>x.username===(localStorage.getItem(AUTH_VIEW)||authCurrent()?.username));if(u)localStorage.setItem('personalChangelogSeen_'+u.username,VER);toast('تغییرات به‌عنوان مشاهده‌شده ثبت شد');dayP()}
function isReadOnlyView(){const u=authUsersSafe().find(x=>x.username===(localStorage.getItem('personalAuthViewAs')||localStorage.getItem('personalAuthCurrent')));return u?.role==='ناظر'}
document.addEventListener('click',e=>{if(!isReadOnlyView())return;const b=e.target.closest('button');if(!b)return;const code=b.getAttribute('onclick')||'';if(/\b(add|save|del|arc|unarc|checkShop|editShop|restoreShop|processPending)\s*\(|D\.[A-Za-z0-9_]+\s*=/.test(code)){e.preventDefault();e.stopImmediatePropagation();toast('حالت ناظر فقط امکان مشاهده دارد')}} ,true);
document.addEventListener('change',e=>{if(!isReadOnlyView())return;const el=e.target;if(el.matches('input[type=checkbox]')&&/checkShop/.test(el.getAttribute('onchange')||'')){el.checked=false;e.stopImmediatePropagation();toast('حالت ناظر فقط امکان مشاهده دارد')}},true);
window.addEventListener('online',()=>{if(localStorage.getItem(AUTH_CUR))cloudSaveProfile()});
bootAuth();
