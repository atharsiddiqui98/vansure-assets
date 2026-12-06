import re,sys
SRC='/home/claude/vansure-assets/img/about/vancouver-skyline-day.svg'
def build(mode):
    s=open(SRC).read()
    navy=['#20334C','#2C4462','#22395A','#3A587A','#2F4D70']
    defs='<defs><radialGradient id="kg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#00A59D" stop-opacity=".30"/><stop offset=".55" stop-color="#00A59D" stop-opacity=".12"/><stop offset="1" stop-color="#00A59D" stop-opacity="0"/></radialGradient>'
    defs+='<linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCEEEF"/><stop offset="1" stop-color="#B9D9DB"/></linearGradient><linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D1D3"/><stop offset="1" stop-color="#86B9BC"/></linearGradient>'
    defs+='<linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9EEEB"/><stop offset="1" stop-color="#A2DCD8"/></linearGradient><linearGradient id="cld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DDECEE"/></linearGradient>'
    defs+='<linearGradient id="tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2CCFC5"/><stop offset=".45" stop-color="#00A59D"/><stop offset="1" stop-color="#00756F"/></linearGradient>'
    defs+='<linearGradient id="td" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14A39B"/><stop offset=".45" stop-color="#007A74"/><stop offset="1" stop-color="#00534F"/></linearGradient>'
    defs+='<linearGradient id="wh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#F4F8F9"/><stop offset="1" stop-color="#CFDDE2"/></linearGradient>'
    lighten={'#20334C':('#3A5680','#20334C','#14233A'),'#2C4462':('#4A6893','#2C4462','#1D3050'),'#22395A':('#3F5D88','#22395A','#162844'),'#3A587A':('#5B7BA3','#3A587A','#294262'),'#2F4D70':('#4F7098','#2F4D70','#213957')}
    for i,c in enumerate(navy):
        a,b,d=lighten[c]
        defs+='<linearGradient id="n%d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="%s"/><stop offset=".45" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient>'%(i,a,b,d)
    defs+='<filter id="kb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="kb8" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="9"/></filter></defs>'
    s=s.replace('</style>','</style>'+defs,1)
    # glow
    s=re.sub(r'<g class="vsk-glow">.*?</g>','<g class="vsk-glow"><circle cx="700" cy="380" r="250" fill="url(#kg)"/></g>',s,flags=re.S)
    # mountains
    s=s.replace('fill="#C4E0E1"','fill="url(#m1)" stroke="#DCEEEF" stroke-width="10" stroke-linejoin="round"').replace('fill="#96C4C6"','fill="url(#m2)" stroke="#A9D1D3" stroke-width="10" stroke-linejoin="round"')
    s=re.sub(r'(<path d="M\d+ \d+l34 44-24-8-18 16-22-12Z" fill="#fff")',r'\1 stroke="#fff" stroke-width="5" stroke-linejoin="round"',s)
    # buildings: first rect in each vsk-b group
    def bld(m):
        x,y,w,h,f=float(m.group(2)),float(m.group(3)),float(m.group(4)),float(m.group(5)),m.group(6)
        teal=f in('#007A74','#00A59D')
        if mode=='A':
            fill='url(#td)' if teal else 'url(#n%d)'%navy.index(f)
            extra='<rect x="%g" y="%g" width="5" height="%g" rx="2.5" fill="#fff" opacity=".16"/>'%(x+5,y+10,h-22)
            stroke=''
        else:
            fill='url(#tl)' if teal else 'url(#wh)'
            extra='<rect x="%g" y="%g" width="5" height="%g" rx="2.5" fill="#fff" opacity=".7"/>'%(x+5,y+10,h-22)
            stroke=' stroke="#BFD2D8" stroke-width="1.2"'
        return m.group(1)+'<rect x="%g" y="%g" width="%g" height="%g" rx="12" fill="%s"%s/>'%(x,y,w,h+14,fill,stroke)+extra
    s=re.sub(r'(<g class="vsk-b(?: vsk-t)?" style="[^"]*">)<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="(#[0-9A-F]{6})"/>',bld,s)
    # tower side strips: drop
    s=s.replace('<rect x="603" y="380" width="9" height="360" fill="#22395A"/><rect x="654" y="380" width="9" height="360" fill="#22395A"/>','')
    # tower parts
    if mode=='A':
        s=s.replace('<rect x="597" y="372" width="72" height="8" fill="#3A587A"/>','<rect x="595" y="370" width="76" height="12" rx="6" fill="url(#n3)"/>')
        s=s.replace('<rect x="619" y="320" width="28" height="52" fill="#3A587A"/><rect x="619" y="320" width="7" height="52" fill="#2F4D70"/>','<rect x="619" y="316" width="28" height="58" fill="url(#n3)"/>')
        s=s.replace('<rect x="621" y="244" width="24" height="12" rx="2" fill="#3A587A"/>','<rect x="621" y="243" width="24" height="14" rx="5" fill="url(#n3)"/>')
    else:
        s=s.replace('<rect x="597" y="372" width="72" height="8" fill="#3A587A"/>','<rect x="595" y="370" width="76" height="12" rx="6" fill="url(#wh)" stroke="#BFD2D8"/>')
        s=s.replace('<rect x="619" y="320" width="28" height="52" fill="#3A587A"/><rect x="619" y="320" width="7" height="52" fill="#2F4D70"/>','<rect x="619" y="316" width="28" height="58" fill="url(#wh)" stroke="#BFD2D8"/>')
        s=s.replace('<rect x="621" y="244" width="24" height="12" rx="2" fill="#3A587A"/>','<rect x="621" y="243" width="24" height="14" rx="5" fill="url(#wh)" stroke="#BFD2D8"/>')
    s=s.replace('<path d="M615 320H651L672 294H594Z" fill="#007A74"/>','<path d="M615 320H651L672 294H594Z" fill="url(#td)" stroke="#00635E" stroke-width="4" stroke-linejoin="round"/>')
    s=s.replace('<rect x="588" y="270" width="90" height="24" rx="5" fill="#00A59D"/>','<rect x="586" y="268" width="94" height="28" rx="14" fill="url(#tl)"/><rect x="596" y="271" width="74" height="4" rx="2" fill="#fff" opacity=".35"/>')
    s=s.replace('<path d="M596 270H670L658 256H608Z" fill="#007A74"/>','<path d="M598 268H668L657 256H609Z" fill="url(#td)" stroke="#00635E" stroke-width="4" stroke-linejoin="round"/>')
    s=s.replace('<circle class="vsk-bl" cx="633" cy="182" r="3" fill="#00A59D"/>','<circle cx="633" cy="182" r="9" fill="#19C2B8" opacity=".35" filter="url(#kb)"/><circle class="vsk-bl" cx="633" cy="182" r="4" fill="#3FE6DD"/>')
    # windows
    if mode=='A':
        s=s.replace('<rect width="6" height="10" fill="#fff" opacity=".28"/>','<rect width="6" height="10" rx="2" fill="#fff" opacity=".22"/>')
        s=re.sub(r'(<rect class="vsk-f\d" x="[\d.]+" y="[\d.]+" width="6" height="10") fill="#D6F4F1"/>',r'\1 rx="2" fill="#8DF5F0"/>',s)
    else:
        s=s.replace('<rect width="6" height="10" fill="#fff" opacity=".28"/>','<rect width="6" height="10" rx="2" fill="#20334C" opacity=".22"/>')
        s=re.sub(r'(<rect class="vsk-f\d" x="[\d.]+" y="[\d.]+" width="6" height="10") fill="#D6F4F1"/>',r'\1 rx="2" fill="#20334C"/>',s)
    s=s.replace('fill="#D6F4F1"','fill="#EAFBFA"' if mode=='A' else 'fill="#20334C"')
    # sails
    s=s.replace('fill="#fff" stroke="#C4D6DE"/>','fill="url(#wh)" stroke="#C4D6DE" stroke-width="2" stroke-linejoin="round"/>')
    s=s.replace('<rect x="10" y="734" width="155" height="6" fill="#3A587A"/>','<rect x="8" y="731" width="160" height="12" rx="6" fill="url(#n3)"/>')
    # water + soft shadow at waterline
    s=s.replace('<rect x="0" y="740" width="1080" height="110" fill="#B8E6E3"/>','<rect x="0" y="740" width="1080" height="110" fill="url(#wat)"/><rect x="120" y="740" width="930" height="16" fill="#20334C" opacity=".14" filter="url(#kb8)"/><rect x="0" y="740" width="1080" height="3" fill="#fff" opacity=".5"/>')
    # clouds
    s=s.replace('fill="#E4F2F2"','fill="url(#cld)"')
    # plane
    pl='<path d="M-70 0H-6" stroke="#19C2B8" stroke-width="3" stroke-linecap="round" opacity=".6"/><path d="M12 -3l16-20q2-2 4 0l8 20Z" fill="url(#tl)"/><rect x="0" y="-7" width="62" height="14" rx="7" fill="url(#cld)" stroke="#BFD2D8"/><path d="M46 -7h8q8 1 8 7q0 2-4 2h-12Z" fill="#20334C"/><path d="M50 -3h6" stroke="#6FF3EE" stroke-width="1.6" stroke-linecap="round"/><path d="M22 2l-10 14q0 2 3 2h7l14-16Z" fill="url(#tl)"/>'
    s=re.sub(r'(<g class="vsk-p">).*?(</g></svg>)',r'\1'+pl.replace('\\','\\\\')+r'\2',s,flags=re.S)
    s=s.replace('(Design 1)','(Design 1, soft shaded style, option %s)'%mode)
    open('/home/claude/review/vee-style/skyline-%s.svg'%mode,'w').write(s)
for m in 'AB': build(m)
