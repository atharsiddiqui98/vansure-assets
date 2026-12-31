/* Vansure ad landing pages, version 2 (Dec 2026). Works with lp-v2.css.
   Draws the page into #vs-lp, replacing what the first version drew. The wording for each product is
   in D below, unchanged from the first version. The page picks its product from its own address
   (a page whose address contains "super-visa" shows the Super Visa copy). */
(function(){
var doc=document,html=doc.documentElement,root=doc.getElementById("vs-lp");
function done(){html.classList.add("lp2-on","lp2-ready");window.lp2Ready=true}
if(!root||root.getAttribute("data-lp2")){done();return}
var A="https://cdn.jsdelivr.net/gh/atharsiddiqui98/vansure-assets@8fb5bbe716026dbc564d2b9c70fbfbab0450e4a1/";
var V="https://cdn.jsdelivr.net/gh/atharsiddiqui98/vansure-assets@c33e51ee7224f877d19b99fe8c41da18d35a1420/";
var W="https://cdn.prod.website-files.com/6941bdd7b10f9c5c55445ce4/";
var LIC="Licensed BC insurance agency",ADV="Advisor support included";
var ASK=["Someone to ask","A licensed insurance advisor can explain the policy wording before you buy."];
var PRE=["Are pre-existing conditions covered?","It depends on the plan and on how stable the condition has been. Read the policy wording, and ask an advisor if you are unsure before you buy."];
var D={
"super-visa":{q:"super-visa",art:"super-visa",badge:"Super Visa Insurance",h1:"Super Visa insurance for your parents and grandparents.",
sub:"Get a quote online for the medical coverage a Super Visa application needs. A licensed insurance advisor helps you choose the plan and confirms it meets IRCC's requirements.",
cta:"Get my quote",pts:[LIC,"Built around IRCC's requirements",ADV],
eye:"Why start here",h2:"One less thing between you and their visit",lead:"A Super Visa application needs proof of private medical insurance. We help you get the right coverage in place.",
cards:[["Meets the requirements","Your advisor confirms the plan meets IRCC's current Super Visa insurance rules."],["Proof for the application","Once the policy is in place, you receive the proof of insurance to submit with the application."],["Help in plain language","A licensed insurance advisor answers your questions before you commit to a plan."]],
steps:[["Enter their details","Ages, travel dates and the coverage you are looking for."],["Get your quote online","See Super Visa insurance options for your parents or grandparents."],["Confirm with an advisor","A licensed insurance advisor checks the plan against the requirements and helps you put it in place."]],
faq:[["What does IRCC require?","IRCC sets minimum requirements for the amount of coverage, how long it lasts and who can issue it. Your advisor will confirm the plan meets them, and you can check the current rules on the IRCC website."],["What if the visa is refused?","Many plans refund the premium if the visa is refused. Ask your advisor to confirm this for the plan you choose."]],
vee:"Super Visa insurance is the medical coverage parents and grandparents need for a Super Visa.",ch:"Get your Super Visa insurance quote",cp:"Start online, then confirm the plan with a licensed insurance advisor."},
"visitor":{q:"visitor",art:"visitor-to-canada",badge:"Visitor to Canada Insurance",h1:"Emergency medical coverage for family visiting Canada.",
sub:"Visitors to Canada are generally not covered by provincial health plans. Get a quote online for emergency medical coverage for parents, relatives, friends or new arrivals.",
cta:"Get my quote",pts:[LIC,"Emergency medical coverage",ADV],
eye:"Why start here",h2:"A visit should be remembered for the right reasons",lead:"Without coverage, a visitor pays the full cost of medical care in Canada. A visitor plan helps with those costs.",
cards:[["Hospital and doctor care","Emergency medical costs if your visitor gets sick or hurt during the stay."],["Dates that match the visit","Choose coverage for the length of their stay."],ASK],
steps:[["Enter the visit details","Your visitor's age, arrival date and length of stay."],["Get your quote online","See visitor to Canada insurance options for the trip."],["Put coverage in place","Choose a plan, with a licensed insurance advisor available for questions."]],
faq:[["Can I buy it after they arrive?","Often yes, but a waiting period usually applies when coverage is bought after arrival. Arranging it before they travel avoids that."],PRE],
vee:"Visitor to Canada insurance covers emergency medical costs for people visiting Canada.",ch:"Get your visitor insurance quote",cp:"Start online. A licensed insurance advisor is available if you have questions."},
"travel":{q:"travel",art:"travel",badge:"Travel Insurance",h1:"Travel insurance for your next trip, quoted online in minutes.",
sub:"Emergency medical and trip protection for travel outside Canada. Get your quote online, with a licensed insurance advisor on hand if you have questions.",
cta:"Get my quote",pts:[LIC,"Emergency medical coverage","Trip interruption protection"],
eye:"Why start here",h2:"A hospital bill abroad shouldn't ruin the trip",lead:"Provincial health plans generally pay only a small part of medical bills outside Canada. Travel insurance is there for the rest.",
cards:[["Emergency medical","Hospital, doctor and ambulance costs if you get sick or hurt while you're away."],["Trip protection","Help with costs if your trip is interrupted for a covered reason."],ASK],
steps:[["Enter your trip details","Where you are going, your travel dates and who is travelling."],["Get your quote online","See travel insurance options for your trip."],["Travel covered","Choose your plan, and ask a licensed insurance advisor anything first."]],
faq:[PRE,["When should I buy travel insurance?","Before you leave Canada. Coverage needs to be in place before your trip starts."]],
vee:"Travel insurance covers emergency medical costs and trip problems while you're away.",ch:"Get your travel insurance quote",cp:"Start online. A licensed insurance advisor is available if you have questions."},
"critical-illness":{q:"critical-illness",art:"critical-illness",badge:"BC Critical Illness Insurance",h1:"See real critical illness insurance rates in minutes.",
sub:"Critical illness insurance pays a lump sum if you are diagnosed with a covered condition. Compare rates from Canadian insurers online, then review them with a licensed insurance advisor.",
cta:"See my rates",pts:[LIC,"A lump sum paid to you",ADV],
eye:"Why start here",h2:"Money to lean on while you recover",lead:"A serious diagnosis can mean time off work and costs you did not plan for. The payout is yours to use however you need.",
cards:[["Paid to you","The lump sum goes to you, not to a lender or a clinic."],["Use it your way","Mortgage payments, treatment costs, travel for care or time off work."],["Clear on what's covered","Your advisor walks you through the covered conditions and definitions before you apply."]],
steps:[["Answer a few questions","Your age, the coverage amount and the type of plan you have in mind."],["Compare rates online","See critical illness rates from Canadian insurers side by side."],["Review with an advisor","A licensed insurance advisor checks the fit and helps you apply if you choose to."]],
faq:[["What conditions are covered?","Each policy lists its covered conditions and how it defines them. Cancer, heart attack and stroke are commonly included, but the wording varies by insurer, so check the policy."],["Is there a waiting period?","Most policies have a survival period after diagnosis, and some conditions have their own waiting periods. Your advisor will explain how they work in the policy you choose."]],
vee:"Critical illness insurance pays a lump sum if you are diagnosed with a covered condition.",ch:"See what critical illness coverage would cost you",cp:"Compare rates from Canadian insurers online, then review them with a licensed insurance advisor."},
"disability":{q:"disability",art:"disability",badge:"BC Disability Insurance",h1:"Protect your income if you can't work.",
sub:"Disability insurance replaces part of your income if an illness or injury stops you from working. Tell us about your work and a licensed insurance advisor will prepare your options.",
cta:"Request my quote",pts:[LIC,"Built around your occupation",ADV],
eye:"Why start here",h2:"Your income pays for everything else",lead:"Rent or mortgage, groceries and bills keep coming when a paycheque stops. Disability coverage pays a monthly benefit while you can't work.",
cards:[["A monthly benefit","Paid to you while you are unable to work, as set out in your policy."],["Fits your job","Coverage is priced around your occupation, your income and the waiting period you pick."],["Your own policy","Coverage you own is not tied to one employer."]],
steps:[["Tell us about your work","Your occupation, income and the coverage you are looking for."],["We prepare your options","A licensed insurance advisor looks at plans from Canadian insurers that suit your occupation."],["Review together","Go through the options with your advisor and apply if you choose to."]],
faq:[["How much of my income can I cover?","Policies replace part of your income, not all of it. The amount depends on your earnings, your occupation and the insurer."],["I have coverage at work. Do I need my own?","Workplace coverage usually ends when you leave the job, and it may not cover all of your income. An advisor can compare it with a policy you own."]],
vee:"Disability insurance replaces part of your income if an illness or injury stops you from working.",ch:"Find out what protecting your income would cost",cp:"Request your quote online and review your options with a licensed insurance advisor."},
"mortgage":{q:"mortgage-protection",art:"mortgage-protection",badge:"BC Mortgage Protection",h1:"Protect your mortgage with coverage you own.",
sub:"Compare real rates online for coverage meant to keep your mortgage paid if you die or can't work. A licensed insurance advisor helps you build it from life, critical illness and disability coverage.",
cta:"See my rates",pts:[LIC,"Your policy, not your lender's",ADV],
eye:"Why start here",h2:"Your home, protected on your terms",lead:"Mortgage insurance from a lender is optional. A policy you own works differently.",
cards:[["You choose who is paid","A life policy you own pays the people you name, not the lender."],["The payout holds steady","It stays the same while the policy is in force, even as your mortgage balance falls."],["It moves with you","Your policy isn't tied to one lender, so it stays in place if you switch or renew elsewhere."]],
steps:[["Answer a few questions","Your age, your mortgage and the coverage you have in mind."],["Compare rates online","See rates from Canadian insurers side by side."],["Review with an advisor","A licensed insurance advisor checks the fit and helps you apply if you choose to."]],
faq:[["Do I have to take my lender's mortgage insurance?","No. Mortgage insurance from a lender is optional, and you don't need it to get a mortgage."],["What does mortgage protection include at Vansure?","It can combine life, critical illness and disability coverage. Your advisor helps you decide which parts you need."]],
vee:"Mortgage protection is coverage meant to keep your mortgage paid if you die or cannot work.",ch:"See what protecting your mortgage would cost",cp:"Compare rates from Canadian insurers online, then review them with a licensed insurance advisor."},
"life":{q:"life",art:"term-life",badge:"BC Term Life Insurance",h1:"See real BC term life insurance rates in minutes.",
sub:"Answer a few questions and compare term life rates from Canadian insurers online. A licensed insurance advisor then reviews your options with you before you decide anything.",
cta:"See my rates",pts:[LIC,"10, 15, 20 or 30 year terms",ADV],
eye:"Why start here",h2:"Coverage for the years that matter most",lead:"Term life gives your family a one-time payment if you die during the term. It is usually the lowest-cost way to put a large amount of coverage in place.",
cards:[["Real rates on screen","You see actual prices online, not a form that only promises a call back."],["Matched to your timeline","Choose a term that lasts as long as your mortgage, or until your kids are on their own."],["Advice, not pressure","A licensed insurance advisor explains the options in plain language. The decision stays yours."]],
steps:[["Answer a few questions","Your age, the coverage amount and the term length you have in mind."],["Compare rates online","See term life rates from Canadian insurers side by side."],["Review with an advisor","A licensed insurance advisor checks the fit and helps you apply if you choose to."]],
faq:[["Will I need a medical exam?","It depends. Many term life applications include health and lifestyle questions, and some need more underwriting depending on your age, the amount and the insurer's rules."],["Is the payout taxable?","In most cases, no. The person who receives a life insurance payout after someone dies usually does not pay income tax on it. This is general information, not tax advice."]],
vee:"Term life insurance covers you for a set number of years, such as 10, 20 or 30.",ch:"See what term life would cost you",cp:"Compare rates from Canadian insurers online, then review them with a licensed insurance advisor."}
};
/* What version 2 adds for each product: the one-sentence hero line (approved 30 Dec 2026), card icons, the two floating labels on the hero picture,
   whether live rates are shown online (only life, critical illness and mortgage protection), and
   whether the life-insurer partner strip is shown. */
var X={
"life":{sub:"Compare term life rates from Canadian insurers online, then review them with a licensed insurance advisor.",ic:["tag","calendar","chat"],chips:["Rates from Canadian insurers","Licensed advisor review"],rates:true,partners:true},
"critical-illness":{sub:"Compare rates online for coverage that pays a lump sum if you are diagnosed with a covered condition.",ic:["wallet","heart","doc"],chips:["Rates from Canadian insurers","Licensed advisor review"],rates:true,partners:true},
"mortgage":{sub:"Compare real rates online for coverage meant to keep your mortgage paid if you die or can't work.",ic:["users","wallet","home"],chips:["A policy you own","Licensed advisor review"],rates:true,partners:true},
"disability":{sub:"Coverage that replaces part of your income if an illness or injury stops you from working.",ic:["wallet","briefcase","doc"],chips:["Built around your work","Licensed advisor review"],rates:false,partners:true},
"travel":{sub:"Emergency medical and trip protection for travel outside Canada.",ic:["heart","plane","chat"],chips:["Emergency medical","Quote online"],rates:false,partners:false},
"visitor":{sub:"Get a quote online for emergency medical coverage for parents, relatives, friends or new arrivals.",ic:["heart","calendar","chat"],chips:["Emergency medical","Quote online"],rates:false,partners:false},
"super-visa":{sub:"Get a quote online for the medical coverage a Super Visa application needs.",ic:["check","doc","chat"],chips:["Built around IRCC's rules","Licensed advisor review"],rates:false,partners:false}
};
var P={
check:'<path d="M20 6L9 17l-5-5"/>',
tag:'<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
chat:'<path d="M4 5h16v11H9l-5 4V5z"/>',
wallet:'<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zm0 0V6a2 2 0 0 1 2-2h11"/><circle cx="16.5" cy="13.5" r="1.2"/>',
heart:'<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>',
doc:'<path d="M6 3h8l4 4v14H6V3z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 15c3 0 5 2 5 5"/>',
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
plane:'<path d="M21 3L3 10l7 3 3 7 8-17z"/><path d="M10 13l5-5"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'
};
function ic(n,size){return '<svg width="'+(size||24)+'" height="'+(size||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||P.check)+"</svg>"}
try{
var path=location.pathname.toLowerCase(),key="life";
for(var k in D){if(path.indexOf(k)>-1){key=k;break}}
var d=D[key],x=X[key]||X.life,url="https://app.vansure.ca/quote/"+d.q;
/* Carry the ad's utm tags into the quote link so each lead shows which ad it came from. */
try{var qs=new URLSearchParams(location.search),keep=["lp="+d.q];qs.forEach(function(v,n){if(/^utm_[a-z]+$/.test(n))keep.push(encodeURIComponent(n)+"="+encodeURIComponent(v))});url+="?"+keep.join("&")}catch(e){}
function btn(c,loc){return '<a class="lp2-btn'+(c||"")+'" href="'+url+'" data-lp-cta="'+loc+'">'+d.cta+ic("arrow",20)+"</a>"}
var faq=d.faq.concat([["Do I have to buy anything?","No. The quote is free and there is no obligation."],["What happens to my information?",'It is used to prepare your quote and to contact you about it. See our <a href="/privacy">Privacy Policy</a> for the details.']]);
/* The top bar is a plain div on purpose: the site's menu script attaches its phone menu button to the first <header> it finds, and a landing page has no menu. */
var h='<div class="lp2-top" role="banner"><div class="lp2-w"><img class="lp2-logo" src="'+W+'698989c791bc7a5909838b7e_vansure%20(1000%20x%20300%20px)%20(2).svg" alt="Vansure Insurance" width="124" height="37"><div class="lp2-topr"><span class="lp2-lic">'+LIC+'</span><a class="lp2-tel" href="tel:+17788927800">'+ic("phone",18)+"(778) 892-7800</a></div></div></div>";
h+='<section class="lp2-hero"><div class="lp2-w"><div class="lp2-in"><span class="lp2-badge"><i></i>'+d.badge+"</span><h1>"+d.h1+'</h1><p class="lp2-sub">'+(x.sub||d.sub)+'</p><div class="lp2-act">'+btn("","hero")+"<small><b>Free quote. No obligation.</b>"+(x.rates?"About two minutes.":"A licensed insurance advisor is on hand.")+'</small></div><ul class="lp2-pts">'+d.pts.map(function(p){return "<li>"+ic("check",20)+p+"</li>"}).join("")+"</ul></div>";
h+='<div class="lp2-stage"><img class="lp2-art" src="'+A+"img/product/hero-"+d.art+'.svg" alt="" width="656" height="400"><span class="lp2-chip lp2-c1">'+ic("check",26)+x.chips[0]+'</span><span class="lp2-chip lp2-c2">'+ic("chat",26)+x.chips[1]+"</span></div></div></section>";
if(x.partners){h+='<section class="lp2-trust" aria-label="Insurance partners"><div class="lp2-w"><p>Backed by trusted Canadian insurance partners</p><div class="lp2-logos"><img src="'+W+'6a41c80f9403cdbcaeaac97f_ivari-ivari_is_bringing_even_more_value_to_life_insurance_by_pai.jpg" alt="ivari" width="104" height="34" loading="lazy"><img src="'+W+'6958d17862c6f2ee9d39e107_Equitable_Life_logo.png" alt="Equitable Life" width="104" height="34" loading="lazy"><img src="'+W+'6958d1780c6553cc6947604c_beneva.png" alt="Beneva" width="104" height="34" loading="lazy"><img src="'+W+'6958d1789bb5bf97627ce94e_desjardins.svg" alt="Desjardins" width="104" height="34" loading="lazy"></div></div></section>'}
h+='<section class="lp2-sec"><div class="lp2-w"><div class="lp2-rv"><span class="lp2-eye">'+d.eye+'</span><h2 class="lp2-h2">'+d.h2+'</h2><p class="lp2-lead">'+d.lead+'</p></div><div class="lp2-grid">'+d.cards.map(function(c,i){return '<div class="lp2-card lp2-rv" style="--i:'+i+'"><div class="lp2-ico">'+ic(x.ic[i],26)+"</div><h3>"+c[0]+"</h3><p>"+c[1]+"</p></div>"}).join("")+"</div></div></section>";
h+='<section class="lp2-sec lp2-alt"><div class="lp2-w"><div class="lp2-rv"><span class="lp2-eye">How Vansure works</span><h2 class="lp2-h2">Three steps, start to finish</h2></div><ol class="lp2-steps lp2-rv">'+d.steps.map(function(s,i){return '<li class="lp2-step lp2-rv" style="--i:'+(i+1)+'"><span class="lp2-num">'+(i+1)+"</span><h3>"+s[0]+"</h3><p>"+s[1]+"</p></li>"}).join("")+'</ol><div class="lp2-mid lp2-rv">'+btn("","steps")+"</div></div></section>";
h+='<section class="lp2-sec"><div class="lp2-w lp2-faqw"><div class="lp2-rv"><span class="lp2-eye">FAQ</span><h2 class="lp2-h2">Quick answers before you start</h2><aside class="lp2-vee" aria-label="Vee explains"><img src="'+V+'img/learn/teacher-vee-crop-240.webp" alt="" width="84" height="84" loading="lazy"><div><b>Vee explains</b><p>'+d.vee+'</p></div></aside></div><div class="lp2-faq lp2-rv">'+faq.map(function(f){return "<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>"}).join("")+"</div></div></section>";
h+='<section class="lp2-close"><div class="lp2-w"><div class="lp2-close-card lp2-rv"><h2>'+d.ch+"</h2><p>"+d.cp+"</p>"+btn(" lp2-btn-w","closing")+"<small>Free quote. No obligation.</small></div></div></section>";
h+='<footer class="lp2-foot"><div class="lp2-w"><p>Vansure Insurance Services Ltd. is a licensed insurance agency regulated by the Insurance Council of British Columbia. Vansure is not an insurer. Coverage is underwritten and issued by licensed insurance companies, and any rates or quotes shown are subject to underwriting and insurer approval.</p><p>#209\u201311950 80th Ave, Delta, BC V4C 6P6 \u00b7 \u00a9 2026 Vansure Insurance Services Ltd.</p><p><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Use</a><a href="/disclosure">Disclosure &amp; Conduct</a></p></div></footer>';
root.setAttribute("data-lp2","1");
root.className="vs-lp lp2";
root.innerHTML=h;
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
root.classList.add("lp2-js");
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target)}})},{threshold:.12});
root.querySelectorAll(".lp2-rv").forEach(function(el){io.observe(el)});
/* Safety: never leave anything hidden if the page sits in a background tab or the watcher stalls. */
setTimeout(function(){root.querySelectorAll(".lp2-rv").forEach(function(el){if(el.getBoundingClientRect().top<window.innerHeight)el.classList.add("is-in")})},2500);
}
}catch(e){html.classList.remove("lp2-on");window.lp2Ready=true;return}
done();
})();
