import re,sys,os
SRC='/home/claude/vansure-assets/img/product/'
OUT='/home/claude/review/vee-style/out/'
DEFS='''<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#00A59D" stop-opacity=".22"/><stop offset=".6" stop-color="#00A59D" stop-opacity=".09"/><stop offset="1" stop-color="#00A59D" stop-opacity="0"/></radialGradient><linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#F4F8F9"/><stop offset="1" stop-color="#D6E3E7"/></linearGradient><linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EAF2F4"/></linearGradient><linearGradient id="teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2CCFC5"/><stop offset=".5" stop-color="#00A59D"/><stop offset="1" stop-color="#007A74"/></linearGradient><linearGradient id="navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36527C"/><stop offset="1" stop-color="#16263C"/></linearGradient><linearGradient id="cld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DDECEE"/></linearGradient><filter id="b8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter><filter id="b3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter><filter id="ds" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#20334C" flood-opacity=".16"/></filter><g id="cl"><ellipse cx="55" cy="40" rx="50" ry="7" fill="#20334C" opacity=".07" filter="url(#b3)"/><g fill="url(#cld)"><rect x="0" y="14" width="110" height="24" rx="12"/><circle cx="38" cy="17" r="18"/><circle cx="70" cy="19" r="14"/></g><ellipse cx="34" cy="8" rx="9" ry="4" fill="#fff"/></g>'''
SHIELD='''<g class="sh"><path d="M131 154q2 -1.200 4 0l22 7.400q4 1.400 4 5.600v18c0 21-12 34-28 41.500q-2 .9-4 0c-16-7.500-28-20.500-28-41.500v-18q0-4.200 4-5.600Z" fill="url(#navy)"/><path d="M131 164q2 -1 4 0l15 5q3 1 3 4v13c0 15-8 24-18 29.500q-2 1-4 0c-10-5.500-18-14.500-18-29.500v-13q0-3 3-4Z" fill="url(#teal)"/><path d="M118 176q0-3 3-4l10-3.400q2-.7 4 0l10 3.400q3 1 3 4v4q-15-6-30 0Z" fill="#fff" opacity=".22"/><path d="M123.500 191l7 7 12.500-13.500" fill="none" stroke="#fff" stroke-width="4.800" stroke-linecap="round" stroke-linejoin="round"/></g>'''
def restyle(name):
    s=open(SRC+name).read()
    rep=[]
    def R(a,b,need=True):
        nonlocal s
        if a in s: s=s.replace(a,b)
        elif need: rep.append('MISSING: '+a[:50])
    # defs
    s,n=re.subn(r'<defs>.*?</defs>','<defs>'+DEFS+'</defs>',s,count=1,flags=re.S)
    if not n: rep.append('no defs')
    # ground
    s,n=re.subn(r'<ellipse cx="328" cy="378" rx="300" ry="26" fill="url\(#bg\)"/>','<ellipse cx="328" cy="225" rx="310" ry="190" fill="url(#glow)"/><ellipse cx="328" cy="384" rx="270" ry="13" fill="#20334C" opacity=".16" filter="url(#b8)"/>',s)
    if not n: rep.append('no ground')
    # doc
    R('<rect x="8" y="12" width="170" height="244" rx="14" fill="#20334C" opacity=".1"/>','<rect x="7" y="9" width="170" height="244" rx="22" fill="#B9CDD2"/>')
    R('<rect width="170" height="244" rx="14" fill="#fff" stroke="#CFE3E1" stroke-width="2"/>','<rect width="170" height="244" rx="22" fill="url(#paper)" stroke="#D3E2E5" stroke-width="1.5"/>')
    R('<rect x="1" y="1" width="168" height="54" rx="13" fill="#00A59D"/><rect x="1" y="34" width="168" height="21" fill="#00A59D"/>','<path d="M0 22A22 22 0 0 1 22 0H148A22 22 0 0 1 170 22V58H0Z" fill="url(#teal)"/><path d="M6 22A16 16 0 0 1 22 6H148A16 16 0 0 1 164 22V26H6Z" fill="#fff" opacity=".2"/>')
    s,n=re.subn(r'<circle cx="29" cy="(\d+)" r="7" fill="#E6F5F3"/><path d="M25\.5 (\d+)l2\.6 2\.6 4\.6-5" fill="none" stroke="#00A59D" stroke-width="2"',r'<circle cx="30" cy="\1" r="8.5" fill="url(#teal)"/><path d="M26 \2l2.8 2.8 5-5.4" fill="none" stroke="#fff" stroke-width="2.2"',s)
    s,n2=re.subn(r'<g class="sh"><path d="M131 158l28 9.*?</g>',SHIELD,s,flags=re.S)
    rep.append('checks %d shield %d'%(n,n2))
    # generic fills (not when followed by opacity => highlights stay plain)
    s=re.sub(r'fill="#fff"(?! opacity)','fill="url(#wh)"',s)
    s=s.replace('fill="#00A59D"','fill="url(#teal)"').replace('fill="#20334C"','fill="url(#navy)"').replace('fill="#3A587A"','fill="url(#navy)"') if False else s.replace('fill="#00A59D"','fill="url(#teal)"').replace('fill="#20334C"','fill="url(#navy)"')
    # foreground shadow wrap
    m=re.search(r'<g class="c2">.*?</g></g>',s,flags=re.S)
    if m:
        i=m.end(); j=s.rindex('</svg>')
        s=s[:i]+'<g filter="url(#ds)">'+s[i:j]+'</g>'+s[j:]
    else: rep.append('no cloud wrap')
    s=s.replace('(Design 1)','(Design 1, soft shaded style to sit closer to Vee)')
    open(OUT+name,'w').write(s)
    return rep
for f in sorted(os.listdir(SRC)):
    if f.startswith('hero-') and f!='hero-travel.svg':
        print(f,restyle(f))
