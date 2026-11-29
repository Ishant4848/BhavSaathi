var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var CROPS={onion:'Onion (Kanda)',tomato:'Tomato',soybean:'Soybean',wheat:'Wheat',grapes:'Grapes'};
var MANDIS=[{n:'Pune Market Yard',d:38,m:{onion:2600,tomato:1800,soybean:4700,wheat:2450,grapes:6200}},{n:'Moshi Market',d:22,m:{onion:2450,tomato:1650,soybean:4600,wheat:2380,grapes:5900}},{n:'Talegaon Market',d:30,m:{onion:2520,tomato:1720,soybean:4640,wheat:2410,grapes:6000}},{n:'Chakan Market',d:41,m:{onion:2580,tomato:1850,soybean:4720,wheat:2440,grapes:6150}},{n:'Mumbai APMC (Vashi)',d:125,m:{onion:2900,tomato:2150,soybean:4850,wheat:2560,grapes:6800}},{n:'Nashik Lasalgaon',d:210,m:{onion:3050,tomato:1900,soybean:4780,wheat:2500,grapes:6500}}];
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
var save=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},load=function(k,f){try{var v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}};
function toast(t){var e=$('#toast');e.textContent=t;e.className='s';setTimeout(function(){e.className=''},2400)}

// crop + mandi selects
$$('.crop').forEach(function(s){Object.keys(CROPS).forEach(function(k){s.add(new Option(CROPS[k],k))})});
$('#tMandi').innerHTML=MANDIS.map(function(m){return '<option>'+m.n+'</option>'}).join('');

// routing (hash)
function route(){var h=location.hash.slice(1);if(!$('#'+h)||!$('section#'+h))h='home';$$('section').forEach(function(s){s.className=s.id===h?'on':''});$$('#nav a').forEach(function(a){a.className=a.getAttribute('href')==='#'+h?'on':''});if(h==='mandi')renderMandi();if(h==='vendors')renderVendors();if(h==='trends')renderTrend();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);

// home
var intent=load('intent','sell');
function setIntent(i){intent=i;save('intent',i);$('#optSell').className='opt'+(i==='sell'?' on':'');$('#optBuy').className='opt'+(i==='buy'?' on':'')}
$('#optSell').onclick=function(){setIntent('sell');$('#quick').scrollIntoView({behavior:'smooth'})};
$('#optBuy').onclick=function(){setIntent('buy');$('#quick').scrollIntoView({behavior:'smooth'})};
$('#quick').onsubmit=function(e){e.preventDefault();var c=$('#qCrop').value,q=+$('#qQty').value,p=$('#qPlace').value.trim();$('#mCrop').value=c;$('#mQty').value=q;$('#fCrop').value=c;$('#fPlace').value=p;$('#fWhat').value=intent==='sell'?'buyer':'seller';save('place',p);location.hash=intent==='sell'?'mandi':'vendors';route()};
$('#qPlace').value=load('place','Mulshi');setIntent(intent);

// mandi
function calc(m,c,q){var g=m.m[c]*q,t=m.d*q*1.5,cm=g*.02,h=15*q;return{n:m.n,d:m.d,p:m.m[c],g:g,t:t,cm:cm,h:h,net:g-t-cm-h}}
function renderMandi(){var c=$('#mCrop').value,q=Math.max(1,+$('#mQty').value||1),s=$('#mSort').value;var r=MANDIS.map(function(m){return calc(m,c,q)});var best=r.slice().sort(function(a,b){return b.net-a.net})[0];r.sort(function(a,b){return s==='d'?a.d-b.d:s==='p'?b.p-a.p:b.net-a.net});var mx=Math.max.apply(null,r.map(function(x){return x.net}));
$('#mIntro').textContent=q+' quintals of '+CROPS[c]+' — ranked by what you take home.';
$('#mList').innerHTML=r.map(function(x){var b=x===best||x.n===best.n;return '<div class="panel mandi'+(b?' best':'')+'"><div><h3>'+esc(x.n)+(b?'<span class="tag">Best take-home</span>':'')+'</h3><span class="mut">'+x.d+' km away · headline '+inr(x.p)+' per quintal</span></div><div class="net">'+inr(x.net)+'</div><div class="bar"><i style="width:'+Math.max(4,x.net/mx*100)+'%"></i></div><div class="costs"><span>Gross '+inr(x.g)+'</span><span>Transport −'+inr(x.t)+'</span><span>Commission −'+inr(x.cm)+'</span><span>Loading −'+inr(x.h)+'</span></div></div>'}).join('');
var diff=best.net-calc(MANDIS.slice().sort(function(a,b){return a.d-b.d})[0],c,q).net;$('#mList').insertAdjacentHTML('beforeend',diff>0?'<div class="panel" style="background:var(--soft)">Choosing <b>'+esc(best.n)+'</b> over the nearest mandi could add about <b>'+inr(diff)+'</b>. <a href="#vendors" style="color:var(--g)">Find buyers near you →</a></div>':'')}
['#mCrop','#mQty','#mSort'].forEach(function(s){$(s).oninput=renderMandi});

// trends
function renderTrend(){var c=$('#tCrop').value,m=MANDIS.filter(function(x){return x.n===$('#tMandi').value})[0],b=m.m[c],seed=c.length*7+m.d,pr=[];for(var i=0;i<7;i++)pr.push(Math.round(b*(1+Math.sin(seed+i*1.3)*.04+(i-3)*.004)));var mn=Math.min.apply(null,pr),mx=Math.max.apply(null,pr),days=['6d ago','5d','4d','3d','2d','Yest.','Today'];
$('#tSum').innerHTML=[['Today',pr[6]],['7-day high',mx],['7-day low',mn],['Change vs 7d ago',pr[6]-pr[0]]].map(function(x){return '<div><span class="mut">'+x[0]+'</span><br><b style="font-size:20px">'+(x[0].indexOf('Change')>-1&&x[1]>0?'+':'')+inr(x[1])+'</b></div>'}).join('');
$('#tChart').innerHTML=pr.map(function(p,i){return '<div>'+p+'<i style="height:'+(25+(p-mn)/Math.max(1,mx-mn)*60)+'%"></i><span class="mut">'+days[i]+'</span></div>'}).join('')}
$('#tCrop').oninput=$('#tMandi').oninput=renderTrend;

// vendors
var vendors=load('vendors',null);
if(!vendors){vendors=[
{id:1,name:'Shinde Agro Traders',phone:'9822012345',type:'buyer',crops:'Onion, Tomato',village:'Paud',dist:'Pune',t:1,rt:[{s:5,c:'Weighed fairly and paid the same day.',by:'Ramesh'},{s:4,c:'Good rate, small delay once.',by:'Sunita'}]},
{id:2,name:'Jadhav Soybean Centre',phone:'9890098765',type:'buyer',crops:'Soybean, Wheat',village:'Mulshi',dist:'Pune',t:2,rt:[{s:4,c:'Honest moisture check.',by:'Anil'}]},
{id:3,name:'Green Valley Seeds',phone:'9765543210',type:'seller',crops:'Tomato, Onion',village:'Talegaon',dist:'Pune',t:3,rt:[{s:5,c:'Seed germinated well.',by:'Vikas'},{s:5,c:'Fair price, genuine packs.',by:''},{s:3,c:'Stock was short in June.',by:'Meena'}]},
{id:4,name:'Patil Fruit Company',phone:'9420011223',type:'buyer',crops:'Grapes',village:'Chakan',dist:'Pune',t:4,rt:[{s:2,c:'Cut rate at the gate after loading.',by:'Dinesh'}]}];save('vendors',vendors)}
var avg=function(v){return v.rt.length?v.rt.reduce(function(a,r){return a+r.s},0)/v.rt.length:0};
var starStr=function(n){var f=Math.round(n);return '<span class="stars" aria-hidden="true">'+'★'.repeat(f)+'<span class="e">'+'★'.repeat(5-f)+'</span></span>'};
function renderVendors(){var w=$('#fWhat').value,c=$('#fCrop').value,p=$('#fPlace').value.trim().toLowerCase(),s=$('#fSort').value;
var l=vendors.filter(function(v){return(!w||v.type===w)&&(!c||v.crops.toLowerCase().indexOf(CROPS[c].split(' ')[0].toLowerCase())>-1)&&(!p||(v.village+' '+v.dist).toLowerCase().indexOf(p)>-1)});
l.sort(function(a,b){return s==='n'?b.rt.length-a.rt.length:s==='new'?b.t-a.t:avg(b)-avg(a)});
$('#vList').innerHTML=l.length?l.map(function(v){var a=avg(v),last=v.rt.slice(-2).reverse();return '<div class="panel"><div class="vend"><div><h3>'+esc(v.name)+'</h3><span class="pill">'+(v.type==='buyer'?'Buys crops':'Sells crops/seed')+'</span>'+v.crops.split(',').map(function(x){return x.trim()?'<span class="pill">'+esc(x.trim())+'</span>':''}).join('')+'<div class="mut">'+esc(v.village)+', '+esc(v.dist)+'</div></div><div style="text-align:right">'+(v.rt.length?starStr(a)+'<div class="mut"><b>'+a.toFixed(1)+'</b> from '+v.rt.length+' farmer'+(v.rt.length>1?'s':'')+'</div>':'<div class="mut">No ratings yet</div>')+'</div></div><div class="acts"><a class="btn sm" href="tel:+91'+esc(v.phone)+'">📞 Call '+esc(v.phone)+'</a><a class="btn sm alt" target="_blank" rel="noopener" href="https://wa.me/91'+esc(v.phone)+'">WhatsApp</a><button class="btn sm alt" data-rate="'+v.id+'">Rate this vendor</button></div>'+last.map(function(r){return '<div class="rev">'+starStr(r.s)+' <b>'+esc(r.by||'A farmer')+'</b>'+(r.c?' — '+esc(r.c):'')+'</div>'}).join('')+'</div>'}).join(''):'<div class="panel mut">No vendors match yet. Add one below so others can find them.</div>';
$$('[data-rate]').forEach(function(b){b.onclick=function(){openRate(+b.dataset.rate)}})}
['#fWhat','#fCrop','#fPlace','#fSort'].forEach(function(s){$(s).oninput=renderVendors});
$('#addForm').onsubmit=function(e){e.preventDefault();var ph=$('#vPhone').value.replace(/\D/g,'').slice(-10);if(!/^[6-9]\d{9}$/.test(ph)){toast('Enter a valid 10-digit mobile number');return}
if(vendors.some(function(v){return v.phone===ph})){toast('This number is already listed');return}
vendors.push({id:Date.now(),name:$('#vName').value.trim(),phone:ph,type:$('#vType').value,crops:$('#vCrops').value.trim(),village:$('#vVillage').value.trim(),dist:$('#vDist').value.trim(),t:Date.now(),rt:[]});save('vendors',vendors);e.target.reset();$('#fWhat').value='';$('#fCrop').value='';$('#fPlace').value='';renderVendors();toast('Vendor saved. Rate them after your first deal.')};

// rating
var rid=0,rv=0;
function drawStars(){$('#rs').innerHTML=[1,2,3,4,5].map(function(i){return '<button type="button" role="radio" aria-checked="'+(rv===i)+'" aria-label="'+i+' star'+(i>1?'s':'')+'" class="'+(i<=rv?'on':'')+'" data-v="'+i+'">★</button>'}).join('');$$('#rs button').forEach(function(b){b.onclick=function(){rv=+b.dataset.v;drawStars()}})}
function openRate(id){rid=id;rv=0;var v=vendors.filter(function(x){return x.id===id})[0];$('#rTitle').textContent='Rate '+v.name;$('#rText').value='';drawStars();$('#dlg').showModal()}
$('#rSave').onclick=function(e){if(!rv){e.preventDefault();toast('Tap the stars to choose a rating');return}
var v=vendors.filter(function(x){return x.id===rid})[0];v.rt.push({s:rv,c:$('#rText').value.trim(),by:$('#rName').value.trim()});save('vendors',vendors);renderVendors();toast('Thanks. Your rating is saved.')};

route();
