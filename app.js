var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

var CROP_DATA={
onion:{en:'Onion (Kanda)',mr:'कांदा',hi:'प्याज़',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Red_onions.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 8c-2 6-6 9-6 13M32 8c2 6 6 9 6 13M32 6v14" stroke="#C4A6A1"/><path d="M32 19c-11 4-17 13-17 23 0 9 7 15 17 15s17-6 17-15c0-10-6-19-17-23Z" fill="rgba(213,110,58,0.16)" stroke="#E8CBA6"/><path d="M32 20c-5 5-8 13-8 22 0 7 3 12 8 15M32 20c5 5 8 13 8 22 0 7-3 12-8 15" stroke="#C4A6A1"/><path d="M27 57l-3 3M32 57v4M37 57l3 3" stroke="#D56E3A"/></svg>'},
tomato:{en:'Tomato',mr:'टोमॅटो',hi:'टमाटर',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Tomato_je.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 12v7M32 19c-4-4-9-4-11-1M32 19c4-4 9-4 11-1M32 19c-2-5-1-8 0-9" stroke="#C4A6A1"/><circle cx="32" cy="37" r="17" fill="rgba(213,110,58,0.22)" stroke="#E8CBA6"/><path d="M23 28c-3 3-4 7-3 11" stroke="#D56E3A"/></svg>'},
soybean:{en:'Soybean',mr:'सोयाबीन',hi:'सोयाबीन',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Soybean.USDA.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 46c4-15 16-27 32-30-2 16-14 28-32 30Z" fill="rgba(92,78,125,0.28)" stroke="#E8CBA6"/><circle cx="25" cy="38" r="4.5" fill="rgba(232,203,166,0.28)" stroke="#E8CBA6"/><circle cx="34" cy="31" r="4.5" fill="rgba(232,203,166,0.28)" stroke="#E8CBA6"/><circle cx="42" cy="23" r="4" fill="rgba(213,110,58,0.35)" stroke="#D56E3A"/><path d="M12 50c3-2 4-4 4-4" stroke="#C4A6A1"/></svg>'},
wheat:{en:'Wheat',mr:'गहू',hi:'गेहूँ',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Wheat_close-up.JPG?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 56V14" stroke="#C4A6A1"/><path d="M32 42c-6-2-9-7-8-12 5 2 8 6 8 12ZM32 32c-6-2-9-7-8-12 5 2 8 6 8 12ZM32 22c-5-2-8-6-7-11 5 2 7 6 7 11Z" fill="rgba(232,203,166,0.18)" stroke="#E8CBA6"/><path d="M32 42c6-2 9-7 8-12-5 2-8 6-8 12ZM32 32c6-2 9-7 8-12-5 2-8 6-8 12ZM32 22c5-2 8-6 7-11-5 2-7 6-7 11Z" fill="rgba(213,110,58,0.18)" stroke="#E8CBA6"/><path d="M32 12V7" stroke="#D56E3A"/></svg>'},
grapes:{en:'Grapes',mr:'द्राक्षे',hi:'अंगूर',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Table_grapes_on_white.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 9v10M32 13c4-3 8-3 10-1" stroke="#D56E3A"/><circle cx="26" cy="25" r="5" fill="rgba(92,78,125,0.4)" stroke="#E8CBA6"/><circle cx="38" cy="25" r="5" fill="rgba(92,78,125,0.4)" stroke="#E8CBA6"/><circle cx="22" cy="34" r="5" fill="rgba(92,78,125,0.4)" stroke="#E8CBA6"/><circle cx="32" cy="34" r="5" fill="rgba(196,166,161,0.3)" stroke="#E8CBA6"/><circle cx="42" cy="34" r="5" fill="rgba(92,78,125,0.4)" stroke="#E8CBA6"/><circle cx="27" cy="43" r="5" fill="rgba(92,78,125,0.4)" stroke="#E8CBA6"/><circle cx="37" cy="43" r="5" fill="rgba(92,78,125,0.4)" stroke="#E8CBA6"/><circle cx="32" cy="51" r="5" fill="rgba(196,166,161,0.28)" stroke="#E8CBA6"/></svg>'},
cotton:{en:'Cotton',mr:'कापूस',hi:'कपास',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Cotton_boll.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 54v-9M20 42c4 4 8 5 12 5s8-1 12-5" stroke="#D56E3A"/><circle cx="32" cy="25" r="9" fill="rgba(232,203,166,0.22)" stroke="#E8CBA6"/><circle cx="22" cy="33" r="8" fill="rgba(196,166,161,0.18)" stroke="#E8CBA6"/><circle cx="42" cy="33" r="8" fill="rgba(196,166,161,0.18)" stroke="#E8CBA6"/></svg>'},
sugarcane:{en:'Sugarcane',mr:'ऊस',hi:'गन्ना',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Sugarcane_field.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 54L36 12M31 56L43 14" stroke="#E8CBA6"/><path d="M25 42l7 2M28 30l7 2M32 19l7 2" stroke="#D56E3A"/><path d="M38 17c7-4 12-3 15 0M36 22c-7-5-12-4-15-1" stroke="#C4A6A1"/></svg>'},
pomegranate:{en:'Pomegranate',mr:'डाळिंब',hi:'अनार',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Pomegranate_fruit.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M26 17l2-6 4 4 4-4 2 6" stroke="#D56E3A"/><circle cx="32" cy="36" r="16" fill="rgba(213,110,58,0.2)" stroke="#E8CBA6"/><path d="M26 30c-2 3-2 7 0 11" stroke="#C4A6A1"/><circle cx="34" cy="35" r="2" fill="#D56E3A" stroke="none"/><circle cx="39" cy="39" r="2" fill="#E8CBA6" stroke="none"/><circle cx="33" cy="42" r="2" fill="#C4A6A1" stroke="none"/></svg>'},
tur:{en:'Pigeon Pea (Tur)',mr:'तूर',hi:'अरहर (तूर)',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Cajanus_cajan.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 44c5-14 17-24 34-26-3 14-14 25-34 26Z" fill="rgba(92,78,125,0.28)" stroke="#E8CBA6"/><circle cx="24" cy="37" r="3.5" fill="#E8CBA6" stroke="none"/><circle cx="32" cy="31" r="3.5" fill="#D56E3A" stroke="none"/><circle cx="40" cy="25" r="3.5" fill="#C4A6A1" stroke="none"/></svg>'},
chana:{en:'Chickpea (Chana)',mr:'हरभरा',hi:'चना',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Chickpeas.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 23c-7 0-11 6-11 13s5 12 12 12 10-5 10-12-4-13-11-13Z" fill="rgba(232,203,166,0.16)" stroke="#E8CBA6"/><path d="M40 19c-6 0-10 5-10 11s4 10 10 10 10-4 10-10-4-11-10-11Z" fill="rgba(213,110,58,0.18)" stroke="#D56E3A"/><path d="M21 25l3 4M38 21l2 4" stroke="#C4A6A1"/></svg>'},
potato:{en:'Potato',mr:'बटाटा',hi:'आलू',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Potatoes.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 33c-2-9 6-16 16-16 11 0 18 6 17 16-1 11-9 17-19 17-9 0-13-7-14-17Z" fill="rgba(232,203,166,0.16)" stroke="#E8CBA6"/><circle cx="27" cy="29" r="1.4" fill="#D56E3A" stroke="none"/><circle cx="38" cy="35" r="1.4" fill="#C4A6A1" stroke="none"/><circle cx="31" cy="40" r="1.4" fill="#E8CBA6" stroke="none"/></svg>'},
bajra:{en:'Pearl Millet (Bajra)',mr:'बाजरी',hi:'बाजरा',img:'https://commons.wikimedia.org/wiki/Special:FilePath/Pearl_millet.jpg?width=400',svg:'<svg viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 56V40" stroke="#C4A6A1"/><rect x="25" y="12" width="14" height="30" rx="7" fill="rgba(232,203,166,0.16)" stroke="#E8CBA6"/><path d="M26 20h12M26 27h12M26 34h12" stroke="#D56E3A"/></svg>'}
};
var CROPS={};
Object.keys(CROP_DATA).forEach(function(k){CROPS[k]=CROP_DATA[k].en});

var GRADE_MULT={A:1.08,B:1.0,C:0.9};
var MANDIS=[
{n:'Pune Market Yard',d:38,src:'AGMARKNET / APMC (Demo)',dt:'Illustrative',arr:1420,m:{onion:2600,tomato:1800,soybean:4700,wheat:2450,grapes:6200,cotton:7200,sugarcane:340,pomegranate:8400,tur:9200,chana:5800,potato:1950,bajra:2550}},
{n:'Moshi Market',d:22,src:'APMC Quote (Demo)',dt:'Illustrative',arr:640,m:{onion:2450,tomato:1650,soybean:4600,wheat:2380,grapes:5900,cotton:7000,sugarcane:325,pomegranate:8050,tur:8950,chana:5650,potato:1820,bajra:2460}},
{n:'Talegaon Market',d:30,src:'APMC Quote (Demo)',dt:'Illustrative',arr:510,m:{onion:2520,tomato:1720,soybean:4640,wheat:2410,grapes:6000,cotton:7100,sugarcane:330,pomegranate:8150,tur:9050,chana:5700,potato:1880,bajra:2500}},
{n:'Chakan Market',d:41,src:'AGMARKNET / APMC (Demo)',dt:'Illustrative',arr:980,m:{onion:2580,tomato:1850,soybean:4720,wheat:2440,grapes:6150,cotton:7250,sugarcane:338,pomegranate:8300,tur:9180,chana:5820,potato:1920,bajra:2530}},
{n:'Mumbai APMC (Vashi)',d:125,src:'e-NAM / Vashi (Demo)',dt:'Illustrative',arr:4850,m:{onion:2900,tomato:2150,soybean:4850,wheat:2560,grapes:6800,cotton:7550,sugarcane:360,pomegranate:9100,tur:9600,chana:6150,potato:2220,bajra:2720}},
{n:'Nashik Lasalgaon',d:210,src:'AGMARKNET / e-NAM (Demo)',dt:'Illustrative',arr:6200,m:{onion:3050,tomato:1900,soybean:4780,wheat:2500,grapes:6500,cotton:7400,sugarcane:345,pomegranate:8900,tur:9450,chana:6020,potato:2080,bajra:2640}}
];
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
var save=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},load=function(k,f){try{var v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}};
function toast(t){var e=$('#toast');e.textContent=t;e.className='s';setTimeout(function(){e.className=''},2600)}

// Supabase REST + Auth Client (zero-dependency; works with supabase_schema.sql)
var sbUrl=(load('sbUrl','')||'').replace(/\/+$/,''),sbKey=(load('sbKey','')||'').trim();
function sbEnabled(){return !!(sbUrl&&sbKey)}
function sbToken(){var u=readSession();return (u&&u.access_token)?u.access_token:sbKey}
function sbHeaders(extra){
var h={'apikey':sbKey,'Authorization':'Bearer '+sbToken(),'Content-Type':'application/json'};
if(extra){Object.keys(extra).forEach(function(k){h[k]=extra[k]})}
return h;
}
async function sbRest(path,opts){
opts=opts||{};
var res=await fetch(sbUrl+'/rest/v1/'+path,{method:opts.method||'GET',headers:sbHeaders(opts.headers),body:opts.body?JSON.stringify(opts.body):undefined});
var txt=await res.text();
var data=txt?JSON.parse(txt):null;
if(!res.ok)throw new Error((data&&(data.message||data.hint||data.details))||('Supabase error ('+res.status+')'));
return data;
}
async function sbAuth(path,body){
var res=await fetch(sbUrl+'/auth/v1/'+path,{method:'POST',headers:{'apikey':sbKey,'Authorization':'Bearer '+sbToken(),'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
var data=await res.json().catch(function(){return {}});
if(!res.ok)throw new Error(data.error_description||data.msg||data.message||('Auth error ('+res.status+')'));
return data;
}
function sbSyncUi(){
var on=sbEnabled();
if($('#sbUrl'))$('#sbUrl').value=sbUrl;
if($('#sbKey'))$('#sbKey').value=sbKey;
if($('#sbStatus'))$('#sbStatus').textContent=on?'Supabase connected':'Local demo mode';
if($('#lBanner'))$('#lBanner').textContent=on?'Supabase Auth connected: sign in with your registered email and password. Passwords are never saved to localStorage.':tr('login_note');
if($('#suBanner'))$('#suBanner').textContent=on?'Supabase Auth connected: new accounts are saved to your Supabase project.':tr('signup_note');
}
async function syncFromSupabase(quiet){
if(!sbEnabled())return false;
try{
var vRows=await sbRest('vendors?select=*,vendor_reviews(*)&order=created_at.desc');
if(Array.isArray(vRows)){
vendors=vRows.map(function(v){
var revs=Array.isArray(v.vendor_reviews)?v.vendor_reviews:[];
return{id:v.id,name:v.name,phone:v.phone,type:v.type,crops:v.crops||'',village:v.village,dist:v.dist,t:Date.parse(v.created_at)||v.id,rt:revs.map(function(r){return{id:r.id,s:r.rating,crop:r.crop||'',tags:Array.isArray(r.tags)?r.tags:[],c:r.comment||'',by:r.reviewer_name||'',d:(r.created_at||'').slice(0,10),h:r.helpful_count||0}})};
});
save('vendors',vendors);
}
var pRows=await sbRest('pooled_lots?select=*&order=created_at.desc');
if(Array.isArray(pRows)){
pools=pRows.map(function(p){return{id:p.id,crop:p.crop,grade:p.grade,pickup:p.pickup,mandi:p.mandi,target:p.target_qtl,qty:p.qty_qtl,farmers:p.farmers_count,when:p.schedule_text,savePerQtl:p.save_per_qtl,buyer:p.buyer_note}});
save('pools',pools);
}
var u=readSession();
if(u&&u.access_token){
var sRows=await sbRest('sales_log?select=*&order=created_at.desc');
if(Array.isArray(sRows)){
sales=sRows.map(function(s){return{id:s.id,crop:s.crop,buyer:s.buyer,qty:s.qty_qtl,gross:s.gross_inr,ded:s.deductions_inr,status:s.status,dt:s.sale_date}});
save('sales',sales);
}
}
renderHomeSnap();renderVendors();renderPools();renderSales();
if(!quiet)toast('Synced with Supabase');
return true;
}catch(err){
if(!quiet)toast(err.message||'Supabase sync failed');
return false;
}
}

// 3D monochromatic topographic backdrop + cursor lighting + scroll parallax
function initBackdrop(){
var cv=$('#bgCanvas'),glow=$('#cursorGlow');
if(!cv||!cv.getContext)return;
var ctx=cv.getContext('2d');if(!ctx)return;
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var w=0,h=0,dpr=1,mx=0.5,my=0.3,tx=0.5,ty=0.3,scrollY=0,tick=0;
var pts=[];
for(var i=0;i<28;i++){pts.push({x:Math.random(),y:Math.random(),r:0.8+Math.random()*1.6,s:0.15+Math.random()*0.35,a:0.08+Math.random()*0.18})}
function resize(){
dpr=Math.min(window.devicePixelRatio||1,2);
w=window.innerWidth||1200;h=window.innerHeight||800;
cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
ctx.setTransform(dpr,0,0,dpr,0,0);
}
resize();
window.addEventListener('resize',resize,{passive:true});
window.addEventListener('scroll',function(){scrollY=window.scrollY||0},{passive:true});
if(!reduce){
window.addEventListener('pointermove',function(e){
tx=e.clientX/Math.max(1,w);ty=e.clientY/Math.max(1,h);
if(glow){glow.classList.add('on');glow.style.setProperty('--mx',e.clientX+'px');glow.style.setProperty('--my',e.clientY+'px')}
},{passive:true});
document.addEventListener('mouseleave',function(){if(glow)glow.classList.remove('on')});
}
function drawFrame(){
ctx.clearRect(0,0,w,h);
mx+=(tx-mx)*0.06;my+=(ty-my)*0.06;
var parX=(mx-0.5)*28,parY=(my-0.5)*22-(scrollY*0.06)%140;
for(var band=0;band<9;band++){
ctx.beginPath();
var baseY=(h*(0.12+band*0.11))+parY*(0.35+band*0.06);
var amp=18+band*3.5;
for(var x=-40;x<=w+40;x+=36){
var wave=Math.sin(x*0.0042+tick*0.45+band*0.7+parX*0.015)*amp+Math.cos(x*0.0021-tick*0.3+band)*12;
if(x===-40)ctx.moveTo(x,baseY+wave);else ctx.lineTo(x,baseY+wave);
}
ctx.strokeStyle=(band%3===0)?'rgba(213,110,58,0.08)':'rgba(232,203,166,'+(0.04+(band%2)*0.025).toFixed(3)+')';
ctx.lineWidth=1;
ctx.stroke();
}
for(var p=0;p<pts.length;p++){
var pt=pts[p];
var px=((pt.x*w+parX*pt.s*1.8)%w+w)%w;
var py=((pt.y*h-scrollY*0.08*pt.s+Math.sin(tick+p)*8)%h+h)%h;
ctx.fillStyle=(p%4===0)?'rgba(213,110,58,'+(pt.a+0.08)+')':'rgba(232,203,166,'+pt.a+')';
ctx.beginPath();ctx.arc(px,py,pt.r,0,Math.PI*2);ctx.fill();
}
if(!reduce){tick+=0.007;requestAnimationFrame(drawFrame)}
}
drawFrame();
}
initBackdrop();

// Mobile nav menu
var menuBtn=$('#menuBtn');
if(menuBtn){
menuBtn.onclick=function(){
var open=$('#nav').classList.toggle('open');
menuBtn.setAttribute('aria-expanded',open?'true':'false');
};
}

// Complete Multilingual Dictionary (EN / MR / HI)
var I18N={
en:{
nav_home:'Home',nav_mandi:'Compare Mandis',nav_pool:'Collective Selling',nav_vendors:'Buyers',nav_trends:'Trends',nav_guide:'How It Works',nav_ai:'Saathi AI',nav_login:'Login',nav_signup:'Sign Up',nav_logout:'Logout',
hero_tag:'PS 04: MandiLens · Market Intelligence & Collective Selling',
hero_t:'Sell smarter. Earn with confidence.',
hero_p:'Compare nearby mandi prices after transport, handling, commission, and deductions—and join collective selling lots to lower logistics costs and reach trusted buyers.',
cta_mandi:'Compare Mandi Prices',cta_pool:'Explore Collective Selling',
sell_t:'Sell my crop',sell_p:'Compare net earnings per quintal across mandis, pool loads, and connect with farmer-rated buyers.',
buy_t:'Buy crops or seed',buy_p:'Browse local sellers with transparent ratings, review counts, and experience tags from farmers.',
quick_t:'Quick Start Estimator',lbl_crop:'Crop',lbl_grade:'Grade',lbl_qty:'Quantity (quintals)',lbl_place:'Village / pickup point',btn_go:'Continue',
grade_a:'Grade A (FAQ / Best)',grade_b:'Grade B (Standard)',grade_c:'Grade C (Mixed)',
grade_a_short:'Grade A (+8%)',grade_b_short:'Grade B (Base)',grade_c_short:'Grade C (−10%)',
crops_k:'Supported Crops (12)',crops_t:'Select a crop to compare mandi earnings',crops_sub:'Tap any crop card to update your estimator',
hiw_k:'How It Works',hiw_t:'From headline quote to real take-home value',hiw_p:'A higher mandi quote does not always mean higher income. BhavSaathi structures every selling decision into three clear steps.',
pil_1_t:'01 · Compare',pil_1_p:'Review nearby markets by crop, grade, distance, source timestamp, and daily arrivals.',
pil_2_t:'02 · Calculate',pil_2_p:'Adjust sale price, transport, handling, commission, and quality deductions to see net earnings.',
pil_3_t:'03 · Collect',pil_3_p:'Join village pooled lots to split freight costs and contact farmer-rated buyers directly.',
st_1:'Select crop, grade, quantity, and pickup village.',st_2:'Inspect mandi quotes alongside source, timestamp, and arrivals.',st_3:'Enter transport, handling, commission, and quality deductions.',st_4:'Compare estimated net earnings per quintal and total take-home.',st_5:'Join a pooled lot to share transport and attract bulk buyers.',st_6:'Connect with rated buyers and log sale slips for transparency.',
trust_k:'Trust & Transparency',trust_t:'Built for honest farm-gate decisions',
tr_1_t:'Data Disclosure',tr_1_p:'Displayed mandi rates are clearly marked as illustrative demo estimates until connected to live AGMARKNET / e-NAM feeds.',
tr_2_t:'Editable Deductions',tr_2_p:'Every cost assumption—freight, commission, loading, and quality cuts—is open for you to override with local quotes.',
tr_3_t:'Farmer-Rated Buyers',tr_3_p:'Community reviews track fair weighing, payment speed, and gate-price honesty—no Aadhaar, OTP, or bank PINs ever requested.',
tr_note:'Complements public agricultural price infrastructure (AGMARKNET & e-NAM). Toll-free Kisan Call Centre: 1800-180-1551.',
mandi_k:'Mandi Comparison & Net-Earnings Calculator',mandi_t:'Best mandi for you',btn_pool_lot:'Pool this lot',btn_ask_ai:'Ask Saathi AI',
lbl_sort:'Sort by',sort_net:'Highest net earnings',sort_d:'Nearest',sort_p:'Highest headline price',
calc_k:'Net-Earnings Calculator Inputs',lbl_cprice:'Custom sale price (₹/qtl, optional)',ph_cprice:'Leave blank for mandi rate',lbl_tr:'Transport cost (₹/km/qtl)',lbl_hd:'Handling / loading (₹/qtl)',lbl_cm:'Commission (%)',lbl_ql:'Quality / weight deduction (%)',lbl_ot:'Expected wastage / other (₹ total)',btn_reset_fee:'Reset defaults',
pool_k:'Collective Selling & Sale Reconciliation',pool_t:'Collective selling & pooled lots',pool_sub:'Pool compatible village lots to share transport and negotiate directly with buyers. Demo entries below are stored locally in your browser until a backend sync is connected.',
pool_new_t:'Start a new pooled lot',lbl_pickup:'Pickup point (village)',ph_pickup:'e.g. Paud Naka',lbl_ptarget:'Target lot (quintals)',lbl_pqty:'Your contribution (quintals)',lbl_pmandi:'Target mandi',btn_create_pool:'Create pooled lot',
sale_t:'Sale slip & payment log (local tracker)',sale_sub:'Record quoted gross value against actual weighbridge deductions to reconcile net earnings on this device.',lbl_sbuyer:'Mandi / buyer name',lbl_sqty:'Quantity (qtl)',lbl_sgross:'Quoted gross (₹)',lbl_sded:'Actual deductions (₹)',lbl_sstat:'Payment status',st_pend:'Pending',st_part:'Partial',st_paid:'Paid',btn_log_sale:'Log sale record',
vend_k:'Buyer Connection & Community Ratings',vend_t:'Buyers & local vendors',vend_sub:'Farmer-submitted buyers and seed sellers. Rate weighing fairness, payment timing, and pricing honesty after every deal.',btn_add_v:'+ Add vendor',btn_ai_v:'Summarize & draft WhatsApp',
lbl_fwant:'I want to',opt_all:'See everyone',opt_buyers:'Sell my crop (find buyers)',opt_sellers:'Buy crops or seed (find sellers)',opt_any_crop:'Any crop',lbl_fsearch:'Search name, village, phone',ph_fsearch:'e.g. Shinde, Mulshi, Pune',lbl_minr:'Minimum rating',opt_all_r:'All ratings',opt_4r:'4★ & above',opt_3r:'3★ & above',sort_bestr:'Best rated',sort_mostn:'Most reviews',sort_new:'Newest',
add_v_t:'Add a buyer or seller',add_v_sub:'List a local trader or seed supplier on this device so fellow farmers can contact and rate them.',lbl_vname:'Vendor name',lbl_phone:'Mobile number',lbl_vtype:'This vendor',vt_buyer:'Buys crops from farmers',vt_seller:'Sells crops or seed',lbl_vcrops:'Crops (comma separated)',lbl_village:'Village',lbl_dist:'District',btn_save_v:'Save vendor',lbl_ratenow:'Rate right after saving',
trends_k:'Simulated Historical View',trends_t:'Price trends',trends_sub:'Simulated 7-day illustrative trends across mandis. Not a live market feed or price forecast.',lbl_mandi:'Mandi',trends_all_t:'Illustrative rates across mandis',
guide_k:'How It Works, Market Landscape & Checklist',guide_t:'Market landscape, checklist & roadmap',guide_sub:'Pre-mandi verification checklist, agricultural market context, risk controls, and local data backup.',
chk_t:'Pre-mandi selling checklist',btn_chk_rst:'Reset checks',mkt_k:'The Market Context & Unit Economics',stat_1:"of India's workforce is engaged in agriculture and allied activities",stat_2:'of national income comes from agriculture and allied activities',stat_3:'Maharashtra farmers registered on e-NAM as of 30 June 2025',unit_econ:'ILLUSTRATIVE UNIT ECONOMICS: 10 quintals × ₹2,000/q gross = ₹20,000 · Less assumed costs ₹3,000 → estimated net ₹17,000 (₹1,700/q). Replace with actual local quotes.',
land_k:'Market Landscape & Differentiation',land_sub:'Price portals answer "what is the market rate?" BhavSaathi shows "after costs, which option leaves me with more?"',th_plat:'Platform / Category',th_does:'What it already does',th_role:"BhavSaathi's complementary role",
road_k:'Pilot Roadmap & Risk Controls',road_90:'Next 90 Days',risk_t:'Key Risks & Controls',
bak_t:'Backup local data',bak_sub:'Vendors, ratings, pooled lots, and sale records are stored on your device. Export or restore anytime.',btn_exp:'Download backup (.json)',btn_imp:'Restore backup',btn_rst:'Reset demo data',
sup_t:'Farmer support & safety',sup_1:'Always get a signed weighbridge slip (kanta parchi) before unloading.',sup_2:'Confirm commission, hamali (loading), and payment timing on WhatsApp first.',sup_3:'Never share Aadhaar OTP, UPI PIN, or bank password with any buyer.',
ai_sub:'Inspect crop or seed photos, compare net mandi earnings, and draft buyer messages in English, Marathi, or Hindi.',btn_new_chat:'New chat',ai_setup:'Gemini API setup',lbl_aikey:'Gemini API key',lbl_aimodel:'Model',lbl_ailang:'Reply language',btn_save_key:'Save key',btn_clear_key:'Clear key',
chip_1:'Compare top mandis',chip_2:'Check buyer risks',chip_3:'Draft WhatsApp message',chip_4:'Sorting & packing tips',btn_rm_photo:'Remove photo',lbl_aiinput:'Ask Saathi AI',ph_aiinput:'Ask about net earnings, crop quality, or upload a photo...',btn_add_photo:'Add crop / seed photo',
login_k:'BhavSaathi Account',login_t:'Welcome back',login_sub:'Sign in to access your mandi estimates, pooled lots, and buyer watchlist.',login_note:'Integration-ready frontend preview: No authentication backend is connected yet. Passwords are validated locally and never stored in localStorage.',lbl_ident:'Email or mobile number',ph_ident:'e.g. 9822012345 or name@example.com',lbl_pass:'Password',ph_pass:'Enter your password',lbl_rem:'Remember me',btn_forgot:'Forgot password?',login_no_acc:'New to BhavSaathi?',btn_to_signup:'Create an account',
signup_k:'Join BhavSaathi',signup_t:'Create your account',signup_sub:'Set up a farmer or buyer profile to compare net mandi earnings and coordinate pooled lots.',signup_note:'Integration-ready frontend preview: Connect your /api/auth/register backend to persist accounts. Passwords are never saved to browser storage.',lbl_fullname:'Full name',lbl_email:'Email address',ph_newpass:'Minimum 8 characters',lbl_pass2:'Confirm password',ph_pass2:'Re-enter password',lbl_role:'Select your role',role_farmer:'Farmer',role_farmer_d:'Compare mandis, pool lots & rate buyers',role_buyer:'Buyer',role_buyer_d:'Discover pooled lots & connect with growers',lbl_terms:'I agree to the Terms & Transparency guidelines',btn_create_acc:'Create Account',signup_has_acc:'Already have an account?',
ftr_desc:'Farmer-focused market intelligence and collective selling. Built to compare real net earnings after transport, handling, commission, and quality deductions.',ftr_plat:'Platform',ftr_acc:'Account & Tools',
r_hint:'Tap stars from 1 (Poor) to 5 (Very fair)',r_crop:'Crop / item dealt',r_general:'General / Other',r_tags:'What stood out? (tap all that apply)',tag_weigh:'Fair weighing',tag_pay:'Paid on time',tag_rate:'Good rate',tag_seed:'Quality seed',tag_cut:'Gate price cut',tag_delay:'Payment delayed',r_name:'Your name (optional)',r_text:'How did the deal go?',ph_rtext:'Fair weighing? Paid on time? Any gate deductions?',btn_rsubmit:'Submit rating',btn_cancel:'Cancel',
dyn_high_net:'Highest net',dyn_gross:'Gross',dyn_trans:'Transport',dyn_comm:'Commission',dyn_hand:'Handling',dyn_qual:'Quality/wt',dyn_other:'Other',dyn_arr:'arrivals',dyn_qtl:'qtl',dyn_net_qtl:'/qtl net',
dyn_buys:'Buys crops',dyn_sells:'Sells crops/seed',dyn_call:'Call',dyn_rate_v:'★ Rate vendor',dyn_trusted:'High Rated',dyn_caution:'Caution',dyn_no_rat:'No ratings yet',dyn_helpful:'Helpful',dyn_show_all:'Show all reviews',dyn_show_less:'Show fewer reviews',dyn_join_lot:'+ Join lot (local demo)',dyn_filled:'filled',
fab_chat:'Chat Support',sc_title:'BhavSaathi Support',sc_sub:'Instant guide + live context',sc_full:'Full AI',sc_q1:'Best mandi?',sc_q2:'How pooling works?',sc_q3:'How to rate buyer?',sc_q4:'Helpline & safety',ph_sc:'Ask support or mandi question...',sc_send:'Send',
hm_1:'Supported crops',hm_2:'Maharashtra mandis',hm_3:'Farmer languages',hm_4:'Farmer platform fee',
feat_k:'Core Platform Capabilities',feat_t:'Everything needed before your crop leaves the village',
ft_1_t:'Net-Earnings Calculator',ft_1_p:'Subtracts transport, loading, commission, quality cuts, and wastage so you see true take-home per quintal.',
ft_2_t:'Collective Selling Pools',ft_2_p:'Combine compatible village lots to share tempo/truck freight and negotiate stronger rates with bulk buyers.',
ft_3_t:'Farmer-Rated Buyers',ft_3_p:'Check 1–5 star ratings, weighing fairness, payment timing, and gate-cut alerts before calling or messaging.',
ft_4_t:'Saathi AI & Photo Check',ft_4_p:'Attach crop or seed photos for sorting guidance and draft buyer messages in English, Marathi, or Hindi.',
faq_1_q:'Are mandi prices live or simulated right now?',faq_1_a:'Current rates are clearly labelled illustrative demo figures for Maharashtra mandis. Connect an AGMARKNET / data.gov.in feed for live daily arrivals and modal prices.',
faq_2_q:'How does BhavSaathi calculate net earnings?',faq_2_a:'Net earnings = (Quantity × Sale Price) − Transport − Handling/Loading − Commission (%) − Quality/Weight Deductions (%) − Other Costs. Every field is editable.',
faq_3_q:'Does BhavSaathi charge farmers or hold funds?',faq_3_a:'No farmer fee is charged and BhavSaathi never holds custody of buyer payments or asks for Aadhaar, OTP, or UPI PINs.',
cta_k:'Start Comparing Today',cta_ban_t:'See what you actually take home before you load.',cta_ban_p:'Compare 6 mandis across 12 crops, join a pooled lot, or open Chat Support anytime.',pv_title:'Live Net Realisation Preview',
sb_k:'Supabase Database & Auth',sb_t:'Connect your Supabase project',sb_sub:'Connect Supabase to sync vendors, farmer ratings, pooled lots, private sale logs, and real user accounts across devices. Run supabase_schema.sql in your Supabase SQL Editor first.',sb_url:'Supabase Project URL',sb_key:'Supabase Anon / Publishable Key',sb_save:'Save & connect',sb_sync:'Sync data now',sb_clear:'Disconnect',sb_note:'Only use your public anon/publishable key here (protected by Postgres Row Level Security in supabase_schema.sql). Never paste a service_role key into browser code.'
},
mr:{
nav_home:'मुख्यपृष्ठ',nav_mandi:'बाजार तुलना',nav_pool:'सामूहिक विक्री',nav_vendors:'खरेदीदार',nav_trends:'भाव कल',nav_guide:'कसे काम करते',nav_ai:'साथी AI',nav_login:'लॉगिन',nav_signup:'साइन अप',nav_logout:'बाहेर पडा',
hero_tag:'PS 04: मंडीलेन्स · बाजार माहिती आणि सामूहिक विक्री',
hero_t:'हुशारीने विका. आत्मविश्वासाने कमवा.',
hero_p:'वाहतूक, हमाली, अडत आणि कपातीनंतर मंडईतील निव्वळ कमाई पहा—आणि सामूहिक गटाद्वारे वाहतूक खर्च कमी करून विश्वासू खरेदीदारांपर्यंत पोहोचा.',
cta_mandi:'मंडई भाव पहा',cta_pool:'सामूहिक विक्री पहा',
sell_t:'माझा माल विकायचा आहे',sell_p:'प्रति क्विंटल निव्वळ कमाई तपासा, गटात सामील व्हा आणि शेतकऱ्यांनी रेट केलेल्या व्यापाऱ्यांशी जोडा.',
buy_t:'पीक किंवा बियाणे घ्यायचे आहे',buy_p:'इतर शेतकऱ्यांच्या पारदर्शक रेटिंगसह स्थानिक विक्रेते शोधा.',
quick_t:'त्वरित अंदाज',lbl_crop:'पीक',lbl_grade:'प्रत (ग्रेड)',lbl_qty:'प्रमाण (क्विंटल)',lbl_place:'गाव / पिकअप ठिकाण',btn_go:'पुढे जा',
grade_a:'ग्रेड A (उत्तम)',grade_b:'ग्रेड B (सामान्य)',grade_c:'ग्रेड C (मिश्र)',
grade_a_short:'ग्रेड A (+8%)',grade_b_short:'ग्रेड B (मूळ)',grade_c_short:'ग्रेड C (−10%)',
crops_k:'उपलब्ध पिके (12)',crops_t:'बाजार कमाई पाहण्यासाठी पीक निवडा',crops_sub:'कोणत्याही पिकावर टॅप करून अंदाज बदला',
hiw_k:'कसे काम करते',hiw_t:'बाजारभावापासून हातात येणाऱ्या खऱ्या पैशांपर्यंत',hiw_p:'जास्त दर म्हणजे नेहमी जास्त नफा नाही. भावसाथी प्रत्येक विक्री तीन सोप्या टप्प्यांत स्पष्ट करते.',
pil_1_t:'01 · तुलना करा',pil_1_p:'पीक, प्रत, अंतर, स्रोताची वेळ आणि आवक यानुसार जवळच्या बाजारांची तुलना करा.',
pil_2_t:'02 · हिशोब करा',pil_2_p:'विक्री दर, वाहतूक, हमाली, अडत आणि घट टाकून निव्वळ कमाई मोजा.',
pil_3_t:'03 · एकत्र व्हा',pil_3_p:'गावातील सामूहिक लॉटमध्ये सामील होऊन वाहतूक खर्च वाचावा आणि थेट खरेदीदार गाठा.',
st_1:'पीक, प्रत, प्रमाण आणि गाव निवडा.',st_2:'स्रोत, वेळ आणि आवक पाहून मंडई भाव तपासा.',st_3:'वाहतूक, हमाली, अडत आणि प्रत कपात टाका.',st_4:'प्रति क्विंटल आणि एकूण निव्वळ कमाईची तुलना करा.',st_5:'वाहतूक वाचवण्यासाठी सामूहिक लॉटमध्ये सामील व्हा.',st_6:'रेट केलेल्या व्यापाऱ्यांशी संपर्क साधा आणि पावती नोंदवा.',
trust_k:'विश्वास आणि पारदर्शकता',trust_t:'शेतकऱ्यांच्या फायद्यासाठी पारदर्शक माहिती',
tr_1_t:'माहिती स्पष्टीकरण',tr_1_p:'थेट AGMARKNET / e-NAM जोडणी होईपर्यंत दाखवलेले दर हे नमुना अंदाज म्हणून स्पष्ट केले आहेत.',
tr_2_t:'बदलता येणारे खर्च',tr_2_p:'वाहतूक, अडत, हमाली आणि घट हे सर्व खर्च तुम्ही स्थानिक दरांनुसार बदलू शकता.',
tr_3_t:'शेतकरी रेटिंग',tr_3_p:'काटा प्रामाणिकपणा, पेमेंट वेग आणि खरेदी दर यावर शेतकऱ्यांचे अभिप्राय—आधार किंवा OTP कधीही विचारत नाही.',
tr_note:'सरकारी बाजार प्रणालींना (AGMARKNET आणि e-NAM) पूरक. टोल-फ्री किसान कॉल सेंटर: 1800-180-1551.',
mandi_k:'मंडई तुलना आणि निव्वळ कमाई कॅल्क्युलेटर',mandi_t:'तुमच्यासाठी सर्वोत्तम बाजार',btn_pool_lot:'हा माल पूल करा',btn_ask_ai:'साथी AI ला विचारा',
lbl_sort:'क्रमवारी',sort_net:'सर्वाधिक निव्वळ कमाई',sort_d:'सर्वात जवळची',sort_p:'सर्वाधिक बाजारभाव',
calc_k:'निव्वळ कमाई खर्चाची माहिती',lbl_cprice:'स्वतःचा विक्री दर (₹/क्विंटल, ऐच्छिक)',ph_cprice:'मंडई दरासाठी रिकामे ठेवा',lbl_tr:'वाहतूक खर्च (₹/किमी/क्विंटल)',lbl_hd:'हमाली व तोलाई (₹/क्विंटल)',lbl_cm:'अडत / कमिशन (%)',lbl_ql:'प्रत / वजन कपात (%)',lbl_ot:'अपेक्षित घट / इतर खर्च (₹)',btn_reset_fee:'मूळ दर करा',
pool_k:'सामूहिक विक्री आणि पावती नोंद',pool_t:'सामूहिक विक्री आणि एकत्रित लॉट',pool_sub:'वाहतूक खर्च विभागण्यासाठी आणि व्यापाऱ्यांशी थेट बोलणी करण्यासाठी गावातील लॉटमध्ये सामील व्हा. ही नमुना माहिती तुमच्या डिव्हाइसवर सेव्ह होते.',
pool_new_t:'नवीन सामूहिक लॉट सुरू करा',lbl_pickup:'पिकअप ठिकाण (गाव)',ph_pickup:'उदा. पौड नाका',lbl_ptarget:'लक्ष्य लॉट (क्विंटल)',lbl_pqty:'तुमचा वाटा (क्विंटल)',lbl_pmandi:'लक्ष्य मंडई',btn_create_pool:'सामूहिक लॉट तयार करा',
sale_t:'विक्री पावती आणि पेमेंट नोंद',sale_sub:'ठरलेला दर आणि प्रत्यक्ष वजनकाटा कपात यांची नोंद ठेवून निव्वळ कमाई तपासा.',lbl_sbuyer:'मंडई / व्यापाऱ्याचे नाव',lbl_sqty:'प्रमाण (क्विंटल)',lbl_sgross:'एकूण बिल (₹)',lbl_sded:'प्रत्यक्ष कपात (₹)',lbl_sstat:'पेमेंट स्थिती',st_pend:'प्रलंबित',st_part:'अपूर्ण',st_paid:'पूर्ण दिले',btn_log_sale:'विक्री नोंदवा',
vend_k:'खरेदीदार संपर्क आणि शेतकरी रेटिंग',vend_t:'खरेदीदार आणि स्थानिक व्यापारी',vend_sub:'शेतकऱ्यांनी जोडलेले व्यापारी आणि बियाणे विक्रेते. व्यवहारानंतर वजन, पेमेंट आणि दरावर रेटिंग द्या.',btn_add_v:'+ व्यापारी जोडा',btn_ai_v:'सारांश आणि WhatsApp मेसेज',
lbl_fwant:'मला हवे आहे',opt_all:'सर्व पहा',opt_buyers:'पीक विकायचे आहे (खरेदीदार)',opt_sellers:'पीक / बियाणे घ्यायचे आहे (विक्रेते)',opt_any_crop:'कोणतेही पीक',lbl_fsearch:'नाव, गाव, फोन शोधा',ph_fsearch:'उदा. शिंदे, मुळशी, पुणे',lbl_minr:'किमान रेटिंग',opt_all_r:'सर्व रेटिंग',opt_4r:'4★ आणि जास्त',opt_3r:'3★ आणि जास्त',sort_bestr:'सर्वोत्तम रेटिंग',sort_mostn:'सर्वाधिक अभिप्राय',sort_new:'नवीनतम',
add_v_t:'खरेदीदार किंवा विक्रेता जोडा',add_v_sub:'इतर शेतकऱ्यांना संपर्क आणि रेटिंग देण्यासाठी तुमच्या ओळखीचा व्यापारी येथे जोडा.',lbl_vname:'व्यापाऱ्याचे नाव',lbl_phone:'मोबाईल नंबर',lbl_vtype:'हा व्यापारी',vt_buyer:'शेतकऱ्यांकडून पीक खरेदी करतो',vt_seller:'पीक किंवा बियाणे विकतो',lbl_vcrops:'पिके (स्वल्पविरामाने)',lbl_village:'गाव',lbl_dist:'जिल्हा',btn_save_v:'व्यापारी जतन करा',lbl_ratenow:'जतन करताच रेटिंग द्या',
trends_k:'नमुना ऐतिहासिक कल',trends_t:'बाजारभाव कल',trends_sub:'मंडईंमधील 7 दिवसांचा नमुना भाव कल. हा थेट बाजारभाव किंवा भविष्यवाणी नाही.',lbl_mandi:'मंडई',trends_all_t:'सर्व मंडईंमधील नमुना दर',
guide_k:'प्रक्रिया, बाजार माहिती आणि तपासणी यादी',guide_t:'बाजार माहिती, तपासणी यादी आणि आराखडा',guide_sub:'माल पाठवण्यापूर्वीची तपासणी यादी, कृषी बाजार माहिती, जोखीम नियंत्रण आणि डेटा बॅकअप.',
chk_t:'माल विक्रीपूर्वी तपासणी यादी',btn_chk_rst:'यादी रीसेट करा',mkt_k:'बाजार परिस्थिती आणि गणित',stat_1:'भारतातील कामगार शेती व पूरक व्यवसायात आहेत',stat_2:'राष्ट्रीय उत्पन्नाचा वाटा शेती व पूरक क्षेत्रातून येतो',stat_3:'30 जून 2025 पर्यंत e-NAM वर नोंदणीकृत महाराष्ट्रातील शेतकरी',unit_econ:'उदाहरण गणित: 10 क्विंटल × ₹2,000/क्विं. = ₹20,000 · अंदाजे खर्च ₹3,000 वजा करून निव्वळ ₹17,000 (₹1,700/क्विं.).',
land_k:'बाजार तुलना आणि वेगळेपण',land_sub:'भाव पोर्टल "बाजारभाव काय आहे?" सांगतात; भावसाथी "खर्च वजा जाता हातात किती येतील?" हे दाखवते.',th_plat:'प्लॅटफॉर्म',th_does:'सध्या काय करते',th_role:'भावसाथीची पूरक भूमिका',
road_k:'90 दिवसांचा आराखडा आणि जोखीम नियंत्रण',road_90:'पुढील 90 दिवस',risk_t:'प्रमुख जोखीम आणि उपाय',
bak_t:'स्थानिक डेटा बॅकअप',bak_sub:'व्यापारी, रेटिंग, लॉट आणि विक्री नोंदी तुमच्या डिव्हाइसवर सेव्ह आहेत.',btn_exp:'बॅकअप डाउनलोड (.json)',btn_imp:'बॅकअप रिस्टोअर करा',btn_rst:'नमुना डेटा आणा',
sup_t:'शेतकरी मदत आणि सुरक्षा',sup_1:'माल उतरवण्यापूर्वी स्वाक्षरी केलेली काटा पावती नक्की घ्या.',sup_2:'अडत, हमाली आणि पेमेंटची वेळ आधी WhatsApp वर पक्की करा.',sup_3:'कोणासोबतही आधार OTP, UPI पिन किंवा बँक पासवर्ड शेअर करू नका.',
ai_sub:'पीक किंवा बियाण्याचा फोटो तपासा, निव्वळ कमाई तुलना पहा आणि मराठी, हिंदी किंवा इंग्रजीत मेसेज तयार करा.',btn_new_chat:'नवीन चॅट',ai_setup:'Gemini API सेटअप',lbl_aikey:'Gemini API की',lbl_aimodel:'मॉडेल',lbl_ailang:'उत्तराची भाषा',btn_save_key:'की सेव्ह करा',btn_clear_key:'की काढा',
chip_1:'सर्वोत्तम 2 मंडईंची तुलना',chip_2:'खरेदीदार जोखीम पहा',chip_3:'WhatsApp मेसेज तयार करा',chip_4:'प्रतवारी आणि पॅकिंग टिप्स',btn_rm_photo:'फोटो काढा',lbl_aiinput:'साथी AI ला विचारा',ph_aiinput:'निव्वळ कमाई, पीक प्रत किंवा फोटोबद्दल विचारा...',btn_add_photo:'पीक / बियाणे फोटो जोडा',
login_k:'भावसाथी खाते',login_t:'पुन्हा स्वागत आहे',login_sub:'तुमचे मंडई अंदाज, एकत्रित लॉट आणि खरेदीदार यादी पाहण्यासाठी लॉगिन करा.',login_note:'फ्रंटएंड प्रिव्ह्यू: अद्याप ऑथेंटिकेशन बॅकएंड जोडलेले नाही. पासवर्ड कधीही localStorage मध्ये सेव्ह केले जात नाहीत.',lbl_ident:'ईमेल किंवा मोबाईल नंबर',ph_ident:'उदा. 9822012345 किंवा name@example.com',lbl_pass:'पासवर्ड',ph_pass:'तुमचा पासवर्ड टाका',lbl_rem:'मला लक्षात ठेवा',btn_forgot:'पासवर्ड विसरलात?',login_no_acc:'भावसाथीवर नवीन आहात?',btn_to_signup:'नवीन खाते तयार करा',
signup_k:'भावसाथी मध्ये सामील व्हा',signup_t:'तुमचे खाते तयार करा',signup_sub:'निव्वळ कमाई तुलना आणि सामूहिक विक्रीसाठी शेतकरी किंवा खरेदीदार प्रोफाइल बनवा.',signup_note:'फ्रंटएंड प्रिव्ह्यू: कायमस्वरूपी खात्यांसाठी तुमचे /api/auth/register बॅकएंड जोडा. पासवर्ड ब्राउझरमध्ये सेव्ह होत नाहीत.',lbl_fullname:'पूर्ण नाव',lbl_email:'ईमेल पत्ता',ph_newpass:'किमान 8 अक्षरे',lbl_pass2:'पासवर्डची खात्री करा',ph_pass2:'पुन्हा पासवर्ड टाका',lbl_role:'तुमची भूमिका निवडा',role_farmer:'शेतकरी',role_farmer_d:'मंडई तुलना, लॉट पूल आणि व्यापारी रेटिंग',role_buyer:'खरेदीदार',role_buyer_d:'एकत्रित लॉट पहा आणि शेतकऱ्यांशी जोडा',lbl_terms:'मला अटी आणि पारदर्शकता नियम मान्य आहेत',btn_create_acc:'खाते तयार करा',signup_has_acc:'आधीच खाते आहे?',
ftr_desc:'शेतकरी-केंद्रित बाजार माहिती आणि सामूहिक विक्री. वाहतूक, हमाली, अडत आणि कपातीनंतर खरी निव्वळ कमाई दाखवण्यासाठी तयार केलेले.',ftr_plat:'विभाग',ftr_acc:'खाते व साधने',
r_hint:'1 (खराब) ते 5 (खूप चांगले) तारे निवडा',r_crop:'पीक / वस्तू',r_general:'सामान्य / इतर',r_tags:'काय जाणवले? (लागू ते निवडा)',tag_weigh:'योग्य वजन',tag_pay:'वेळेवर पेमेंट',tag_rate:'चांगला दर',tag_seed:'दर्जेदार बियाणे',tag_cut:'गेटवर भाव कपात',tag_delay:'पेमेंटला उशीर',r_name:'तुमचे नाव (ऐच्छिक)',r_text:'व्यवहार कसा झाला?',ph_rtext:'काटा योग्य होता का? पेमेंट वेळेत मिळाले का?',btn_rsubmit:'रेटिंग सबमिट करा',btn_cancel:'रद्द करा',
dyn_high_net:'सर्वाधिक निव्वळ',dyn_gross:'एकूण',dyn_trans:'वाहतूक',dyn_comm:'अडत',dyn_hand:'हमाली',dyn_qual:'प्रत/वजन',dyn_other:'इतर',dyn_arr:'आवक',dyn_qtl:'क्विंटल',dyn_net_qtl:'/क्विं. निव्वळ',
dyn_buys:'पीक खरेदीदार',dyn_sells:'पीक/बियाणे विक्रेता',dyn_call:'कॉल',dyn_rate_v:'★ रेटिंग द्या',dyn_trusted:'विश्वासू',dyn_caution:'सावधगिरी',dyn_no_rat:'अद्याप रेटिंग नाही',dyn_helpful:'उपयुक्त',dyn_show_all:'सर्व अभिप्राय पहा',dyn_show_less:'कमी अभिप्राय पहा',dyn_join_lot:'+ लॉटमध्ये सामील व्हा',dyn_filled:'पूर्ण',
fab_chat:'चॅट मदत',sc_title:'भावसाथी मदत केंद्र',sc_sub:'त्वरित मार्गदर्शन + थेट संदर्भ',sc_full:'पूर्ण AI',sc_q1:'सर्वोत्तम बाजार?',sc_q2:'सामूहिक विक्री कशी?',sc_q3:'रेटिंग कसे द्यावे?',sc_q4:'हेल्पलाइन व सुरक्षा',ph_sc:'मदत किंवा बाजाराबद्दल प्रश्न विचारा...',sc_send:'पाठवा',
hm_1:'उपलब्ध पिके',hm_2:'महाराष्ट्र मंडई',hm_3:'शेतकरी भाषा',hm_4:'शेतकरी फी',
feat_k:'प्लॅटफॉर्मची वैशिष्ट्ये',feat_t:'माल गावाबाहेर जाण्यापूर्वी आवश्यक असलेली प्रत्येक माहिती',
ft_1_t:'निव्वळ कमाई कॅल्क्युलेटर',ft_1_p:'वाहतूक, हमाली, अडत, प्रतवारी कपात आणि घट वजा करून प्रति क्विंटल खरी कमाई दाखवते.',
ft_2_t:'सामूहिक विक्री गट',ft_2_p:'गावातील माल एकत्र करून वाहतूक खर्च विभागा आणि मोठ्या खरेदीदारांशी चांगला दर मिळवा.',
ft_3_t:'शेतकरी-रेटेड खरेदीदार',ft_3_p:'कॉल करण्यापूर्वी 1–5 स्टार रेटिंग, काटा प्रामाणिकपणा, पेमेंट वेग आणि भाव कपातीची माहिती पहा.',
ft_4_t:'साथी AI आणि फोटो तपासणी',ft_4_p:'पीक किंवा बियाण्याचा फोटो जोडून प्रतवारी मार्गदर्शन घ्या आणि मराठी, हिंदी किंवा इंग्रजीत मेसेज बनवा.',
faq_1_q:'सध्याचे मंडई दर थेट आहेत की नमुना आहेत?',faq_1_a:'सध्याचे दर महाराष्ट्रातील मंडईंसाठी नमुना डेमो अंदाज आहेत. थेट दरांसाठी AGMARKNET / data.gov.in फीड जोडता येते.',
faq_2_q:'भावसाथी निव्वळ कमाई कशी मोजते?',faq_2_a:'निव्वळ कमाई = (प्रमाण × विक्री दर) − वाहतूक − हमाली − अडत (%) − प्रत/वजन कपात (%) − इतर खर्च. सर्व रकाने बदलता येतात.',
faq_3_q:'भावसाथी शेतकऱ्यांकडून शुल्क घेते का?',faq_3_a:'नाही, शेतकऱ्यांसाठी कोणतेही शुल्क नाही आणि भावसाथी कधीही आधार, OTP किंवा UPI पिन मागत नाही.',
cta_k:'आजच तुलना सुरू करा',cta_ban_t:'माल भरण्यापूर्वी हातात किती येतील ते पहा.',cta_ban_p:'12 पिकांसाठी 6 मंडईंची तुलना करा, सामूहिक लॉटमध्ये सामील व्हा किंवा चॅट मदत वापरा.',pv_title:'निव्वळ कमाई थेट झलक',
sb_k:'Supabase डेटाबेस आणि लॉगिन',sb_t:'तुमचा Supabase प्रकल्प जोडा',sb_sub:'व्यापारी, रेटिंग, एकत्रित लॉट, विक्री नोंदी आणि खरी खाती सिंक करण्यासाठी Supabase जोडा. आधी SQL Editor मध्ये supabase_schema.sql चालवा.',sb_url:'Supabase Project URL',sb_key:'Supabase Anon / Publishable Key',sb_save:'सेव्ह करून जोडा',sb_sync:'आता डेटा सिंक करा',sb_clear:'डिस्कनेक्ट करा',sb_note:'येथे फक्त public anon/publishable key वापरा (RLS ने सुरक्षित). service_role key कधीही ब्राउझरमध्ये वापरू नका.'
},
hi:{
nav_home:'होम',nav_mandi:'मंडी तुलना',nav_pool:'सामूहिक बिक्री',nav_vendors:'खरीदार',nav_trends:'भाव रुझान',nav_guide:'कैसे काम करता है',nav_ai:'साथी AI',nav_login:'लॉगिन',nav_signup:'साइन अप',nav_logout:'लॉगआउट',
hero_tag:'PS 04: मंडीलेन्स · बाज़ार जानकारी और सामूहिक बिक्री',
hero_t:'समझदारी से बेचें। भरोसे के साथ कमाएं।',
hero_p:'किराया, हमाली, कमीशन और कटौती के बाद मंडी की शुद्ध कमाई की तुलना करें—और सामूहिक लॉट से जुड़कर खर्च घटाएं और भरोसेमंद खरीदारों से जुड़ें।',
cta_mandi:'मंडी भाव देखें',cta_pool:'सामूहिक बिक्री देखें',
sell_t:'अपनी फसल बेचें',sell_p:'प्रति क्विंटल शुद्ध कमाई देखें, लॉट पूल करें और किसानों द्वारा रेट किए गए खरीदारों से जुड़ें।',
buy_t:'फसल या बीज खरीदें',buy_p:'किसानों की पारदर्शी रेटिंग और अनुभव टैग के साथ स्थानीय विक्रेता खोजें।',
quick_t:'त्वरित अनुमान',lbl_crop:'फसल',lbl_grade:'ग्रेड',lbl_qty:'मात्रा (क्विंटल)',lbl_place:'गाँव / पिकअप स्थान',btn_go:'आगे बढ़ें',
grade_a:'ग्रेड A (उत्तम)',grade_b:'ग्रेड B (सामान्य)',grade_c:'ग्रेड C (मिश्रित)',
grade_a_short:'ग्रेड A (+8%)',grade_b_short:'ग्रेड B (बेस)',grade_c_short:'ग्रेड C (−10%)',
crops_k:'उपलब्ध फसलें (12)',crops_t:'मंडी कमाई देखने के लिए फसल चुनें',crops_sub:'अनुमान अपडेट करने के लिए किसी भी फसल पर टैप करें',
hiw_k:'यह कैसे काम करता है',hiw_t:'मंडी भाव से असली हाथ आने वाली कमाई तक',hiw_p:'ऊँचा मंडी भाव हमेशा ज़्यादा मुनाफा नहीं होता। भावसाथी हर बिक्री निर्णय को तीन स्पष्ट चरणों में दिखाता है।',
pil_1_t:'01 · तुलना करें',pil_1_p:'फसल, ग्रेड, दूरी, स्रोत समय और आवक के अनुसार आस-पास की मंडियों की तुलना करें।',
pil_2_t:'02 · हिसाब लगाएं',pil_2_p:'बिक्री भाव, किराया, हमाली, कमीशन और गुणवत्ता कटौती बदलकर शुद्ध कमाई देखें।',
pil_3_t:'03 · एक साथ बेचें',pil_3_p:'किराया बांटने और बड़े खरीदारों से सीधे जुड़ने के लिए गाँव के पूल्ड लॉट में शामिल हों।',
st_1:'फसल, ग्रेड, मात्रा और पिकअप गाँव चुनें।',st_2:'स्रोत, समय और आवक के साथ मंडी भाव देखें।',st_3:'किराया, हमाली, कमीशन और गुणवत्ता कटौती दर्ज करें।',st_4:'प्रति क्विंटल और कुल शुद्ध कमाई की तुलना करें।',st_5:'किराया बचाने के लिए सामूहिक लॉट में शामिल हों।',st_6:'रेट किए गए खरीदारों से जुड़ें और बिक्री पर्ची दर्ज करें।',
trust_k:'भरोसा और पारदर्शिता',trust_t:'सच्चे फ़ार्म-गेट निर्णयों के लिए निर्मित',
tr_1_t:'डेटा स्पष्टता',tr_1_p:'लाइव AGMARKNET / e-NAM जुड़ने तक दिखाए गए भाव केवल उदाहरण डेमो अनुमान के रूप में चिह्नित हैं।',
tr_2_t:'संपादन योग्य खर्च',tr_2_p:'किराया, कमीशन, लदाई और कटौती हर खर्च को आप अपने स्थानीय भाव के अनुसार बदल सकते हैं।',
tr_3_t:'किसान रेटेड खरीदार',tr_3_p:'समुदाय की समीक्षाएं सही तौल, समय पर भुगतान और ईमानदार भाव ट्रैक करती हैं—आधार या OTP कभी नहीं मांगा जाता।',
tr_note:'सरकारी कृषि मूल्य प्रणालियों (AGMARKNET व e-NAM) का पूरक। टोल-फ्री किसान कॉल सेंटर: 1800-180-1551।',
mandi_k:'मंडी तुलना और शुद्ध कमाई कैलकुलेटर',mandi_t:'आपके लिए सबसे अच्छी मंडी',btn_pool_lot:'इस लॉट को पूल करें',btn_ask_ai:'साथी AI से पूछें',
lbl_sort:'क्रमबद्ध करें',sort_net:'सबसे ज़्यादा शुद्ध कमाई',sort_d:'सबसे नज़दीकी',sort_p:'सबसे ऊँचा भाव',
calc_k:'शुद्ध कमाई कैलकुलेटर इनपुट',lbl_cprice:'कस्टम बिक्री भाव (₹/क्विंटल, वैकल्पिक)',ph_cprice:'मंडी भाव के लिए खाली छोड़ें',lbl_tr:'परिवहन खर्च (₹/किमी/क्विंटल)',lbl_hd:'हमाली / लदाई (₹/क्विंटल)',lbl_cm:'कमीशन (%)',lbl_ql:'गुणवत्ता / वज़न कटौती (%)',lbl_ot:'अनुमानित नुकसान / अन्य (₹ कुल)',btn_reset_fee:'डिफ़ॉल्ट रीसेट करें',
pool_k:'सामूहिक बिक्री और बिक्री मिलान',pool_t:'सामूहिक बिक्री और पूल्ड लॉट',pool_sub:'परिवहन खर्च बांटने और खरीदारों से सीधे मोलभाव करने के लिए गाँव के लॉट में शामिल हों। नीचे डेमो प्रविष्टियाँ आपके ब्राउज़र में सहेजी जाती हैं।',
pool_new_t:'नया सामूहिक लॉट शुरू करें',lbl_pickup:'पिकअप स्थान (गाँव)',ph_pickup:'उदा. पौड नाका',lbl_ptarget:'लक्ष्य लॉट (क्विंटल)',lbl_pqty:'आपका योगदान (क्विंटल)',lbl_pmandi:'लक्ष्य मंडी',btn_create_pool:'पूल्ड लॉट बनाएं',
sale_t:'बिक्री पर्ची और भुगतान लॉग',sale_sub:'शुद्ध कमाई का मिलान करने के लिए अनुमानित सकल मूल्य और वास्तविक कांटा कटौती दर्ज करें।',lbl_sbuyer:'मंडी / खरीदार का नाम',lbl_sqty:'मात्रा (क्विंटल)',lbl_sgross:'अनुमानित सकल (₹)',lbl_sded:'वास्तविक कटौती (₹)',lbl_sstat:'भुगतान स्थिति',st_pend:'बकाया',st_part:'आंशिक',st_paid:'भुगतान पूरा',btn_log_sale:'बिक्री दर्ज करें',
vend_k:'खरीदार जुड़ाव और सामुदायिक रेटिंग',vend_t:'खरीदार और स्थानीय व्यापारी',vend_sub:'किसानों द्वारा जोड़े गए खरीदार और बीज विक्रेता। हर सौदे के बाद तौल, भुगतान समय और ईमानदारी को रेट करें।',btn_add_v:'+ व्यापारी जोड़ें',btn_ai_v:'सारांश और WhatsApp संदेश',
lbl_fwant:'मैं चाहता हूँ',opt_all:'सभी देखें',opt_buyers:'फसल बेचना (खरीदार खोजें)',opt_sellers:'फसल / बीज खरीदना (विक्रेता खोजें)',opt_any_crop:'कोई भी फसल',lbl_fsearch:'नाम, गाँव, फोन खोजें',ph_fsearch:'उदा. शिंदे, मुलशी, पुणे',lbl_minr:'न्यूनतम रेटिंग',opt_all_r:'सभी रेटिंग',opt_4r:'4★ और ऊपर',opt_3r:'3★ और ऊपर',sort_bestr:'सर्वश्रेष्ठ रेटेड',sort_mostn:'सबसे ज़्यादा समीक्षाएं',sort_new:'नवीनतम',
add_v_t:'खरीदार या विक्रेता जोड़ें',add_v_sub:'अन्य किसानों के संपर्क और रेटिंग के लिए स्थानीय व्यापारी या बीज विक्रेता जोड़ें।',lbl_vname:'व्यापारी का नाम',lbl_phone:'मोबाइल नंबर',lbl_vtype:'यह व्यापारी',vt_buyer:'किसानों से फसल खरीदता है',vt_seller:'फसल या बीज बेचता है',lbl_vcrops:'फसलें (कॉमा से अलग)',lbl_village:'गाँव',lbl_dist:'ज़िला',btn_save_v:'व्यापारी सहेजें',lbl_ratenow:'सहेजते ही रेटिंग दें',
trends_k:'अनुमानित ऐतिहासिक दृश्य',trends_t:'भाव के रुझान',trends_sub:'मंडियों में 7 दिनों के उदाहरण रुझान। यह लाइव बाज़ार फ़ीड या भविष्यवाणी नहीं है।',lbl_mandi:'मंडी',trends_all_t:'मंडियों के उदाहरण भाव',
guide_k:'प्रक्रिया, बाज़ार परिदृश्य और चेकलिस्ट',guide_t:'बाज़ार परिदृश्य, चेकलिस्ट और रोडमैप',guide_sub:'मंडी जाने से पहले की जांच सूची, कृषि बाज़ार जानकारी, जोखिम नियंत्रण और स्थानीय बैकअप।',
chk_t:'मंडी से पहले बिक्री चेकलिस्ट',btn_chk_rst:'जांच रीसेट करें',mkt_k:'बाज़ार संदर्भ और इकाई अर्थशास्त्र',stat_1:'भारत का कार्यबल कृषि और संबद्ध गतिविधियों में लगा है',stat_2:'राष्ट्रीय आय का हिस्सा कृषि और संबद्ध क्षेत्रों से आता है',stat_3:'30 जून 2025 तक e-NAM पर पंजीकृत महाराष्ट्र के किसान',unit_econ:'उदाहरण अर्थशास्त्र: 10 क्विंटल × ₹2,000/क्विं. = ₹20,000 · अनुमानित खर्च ₹3,000 घटाकर शुद्ध ₹17,000 (₹1,700/क्विं.)।',
land_k:'बाज़ार परिदृश्य और अंतर',land_sub:'भाव पोर्टल "बाज़ार भाव क्या है?" बताते हैं; भावसाथी "खर्च के बाद आपके हाथ में कितना बचेगा?" दिखाता है।',th_plat:'प्लेटफ़ॉर्म / श्रेणी',th_does:'अभी क्या करता है',th_role:'भावसाथी की पूरक भूमिका',
road_k:'90-दिवसीय रोडमैप और जोखिम नियंत्रण',road_90:'अगले 90 दिन',risk_t:'प्रमुख जोखिम और नियंत्रण',
bak_t:'स्थानीय डेटा बैकअप',bak_sub:'व्यापारी, रेटिंग, पूल्ड लॉट और बिक्री रिकॉर्ड आपके डिवाइस पर सहेजे गए हैं।',btn_exp:'बैकअप डाउनलोड (.json)',btn_imp:'बैकअप रिस्टोर करें',btn_rst:'डेमो डेटा रीसेट करें',
sup_t:'किसान सहायता और सुरक्षा',sup_1:'फसल उतारने से पहले हस्ताक्षरित कांटा पर्ची ज़रूर लें।',sup_2:'कमीशन, हमाली और भुगतान समय WhatsApp पर पहले पक्का करें।',sup_3:'किसी भी खरीदार के साथ आधार OTP, UPI पिन या बैंक पासवर्ड साझा न करें।',
ai_sub:'फसल या बीज के फ़ोटो जांचें, शुद्ध मंडी कमाई की तुलना करें और अंग्रेज़ी, मराठी या हिंदी में संदेश लिखें।',btn_new_chat:'नई चैट',ai_setup:'Gemini API सेटअप',lbl_aikey:'Gemini API कुंजी',lbl_aimodel:'मॉडल',lbl_ailang:'उत्तर की भाषा',btn_save_key:'कुंजी सहेजें',btn_clear_key:'कुंजी हटाएं',
chip_1:'शीर्ष 2 मंडियों की तुलना',chip_2:'खरीदार जोखिम जांचें',chip_3:'WhatsApp संदेश लिखें',chip_4:'ग्रेडिंग और पैकिंग टिप्स',btn_rm_photo:'फ़ोटो हटाएं',lbl_aiinput:'साथी AI से पूछें',ph_aiinput:'शुद्ध कमाई, फसल गुणवत्ता या फ़ोटो के बारे में पूछें...',btn_add_photo:'फसल / बीज फ़ोटो जोड़ें',
login_k:'भावसाथी खाता',login_t:'वापसी पर स्वागत है',login_sub:'अपने मंडी अनुमान, पूल्ड लॉट और खरीदार सूची देखने के लिए लॉगिन करें।',login_note:'इंटीग्रेशन-रेडी फ़्रंटएंड प्रीव्यू: अभी कोई ऑथेंटिकेशन बैकएंड जुड़ा नहीं है। पासवर्ड localStorage में कभी सहेजे नहीं जाते।',lbl_ident:'ईमेल या मोबाइल नंबर',ph_ident:'उदा. 9822012345 या name@example.com',lbl_pass:'पासवर्ड',ph_pass:'अपना पासवर्ड दर्ज करें',lbl_rem:'मुझे याद रखें',btn_forgot:'पासवर्ड भूल गए?',login_no_acc:'भावसाथी पर नए हैं?',btn_to_signup:'नया खाता बनाएं',
signup_k:'भावसाथी से जुड़ें',signup_t:'अपना खाता बनाएं',signup_sub:'शुद्ध मंडी कमाई की तुलना और सामूहिक लॉट समन्वय के लिए किसान या खरीदार प्रोफ़ाइल बनाएं।',signup_note:'इंटीग्रेशन-रेडी फ़्रंटएंड प्रीव्यू: स्थायी खातों के लिए अपना /api/auth/register बैकएंड जोड़ें। पासवर्ड ब्राउज़र में सहेजे नहीं जाते।',lbl_fullname:'पूरा नाम',lbl_email:'ईमेल पता',ph_newpass:'कम से कम 8 अक्षर',lbl_pass2:'पासवर्ड की पुष्टि करें',ph_pass2:'पासवर्ड दोबारा दर्ज करें',lbl_role:'अपनी भूमिका चुनें',role_farmer:'किसान',role_farmer_d:'मंडी तुलना, लॉट पूल और खरीदार रेटिंग',role_buyer:'खरीदार',role_buyer_d:'पूल्ड लॉट खोजें और किसानों से जुड़ें',lbl_terms:'मैं नियम और पारदर्शिता दिशानिर्देशों से सहमत हूँ',btn_create_acc:'खाता बनाएं',signup_has_acc:'पहले से खाता है?',
ftr_desc:'किसान-केंद्रित बाज़ार जानकारी और सामूहिक बिक्री। किराया, हमाली, कमीशन और कटौती के बाद वास्तविक शुद्ध कमाई दिखाने के लिए निर्मित।',ftr_plat:'प्लेटफ़ॉर्म',ftr_acc:'खाता और टूल्स',
r_hint:'1 (खराब) से 5 (बहुत अच्छा) तक तारे चुनें',r_crop:'फसल / वस्तु',r_general:'सामान्य / अन्य',r_tags:'क्या खास रहा? (लागू विकल्प चुनें)',tag_weigh:'सही तौल',tag_pay:'समय पर भुगतान',tag_rate:'अच्छा भाव',tag_seed:'अच्छा बीज',tag_cut:'गेट पर भाव कटौती',tag_delay:'भुगतान में देरी',r_name:'आपका नाम (वैकल्पिक)',r_text:'सौदा कैसा रहा?',ph_rtext:'क्या तौल सही था? क्या भुगतान समय पर मिला?',btn_rsubmit:'रेटिंग सबमिट करें',btn_cancel:'रद्द करें',
dyn_high_net:'सर्वोच्च शुद्ध',dyn_gross:'सकल',dyn_trans:'किराया',dyn_comm:'कमीशन',dyn_hand:'हमाली',dyn_qual:'गुणवत्ता/वज़न',dyn_other:'अन्य',dyn_arr:'आवक',dyn_qtl:'क्विंटल',dyn_net_qtl:'/क्विं. शुद्ध',
dyn_buys:'फसल खरीदार',dyn_sells:'फसल/बीज विक्रेता',dyn_call:'कॉल',dyn_rate_v:'★ रेट करें',dyn_trusted:'विश्वसनीय',dyn_caution:'सावधान',dyn_no_rat:'अभी कोई रेटिंग नहीं',dyn_helpful:'मददगार',dyn_show_all:'सभी समीक्षाएं देखें',dyn_show_less:'कम समीक्षाएं देखें',dyn_join_lot:'+ लॉट से जुड़ें (डेमो)',dyn_filled:'पूर्ण',
fab_chat:'चैट सहायता',sc_title:'भावसाथी सहायता केंद्र',sc_sub:'तुरंत मदद + लाइव संदर्भ',sc_full:'पूर्ण AI',sc_q1:'सबसे अच्छी मंडी?',sc_q2:'सामूहिक बिक्री कैसे?',sc_q3:'खरीदार को रेट कैसे करें?',sc_q4:'हेल्पलाइन व सुरक्षा',ph_sc:'सहायता या मंडी के बारे में पूछें...',sc_send:'भेजें',
hm_1:'उपलब्ध फसलें',hm_2:'महाराष्ट्र मंडियाँ',hm_3:'किसान भाषाएं',hm_4:'किसान शुल्क',
feat_k:'मुख्य प्लेटफ़ॉर्म क्षमताएं',feat_t:'गाँव से फसल निकलने से पहले हर ज़रूरी जानकारी',
ft_1_t:'शुद्ध कमाई कैलकुलेटर',ft_1_p:'परिवहन, हमाली, कमीशन, गुणवत्ता कटौती और नुकसान घटाकर प्रति क्विंटल असली कमाई दिखाता है।',
ft_2_t:'सामूहिक बिक्री पूल',ft_2_p:'टेम्पो/ट्रक किराया बांटने और बड़े खरीदारों से बेहतर भाव पाने के लिए गाँव के लॉट जोड़ें।',
ft_3_t:'किसान-रेटेड खरीदार',ft_3_p:'कॉल या मैसेज करने से पहले 1–5 स्टार रेटिंग, सही तौल, भुगतान समय और कटौती अलर्ट देखें।',
ft_4_t:'साथी AI और फ़ोटो जांच',ft_4_p:'फसल या बीज का फ़ोटो अपलोड कर ग्रेडिंग सलाह लें और अंग्रेज़ी, मराठी या हिंदी में संदेश लिखें।',
faq_1_q:'क्या मंडी भाव अभी लाइव हैं या डेमो अनुमान हैं?',faq_1_a:'मौजूदा दरें महाराष्ट्र की मंडियों के लिए स्पष्ट रूप से चिह्नित डेमो अनुमान हैं। लाइव भाव के लिए AGMARKNET / data.gov.in फ़ीड जोड़ें।',
faq_2_q:'भावसाथी शुद्ध कमाई की गणना कैसे करता है?',faq_2_a:'शुद्ध कमाई = (मात्रा × बिक्री भाव) − किराया − हमाली − कमीशन (%) − गुणवत्ता/वज़न कटौती (%) − अन्य खर्च। हर मान बदला जा सकता है।',
faq_3_q:'क्या भावसाथी किसानों से शुल्क लेता है?',faq_3_a:'नहीं, किसानों से कोई शुल्क नहीं लिया जाता और कभी आधार, OTP या UPI पिन नहीं मांगा जाता।',
cta_k:'आज ही तुलना शुरू करें',cta_ban_t:'माल लोड करने से पहले अपनी असली कमाई देखें।',cta_ban_p:'12 फसलों के लिए 6 मंडियों की तुलना करें, पूल्ड लॉट से जुड़ें या चैट सहायता खोलें।',pv_title:'शुद्ध कमाई लाइव झलक',
sb_k:'Supabase डेटाबेस और ऑथ',sb_t:'अपना Supabase प्रोजेक्ट जोड़ें',sb_sub:'व्यापारी, किसान रेटिंग, पूल्ड लॉट, बिक्री लॉग और असली उपयोगकर्ता खाते सिंक करने के लिए Supabase जोड़ें। पहले SQL Editor में supabase_schema.sql चलाएं।',sb_url:'Supabase Project URL',sb_key:'Supabase Anon / Publishable Key',sb_save:'सहेजें और जोड़ें',sb_sync:'अभी डेटा सिंक करें',sb_clear:'डिस्कनेक्ट करें',sb_note:'यहाँ केवल अपनी public anon/publishable key डालें (supabase_schema.sql में RLS द्वारा सुरक्षित)। service_role key कभी ब्राउज़र में न डालें।'
}
};

var uiLang=load('uiLang','en');
function tr(k){var d=I18N[uiLang]||I18N.en;return d[k]||I18N.en[k]||k}
function cropName(k){var c=CROP_DATA[k];return c?(c[uiLang]||c.en):k}
function populateCropSelects(){
Object.keys(CROP_DATA).forEach(function(k){CROPS[k]=cropName(k)});
$$('.crop').forEach(function(s){
var prev=s.value;
var keepFirst=(s.id==='fCrop'||s.id==='rCrop')?s.options[0]:null;
s.innerHTML='';
if(keepFirst)s.add(keepFirst);
Object.keys(CROP_DATA).forEach(function(k){s.add(new Option(cropName(k),k))});
if(prev&&CROP_DATA[prev])s.value=prev;
});
}
function applyLang(l){
var d=I18N[l]||I18N.en;uiLang=l;save('uiLang',l);document.documentElement.lang=l;
$$('[data-i]').forEach(function(el){var k=el.getAttribute('data-i');if(d[k])el.textContent=d[k]});
$$('[data-ip]').forEach(function(el){var k=el.getAttribute('data-ip');if(d[k])el.setAttribute('placeholder',d[k])});
populateCropSelects();
renderCropShowcase();
var h=(location.hash||'').slice(1)||'home';
if(h==='home'||h==='howItWorks')renderHomeSnap();
if(h==='mandi')renderMandi();
if(h==='pool'){renderPools();renderSales()}
if(h==='vendors')renderVendors();
if(h==='trends')renderTrend();
if(h==='guide')renderChecklist();
if(h==='saathi')renderSaathi();
renderSideChat();
}
$('#uiLang').value=uiLang;
$('#uiLang').onchange=function(){
applyLang(this.value);
if(this.value==='mr'){$('#aiLang').value='Marathi (मराठी)';save('geminiLang','Marathi (मराठी)')}
else if(this.value==='hi'){$('#aiLang').value='Hindi (हिन्दी)';save('geminiLang','Hindi (हिन्दी)')}
else{$('#aiLang').value='English';save('geminiLang','English')}
};

// Mandi selects
var mandiOpts=MANDIS.map(function(m){return '<option>'+m.n+'</option>'}).join('');
$('#tMandi').innerHTML=mandiOpts;$('#pTargetMandi').innerHTML=mandiOpts;

function cropVisual(k){
var c=CROP_DATA[k];if(!c)return '';
return '<img src="'+esc(c.img)+'" alt="'+esc(cropName(k))+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.style.display=\'grid\'"><span class="crop-fb">'+c.svg+'</span>';
}

function syncCropIcons(){
var mc=$('#mCrop').value||'onion',tc=$('#tCrop').value||'onion';
if($('#mCropIcon'))$('#mCropIcon').innerHTML=cropVisual(mc);
if($('#tCropIcon'))$('#tCropIcon').innerHTML=cropVisual(tc);
}

function renderCropShowcase(){
var el=$('#cropShowcase');if(!el)return;
var sel=$('#qCrop').value||curCrop||'onion';
el.innerHTML=Object.keys(CROP_DATA).map(function(k){
var on=k===sel;
return '<button type="button" class="crop-card'+(on?' on':'')+'" data-cropcard="'+k+'"><div class="crop-thumb">'+cropVisual(k)+'</div><b style="font-size:14px;color:var(--ink)">'+esc(cropName(k))+'</b><span class="mut" style="font-size:12px">'+inr(MANDIS[0].m[k])+'/'+tr('dyn_qtl')+'</span></button>';
}).join('');
$$('[data-cropcard]').forEach(function(b){b.onclick=function(){
var k=b.dataset.cropcard;curCrop=k;
['#qCrop','#mCrop','#pCrop','#tCrop'].forEach(function(id){if($(id))$(id).value=k});
renderCropShowcase();renderHomeSnap();syncCropIcons();
toast(cropName(k));
}});
}

// Hash router
function route(){
var h=location.hash.slice(1);
if(h==='howItWorks'){h='home';setTimeout(function(){var el=$('#howItWorks');if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth'})},60)}
if(!$('#'+h)||!$('section#'+h))h='home';
$$('section').forEach(function(s){s.className=s.id===h?'on':''});
$$('#nav a').forEach(function(a){a.className=a.getAttribute('href')==='#'+h?'on':''});
if($('#nav').classList&&$('#nav').classList.contains('open')){$('#nav').classList.remove('open');if(menuBtn)menuBtn.setAttribute('aria-expanded','false')}
if(h==='home'){renderCropShowcase();renderHomeSnap()}
if(h==='mandi')renderMandi();
if(h==='pool'){renderPools();renderSales()}
if(h==='vendors')renderVendors();
if(h==='trends')renderTrend();
if(h==='guide')renderChecklist();
if(h==='saathi')renderSaathi();
window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

// Home
var intent=load('intent','sell');
function setIntent(i){intent=i;save('intent',i);$('#optSell').className='opt'+(i==='sell'?' on':'');$('#optBuy').className='opt'+(i==='buy'?' on':'')}
$('#optSell').onclick=function(){setIntent('sell');$('#quick').scrollIntoView({behavior:'smooth'})};
$('#optBuy').onclick=function(){setIntent('buy');$('#quick').scrollIntoView({behavior:'smooth'})};
$('#quick').onsubmit=function(e){e.preventDefault();var c=$('#qCrop').value,g=$('#qGrade').value,q=+$('#qQty').value,p=$('#qPlace').value.trim();curCrop=c;$('#mCrop').value=c;$('#mGrade').value=g;$('#mQty').value=q;$('#pCrop').value=c;$('#pGrade').value=g;$('#fCrop').value=c;$('#fPlace').value=p;$('#fWhat').value=intent==='sell'?'buyer':'seller';save('place',p);location.hash=intent==='sell'?'mandi':'vendors';route()};
$('#qPlace').value=load('place','Mulshi');setIntent(intent);
['#qCrop','#qGrade','#qQty'].forEach(function(s){$(s).addEventListener('input',function(){if(this.id==='qCrop'){curCrop=this.value;renderCropShowcase()}renderHomeSnap()})});

// Mandi comparison + Net-earnings calculator
var fees=load('fees',{customPrice:'',rate:1.5,comm:2,load:15,qual:2,other:0});
$('#mCustomPrice').value=fees.customPrice||'';$('#mRate').value=fees.rate;$('#mComm').value=fees.comm;$('#mLoad').value=fees.load;$('#mQual').value=fees.qual!=null?fees.qual:2;$('#mOther').value=fees.other||0;
function calc(m,c,q,gr){
var cp=+$('#mCustomPrice').value||0,r=Math.max(0,+$('#mRate').value||0),cmR=Math.max(0,+$('#mComm').value||0)/100,ld=Math.max(0,+$('#mLoad').value||0),qlR=Math.max(0,+$('#mQual').value||0)/100,oth=Math.max(0,+$('#mOther').value||0);
var mult=GRADE_MULT[gr||$('#mGrade').value||'B']||1,p=cp>0?Math.round(cp):Math.round(m.m[c]*mult),g=p*q,t=m.d*q*r,cm=g*cmR,h=ld*q,qd=g*qlR,net=g-t-cm-h-qd-oth;
return{n:m.n,d:m.d,src:cp>0?'Custom quote':m.src,dt:cp>0?'User input':m.dt,arr:m.arr,p:p,g:g,t:t,cm:cm,h:h,qd:qd,oth:oth,net:net,npq:net/q};
}
function renderMandi(){var c=$('#mCrop').value||'onion',gr=$('#mGrade').value||'B',q=Math.max(1,+$('#mQty').value||1),s=$('#mSort').value;
syncCropIcons();
save('fees',{customPrice:$('#mCustomPrice').value,rate:+$('#mRate').value||0,comm:+$('#mComm').value||0,load:+$('#mLoad').value||0,qual:+$('#mQual').value||0,other:+$('#mOther').value||0});
$('#mFormula').textContent=tr('dyn_gross')+' − '+tr('dyn_trans')+' (₹'+($('#mRate').value||0)+'/km/'+tr('dyn_qtl')+') − '+tr('dyn_hand')+' (₹'+($('#mLoad').value||0)+'/'+tr('dyn_qtl')+') − '+tr('dyn_comm')+' ('+($('#mComm').value||0)+'%) − '+tr('dyn_qual')+' ('+($('#mQual').value||0)+'%) − '+tr('dyn_other')+' ('+inr(+$('#mOther').value||0)+').';
var r=MANDIS.map(function(m){return calc(m,c,q,gr)});var best=r.slice().sort(function(a,b){return b.net-a.net})[0];r.sort(function(a,b){return s==='d'?a.d-b.d:s==='p'?b.p-a.p:b.net-a.net});var mx=Math.max.apply(null,r.map(function(x){return x.net}));
$('#mIntro').textContent=q+' '+tr('dyn_qtl')+' · '+cropName(c)+' ('+gr+')';
$('#mList').innerHTML=r.map(function(x){var b=x===best||x.n===best.n;return '<div class="panel mandi'+(b?' best':'')+'"><div><h3>'+esc(x.n)+(b?'<span class="tag">'+esc(tr('dyn_high_net'))+'</span>':'')+'</h3><span class="mut">'+x.d+' km · '+inr(x.p)+'/'+tr('dyn_qtl')+' · '+esc(x.src)+' · '+tr('dyn_arr')+' '+x.arr+' '+tr('dyn_qtl')+'</span></div><div class="net">'+inr(x.net)+'<div class="mut" style="font-size:13px;font-weight:500">'+inr(x.npq)+tr('dyn_net_qtl')+'</div></div><div class="bar"><i style="width:'+Math.max(4,x.net/Math.max(1,mx)*100)+'%"></i></div><div class="costs"><span>'+tr('dyn_gross')+' '+inr(x.g)+'</span><span>'+tr('dyn_trans')+' −'+inr(x.t)+'</span><span>'+tr('dyn_comm')+' −'+inr(x.cm)+'</span><span>'+tr('dyn_hand')+' −'+inr(x.h)+'</span><span>'+tr('dyn_qual')+' −'+inr(x.qd)+'</span>'+(x.oth?'<span>'+tr('dyn_other')+' −'+inr(x.oth)+'</span>':'')+'</div></div>'}).join('');
var diff=best.net-calc(MANDIS.slice().sort(function(a,b){return a.d-b.d})[0],c,q,gr).net;$('#mList').insertAdjacentHTML('beforeend',diff>0?'<div class="panel soft"><b>'+esc(best.n)+'</b> → +<b>'+inr(diff)+'</b> vs nearest mandi. <a href="#pool" style="color:var(--ink);font-weight:700">'+esc(tr('cta_pool'))+' →</a></div>':'')}
['#mCrop','#mGrade','#mQty','#mSort','#mCustomPrice','#mRate','#mComm','#mLoad','#mQual','#mOther'].forEach(function(s){$(s).oninput=renderMandi});
$('#mResetFee').onclick=function(){$('#mCustomPrice').value='';$('#mRate').value=1.5;$('#mComm').value=2;$('#mLoad').value=15;$('#mQual').value=2;$('#mOther').value=0;renderMandi();toast(tr('btn_reset_fee'))};

// Pooled lots & sale tracker
var DEMO_POOLS=[
{id:101,crop:'onion',grade:'A',pickup:'Paud Naka, Mulshi',mandi:'Mumbai APMC (Vashi)',target:80,qty:52,farmers:4,when:'Demo schedule · 5:30 AM',savePerQtl:55,buyer:'Demo pooled target · connect backend for live buyer bids'},
{id:102,crop:'tomato',grade:'B',pickup:'Talegaon Chowk',mandi:'Pune Market Yard',target:50,qty:34,farmers:3,when:'Demo schedule · 6:00 AM',savePerQtl:28,buyer:'Local cluster lot (demo)'},
{id:103,crop:'soybean',grade:'B',pickup:'Mulshi FPO Centre',mandi:'Chakan Market',target:100,qty:65,farmers:5,when:'Demo schedule · 7:00 AM',savePerQtl:35,buyer:'Open cluster lot (demo)'}
];
var DEMO_SALES=[
{id:201,crop:'onion',buyer:'Pune Market Yard (Sample entry)',qty:20,gross:52000,ded:3400,status:'paid',dt:'2026-11-24'}
];
var pools=load('pools',null),sales=load('sales',null);
if(!pools){pools=JSON.parse(JSON.stringify(DEMO_POOLS));save('pools',pools)}
if(!sales){sales=JSON.parse(JSON.stringify(DEMO_SALES));save('sales',sales)}

function renderPools(){
$('#poolList').innerHTML=pools.length?pools.map(function(p){
var pct=Math.min(100,Math.round(p.qty/Math.max(1,p.target)*100));
var vis=cropVisual(p.crop);
return '<div class="panel"><div class="vend"><div style="display:flex;gap:12px;align-items:flex-start"><div class="crop-mini">'+vis+'</div><div><h3>'+esc(cropName(p.crop))+' · '+p.grade+' <span class="pill">'+esc(p.mandi)+'</span></h3><div class="mut"><b>'+esc(p.pickup)+'</b> · '+esc(p.when)+' · '+p.farmers+'</div><div class="mut">'+esc(p.buyer)+' · ~'+inr(p.savePerQtl)+'/'+tr('dyn_qtl')+'</div></div></div><div style="text-align:right"><b>'+p.qty+' / '+p.target+' '+tr('dyn_qtl')+'</b><div class="mut">'+pct+'% '+tr('dyn_filled')+'</div></div></div><div class="pool-bar"><i style="width:'+pct+'%"></i></div><div class="acts" style="align-items:center"><input type="number" min="1" max="500" value="10" data-joinq="'+p.id+'" style="width:95px" aria-label="Quintals to add"><button type="button" class="btn sm" data-join="'+p.id+'">'+esc(tr('dyn_join_lot'))+'</button></div></div>';
}).join(''):'<div class="panel mut">No pooled lots yet.</div>';
$$('[data-join]').forEach(function(b){b.onclick=async function(){
var id=+b.dataset.join,inp=$('[data-joinq="'+id+'"]'),add=Math.max(1,+(inp&&inp.value)||1);
var p=pools.filter(function(x){return x.id===id})[0];if(!p)return;
if(sbEnabled()){
try{
var row=await sbRest('rpc/join_pooled_lot',{method:'POST',body:{lot_id:id,add_qtl:add}});
if(row&&row.qty_qtl!=null){p.qty=row.qty_qtl;p.farmers=row.farmers_count}else{p.qty+=add;p.farmers+=1}
}catch(err){toast(err.message||'Could not join lot in Supabase');return}
}else{p.qty+=add;p.farmers+=1}
save('pools',pools);renderPools();toast('+'+add+' '+tr('dyn_qtl'));
}});
}
$('#poolForm').onsubmit=async function(e){e.preventDefault();
var qty=Math.max(1,+$('#pQty').value||1),tgt=Math.max(qty,+$('#pTarget').value||50);
var item={crop:$('#pCrop').value,grade:$('#pGrade').value,pickup:$('#pPickup').value.trim(),mandi:$('#pTargetMandi').value,target:tgt,qty:qty,farmers:1,when:sbEnabled()?'Scheduled this week':'Local draft lot',savePerQtl:35,buyer:sbEnabled()?'Open for buyer quotes':'Awaiting backend buyer sync'};
if(sbEnabled()){
try{
var res=await sbRest('pooled_lots',{method:'POST',headers:{'Prefer':'return=representation'},body:{crop:item.crop,grade:item.grade,pickup:item.pickup,mandi:item.mandi,target_qtl:item.target,qty_qtl:item.qty,farmers_count:1,schedule_text:item.when,save_per_qtl:item.savePerQtl,buyer_note:item.buyer}});
if(Array.isArray(res)&&res[0])item.id=res[0].id;else item.id=Date.now();
}catch(err){toast(err.message||'Sign in or check Supabase RLS to create lot');return}
}else{item.id=Date.now()}
pools.unshift(item);
save('pools',pools);e.target.reset();renderPools();toast(tr('btn_create_pool'));
};

function renderSales(){
$('#saleList').innerHTML=sales.length?sales.map(function(s){
var net=s.gross-s.ded,npq=net/Math.max(1,s.qty);
return '<div class="rev" style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><div><b>'+esc(cropName(s.crop))+'</b> ('+s.qty+' '+tr('dyn_qtl')+') · '+esc(s.buyer)+' <span class="mut">· '+esc(s.dt)+'</span><div class="mut">'+tr('dyn_gross')+' '+inr(s.gross)+' − '+inr(s.ded)+' = <b style="color:var(--ink)">'+inr(net)+'</b> ('+inr(npq)+'/'+tr('dyn_qtl')+')</div></div><div><span class="status-pill '+esc(s.status)+'">'+esc(s.status.toUpperCase())+'</span> <button type="button" class="hbtn" data-st="'+s.id+'">↻</button></div></div>';
}).join(''):'<div class="mut">No sale records logged yet.</div>';
$$('[data-st]').forEach(function(b){b.onclick=async function(){
var s=sales.filter(function(x){return x.id===+b.dataset.st})[0];if(!s)return;
var ord=['pending','partial','paid'],nextSt=ord[(ord.indexOf(s.status)+1)%ord.length];
if(sbEnabled()&&readSession()&&readSession().access_token){
try{await sbRest('sales_log?id=eq.'+s.id,{method:'PATCH',body:{status:nextSt}})}
catch(err){toast(err.message||'Could not update sale status');return}
}
s.status=nextSt;save('sales',sales);renderSales();toast(s.status.toUpperCase());
}});
}
$('#saleForm').onsubmit=async function(e){e.preventDefault();
var item={id:Date.now(),crop:$('#sCrop').value,buyer:$('#sBuyer').value.trim(),qty:Math.max(1,+$('#sQty').value||1),gross:+$('#sGross').value||0,ded:+$('#sDed').value||0,status:$('#sStatus').value,dt:new Date().toISOString().slice(0,10)};
if(sbEnabled()&&readSession()&&readSession().access_token){
try{
var res=await sbRest('sales_log',{method:'POST',headers:{'Prefer':'return=representation'},body:{crop:item.crop,buyer:item.buyer,qty_qtl:item.qty,gross_inr:item.gross,deductions_inr:item.ded,status:item.status,sale_date:item.dt}});
if(Array.isArray(res)&&res[0])item.id=res[0].id;
}catch(err){toast(err.message||'Could not save sale to Supabase');return}
}
sales.unshift(item);save('sales',sales);e.target.reset();renderSales();toast(tr('btn_log_sale'));
};

// Trends
function renderTrend(){var c=$('#tCrop').value||'onion',m=MANDIS.filter(function(x){return x.n===$('#tMandi').value})[0]||MANDIS[0],b=m.m[c],seed=c.length*7+m.d,pr=[];
syncCropIcons();
for(var i=0;i<7;i++)pr.push(Math.round(b*(1+Math.sin(seed+i*1.3)*.04+(i-3)*.004)));var mn=Math.min.apply(null,pr),mx=Math.max.apply(null,pr),av=pr.reduce(function(a,x){return a+x},0)/7,days=['6d','5d','4d','3d','2d','1d','0d'];
$('#tSum').innerHTML=[['Today (sim.)',pr[6]],['7d avg',av],['7d high',mx],['7d low',mn],['7d Δ',pr[6]-pr[0]]].map(function(x){return '<div><span class="mut">'+x[0]+'</span><br><b style="font-size:20px;color:var(--ink)">'+(x[0].indexOf('Δ')>-1&&x[1]>0?'+':'')+inr(x[1])+'</b></div>'}).join('');
$('#tChart').innerHTML=pr.map(function(p,i){return '<div>'+p+'<i style="height:'+(25+(p-mn)/Math.max(1,mx-mn)*60)+'%"></i><span class="mut">'+days[i]+'</span></div>'}).join('');
var all=MANDIS.slice().sort(function(a,b2){return b2.m[c]-a.m[c]});
$('#tAll').innerHTML=all.map(function(x){return '<div class="tcell"><b>'+esc(x.n)+'</b><div class="mut">'+x.d+' km · '+tr('dyn_arr')+' '+x.arr+' '+tr('dyn_qtl')+'</div><div class="mut">'+esc(x.src)+'</div><b style="color:var(--ink)">'+inr(x.m[c])+'/'+tr('dyn_qtl')+'</b></div>'}).join('')}
$('#tCrop').oninput=$('#tMandi').oninput=renderTrend;

// Vendors + rating system
var DEMO_VENDORS=[
{id:1,name:'Shinde Agro Traders',phone:'9822012345',type:'buyer',crops:'Onion, Tomato, Potato',village:'Paud',dist:'Pune',t:1,rt:[{s:5,crop:'onion',tags:['Fair weighing','Paid on time'],c:'Weighed fairly and paid the same day.',by:'Ramesh',d:'2026-11-18',h:4},{s:4,crop:'tomato',tags:['Good rate'],c:'Good rate, small delay once.',by:'Sunita',d:'2026-11-10',h:2}]},
{id:2,name:'Jadhav Soybean Centre',phone:'9890098765',type:'buyer',crops:'Soybean, Wheat, Tur, Chana',village:'Mulshi',dist:'Pune',t:2,rt:[{s:4,crop:'soybean',tags:['Fair weighing','Paid on time'],c:'Honest moisture check.',by:'Anil',d:'2026-11-14',h:3}]},
{id:3,name:'Green Valley Seeds',phone:'9765543210',type:'seller',crops:'Tomato, Onion, Bajra, Cotton',village:'Talegaon',dist:'Pune',t:3,rt:[{s:5,crop:'tomato',tags:['Quality seed'],c:'Seed germinated well.',by:'Vikas',d:'2026-11-15',h:5},{s:5,crop:'onion',tags:['Good rate','Quality seed'],c:'Fair price, genuine packs.',by:'',d:'2026-11-04',h:2},{s:3,crop:'onion',tags:['Good rate'],c:'Stock was short in June.',by:'Meena',d:'2026-10-20',h:1}]},
{id:4,name:'Patil Fruit Company',phone:'9420011223',type:'buyer',crops:'Grapes, Pomegranate',village:'Chakan',dist:'Pune',t:4,rt:[{s:2,crop:'grapes',tags:['Gate price cut'],c:'Cut rate at the gate after loading.',by:'Dinesh',d:'2026-11-12',h:6}]}
];
var vendors=load('vendors',null);
if(!vendors){vendors=JSON.parse(JSON.stringify(DEMO_VENDORS));save('vendors',vendors)}
var helpfulVotes=load('helpfulVotes',{}),expandedVendors={};
var avg=function(v){return v.rt.length?v.rt.reduce(function(a,r){return a+r.s},0)/v.rt.length:0};
var starStr=function(n){var f=Math.round(n);return '<span class="stars" aria-hidden="true">'+'★'.repeat(f)+'<span class="e">'+'★'.repeat(5-f)+'</span></span>'};
var NEG_TAGS={'Gate price cut':1,'Payment delayed':1};

function renderHomeSnap(){
var c=$('#qCrop').value||'onion',gr=$('#qGrade').value||'B',q=Math.max(1,+$('#qQty').value||20);
var bestM=MANDIS.map(function(m){return calc(m,c,q,gr)}).sort(function(a,b){return b.net-a.net})[0];
var topV=vendors.slice().sort(function(a,b){return avg(b)-avg(a)||b.rt.length-a.rt.length})[0];
var totRev=vendors.reduce(function(n,v){return n+v.rt.length},0);
var vis=cropVisual(c);
if($('#heroPreview')){
$('#heroPreview').innerHTML='<div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><div class="crop-mini">'+vis+'</div><div><div class="sub-kicker" style="margin-bottom:2px">'+esc(tr('pv_title'))+'</div><b>'+esc(cropName(c))+' · '+q+' '+tr('dyn_qtl')+' ('+esc(gr)+')</b></div></div>'+
'<div class="pv-row"><span>'+esc(bestM.n)+' ('+bestM.d+' km)</span><b>'+inr(bestM.p)+'/'+tr('dyn_qtl')+'</b></div>'+
'<div class="pv-row"><span>'+tr('dyn_gross')+'</span><span>'+inr(bestM.g)+'</span></div>'+
'<div class="pv-row"><span>'+tr('dyn_trans')+' + '+tr('dyn_hand')+'</span><span>−'+inr(bestM.t+bestM.h)+'</span></div>'+
'<div class="pv-row"><span>'+tr('dyn_comm')+' + '+tr('dyn_qual')+'</span><span>−'+inr(bestM.cm+bestM.qd)+'</span></div>'+
'<div class="pv-row tot"><span>'+esc(tr('dyn_high_net'))+'</span><span>'+inr(bestM.net)+' ('+inr(bestM.npq)+tr('dyn_net_qtl')+')</span></div>';
}
$('#homeSnap').innerHTML='<div class="panel"><div style="display:flex;gap:12px;align-items:center"><div class="crop-mini">'+vis+'</div><div><div class="sub-kicker">'+q+' '+tr('dyn_qtl')+' · '+esc(cropName(c))+' ('+esc(gr)+')</div><h3 style="margin:2px 0 6px">'+esc(bestM.n)+' · '+inr(bestM.net)+' ('+inr(bestM.npq)+tr('dyn_net_qtl')+')</h3><a href="#mandi" class="link-btn">'+esc(tr('cta_mandi'))+' →</a></div></div></div>'+
'<div class="panel"><div class="sub-kicker">'+esc(tr('vend_t'))+' ('+totRev+') · '+pools.length+'</div><h3 style="margin:4px 0 8px">'+(topV?esc(topV.name)+' · '+avg(topV).toFixed(1)+'★':'—')+'</h3><a href="#vendors" class="link-btn">'+esc(tr('nav_vendors'))+' →</a></div>';
}

function renderVendors(){var w=$('#fWhat').value,c=$('#fCrop').value,p=$('#fPlace').value.trim().toLowerCase(),minR=+($('#fMinR').value||0),s=$('#fSort').value;
var l=vendors.filter(function(v){
var hay=(v.name+' '+v.village+' '+v.dist+' '+v.crops+' '+v.phone).toLowerCase();
var enName=CROP_DATA[c]?CROP_DATA[c].en.split(' ')[0].toLowerCase():'';
return(!w||v.type===w)&&(!c||hay.indexOf(enName)>-1||hay.indexOf(c)>-1)&&(!p||hay.indexOf(p)>-1)&&(!minR||avg(v)>=minR);
});
l.sort(function(a,b){return s==='n'?b.rt.length-a.rt.length:s==='new'?b.t-a.t:avg(b)-avg(a)||b.rt.length-a.rt.length});
var totRev=vendors.reduce(function(n,v){return n+v.rt.length},0);
$('#vStats').textContent=l.length+' / '+vendors.length+' · '+totRev+' ratings';
$('#vList').innerHTML=l.length?l.map(function(v){
var a=avg(v),allRev=v.rt.slice().map(function(r,idx){return{r:r,idx:idx}}).reverse();
var showAll=!!expandedVendors[v.id],shown=showAll?allRev:allRev.slice(0,2);
var badge=v.rt.length>=2&&a>=4?'<span class="badge good">'+esc(tr('dyn_trusted'))+'</span>':(v.rt.length&&a<3?'<span class="badge warn">'+esc(tr('dyn_caution'))+'</span>':'');
var counts=[5,4,3,2,1].map(function(st){var cnt=v.rt.filter(function(x){return x.s===st}).length;return '<div class="rbar"><b>'+cnt+'</b>'+st+'★</div>'}).join('');
var waMsg=encodeURIComponent('Namaste '+v.name+', BhavSaathi: '+(v.type==='buyer'?'sell ':'buy ')+cropName(activeCrop())+' ('+activeQty()+' qtl).');
return '<div class="panel"><div class="vend"><div><h3>'+esc(v.name)+badge+'</h3><span class="pill">'+(v.type==='buyer'?esc(tr('dyn_buys')):esc(tr('dyn_sells')))+'</span>'+v.crops.split(',').map(function(x){return x.trim()?'<span class="pill">'+esc(x.trim())+'</span>':''}).join('')+'<div class="mut" style="margin-top:4px">'+esc(v.village)+', '+esc(v.dist)+'</div></div><div style="text-align:right">'+(v.rt.length?starStr(a)+'<div class="mut"><b>'+a.toFixed(1)+'</b> ('+v.rt.length+')</div>':'<div class="mut">'+esc(tr('dyn_no_rat'))+'</div>')+'</div></div>'+(v.rt.length?'<div class="rbars">'+counts+'</div>':'')+'<div class="acts"><a class="btn sm" href="tel:+91'+esc(v.phone)+'">'+esc(tr('dyn_call'))+' '+esc(v.phone)+'</a><a class="btn sm alt" target="_blank" rel="noopener" href="https://wa.me/91'+esc(v.phone)+'?text='+waMsg+'">WhatsApp</a><button class="btn sm alt" data-rate="'+v.id+'">'+esc(tr('dyn_rate_v'))+'</button>'+(allRev.length>2?'<button type="button" class="btn sm alt" data-more="'+v.id+'">'+(showAll?esc(tr('dyn_show_less')):esc(tr('dyn_show_all'))+' ('+allRev.length+')')+'</button>':'')+'</div>'+shown.map(function(item){
var r=item.r,vk=v.id+'_'+item.idx,voted=!!helpfulVotes[vk];
var tagHtml=(r.tags&&r.tags.length)?'<div class="rev-tags">'+r.tags.map(function(tg){return '<span class="rev-tag'+(NEG_TAGS[tg]?' neg':'')+'">'+esc(tg)+'</span>'}).join('')+'</div>':'';
var cropTag=r.crop&&CROP_DATA[r.crop]?'<span class="pill">'+esc(cropName(r.crop))+'</span>':'';
return '<div class="rev">'+starStr(r.s)+' <b>'+esc(r.by||'Farmer')+'</b> '+cropTag+(r.d?'<span class="mut"> · '+esc(r.d)+'</span>':'')+'<button type="button" class="hbtn'+(voted?' on':'')+'" data-help="'+vk+'">'+esc(tr('dyn_helpful'))+' ('+(r.h||0)+')</button>'+tagHtml+(r.c?'<div class="mut" style="margin-top:4px">'+esc(r.c)+'</div>':'')+'</div>';
}).join('')+'</div>';
}).join(''):'<div class="panel mut">No vendors match these filters.</div>';
$$('[data-rate]').forEach(function(b){b.onclick=function(){openRate(+b.dataset.rate)}});
$$('[data-more]').forEach(function(b){b.onclick=function(){var id=+b.dataset.more;expandedVendors[id]=!expandedVendors[id];renderVendors()}});
$$('[data-help]').forEach(function(b){b.onclick=async function(){
var k=b.dataset.help,pts=k.split('_'),vid=+pts[0],ridx=+pts[1];
var v=vendors.filter(function(x){return x.id===vid})[0];if(!v||!v.rt[ridx])return;
var delta=helpfulVotes[k]?-1:1;
if(sbEnabled()&&v.rt[ridx].id){
try{
var cnt=await sbRest('rpc/increment_review_helpful',{method:'POST',body:{review_id:v.rt[ridx].id,delta:delta}});
v.rt[ridx].h=typeof cnt==='number'?cnt:Math.max(0,(v.rt[ridx].h||0)+delta);
}catch(err){toast(err.message||'Sign in to vote');return}
}else{
v.rt[ridx].h=Math.max(0,(v.rt[ridx].h||0)+delta);
}
if(delta<0)delete helpfulVotes[k];else helpfulVotes[k]=1;
save('vendors',vendors);save('helpfulVotes',helpfulVotes);renderVendors();
}});
}
['#fWhat','#fCrop','#fPlace','#fMinR','#fSort'].forEach(function(s){$(s).oninput=renderVendors});
$('#addForm').onsubmit=async function(e){e.preventDefault();var ph=$('#vPhone').value.replace(/\D/g,'').slice(-10);if(!/^[6-9]\d{9}$/.test(ph)){toast('Enter a valid 10-digit mobile number');return}
if(vendors.some(function(v){return v.phone===ph})){toast('This number is already listed');return}
var id=Date.now(),rateNow=$('#vRateNow').checked;
var item={id:id,name:$('#vName').value.trim(),phone:ph,type:$('#vType').value,crops:$('#vCrops').value.trim(),village:$('#vVillage').value.trim(),dist:$('#vDist').value.trim(),t:id,rt:[]};
if(sbEnabled()){
try{
var res=await sbRest('vendors',{method:'POST',headers:{'Prefer':'return=representation'},body:{name:item.name,phone:item.phone,type:item.type,crops:item.crops,village:item.village,dist:item.dist}});
if(Array.isArray(res)&&res[0])item.id=res[0].id;
}catch(err){toast(err.message||'Sign in or check Supabase RLS to add vendor');return}
}
vendors.push(item);save('vendors',vendors);e.target.reset();$('#fWhat').value='';$('#fCrop').value='';$('#fPlace').value='';$('#fMinR').value='0';renderVendors();renderHomeSnap();toast('Listing saved.');if(rateNow)openRate(item.id)};

// Rating modal
var rid=0,rv=0,rTags=[];
var STAR_HINTS=['Tap stars from 1 (Poor) to 5 (Very fair)','1★ Poor — major issue','2★ Fair — had problems','3★ Okay — average deal','4★ Good — reliable','5★ Very fair — highly trusted'];
function drawStars(){$('#rs').innerHTML=[1,2,3,4,5].map(function(i){return '<button type="button" role="radio" aria-checked="'+(rv===i)+'" aria-label="'+i+' star'+(i>1?'s':'')+'" class="'+(i<=rv?'on':'')+'" data-v="'+i+'">★</button>'}).join('');$('#rHint').textContent=rv?STAR_HINTS[rv]:tr('r_hint');$$('#rs button').forEach(function(b){b.onclick=function(){rv=+b.dataset.v;drawStars()}})}
function drawRTags(){$$('#rTags .chip').forEach(function(b){var tg=b.dataset.tag;b.className='chip'+(rTags.indexOf(tg)>-1?' on':'')})}
$$('#rTags .chip').forEach(function(b){b.onclick=function(){var tg=b.dataset.tag,i=rTags.indexOf(tg);if(i>-1)rTags.splice(i,1);else rTags.push(tg);drawRTags()}});
function openRate(id){rid=id;rv=0;rTags=[];var v=vendors.filter(function(x){return x.id===id})[0];$('#rTitle').textContent=v.name;$('#rText').value='';$('#rCrop').value=activeCrop()||'';drawStars();drawRTags();$('#dlg').showModal()}
$('#rSave').onclick=async function(e){if(!rv){e.preventDefault();toast('Tap the stars to choose a rating');return}
var v=vendors.filter(function(x){return x.id===rid})[0];var d=new Date().toISOString().slice(0,10);
var rev={s:rv,crop:$('#rCrop').value,tags:rTags.slice(),c:$('#rText').value.trim(),by:$('#rName').value.trim(),d:d,h:0};
if(sbEnabled()){
try{
var res=await sbRest('vendor_reviews',{method:'POST',headers:{'Prefer':'return=representation'},body:{vendor_id:rid,rating:rev.s,crop:rev.crop,tags:rev.tags,comment:rev.c,reviewer_name:rev.by}});
if(Array.isArray(res)&&res[0])rev.id=res[0].id;
}catch(err){toast(err.message||'Sign in or check Supabase RLS to submit rating');return}
}
v.rt.push(rev);save('vendors',vendors);renderVendors();renderHomeSnap();toast(tr('btn_rsubmit'))};

// Checklist & backup
var CHECKS={
en:[
{id:'sort',t:'Grade and separate damaged or wet produce before bagging (prevents gate cuts).'},
{id:'moist',t:'Check moisture level for soybean/wheat/pulses before leaving the village.'},
{id:'rate',t:'Confirm transport cost, commission, and loading charges in advance.'},
{id:'slip',t:'Collect a signed weighbridge slip (kanta parchi) before unloading.'},
{id:'pay',t:'Agree on same-day cash/UPI/bank transfer timing before handing over stock.'},
{id:'rev',t:'Rate the buyer in BhavSaathi after the deal so nearby farmers benefit.'}
],
mr:[
{id:'sort',t:'पिशव्या भरण्यापूर्वी खराब किंवा ओला माल वेगळा करा (गेटवरील कपात टळते).'},
{id:'moist',t:'गाव सोडण्यापूर्वी सोयाबीन/गहू/तुरीतील ओलावा तपासा.'},
{id:'rate',t:'वाहतूक खर्च, अडत आणि हमाली दर आधीच निश्चित करा.'},
{id:'slip',t:'माल उतरवण्यापूर्वी स्वाक्षरी केलेली काटा पावती (कांटा परची) घ्या.'},
{id:'pay',t:'माल देण्यापूर्वी त्याच दिवशी रोख/UPI/बँक पेमेंटची वेळ ठरवा.'},
{id:'rev',t:'व्यवहारानंतर इतर शेतकऱ्यांच्या फायद्यासाठी भावसाथीवर व्यापाऱ्याला रेटिंग द्या.'}
],
hi:[
{id:'sort',t:'बोरी भरने से पहले खराब या गीली उपज अलग करें (गेट कटौती से बचाव)।'},
{id:'moist',t:'गाँव से निकलने से पहले सोयाबीन/गेहूँ/दालों की नमी जांचें।'},
{id:'rate',t:'किराया, कमीशन और लदाई शुल्क पहले से पक्का करें।'},
{id:'slip',t:'फसल उतारने से पहले हस्ताक्षरित कांटा पर्ची ज़रूर लें।'},
{id:'pay',t:'माल सौंपने से पहले उसी दिन नकद/UPI/बैंक भुगतान का समय तय करें।'},
{id:'rev',t:'सौदे के बाद अन्य किसानों की मदद के लिए भावसाथी पर खरीदार को रेट करें।'}
]
};
var chkDone=load('checks',{});
function renderChecklist(){
var list=CHECKS[uiLang]||CHECKS.en;
$('#chkList').innerHTML=list.map(function(c){var on=!!chkDone[c.id];return '<label class="chk'+(on?' done':'')+'"><input type="checkbox" data-chk="'+c.id+'"'+(on?' checked':'')+'><span>'+esc(c.t)+'</span></label>'}).join('');
$$('[data-chk]').forEach(function(cb){cb.onchange=function(){chkDone[cb.dataset.chk]=cb.checked;save('checks',chkDone);renderChecklist()}});
}
$('#chkReset').onclick=function(){chkDone={};save('checks',chkDone);renderChecklist();toast(tr('btn_chk_rst'))};
$('#expData').onclick=function(){
var blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),vendors:vendors,pools:pools,sales:sales},null,2)],{type:'application/json'});
var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='bhavsaathi-backup.json';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000);toast('Backup downloaded');
};
$('#impData').onchange=function(e){
var f=e.target.files&&e.target.files[0];if(!f)return;
var r=new FileReader();r.onload=function(){
try{var obj=JSON.parse(r.result),arr=Array.isArray(obj)?obj:obj.vendors;
if(!Array.isArray(arr)||!arr.every(function(x){return x&&x.name&&x.phone&&Array.isArray(x.rt)}))throw new Error('Invalid backup format');
vendors=arr;save('vendors',vendors);
if(obj&&Array.isArray(obj.pools)){pools=obj.pools;save('pools',pools)}
if(obj&&Array.isArray(obj.sales)){sales=obj.sales;save('sales',sales)}
renderVendors();renderHomeSnap();renderPools();renderSales();toast('Restored '+vendors.length+' listings');
}catch(err){toast(err.message||'Could not import backup')}
};r.readAsText(f);e.target.value='';
};
$('#rstData').onclick=function(){vendors=JSON.parse(JSON.stringify(DEMO_VENDORS));pools=JSON.parse(JSON.stringify(DEMO_POOLS));sales=JSON.parse(JSON.stringify(DEMO_SALES));helpfulVotes={};save('vendors',vendors);save('pools',pools);save('sales',sales);save('helpfulVotes',helpfulVotes);renderVendors();renderPools();renderSales();renderHomeSnap();toast(tr('btn_rst'))};

// Supabase setup panel controls
if($('#sbSave'))$('#sbSave').onclick=async function(){
var u=($('#sbUrl').value||'').trim().replace(/\/+$/,''),k=($('#sbKey').value||'').trim();
if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(u)&&!/^https?:\/\//.test(u)){toast('Enter a valid Supabase Project URL');return}
if(!k){toast('Enter your Supabase Anon / Publishable key');return}
sbUrl=u;sbKey=k;save('sbUrl',sbUrl);save('sbKey',sbKey);sbSyncUi();
var ok=await syncFromSupabase(false);
if(!ok)toast('Saved Supabase config (check URL/key & supabase_schema.sql)');
};
if($('#sbSync'))$('#sbSync').onclick=function(){if(!sbEnabled()){toast('Save your Supabase URL & key first');return}syncFromSupabase(false)};
if($('#sbClear'))$('#sbClear').onclick=function(){
sbUrl='';sbKey='';save('sbUrl','');save('sbKey','');
if($('#sbUrl'))$('#sbUrl').value='';if($('#sbKey'))$('#sbKey').value='';
sbSyncUi();toast('Disconnected Supabase (using local mode)');
};
sbSyncUi();

// Integration-ready Auth (Supabase Auth when connected, or local preview)
var AUTH_CONFIG={endpointBase:''};
function readSession(){
var s=load('authSession',null);
if(s)return s;
try{var raw=sessionStorage.getItem('authSession');return raw?JSON.parse(raw):null}catch(e){return null}
}
function writeSession(user,remember){
try{localStorage.removeItem('authSession')}catch(e){}
try{sessionStorage.removeItem('authSession')}catch(e){}
if(!user)return;
if(remember){save('authSession',user)}else{try{sessionStorage.setItem('authSession',JSON.stringify(user))}catch(e){}}
}
function syncAuthNav(){
var u=readSession(),outEl=$('#authNavOut'),inEl=$('#authNavIn'),pill=$('#authUserPill');
if(u&&u.name){
if(outEl){outEl.hidden=true;outEl.style.display='none'}
if(inEl){inEl.hidden=false;inEl.style.display='inline-flex'}
if(pill)pill.textContent=u.name+' · '+u.role;
}else{
if(outEl){outEl.hidden=false;outEl.style.display='inline-flex'}
if(inEl){inEl.hidden=true;inEl.style.display='none'}
}
}
syncAuthNav();
if($('#logoutBtn'))$('#logoutBtn').onclick=function(){
if(sbEnabled()&&readSession()&&readSession().access_token){sbAuth('logout',null).catch(function(){})}
writeSession(null,false);syncAuthNav();toast('Logged out');location.hash='home';route();
};

function bindPwToggle(btnId,inpId){
var b=$(btnId),inp=$(inpId);if(!b||!inp)return;
b.onclick=function(){var show=inp.type==='password';inp.type=show?'text':'password';b.textContent=show?'Hide':'Show';b.setAttribute('aria-label',show?'Hide password':'Show password')};
}
bindPwToggle('#lTogglePass','#lPass');
bindPwToggle('#suTogglePass','#suPass');
bindPwToggle('#suTogglePass2','#suPass2');

function isValidIdent(v){
var clean=v.trim(),digits=clean.replace(/\D/g,'');
var isEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
var isPhone=/^(?:91)?[6-9]\d{9}$/.test(digits)&&(digits.length===10||digits.length===12);
return isEmail||isPhone;
}
function showAlert(id,msg){var el=$(id);if(!el)return;el.textContent=msg;el.hidden=!msg}

$('#lForgot').onclick=async function(){
showAlert('#lErr','');showAlert('#lOk','');
var ident=($('#lIdent').value||'').trim();
if(ident&&!isValidIdent(ident)){showAlert('#lErr','Enter a valid email or 10-digit mobile number to request a reset.');return}
if(sbEnabled()){
if(ident.indexOf('@')<0){showAlert('#lErr','Enter your registered email address to send a Supabase password reset link.');return}
try{await sbAuth('recover',{email:ident});showAlert('#lOk','Password reset email sent via Supabase to '+ident+'.')}
catch(err){showAlert('#lErr',err.message||'Could not send reset email')}
return;
}
showAlert('#lOk','Password reset is integration-ready: connect Supabase in Checklist & Roadmap or POST /api/auth/forgot-password.');
};

$('#loginForm').onsubmit=async function(e){
e.preventDefault();
showAlert('#lErr','');showAlert('#lOk','');
var ident=($('#lIdent').value||'').trim(),pw=$('#lPass').value||'',rem=!!$('#lRemember').checked;
if(!isValidIdent(ident)){showAlert('#lErr','Enter a valid email address or 10-digit Indian mobile number.');$('#lIdent').focus();return}
if(pw.length<8){showAlert('#lErr','Password must be at least 8 characters.');$('#lPass').focus();return}
var btn=$('#lSubmit');btn.disabled=true;btn.textContent='Signing in...';
try{
if(sbEnabled()){
if(ident.indexOf('@')<0)throw new Error('Supabase email/password sign-in requires your registered email address.');
var sData=await sbAuth('token?grant_type=password',{email:ident,password:pw});
var meta=(sData.user&&sData.user.user_metadata)||{};
writeSession({name:meta.full_name||ident.split('@')[0],identifier:ident,role:meta.role||'Farmer',access_token:sData.access_token},rem);
await syncFromSupabase(true);
}else if(AUTH_CONFIG.endpointBase){
var res=await fetch(AUTH_CONFIG.endpointBase+'/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({identifier:ident,password:pw,remember:rem})});
var data=await res.json().catch(function(){return {}});
if(!res.ok)throw new Error(data.message||'Login failed');
writeSession({name:data.name||ident,identifier:ident,role:data.role||'Farmer'},rem);
}else{
await new Promise(function(r){setTimeout(r,350)});
var known=load('authProfileHint',null);
var displayName=(known&&known.identifier===ident)?known.name:(ident.indexOf('@')>-1?ident.split('@')[0]:'Farmer '+ident.slice(-4));
var displayRole=(known&&known.identifier===ident)?known.role:'Farmer';
writeSession({name:displayName,identifier:ident,role:displayRole,preview:true},rem);
}
$('#lPass').value='';
syncAuthNav();
showAlert('#lOk',sbEnabled()?'Signed in via Supabase. Redirecting to dashboard...':'Signed in (frontend preview session). Redirecting to dashboard...');
toast('Welcome, '+readSession().name);
setTimeout(function(){location.hash=readSession().role==='Buyer'?'pool':'mandi';route()},350);
}catch(err){
showAlert('#lErr',err.message||'Unable to sign in');
}finally{
btn.disabled=false;btn.textContent=tr('nav_login');
}
};

$('#signupForm').onsubmit=async function(e){
e.preventDefault();
showAlert('#suErr','');showAlert('#suOk','');
var name=($('#suName').value||'').trim(),ph=($('#suPhone').value||'').replace(/\D/g,'').slice(-10),email=($('#suEmail').value||'').trim(),pw=$('#suPass').value||'',pw2=$('#suPass2').value||'',terms=!!$('#suTerms').checked;
var roleEl=$('input[name="suRole"]:checked');var role=roleEl?roleEl.value:'Farmer';
if(name.length<2){showAlert('#suErr','Enter your full name (at least 2 characters).');$('#suName').focus();return}
if(!/^[6-9]\d{9}$/.test(ph)){showAlert('#suErr','Enter a valid 10-digit Indian mobile number.');$('#suPhone').focus();return}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showAlert('#suErr','Enter a valid email address.');$('#suEmail').focus();return}
if(pw.length<8){showAlert('#suErr','Password must be at least 8 characters.');$('#suPass').focus();return}
if(pw!==pw2){showAlert('#suErr','Passwords do not match.');$('#suPass2').focus();return}
if(!terms){showAlert('#suErr','Please accept the Terms & Transparency guidelines to continue.');$('#suTerms').focus();return}
var btn=$('#suSubmit');btn.disabled=true;btn.textContent='Creating account...';
try{
if(sbEnabled()){
var suData=await sbAuth('signup',{email:email,password:pw,data:{full_name:name,phone:ph,role:role}});
$('#suPass').value='';$('#suPass2').value='';
if(suData.access_token){
writeSession({name:name,identifier:email,role:role,access_token:suData.access_token},true);
syncAuthNav();
await syncFromSupabase(true);
showAlert('#suOk','Supabase account created for '+name+' ('+role+'). Redirecting...');
toast('Account created');
setTimeout(function(){location.hash=role==='Buyer'?'pool':'mandi';route()},400);
}else{
showAlert('#suOk','Account created in Supabase! Please check '+email+' to confirm your address, then sign in.');
toast('Check email to confirm');
}
return;
}else if(AUTH_CONFIG.endpointBase){
var res=await fetch(AUTH_CONFIG.endpointBase+'/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name,phone:ph,email:email,password:pw,role:role})});
var data=await res.json().catch(function(){return {}});
if(!res.ok)throw new Error(data.message||'Account creation failed');
writeSession({name:name,identifier:email,role:role},true);
}else{
await new Promise(function(r){setTimeout(r,400)});
save('authProfileHint',{name:name,identifier:email,phone:ph,role:role});
writeSession({name:name,identifier:email,role:role,preview:true},true);
}
$('#suPass').value='';$('#suPass2').value='';
syncAuthNav();
showAlert('#suOk','Account preview created for '+name+' ('+role+'). Connect Supabase in Checklist & Roadmap for persistent auth. Redirecting...');
toast('Account preview ready');
setTimeout(function(){location.hash=role==='Buyer'?'pool':'mandi';route()},400);
}catch(err){
showAlert('#suErr',err.message||'Could not create account');
}finally{
btn.disabled=false;btn.textContent=tr('btn_create_acc');
}
};

// Saathi AI (Gemini Interactions API)
var aiKey=load('geminiKey',''),aiLastId='',aiMsgs=[],aiPhoto=null,aiBusy=false;
$('#aiKey').value=aiKey;
$('#aiModel').value=load('geminiModel','gemini-4-hydrogen');
$('#aiLang').value=load('geminiLang','English');
function syncAiKeyUi(){var k=($('#aiKey').value||'').trim();$('#aiKeyState').textContent=k?'· Key saved on this device':'· Add API key to start';if(!k)$('#aiSettings').open=true}
syncAiKeyUi();

var curCrop='onion';
function fmtReply(t){
return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
}

function activeCrop(){return curCrop||$('#mCrop').value||$('#qCrop').value||'onion'}
function activeQty(){return Math.max(1,+$('#mQty').value||+$('#qQty').value||20)}
function activePlace(){return ($('#fPlace').value||$('#qPlace').value||load('place','Mulshi')||'Mulshi').trim()}
function activeGrade(){return $('#mGrade').value||$('#qGrade').value||'B'}
['#qCrop','#mCrop','#fCrop','#tCrop'].forEach(function(s){$(s).addEventListener('change',function(){if(this.value){curCrop=this.value;syncCropIcons();renderCropShowcase()}})});

function renderSaathi(){
syncAiKeyUi();
var c=activeCrop(),gr=activeGrade(),q=activeQty(),p=activePlace();
var top=MANDIS.map(function(m){return calc(m,c,q,gr)}).sort(function(a,b){return b.net-a.net})[0];
$('#aiCtx').textContent=cropName(c)+' ('+gr+') · '+q+' '+tr('dyn_qtl')+' · '+p+' · '+top.n+' ('+inr(top.net)+' / '+inr(top.npq)+tr('dyn_net_qtl')+')';
var box=$('#aiChat');
if(!aiMsgs.length){
box.innerHTML='<div class="msg a">Namaste! I am <b>Saathi AI</b> (powered by Gemini). Ask a question below, tap a quick prompt above, or attach a photo of your crop or seed packet for grading and mandi tips.</div>';
return;
}
box.innerHTML=aiMsgs.map(function(m,idx){
var cls='msg '+(m.role==='user'?'u':'a')+(m.err?' err':'');
var img=m.img?'<img src="'+esc(m.img)+'" alt="Crop photo">':'';
var body=m.role==='user'?esc(m.text).replace(/\n/g,'<br>'):fmtReply(m.text);
var act=m.role==='assistant'&&!m.err?'<div class="msg-acts"><button type="button" class="btn sm alt" data-copy="'+idx+'">Copy</button></div>':'';
return '<div class="'+cls+'">'+img+body+act+'</div>';
}).join('');
$$('[data-copy]').forEach(function(b){b.onclick=function(){
var txt=aiMsgs[+b.dataset.copy].text;
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast('Copied reply')})}else{toast('Copy not supported in this browser')}
}});
box.scrollTop=box.scrollHeight;
}

function saathiSystemPrompt(){
var c=activeCrop(),gr=activeGrade(),q=activeQty(),p=activePlace(),lang=$('#aiLang').value||'English';
var ranked=MANDIS.map(function(m){return calc(m,c,q,gr)}).sort(function(a,b){return b.net-a.net});
var mandiLines=ranked.map(function(x,i){return (i+1)+'. '+x.n+' ('+x.d+' km, '+x.src+', arrivals '+x.arr+' qtl): headline '+inr(x.p)+'/qtl, gross '+inr(x.g)+', transport -'+inr(x.t)+', commission -'+inr(x.cm)+', handling -'+inr(x.h)+', quality/wt -'+inr(x.qd)+', net '+inr(x.net)+' ('+inr(x.npq)+'/qtl net)'}).join('\n');
var vendLines=vendors.map(function(v){
var revs=v.rt.map(function(r){var tg=(r.tags&&r.tags.length)?' ('+r.tags.join(', ')+')':'';return r.s+'★'+tg+(r.c?' "'+r.c+'"':'')}).join('; ');
return '- '+v.name+' ('+(v.type==='buyer'?'Buyer':'Seller')+', '+v.crops+', '+v.village+', '+v.dist+', phone '+v.phone+'): avg '+(v.rt.length?avg(v).toFixed(1)+'/5 from '+v.rt.length+' reviews':'no ratings')+(revs?' ['+revs+']':'');
}).join('\n');
var poolLines=pools.map(function(pl){return '- '+cropName(pl.crop)+' Grade '+pl.grade+' at '+pl.pickup+' -> '+pl.mandi+' ('+pl.qty+'/'+pl.target+' qtl, saves ~'+inr(pl.savePerQtl)+'/qtl)'}).join('\n');
return 'You are Saathi AI, a practical, farmer-friendly agricultural market advisor inside the BhavSaathi web app (PS 04: MandiLens).\n'+
'Reply in '+lang+'. Keep answers concise, clear, and easy to read on a mobile phone.\n'+
'Current farmer context:\n'+
'- Intent: '+(intent==='buy'?'Buying crops or seed':'Selling crop')+'\n'+
'- Crop: '+CROP_DATA[c].en+' (Grade '+gr+')\n'+
'- Quantity: '+q+' quintals\n'+
'- Location: '+p+'\n\n'+
'Simulated mandi net earnings breakdown (transport ₹'+($('#mRate').value||1.5)+'/km/qtl, '+($('#mComm').value||2)+'% commission, ₹'+($('#mLoad').value||15)+'/qtl handling, '+($('#mQual').value||2)+'% quality/weight deduction):\n'+mandiLines+'\n\n'+
'Demo pooled lots:\n'+poolLines+'\n\n'+
'Local vendors saved in BhavSaathi:\n'+vendLines+'\n\n'+
'Rules:\n'+
'- Ground your mandi math and vendor advice strictly in the numbers and reviews above.\n'+
'- Note briefly that mandi prices shown are simulated estimates and should be confirmed locally before transport.\n'+
'- If a crop or seed photo is attached, describe visible quality cues (size uniformity, color, moisture/blemish signs, packaging) and give practical sorting/grading or buying tips.';
}

function readImageForGemini(file){
return new Promise(function(resolve,reject){
var r=new FileReader();
r.onerror=function(){reject(new Error('Could not read image file'))};
r.onload=function(){
var img=new Image();
img.onerror=function(){reject(new Error('Unsupported image format'))};
img.onload=function(){
var max=1024,w=img.width,h=img.height;
if(w>max||h>max){if(w>=h){h=Math.round(h*max/w);w=max}else{w=Math.round(w*max/h);h=max}}
var cv=document.createElement('canvas');cv.width=w;cv.height=h;
cv.getContext('2d').drawImage(img,0,0,w,h);
var url=cv.toDataURL('image/jpeg',0.82);
resolve({name:file.name,mimeType:'image/jpeg',data:url.split(',')[1],dataUrl:url});
};
img.src=r.result;
};
r.readAsDataURL(file);
});
}

function extractInteractionText(data){
if(data&&Array.isArray(data.steps)){
var out=[];
data.steps.forEach(function(st){
if(st&&st.type==='model_output'&&Array.isArray(st.content)){
st.content.forEach(function(pt){if(pt&&pt.type==='text'&&pt.text)out.push(pt.text)});
}
});
if(out.length)return out.join('');
}
return (data&&data.output_text)||'';
}

function clearPhoto(){aiPhoto=null;$('#aiImg').value='';$('#aiImgWrap').hidden=true;$('#aiImgPrev').src=''}
$('#aiImgDrop').onclick=clearPhoto;
$('#aiImg').onchange=function(e){
var f=e.target.files&&e.target.files[0];if(!f)return;
readImageForGemini(f).then(function(p){
aiPhoto=p;$('#aiImgPrev').src=p.dataUrl;$('#aiImgName').textContent=p.name||'Crop photo';$('#aiImgWrap').hidden=false;
}).catch(function(err){toast(err.message||'Could not load image');clearPhoto()});
};

$('#aiSaveKey').onclick=function(){
aiKey=($('#aiKey').value||'').trim();save('geminiKey',aiKey);
save('geminiModel',$('#aiModel').value);save('geminiLang',$('#aiLang').value);
syncAiKeyUi();if(aiKey)$('#aiSettings').open=false;toast(aiKey?'API settings saved on this device':'Enter an API key first');
};
$('#aiClearKey').onclick=function(){aiKey='';$('#aiKey').value='';save('geminiKey','');syncAiKeyUi();toast('API key cleared')};
$('#aiModel').onchange=function(){save('geminiModel',$('#aiModel').value)};
$('#aiLang').onchange=function(){save('geminiLang',$('#aiLang').value)};
$('#aiReset').onclick=function(){aiLastId='';aiMsgs=[];clearPhoto();renderSaathi();toast('Started a new chat')};

async function askSaathi(promptText){
if(aiBusy)return;
var key=($('#aiKey').value||'').trim()||aiKey;
if(!key){$('#aiSettings').open=true;$('#aiKey').focus();toast('Enter your Gemini API key first');return}
aiKey=key;save('geminiKey',aiKey);
var q=(promptText||'').trim();
if(!q&&!aiPhoto){toast('Type a question or attach a crop photo');return}
if(!q&&aiPhoto)q='Please inspect this crop or seed photo and give practical quality grading and mandi selling tips.';
var photoSnap=aiPhoto;clearPhoto();$('#aiInput').value='';
aiMsgs.push({role:'user',text:q,img:photoSnap?photoSnap.dataUrl:''});
aiBusy=true;$('#aiSend').disabled=true;$('#aiSend').textContent='Thinking...';
renderSaathi();

var inputPayload=photoSnap?[{type:'text',text:q},{type:'image',data:photoSnap.data,mime_type:photoSnap.mimeType}]:q;
var body={model:$('#aiModel').value||'gemini-4-hydrogen',input:inputPayload,system_instruction:saathiSystemPrompt(),store:true};
if(aiLastId)body.previous_interaction_id=aiLastId;

try{
var res=await fetch('https://generativelanguage.googleapis.com/v1/interactions',{
method:'POST',
headers:{'Content-Type':'application/json','x-goog-api-key':key,'Api-Revision':'2026-05-20'},
body:JSON.stringify(body)
});
var data=await res.json().catch(function(){return {}});
if(!res.ok){throw new Error((data&&data.error&&data.error.message)||('Request failed ('+res.status+')'))}
if(data.status==='failed'){throw new Error((data.error&&data.error.message)||'Interaction failed')}
var reply=extractInteractionText(data);
if(!reply){throw new Error('No text returned from Gemini API')}
if(data.id)aiLastId=data.id;
aiMsgs.push({role:'assistant',text:reply});
}catch(err){
aiMsgs.push({role:'assistant',text:'Error: '+(err.message||'Could not reach Gemini API'),err:true});
}finally{
aiBusy=false;$('#aiSend').disabled=false;$('#aiSend').textContent=tr('btn_ask_ai');
renderSaathi();
}
}

function triggerSaathiPrompt(q){
location.hash='saathi';route();
var key=($('#aiKey').value||'').trim()||aiKey;
if(!key){$('#aiInput').value=q;$('#aiSettings').open=true;$('#aiKey').focus();toast('Add your Gemini API key, then tap Ask Saathi AI');return}
askSaathi(q);
}

$('#aiForm').onsubmit=function(e){e.preventDefault();askSaathi($('#aiInput').value)};
$('#aiInput').onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();askSaathi($('#aiInput').value)}};
$$('#aiChips .chip').forEach(function(b){b.onclick=function(){triggerSaathiPrompt(b.dataset.q)}});
$('#mAskAi').onclick=function(){triggerSaathiPrompt('Compare the top 2 mandis for '+activeQty()+' quintals of '+CROP_DATA[activeCrop()].en+' from '+activePlace()+'. Is the extra travel worth it?')};
$('#vAskAi').onclick=function(){triggerSaathiPrompt('Summarize the matching local buyers, highlight any rating warnings, and draft a short WhatsApp message to the best one.')};

// Side Chat Support Drawer
var scMsgs=[],scBusy=false,scLastId='';
function openSideChat(open){
var drawer=$('#sideChat'),bg=$('#sideChatBg'),fab=$('#chatFab');
if(!drawer)return;
if(open){
drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');
if(document.body&&document.body.classList)document.body.classList.add('chat-open');
if(bg)bg.hidden=false;
if(fab)fab.setAttribute('aria-expanded','true');
renderSideChat();
setTimeout(function(){if($('#scInput')&&$('#scInput').focus)$('#scInput').focus()},60);
}else{
drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');
if(document.body&&document.body.classList)document.body.classList.remove('chat-open');
if(bg)bg.hidden=true;
if(fab)fab.setAttribute('aria-expanded','false');
}
}
function renderSideChat(){
var box=$('#scBody'),mode=$('#scMode');if(!box)return;
var key=($('#aiKey').value||'').trim()||aiKey;
if(mode)mode.textContent=key?'Gemini AI connected · '+cropName(activeCrop()):tr('sc_sub');
if(!scMsgs.length){
var greet=uiLang==='mr'?'नमस्कार! मी भावसाथी मदत केंद्र आहे. मंडी तुलना, सामूहिक विक्री, खरेदीदार रेटिंग किंवा लॉगिनबद्दल विचारा.':(uiLang==='hi'?'नमस्ते! मैं भावसाथी सहायता केंद्र हूँ। मंडी तुलना, सामूहिक बिक्री, खरीदार रेटिंग या लॉगिन के बारे में पूछें।':'Hi! I am BhavSaathi Support. Ask about net mandi calculations, pooled lots, buyer ratings, or account help.');
box.innerHTML='<div class="msg a">'+esc(greet)+'</div>';
return;
}
box.innerHTML=scMsgs.map(function(m){
return '<div class="msg '+(m.role==='user'?'u':'a')+(m.err?' err':'')+'">'+(m.role==='user'?esc(m.text):fmtReply(m.text))+'</div>';
}).join('');
box.scrollTop=box.scrollHeight;
}
function localSupportReply(text){
var q=(text||'').toLowerCase(),c=activeCrop(),gr=activeGrade(),qty=activeQty();
var ranked=MANDIS.map(function(m){return calc(m,c,qty,gr)}).sort(function(a,b){return b.net-a.net});
var best=ranked[0],sec=ranked[1];
var topV=vendors.slice().sort(function(a,b){return avg(b)-avg(a)||b.rt.length-a.rt.length})[0];
if(q==='mandi'||/mandi|price|profit|net|earn|bhav|भाव|बाजार|मंडई|कमाई/.test(q)){
return '**'+cropName(c)+' ('+gr+', '+qty+' '+tr('dyn_qtl')+')**:\n1. **'+best.n+'** — '+inr(best.net)+' ('+inr(best.npq)+tr('dyn_net_qtl')+')\n2. **'+sec.n+'** — '+inr(sec.net)+' ('+inr(sec.npq)+tr('dyn_net_qtl')+')\n\nOpen **Compare Mandis** to edit transport, handling, commission, or quality deductions. *(Demo estimates only.)*';
}
if(q==='pool'||/pool|collect|lot|group|सामूहिक|एकत्र|लॉट/.test(q)){
return 'In **Collective Selling**, farmers in the same village cluster combine quintals to share freight costs. You currently have **'+pools.length+' active demo pooled lots** (local browser preview). Tap **+ Join lot** or create a new lot under Collective Selling.';
}
if(q==='rate'||/rate|review|vendor|buyer|star|रेट|व्यापारी|खरेदीदार|खरीदार/.test(q)){
return 'Go to **Buyers**, tap **★ Rate vendor** on any listing, choose 1–5 stars, select the crop dealt and experience tags (like Fair weighing or Gate price cut), and submit. Top-rated listing right now: **'+(topV?topV.name+' ('+avg(topV).toFixed(1)+'★)':'None yet')+'**.';
}
if(q==='help'||/help|safe|otp|aadhaar|login|sign|call|helpline|मदत|सहायता|हेल्पलाइन/.test(q)){
return '**Kisan Call Centre (Toll-free):** 1800-180-1551 (6 AM – 10 PM).\n• Always collect a signed weighbridge slip (*kanta parchi*).\n• Never share Aadhaar OTP, UPI PIN, or bank passwords.\n• Login/Sign Up currently runs in frontend preview mode (no plaintext passwords stored).';
}
return 'For **'+cropName(c)+' ('+qty+' qtl)**, top simulated net mandi is **'+best.n+' ('+inr(best.net)+')** and top-rated buyer is **'+(topV?topV.name:'—')+'**. Ask about **mandis**, **pooled lots**, **buyer ratings**, or open **Full AI** to connect a Gemini API key for custom Q&A.';
}
async function sendSideChat(text,topic){
if(scBusy)return;
var q=(text||'').trim();if(!q)return;
scMsgs.push({role:'user',text:q});
$('#scInput').value='';
var key=($('#aiKey').value||'').trim()||aiKey;
if(!key||topic){
scMsgs.push({role:'assistant',text:localSupportReply(topic||q)});
renderSideChat();
return;
}
scBusy=true;$('#scSend').disabled=true;renderSideChat();
try{
var body={model:$('#aiModel').value||'gemini-4-hydrogen',input:q,system_instruction:saathiSystemPrompt(),store:true};
if(scLastId)body.previous_interaction_id=scLastId;
var res=await fetch('https://generativelanguage.googleapis.com/v1/interactions',{
method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key,'Api-Revision':'2026-05-20'},body:JSON.stringify(body)
});
var data=await res.json().catch(function(){return {}});
if(!res.ok)throw new Error((data&&data.error&&data.error.message)||('Request failed ('+res.status+')'));
var reply=extractInteractionText(data);if(!reply)throw new Error('No text returned');
if(data.id)scLastId=data.id;
scMsgs.push({role:'assistant',text:reply});
}catch(err){
scMsgs.push({role:'assistant',text:localSupportReply(q)+'\n\n*(AI offline fallback: '+esc(err.message||'network error')+')*'});
}finally{
scBusy=false;$('#scSend').disabled=false;renderSideChat();
}
}
if($('#chatFab'))$('#chatFab').onclick=function(){openSideChat(true)};
if($('#ctaChat'))$('#ctaChat').onclick=function(){openSideChat(true)};
if($('#ftrChat'))$('#ftrChat').onclick=function(){openSideChat(true)};
if($('#scClose'))$('#scClose').onclick=function(){openSideChat(false)};
if($('#sideChatBg'))$('#sideChatBg').onclick=function(){openSideChat(false)};
if($('#scFullAi'))$('#scFullAi').onclick=function(){if(window.innerWidth<1120)openSideChat(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#sideChat')&&$('#sideChat').classList.contains('open'))openSideChat(false)});
if($('#scForm'))$('#scForm').onsubmit=function(e){e.preventDefault();sendSideChat($('#scInput').value)};
$$('#scChips .chip').forEach(function(b){b.onclick=function(){sendSideChat(b.textContent,b.dataset.sc)}});

applyLang(uiLang);
route();
if(sbEnabled())syncFromSupabase(true);
