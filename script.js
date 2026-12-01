// DEMO: nothing here sends anything, opens WhatsApp or calls a phone number.
// The order slip is only a drawing on the page. Edit texts and prices below.

const T = {
ar:{
 strip:"موقع تجريبي (Sample) لمطعم خيالي، مش موقع رسمي لأي مطعم. الأسماء والأسعار أمثلة فقط.",
 brand:"الحلقة لسمك", nav_menu:"المنيو", nav_hours:"المواعيد", nav_contact:"تواصل", cta:"شوف المنيو واوزن بالورقة",
 nav_wheel:"عجلة الحظ", nav_offers:"العروض", wheel_title:"عجلة الحظ اليومية (تجريبية)", wheel_sub:"لف العجلة وشوف هتطلع لك إيه. جايزة تجريبية بس.",
 code_l:"الكود", code_n:"كود تجريبي للعرض بس، مش شغال.", spin:"لف العجلة", spinning:"بتلف...", spin_again:"لف تاني", t_head:"قسيمة تجريبية", t_note:"مش قسيمة حقيقية ومينفعش تتصرف. ما اتبعتش حاجة.",
 wheel_fine:"مفيش تسجيل ومفيش بيانات بتتحفظ. العجلة دي فكرة لعرضها على صاحب المطعم، وهو اللي يحدد الجوايز وعدد اللفات.",
 prizes:["خصم 10%","طحينة لارج هدية","جرّب تاني","خصم 20%","خصم 5%","حظ أوفر المرة القادمة","خصم 15%","سلطة لارج هدية"],
 stamp:"تجريبي", stamp2:"تجريبي · ما اتبعتش حاجة",
 special_h:"صيد النهاردة (مثال)", special_t:"بوري مشوي على الفحم مع سلطة طحينة", special_n:"مثال فقط، مش عرض حقيقي.",
 menu_title:"المنيو", menu_hint:"اضغط على السمكة أو الطبق وهيتكتب في ورقة الميزان.",
 slip_title:"ورقة الميزان", f_h:"بيانات التوصيل (تجريبية)", f_addr:"العنوان", f_phone:"رقم التليفون", f_addr_fill:"شارع النيل ١٠، القاهرة (تجريبي)", f_addr_ph:"مثال: شارع النيل ١٠، القاهرة (تجريبي)", f_phone_ph:"مثال: 01000000000 (تجريبي)", f_fill:"حط بيانات تجريبية", f_note:"اكتب بيانات تجريبية بس. مفيش حاجة بتتحفظ أو بتتبعت لأي حد.", f_err:"اكتب العنوان والتليفون التجريبي الأول، أو دوس «حط بيانات تجريبية».", m_addr:"العنوان", m_phone:"التليفون", spun:"اتلفت المرة دي", wheel_lock:"لفة واحدة بس لكل زيارة (تجريبي).", wheel_reset:"إعادة ضبط للعرض (تجريبي)", subtotal:"المجموع", delivery:"التوصيل", free:"مجاني", msg_h:"رسالة الطلب (تجريبية)", msg_note:"دي مجرد نص على الصفحة. ما اتبعتش لأي حد.", fee_note:"رسوم التوصيل التجريبية", fm_more:"فاضل %s جنيه ويبقى التوصيل مجاني", fm_done:"التوصيل مجاني على الطلب ده", fm_rule:"التوصيل مجاني لأي طلب فوق ١٠٠٠ جنيه. تحت كده رسوم تجريبية ٦٠ جنيه.", msg_title:"طلب تجريبي رقم", msg_item:"الأصناف", msg_end:"(نموذج للعرض بس، ما اتبعتش)", offers_added:"", total:"الإجمالي", order:"اختم الورقة", clear:"ورقة جديدة", empty:"الورقة فاضية. اضغط على سمكة أو طبق.",
 slip_note:"ورقة تجريبية: مفيش طلب بيتبعت ومفيش فلوس. أسعار السمك بالكيلو، كل ضغطة نص كيلو.", cur:"ج.م", items:"أصناف", kg:"كجم", perkg:"بالكيلو",
 hours_title:"المواعيد", where:"المكان", where_t:"[العنوان الحقيقي هنا]، القاهرة", map_ph:"مكان الخريطة (حط لينك المكان الحقيقي)",
 contact_title:"تواصل", contact_t:"[رقم تليفون المطعم هنا]", contact_fine:"ده مكان فاضي للمثال. مفيش رقم حقيقي ولا زراير بتتصل أو بتبعت رسالة في الموقع التجريبي.",
 foot:"موقع تجريبي لأغراض العرض فقط. مطعم خيالي، مش موقع رسمي.", credit:"",
 days:["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"],
 hours:["12:00 م – 12:00 ص","12:00 م – 12:00 ص","12:00 م – 12:00 ص","12:00 م – 12:00 ص","12:00 م – 12:00 ص","12:00 م – 1:00 ص","12:00 م – 1:00 ص"],
 morning:["لسه بدري","السمك بيوصل الصبح، والمطعم بيفتح 12 الضهر. شوف المنيو لحد ما نفتح.",""],
 noon:["غدا السمك","سمك مشوي أو مقلي بالكيلو، وسلطة وطحينة وعيش. من غير تعقيد.",""],
 night:["عشا على الموج","جمبري وكالاماري وسيدية، وسهرة هادية.",""],
 cats:["السمك (بالكيلو)","جمبري وكالاماري","أرز وطواجن","مقبلات وسلطات","مشروبات","العروض (تجريبية)"], dateword:"القاهرة"
},
en:{
 strip:"SAMPLE website for a fictional restaurant, not the official website of any restaurant. Names and prices are examples only.",
 brand:"Al Halaqa Fish House", nav_menu:"Menu", nav_hours:"Hours", nav_contact:"Contact", cta:"See the menu and weigh on paper",
 nav_wheel:"Lucky wheel", nav_offers:"Offers", wheel_title:"Daily lucky wheel (sample)", wheel_sub:"Spin the wheel and see what you get. Sample prizes only.",
 code_l:"CODE", code_n:"Demo code for show only, it does not work.", spin:"Spin the wheel", spinning:"Spinning...", spin_again:"Spin again", t_head:"SAMPLE VOUCHER", t_note:"Not a real voucher and it cannot be redeemed. Nothing was sent.",
 wheel_fine:"No sign-up, and no data is saved. This wheel is an idea to show the restaurant owner, who would set the prizes and how often it can be spun.",
 prizes:["10% off","Free large tahini","Try again","20% off","5% off","Better luck next time","15% off","Free large salad"],
 stamp:"SAMPLE", stamp2:"SAMPLE · nothing was sent",
 special_h:"TODAY'S CATCH (EXAMPLE)", special_t:"Charcoal-grilled mullet with tahini salad", special_n:"Example only, not a real offer.",
 menu_title:"Menu", menu_hint:"Tap a fish or dish and it is written on the weigh slip.",
 slip_title:"Weigh slip", f_h:"Delivery details (sample)", f_addr:"Address", f_phone:"Phone number", f_addr_fill:"10 Nile St, Cairo (sample)", f_addr_ph:"e.g. 10 Nile St, Cairo (sample)", f_phone_ph:"e.g. 01000000000 (sample)", f_fill:"Fill with sample details", f_note:"Type sample details only. Nothing is saved or sent to anyone.", f_err:"Type the sample address and phone first, or tap \"Fill with sample details\".", m_addr:"Address", m_phone:"Phone", spun:"Already spun this visit", wheel_lock:"One spin per visit (sample).", wheel_reset:"Demo reset (sample)", subtotal:"Subtotal", delivery:"Delivery", free:"FREE", msg_h:"Order message (sample)", msg_note:"This is only text on the page. It was not sent to anyone.", fee_note:"Sample delivery fee", fm_more:"Add %s EGP more for free delivery", fm_done:"Free delivery on this order", fm_rule:"Free delivery on any order over 1000 EGP. Under that, a made-up 60 EGP sample fee.", msg_title:"Sample order no.", msg_item:"Items", msg_end:"(sample only, not sent)", offers_added:"", total:"Total", order:"Stamp slip", clear:"New slip", empty:"The slip is empty. Tap a dish.",
 slip_note:"Sample slip: no order is sent and no money is involved. Fish is priced per kg, each tap adds half a kilo.", cur:"EGP", items:"items", kg:"kg", perkg:"per kg",
 hours_title:"Hours", where:"WHERE", where_t:"[Real address here], Cairo", map_ph:"Map goes here (paste the real place link)",
 contact_title:"Contact", contact_t:"[Restaurant phone number here]", contact_fine:"This is an empty example spot. No real number, and no buttons that call or message anyone in this sample site.",
 foot:"Sample website for demonstration only. Fictional restaurant, not an official website.", credit:"",
 days:["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"],
 hours:["12 PM – 12 AM","12 PM – 12 AM","12 PM – 12 AM","12 PM – 12 AM","12 PM – 12 AM","12 PM – 1 AM","12 PM – 1 AM"],
 morning:["Not open yet","The fish arrives in the morning and the doors open at 12. Browse the menu until then.",""],
 noon:["Fish for lunch","Grilled or fried fish by the kilo, with salad, tahini and bread. Nothing complicated.",""],
 night:["Dinner by the water","Shrimp, calamari and sayadiya, and a quiet evening.",""],
 cats:["Fish (per kg)","Shrimp & calamari","Rice & tagines","Starters & salads","Drinks","Offers (sample)"], dateword:"Cairo"
}};

// Sample menu: [arabic, english, price, arabic note, english note]. Prices are made up.
const MENU = [
 {kg:true, items:[["بلطي","Tilapia",180],["بوري","Grey mullet",380],["موسى","Sole",520],["دنيس","Sea bream",480],["قاروس","Sea bass",650],["لوت","Lotus fish",450],["مكرونة بحر","Mackerel",300],["سردين","Sardines",160],["سلطان إبراهيم","Red mullet",560]]},
 {items:[["جمبري مشوي","Grilled shrimp",380,"بالثوم والليمون","With garlic and lemon"],["جمبري مقلي","Fried shrimp",360],["جمبري بالكريمة (طاجن)","Creamy shrimp tagine",420],["كالاماري مقلي","Fried calamari",300],["كالاماري مشوي","Grilled calamari",320],["حبار بالصلصة","Squid in tomato sauce",330],["طبق سي فود مشكل للفرد","Mixed seafood plate (1)",450]]},
 {items:[["سيدية سمك","Fish sayadiya",220,"أرز بالبصل المحمر","Rice with fried onion"],["صيادية جمبري","Shrimp sayadiya",260],["أرز بالمأكولات البحرية","Seafood rice",280],["طاجن سمك بالطماطم","Fish tomato tagine",240],["رز أبيض","White rice",40]]},
 {items:[["شوربة سمك","Fish soup",85],["طحينة","Tahini",35],["بابا غنوج","Baba ghanoush",45],["سلطة خضراء","Green salad",40],["سلطة زبادي","Yoghurt salad",35],["بطاطس محمرة","Fries",50],["عيش بلدي","Baladi bread",10]]},
 {items:[["ليمون بالنعناع","Lemon mint",50],["عصير برتقال","Orange juice",60],["شاي","Tea",25],["قهوة تركي","Turkish coffee",40],["مشروب غازي","Soft drink",30],["مياه","Water",15]]}
 ,{items:[["وجبة العيلة","Family feast",620,"بلطي ١ كيلو، جمبري مقلي، طحينة لارج، سلطة لارج","1 kg tilapia, fried shrimp, large tahini, large salad"],["غدا الشغل","Work lunch",290,"سيدية سمك، شوربة، ليمون بالنعناع","Fish sayadiya, soup, lemon mint"],["ليلة الجمبري","Shrimp night",690,"لاتنين: جمبري مشوي وصيادية جمبري","For two: grilled shrimp and shrimp sayadiya"],["طبق السردين","Sardine plate",249,"سردين ١ كيلو مع الطحينة والسلطة","1 kg sardines with tahini and salad"],["جمعة السمك","Friday fish",720,"دنيس ١ كيلو، أرز مأكولات بحرية","1 kg sea bream, seafood rice"]]}
];

const FEE=60, FREE_OVER=1000;
let lang="ar"; try{lang=localStorage.getItem("hl_lang")||"ar";}catch(e){}
const $=s=>document.querySelector(s);
const order={}; let slipNo=1;
const nm=(it)=>lang==="ar"?it[0]:it[1];
const key=(c,i)=>c+"-"+i;

function render(){
  const t=T[lang];
  document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t[el.dataset.i18n]; if(typeof v==="string") el.textContent=v;});
  document.title=t.brand+" | Sample"; $("#langBtn").textContent=lang==="ar"?"English":"عربي";
  const d=new Date(); $("#dateline").textContent=t.dateword+" · "+d.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const h=d.getHours(); const part=h<11?t.morning:(h<17?t.noon:t.night);
  $("#giant").textContent=part[0]; $("#deck").textContent=part[1]; $("#kicker").textContent=lang==="ar"?"النهاردة":"TODAY";
  $("#list").innerHTML=MENU.map((g,c)=>`<div class="grp"><h3><span>${t.cats[c]}</span><small>${g.kg?t.perkg:g.items.length}</small></h3>${g.items.map((it,i)=>`<button type="button" class="row" data-k="${key(c,i)}"><span class="n">${nm(it)}${(lang==="ar"?it[3]:it[4])?`<span class="d">${lang==="ar"?it[3]:it[4]}</span>`:""}</span><span class="fill"></span><span class="p">${it[2]} ${t.cur}${g.kg?" / "+t.kg:""}</span><span class="add">+</span></button>`).join("")}</div>`).join("");
  document.querySelectorAll(".row").forEach(b=>b.onclick=()=>{order[b.dataset.k]=(order[b.dataset.k]||0)+step(b.dataset.k); $("#slipStamp").classList.remove("on"); slip();});
  const idx=(d.getDay()+1)%7;
  $("#hoursTable").innerHTML=t.days.map((n,i)=>`<tr class="${i===idx?"today":""}"><td>${n}</td><td dir="${lang==="ar"?"rtl":"ltr"}">${t.hours[i]}</td></tr>`).join("");
  slip();
}
function msg(ks,total,fee,grand){
  const t=T[lang];
  const lines=ks.map(k=>{const it=find(k),q=order[k],kg=MENU[k.split("-")[0]].kg;return "- "+nm(it)+" x "+q+(kg?" "+t.kg:"")+" = "+it[2]*q;}).join("\n");
  $("#orderTxt").textContent=t.msg_title+" "+String(slipNo).padStart(4,"0")+"\n"+t.msg_item+":\n"+lines+"\n"+t.subtotal+": "+total+"\n"+t.m_addr+": "+$("#fAddr").value.trim()+"\n"+t.m_phone+": "+$("#fPhone").value.trim()+"\n"+t.delivery+": "+(fee?fee:t.free)+"\n"+t.total+": "+grand+" "+t.cur+"\n"+t.msg_end;
}
function find(k){const [c,i]=k.split("-"); return MENU[c].items[i];}
function step(k){return MENU[k.split("-")[0]].kg?0.5:1;}
function slip(){
  const t=T[lang]; const ks=Object.keys(order).filter(k=>order[k]>0);
  $("#slipNo").textContent="No. "+String(slipNo).padStart(4,"0");
  $("#slipLines").innerHTML=ks.length?ks.map(k=>{const it=find(k);return `<div class="sl"><span class="q"><button type="button" data-m="${k}">-</button>${order[k]}${MENU[k.split("-")[0]].kg?" "+t.kg:""}<button type="button" data-p="${k}">+</button></span><span>${nm(it)}</span><span>${it[2]*order[k]}</span></div>`;}).join(""):`<p class="slip-empty">${t.empty}</p>`;
  const total=ks.reduce((s,k)=>s+find(k)[2]*order[k],0), n=ks.length;
  const fee=total>0&&total<=FREE_OVER?FEE:0, grand=total+fee;
  $("#slipSub").textContent=total+" "+t.cur;
  $("#slipDel").textContent=total===0?"-":(fee?fee+" "+t.cur:t.free); $("#slipDel").classList.toggle("free",total>0&&!fee);
  $("#fmFill").style.width=Math.min(100,total/FREE_OVER*100)+"%";
  $("#fmNote").textContent=total===0?t.fm_rule:(fee?t.fm_more.replace("%s",FREE_OVER-total+1):t.fm_done);
  $("#slipTotal").textContent=grand+" "+t.cur;
  if(!$("#orderMsg").hidden) msg(ks,total,fee,grand);
  document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{order[b.dataset.m]=Math.max(0,order[b.dataset.m]-step(b.dataset.m)); $("#slipStamp").classList.remove("on"); slip();});
  document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{order[b.dataset.p]+=step(b.dataset.p); $("#slipStamp").classList.remove("on"); slip();});
  $("#bar").classList.toggle("empty",n===0); $("#barN").textContent=n+" "+t.items; $("#barT").textContent=total+" "+t.cur;
}
$("#fFill").onclick=()=>{ $("#fAddr").value=T[lang].f_addr_fill; $("#fPhone").value="01000000000"; $("#fErr").hidden=true; };
$("#orderBtn").onclick=()=>{ if(!Object.values(order).some(v=>v>0)) return; if(!$("#fAddr").value.trim()||!$("#fPhone").value.trim()){ const e=$("#fErr"); e.textContent=T[lang].f_err; e.hidden=false; return; } $("#fErr").hidden=true; const s=$("#slipStamp"); s.classList.remove("on"); void s.offsetWidth; s.classList.add("on"); const ks=Object.keys(order).filter(k=>order[k]>0); const tot=ks.reduce((a,k)=>a+find(k)[2]*order[k],0), fee=tot<=FREE_OVER?FEE:0; $("#orderMsg").hidden=false; msg(ks,tot,fee,tot+fee); };
$("#clearBtn").onclick=()=>{ $("#fAddr").value=""; $("#fPhone").value=""; $("#fErr").hidden=true; $("#orderMsg").hidden=true; for(const k in order) delete order[k]; slipNo++; $("#slipStamp").classList.remove("on"); slip(); };
$("#langBtn").onclick=()=>{ lang=lang==="ar"?"en":"ar"; try{localStorage.setItem("hl_lang",lang);}catch(e){} render(); };

// Lucky wheel (sample). Random result, nothing stored or sent.
let rot=0, spinning=false, ticketNo=0, wheelUsed=false;
function lockWheel(){ const t=T[lang]; const b=$("#spinBtn"); b.disabled=wheelUsed||spinning; if(wheelUsed) b.textContent=t.spun; $("#wheelLock").hidden=!wheelUsed; }
$("#wheelReset").onclick=()=>{ wheelUsed=false; ticketNo=0; $("#ticket").hidden=true; $("#spinBtn").disabled=false; $("#spinBtn").textContent=T[lang].spin; $("#wheelLock").hidden=true; };
function drawWheel(){
  const P=T[lang].prizes, n=P.length, a=360/n, R=104, rad=x=>x*Math.PI/180;
  let s='<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#14110f" stroke-width="1"/></pattern></defs><g id="wheelG">';
  for(let i=0;i<n;i++){
    const x1=R*Math.sin(rad(i*a)), y1=-R*Math.cos(rad(i*a)), x2=R*Math.sin(rad((i+1)*a)), y2=-R*Math.cos(rad((i+1)*a));
    const fill=i%2?"url(#hatch)":"#f2ead9";
    s+='<path d="M0 0L'+x1.toFixed(2)+' '+y1.toFixed(2)+'A'+R+' '+R+' 0 0 1 '+x2.toFixed(2)+' '+y2.toFixed(2)+'Z" fill="'+fill+'" stroke="#14110f" stroke-width="1.6"/>';
    const c=i*a+a/2, lx=(66*Math.sin(rad(c))).toFixed(2), ly=(-66*Math.cos(rad(c))).toFixed(2);
    const w=P[i].split(" "); let L=[P[i]]; if(P[i].length>9&&w.length>1){ const h=w.length>2?2:1; L=[w.slice(0,h).join(" "),w.slice(h).join(" ")]; }
    const hh=L.length*10+6;
    s+='<g transform="translate('+lx+' '+ly+')"><g class="wlab" style="transform:rotate('+(-rot)+'deg)"><rect x="-23" y="'+(-hh/2)+'" width="46" height="'+hh+'" fill="#f2ead9" stroke="#14110f" stroke-width=".8"/>'+L.map((t,n)=>'<text x="0" y="'+(-hh/2+11.4+n*10)+'" text-anchor="middle" font-size="8" font-weight="700" fill="#14110f">'+t+'</text>').join("")+'</g></g>';
  }
  s+='<circle r="104" fill="none" stroke="#14110f" stroke-width="3"/><circle r="109" fill="none" stroke="#14110f" stroke-width="1"/><circle r="12" fill="#c8321e" stroke="#14110f" stroke-width="2"/></g>';
  $("#wheelSvg").innerHTML=s;
  $("#wheelG").style.transform="rotate("+rot+"deg)";
}
function spin(){
  if(spinning||wheelUsed) return; spinning=true;
  const t=T[lang], n=t.prizes.length, a=360/n, idx=Math.floor(Math.random()*n);
  const jitter=(Math.random()-.5)*a*.6;
  const center=idx*a+a/2+jitter;
  const cur=((rot%360)+360)%360;
  rot+=360*5+(((-center-cur)%360)+360)%360;
  $("#ticket").hidden=true;
  $("#spinBtn").disabled=true; $("#spinBtn").textContent=t.spinning;
  const g=$("#wheelG"); g.style.transition="transform 4.2s cubic-bezier(.12,.6,.1,1)"; void g.getBoundingClientRect(); g.style.transform="rotate("+rot+"deg)"; document.querySelectorAll(".wlab").forEach(l=>{l.style.transition="transform 4.2s cubic-bezier(.12,.6,.1,1)"; l.style.transform="rotate("+(-rot)+"deg)";});
  setTimeout(()=>{
    spinning=false; ticketNo++;
    $("#tPrize").textContent=t.prizes[idx];
    const tc=$("#tCode"); const noCode=(idx===2||idx===5);
    if(noCode){ tc.hidden=true; } else { const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c=""; for(let i=0;i<5;i++) c+=A[Math.floor(Math.random()*A.length)]; tc.hidden=false; tc.innerHTML="<small>"+t.code_l+"</small><b dir=\"ltr\">DEMO-"+c+"</b><span>"+t.code_n+"</span>"; } $("#tNo").textContent="No. "+String(ticketNo).padStart(4,"0");
    const tk=$("#ticket"); tk.hidden=false; tk.classList.remove("on"); void tk.offsetWidth; tk.classList.add("on");
    wheelUsed=true; lockWheel();
  },4300);
}
$("#spinBtn").onclick=spin;
const _r=render; render=function(){_r(); drawWheel(); if(!spinning && !wheelUsed) $("#spinBtn").textContent=T[lang].spin; $("#fAddr").placeholder=T[lang].f_addr_ph; $("#fPhone").placeholder=T[lang].f_phone_ph; $("#wheelLockT").textContent=T[lang].wheel_lock; $("#wheelReset").textContent=T[lang].wheel_reset; if(wheelUsed) lockWheel();};
try{const pa=sessionStorage.getItem("hl_add"); if(pa){sessionStorage.removeItem("hl_add"); order["5-"+pa]=(order["5-"+pa]||0)+1;}}catch(e){}
render();
