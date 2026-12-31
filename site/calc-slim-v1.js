/* Vansure calculators: slimmer layout (v1). Works with calc-slim-v1.css.
   It rearranges what the calculator embed already built: explanations go behind (i) buttons,
   the less-used inputs go under "More details" (with a line saying what is still counted),
   and the sections under the calculator become closed rows.
   It does not touch the calculation, the wording of the results, or analytics. */
(function(){
var doc=document,html=doc.documentElement,root=doc.getElementById('vcx'),box=doc.getElementById('vcx-groups');
function done(){html.classList.add('vcs-on','vcs-ready');window.vcsReady=true}
if(!root||!box||root.getAttribute('data-vcs')){done();return}
root.setAttribute('data-vcs','1');

/* Per calculator: the inputs that stay in view, and how the
   tucked-away inputs are named in the "Also counted" line. */
var TOOLS={
'life-insurance-calculator':{
keep:['income','years','mortgage','debts','existing'],
none:'Nothing else is counted yet. Add education, final expenses, savings or RRSPs here.',
sum:[
{name:'education',get:function(v){return v('kids')*v('edu')}},
{name:'final expenses',get:function(v){return v('final')}},
{name:'savings and TFSA',get:function(v){return v('savings')}},
{name:'RRSP',get:function(v){return v('rrsp')}}
]},
'critical-illness-calculator':{
keep:['months','lost','extra','once'],
none:'Nothing else is counted yet. Add other income, debts, coverage you have or savings here.',
sum:[
{name:'other income',get:function(v){return v('other')},per:' a month'},
{name:'debts to clear',get:function(v){return v('debts')}},
{name:'coverage you have',get:function(v){return v('existing')}},
{name:'savings',get:function(v){return v('savings')}}
]},
'mortgage-protection-calculator':{
keep:['balance','payment','years','people','income'],
none:'Nothing else is counted yet. Add coverage you already have here.',
sum:[
{name:'life insurance you have',get:function(v){return v('exLife')}},
{name:'critical illness coverage you have',get:function(v){return v('exCi')}},
{name:'disability coverage you have',get:function(v){return v('exDi')},per:' a month'}
]},
'mortgage-affordability-calculator':{
keep:['income','debts','down','rate','years'],
none:'No home costs are counted yet. Add property tax, heating or strata fees here.',
sum:[
{name:'property tax',get:function(v){return v('tax')},per:' a year'},
{name:'heating',get:function(v){return v('heat')},per:' a month'},
{name:'strata fees',get:function(v){return v('condo')},per:' a month'}
]}
};
var cfg=TOOLS[root.getAttribute('data-tool')]||null;

function el(tag,cls,txt){var e=doc.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function fieldId(f){var n=f.querySelector('.vcx-num'),l=f.querySelector('.vcx-flabel');return n&&n.id?n.id.replace('vcx-n-',''):(l&&l.id?l.id.replace('vcx-l-',''):'')}
function val(id){var n=doc.getElementById('vcx-n-'+id);if(!n)return 0;var x=parseFloat(String(n.value).replace(/[^0-9.]/g,''));return isNaN(x)?0:x}
function money(n){return '$'+Math.round(n).toLocaleString('en-CA')}
var uid=0;

try{
/* 1. The inputs sit in one card. The phone estimate strip stays outside it, above. */
var card=el('div','vcs-card'),kids=[].slice.call(box.children);
kids.forEach(function(k){if(!(k.classList&&k.classList.contains('vcx-sticky')))card.appendChild(k)});
box.appendChild(card);

/* 2. Explanations behind (i) buttons */
var fields=[].slice.call(box.querySelectorAll('.vcx-field'));
fields.forEach(function(f){
if(f.querySelector('.vcx-seg'))f.classList.add('vcs-seg');
var hint=f.querySelector(".vcx-hint:not([id^='vcx-d-'])"),lab=f.querySelector('label,.vcx-flabel'),rng=f.querySelector('input[type=range]');
if(!hint||!lab||!hint.textContent.trim())return;
if(!hint.id)hint.id='vcs-h-'+(++uid);
var b=el('button','vcs-i','i');b.type='button';
b.setAttribute('aria-label','About: '+lab.textContent.trim());
b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',hint.id);
b.addEventListener('click',function(){var open=f.classList.toggle('vcs-open');b.setAttribute('aria-expanded',open?'true':'false')});
if(rng&&rng.nextSibling){f.insertBefore(b,rng.nextSibling)}else{f.appendChild(b)}
});

/* 3. Less-used inputs under "More details" */
if(cfg&&cfg.keep){
var extra=fields.filter(function(f){var id=fieldId(f);return id&&cfg.keep.indexOf(id)<0});
if(extra.length){
var wrap=el('div','vcs-more'),btn=el('button','vcs-more-btn','More details ('+extra.length+')'),sum=el('p','vcs-more-sum'),panel=el('div','vcs-panel');
btn.type='button';panel.id='vcs-panel';panel.hidden=true;sum.id='vcs-sum';
btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','vcs-panel');btn.setAttribute('aria-describedby','vcs-sum');
extra.forEach(function(f){panel.appendChild(f)});
wrap.appendChild(btn);wrap.appendChild(sum);wrap.appendChild(panel);card.appendChild(wrap);
var writeSum=function(){
if(!cfg.sum){sum.hidden=true;return}
var parts=[];cfg.sum.forEach(function(s){var n=s.get(val);if(n>0)parts.push(s.name+' '+money(n)+(s.per||''))});
sum.textContent=parts.length?'Also counted in your estimate: '+parts.join(', ')+'.':(cfg.none||'Nothing else is counted yet.');
};
writeSum();
box.addEventListener('input',writeSum);box.addEventListener('focusout',writeSum);
btn.addEventListener('click',function(){
var open=panel.hidden;panel.hidden=!open;sum.hidden=open;
btn.setAttribute('aria-expanded',open?'true':'false');
btn.textContent=open?'Fewer details':'More details ('+extra.length+')';
});
}
}

/* 4. Sections under the calculator become closed rows */
function collapse(card){
var h=card.querySelector('h2');if(!h||h.querySelector('.vcs-tog'))return;
var body=el('div','vcs-body'),n=h.nextSibling;body.id='vcs-b-'+(++uid);body.hidden=true;
while(n){var nx=n.nextSibling;body.appendChild(n);n=nx}
card.appendChild(body);
var t=el('button','vcs-tog',h.textContent);t.type='button';t.setAttribute('aria-expanded','false');t.setAttribute('aria-controls',body.id);
h.textContent='';h.appendChild(t);
t.addEventListener('click',function(){var open=body.hidden;body.hidden=!open;t.setAttribute('aria-expanded',open?'true':'false')});
}
var cards=root.querySelectorAll('section.vcx-card');
for(var i=0;i<cards.length;i++){
if(cards[i].querySelector('.vcx-rel')){cards[i].classList.add('vcs-rel')}
else if(cards[i].querySelector('.vcx-chart,.vcx-chartbox')){cards[i].classList.add('vcs-keep')}
else{collapse(cards[i])}
}
/* The FAQ block moves itself into the calculator; it may sit inside or beside it. */
var faq=doc.getElementById('vfq');
if(faq){
var disc=root.querySelector('.vcx-disc');
if(!root.contains(faq)&&disc&&disc.parentNode)disc.parentNode.insertBefore(faq,disc);
var first=faq.querySelector('.vfq-item.is-open .vfq-question');if(first)first.click();
collapse(faq);
}
}catch(e){
/* Anything unexpected: fall back to the original layout. */
html.classList.remove('vcs-on');window.vcsReady=true;return;
}
done();
})();
