import re
SRC='/home/claude/vansure-assets/img/community/seawall-community-day.svg'
s=open(SRC).read()
def lin(id,a,b,c=None,horiz=False):
    d='x1="0" y1="0" x2="1" y2="0"' if horiz else 'x1="0" y1="0" x2="0" y2="1"'
    mid='<stop offset=".5" stop-color="%s"/>'%b if c else ''
    return '<linearGradient id="%s" %s><stop offset="0" stop-color="%s"/>%s<stop offset="1" stop-color="%s"/></linearGradient>'%(id,d,a,mid,c or b)
def ball(id,a,b,c):
    return '<radialGradient id="%s" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="%s"/><stop offset=".5" stop-color="%s"/><stop offset="1" stop-color="%s"/></radialGradient>'%(id,a,b,c)
defs='<defs>'
defs+='<radialGradient id="kg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#00A59D" stop-opacity=".28"/><stop offset=".55" stop-color="#00A59D" stop-opacity=".11"/><stop offset="1" stop-color="#00A59D" stop-opacity="0"/></radialGradient>'
defs+=lin('m1','#DCEEEF','#B9D9DB')+lin('m2','#A9D1D3','#86B9BC')+lin('wat','#C9EEEB','#A2DCD8')+lin('wat2','#A9DFDA','#86CFC9')+lin('pth','#F7FAFA','#E2EBED')
defs+=lin('nv','#3A5680','#20334C','#14233A',True)+lin('nv2','#5B7BA3','#3A587A','#294262',True)+lin('tl','#2CCFC5','#00A59D','#00756F')+lin('td','#14A39B','#007A74','#00534F')
defs+=ball('b1','#4FE0D6','#00A59D','#007A74')+ball('b2','#2DB5AC','#007A74','#004E4A')+ball('b3','#8FEDE6','#4DC4BD','#1F9A93')
for i,(c,a,d) in enumerate([('#7A95AA','#9BB3C5','#5F7C93'),('#7E98B4','#A0B7CF','#627E9C'),('#6A86A6','#8CA5C2','#4F6C8D'),('#8FA9C2','#B0C5DA','#728EA9'),('#5FB5AF','#86D2CC','#3F9892'),('#8FA9BC','#B0C5D4','#7390A4')]):
    defs+=lin('d%d'%i,a,c,d,True)
defs+='<filter id="kb" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter><filter id="kb8" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="8"/></filter></defs>'
s=s.replace('</style>','</style>'+defs,1)
rep=[]
# big foliage circles -> spheres
def circ(m):
    tag=m.group(0); r=float(re.search(r' r="([\d.]+)"',tag).group(1))
    f=re.search(r'fill="(#[0-9A-F]{6})"',tag)
    if not f or r<14: return tag
    mp={'#00A59D':'b1','#007A74':'b2','#4DC4BD':'b3'}
    if f.group(1) in mp: return tag.replace(f.group(0),'fill="url(#%s)"'%mp[f.group(1)])
    return tag
s=re.sub(r'<circle[^>]*/>',circ,s)
# distant buildings
dm={'#7A95AA':'d0','#7E98B4':'d1','#6A86A6':'d2','#8FA9C2':'d3','#5FB5AF':'d4','#8FA9BC':'d5','#4DC4BD':'d4'}
def rect(m):
    tag=m.group(0); f=re.search(r'fill="(#[0-9A-F]{6})"',tag)
    if not f: return tag
    c=f.group(1)
    hm=re.search(r' height="([\d.]+)"',tag); wm=re.search(r' width="([\d.]+)"',tag)
    h=float(hm.group(1)) if hm else 0; w=float(wm.group(1)) if wm else 0
    if c in dm and h>=30 and w>=14 and ' rx=' not in tag:
        return tag.replace(f.group(0),'rx="5" fill="url(#%s)"'%dm[c])
    return tag
s=re.sub(r'<rect[^>]*/>',rect,s)
for a,b in [('fill="#C4E0E1"','fill="url(#m1)" stroke="#DCEEEF" stroke-width="10" stroke-linejoin="round"'),('fill="#96C4C6"','fill="url(#m2)" stroke="#A9D1D3" stroke-width="10" stroke-linejoin="round"'),('fill="#B8E6E3"','fill="url(#wat)"'),('fill="#9ED9D4"','fill="url(#wat2)"'),('fill="#EEF4F4"','fill="url(#pth)"'),('fill="#20334C"','fill="url(#nv)"'),('fill="#3A587A"','fill="url(#nv2)"'),('fill="#00A59D"','fill="url(#tl)"'),('fill="#007A74"','fill="url(#td)"')]:
    n=s.count(a); s=s.replace(a,b); rep.append((a,n))
s=s.replace('(Design 1)','(Design 1, soft shaded style to sit closer to Vee)')
open('seawall-soft.svg','w').write(s)
print(rep)
