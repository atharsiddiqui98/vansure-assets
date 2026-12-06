import re
s=open('/home/claude/vansure-assets/img/about/delta-farmland-day.svg').read()
def lin(id,a,b,c=None,h=False):
    d='x1="0" y1="0" x2="1" y2="0"' if h else 'x1="0" y1="0" x2="0" y2="1"'
    return '<linearGradient id="%s" %s><stop offset="0" stop-color="%s"/>%s<stop offset="1" stop-color="%s"/></linearGradient>'%(id,d,a,'<stop offset=".5" stop-color="%s"/>'%b if c else '',c or b)
def ball(id,a,b,c): return '<radialGradient id="%s" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="%s"/><stop offset=".5" stop-color="%s"/><stop offset="1" stop-color="%s"/></radialGradient>'%(id,a,b,c)
add='<radialGradient id="kg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#00A59D" stop-opacity=".26"/><stop offset=".55" stop-color="#00A59D" stop-opacity=".10"/><stop offset="1" stop-color="#00A59D" stop-opacity="0"/></radialGradient>'
add+=lin('m1','#DCEEEF','#B9D9DB')+lin('m2','#C2DEE0','#94C1C5')+lin('w1','#C9EEEB','#A8E0DC')+lin('f1','#B2E3DF','#8FD2CC')+lin('f2','#BDE7E3','#97D6D0')+lin('f3','#7FCEC6','#58B6AD')
add+=lin('nv','#3A5680','#20334C','#14233A',True)+lin('nv2','#5B7BA3','#3A587A','#294262',True)+lin('tl','#2CCFC5','#00A59D','#00756F')+lin('td','#14A39B','#007A74','#00534F')+lin('silo','#fff','#E8F2F5','#C9D9DF',True)
add+=ball('b1','#4FE0D6','#00A59D','#007A74')+ball('b2','#2DB5AC','#007A74','#004E4A')+ball('b3','#8FEDE6','#4DC4BD','#1F9A93')+ball('h1','#B5ECE6','#7CCBC4','#55AEA6')+ball('h2','#9BE0D9','#5FBDB5','#3F9C94')+ball('h3','#86D2CA','#4DB0A8','#2F8E86')+ball('hr','#86A4C8','#5B7BA3','#3D5C84')+lin('cld','#fff','#DDECEE')
s=s.replace('</defs>',add+'</defs>',1)
s,n=re.subn(r'<circle cx="330" cy="250" r="150" fill="#00A59D" opacity=".1"/>\s*<circle cx="330" cy="250" r="100" fill="#00A59D" opacity=".16"/>','<circle cx="330" cy="250" r="215" fill="url(#kg)"/>',s)
bm={'#00A59D':'b1','#007A74':'b2','#4DC4BD':'b3','#7CCBC4':'h1','#5FBDB5':'h2','#4DB0A8':'h3','#5B7BA3':'hr'}
def rnd(m):
    t=m.group(0); f=re.search(r'fill="(#[0-9A-F]{6})"',t)
    if f and f.group(1) in bm and 'opacity' not in t: return t.replace(f.group(0),'fill="url(#%s)"'%bm[f.group(1)])
    return t
s=re.sub(r'<(?:circle|ellipse)[^>]*/>',rnd,s)
for a,b in [('fill="#C4E0E1"','fill="url(#m1)" stroke="#DCEEEF" stroke-width="8" stroke-linejoin="round"'),('fill="#A9CFD2"','fill="url(#m2)" stroke="#C2DEE0" stroke-width="10" stroke-linejoin="round"'),('fill="#B8E6E3"','fill="url(#w1)"'),('fill="#9ED9D4"','fill="url(#f1)"'),('fill="#A8DED9"','fill="url(#f2)"'),('fill="#6CC3BB"','fill="url(#f3)"'),('fill="#E8F2F5" stroke="#C4D6DE"','fill="url(#silo)" stroke="#C4D6DE"'),('fill="#20334C"','fill="url(#nv)"'),('fill="#3A587A"','fill="url(#nv2)"'),('fill="#00A59D"','fill="url(#tl)"'),('fill="#007A74"','fill="url(#td)"')]:
    s=s.replace(a,b)
# clouds: groups of fill-less circles inherit; find parent fill white groups
s=re.sub(r'(<g[^>]*?)fill="#fff"([^>]*>\s*<circle cx="0" cy="0" r="26"/>)',r'\1fill="url(#cld)"\2',s)
s=s.replace('(Design 1)','(Design 1, soft shaded style to sit closer to Vee)')
open('delta-soft.svg','w').write(s); print('sun',n)
