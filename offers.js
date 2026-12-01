// DEMO: nothing here sends anything, opens WhatsApp or calls a phone number.
// Edit offer names, items and prices in OFFERS below. Prices are made up.
const L = {
ar:{
 strip:"موقع تجريبي (Sample) لمطعم خيالي، مش موقع رسمي لأي مطعم. الأسماء والأسعار أمثلة فقط.",
 brand:"الحلقة لسمك", nav_menu:"المنيو", nav_wheel:"عجلة الحظ", nav_offers:"العروض", nav_hours:"المواعيد", nav_contact:"تواصل",
 title:"العروض (تجريبية)", hint:"أمثلة لعروض ووجبات بأسعارها. الأسعار من عندي.",
 incl:"العرض فيه", was:"بدل", now:"بس", save:"وفّر", cur:"جنيه", tag:"عرض تجريبي", offerno:"عرض رقم",
 pz_title:"جوايز عجلة الحظ", pz_sub:"الجوايز دي بتطلع من العجلة في الصفحة الرئيسية. كل لفة بتطلع قسيمة بكود تجريبي، إلا «حظ أوفر المرة القادمة» و«جرّب تاني».",
 pz_cta:"روح للعجلة", add:"ضيف للورقة", code_l:"الكود", pz_code:"كود تجريبي للعرض بس، مش شغال.",
 foot:"Sample website for demonstration only. Fictional restaurant, not an official website. العروض والأسعار والكوبونات كلها تجريبية.", credit:"", dateword:"القاهرة"
},
en:{
 strip:"Sample website (Sample) for a fictional restaurant, not an official website. Names and prices are examples only.",
 brand:"Al Halaqa Fish House", nav_menu:"Menu", nav_wheel:"Lucky wheel", nav_offers:"Offers", nav_hours:"Hours", nav_contact:"Contact",
 title:"Offers (sample)", hint:"Example deals and combos with prices. The prices are made up.",
 incl:"INCLUDES", was:"was", now:"only", save:"save", cur:"EGP", tag:"SAMPLE OFFER", offerno:"Offer no.",
 pz_title:"Lucky wheel prizes", pz_sub:"These prizes come from the wheel on the home page. Each spin prints a voucher with a demo code, except \"Better luck next time\" and \"Try again\".",
 pz_cta:"Go to the wheel", add:"Add to slip", code_l:"CODE", pz_code:"Demo code for show only, it does not work.",
 foot:"Sample website for demonstration only. Fictional restaurant, not an official website. All offers, prices and coupons are samples.", credit:"", dateword:"Cairo"
}};
// [arabic name, english name, arabic note, english note, items [ar,en], was price, offer price]
const OFFERS = [
 ["وجبة العيلة","Family feast","لـ ٣ إلى ٤ أفراد","For 3 to 4 people",[["١ كيلو بلطي","1 kg tilapia"],["جمبري مقلي","Fried shrimp"],["طحينة لارج","Large tahini"],["سلطة لارج","Large salad"],["بطاطس محمرة","Fries"],["٤ عيش بلدي","4 baladi bread"]],740,620],
 ["غدا الشغل","Work lunch","لفرد واحد","For one",[["سيدية سمك","Fish sayadiya"],["شوربة سمك","Fish soup"],["ليمون بالنعناع","Lemon mint"]],355,290],
 ["ليلة الجمبري","Shrimp night","لاتنين","For two",[["جمبري مشوي","Grilled shrimp"],["صيادية جمبري","Shrimp sayadiya"],["سلطة لارج","Large salad"],["٢ عصير برتقال","2 orange juice"]],800,690],
 ["طبق السردين","Sardine plate","أخف عرض عندنا","The lightest deal",[["١ كيلو سردين","1 kg sardines"],["طحينة","Tahini"],["سلطة خضراء","Green salad"],["بطاطس محمرة","Fries"],["٢ عيش بلدي","2 baladi bread"]],305,249],
 ["جمعة السمك","Friday fish","الجمعة بس","Fridays only",[["١ كيلو دنيس","1 kg sea bream"],["أرز بالمأكولات البحرية","Seafood rice"],["طحينة لارج","Large tahini"],["٣ مياه","3 water"]],845,720],
 ["عرض كاسة حظ","Lucky combo","خصم ٢٠٪ على كل الطلب","20% off the whole order",[["خصم 20%","20% off"],["طحينة لارج هدية","Free large tahini"],["سلطة لارج هدية","Free large salad"]],null,null]
];
const PRIZES = [["خصم 20%","20% off"],["طحينة لارج هدية","Free large tahini"],["سلطة لارج هدية","Free large salad"],["خصم 15%","15% off"],["خصم 10%","10% off"],["خصم 5%","5% off"],["حظ أوفر المرة القادمة","Better luck next time"],["جرّب تاني","Try again"]];
let lang="ar"; try{lang=localStorage.getItem("hl_lang")||"ar";}catch(e){}
const $=s=>document.querySelector(s);
const nf=n=>n.toLocaleString(lang==="ar"?"ar-EG":"en-US");
function render(){
  const t=L[lang], a=lang==="ar", i=a?0:1;
  document.documentElement.lang=lang; document.documentElement.dir=a?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t[el.dataset.i18n]; if(typeof v==="string") el.textContent=v;});
  document.title=t.nav_offers+" | "+t.brand; $("#langBtn").textContent=a?"English":"عربي";
  $("#dateline").textContent=t.dateword+" · "+new Date().toLocaleDateString(a?"ar-EG":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  $("#offerGrid").innerHTML=OFFERS.map((o,n)=>{
    const price=o[6]?`<div class="of-price"><s>${t.was} ${nf(o[5])}</s><b>${nf(o[6])}</b><span>${t.cur} ${t.now}</span><em>${t.save} ${nf(o[5]-o[6])}</em></div><button type="button" class="of-add" data-add="${n}">${t.add}</button>`:`<div class="of-code"><small>${t.code_l}</small><b dir="ltr">DEMO-LUCKY</b><span>${t.pz_code}</span></div><div class="of-price"><b class="pct">${a?"٢٠٪":"20%"}</b><span>${a?"خصم":"off"}</span></div>`;
    return `<article class="of"><p class="of-tag">${t.tag} · ${t.offerno} ${nf(n+1)}</p><h3>${o[i]}</h3><p class="of-for">${o[2+i]}</p><p class="of-l">${t.incl}</p><ul>${o[4].map(x=>`<li>${x[i]}</li>`).join("")}</ul>${price}</article>`;}).join("");
  document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{try{sessionStorage.setItem("hl_add",b.dataset.add);}catch(e){} location.href="index.html#slip";});
  $("#pzRow").innerHTML=PRIZES.map(p=>`<span class="pz">${p[i]}</span>`).join("")+`<p class="pz-note">${t.pz_code}</p>`;
}
$("#langBtn").onclick=()=>{ lang=lang==="ar"?"en":"ar"; try{localStorage.setItem("hl_lang",lang);}catch(e){} render(); };
render();
