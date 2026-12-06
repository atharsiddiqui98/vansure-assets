import re,sys
D='/home/claude/vansure-assets/img/home/'
cols={'#0D1B2A':('#22405F','#0D1B2A','#060F1A'),'#14263C':('#2C4A70','#14263C','#0A1626'),'#102A3A':('#24506A','#102A3A','#081A26'),'#0B3A3C':('#1B6A6C','#0B3A3C','#052526'),'#16384A':('#2C6079','#16384A','#0C2330')}
def run(name):
    s=open(D+name).read()
    defs='<defs>'
    for i,(c,(a,b,d)) in enumerate(cols.items()):
        defs+='<linearGradient id="g%d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="%s"/><stop offset=".4" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient>'%(i,a,b,d)
    defs+='<linearGradient id="pod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FE0D6"/><stop offset="1" stop-color="#00857F"/></linearGradient><linearGradient id="sail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#BFE9E6"/></linearGradient><radialGradient id="hal" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7FE3DD" stop-opacity=".35"/><stop offset="1" stop-color="#7FE3DD" stop-opacity="0"/></radialGradient><filter id="gb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>'
    s=s.replace('</style>','</style>'+defs,1)
    keys=list(cols)
    n=0
    def bld(m):
        nonlocal n
        x,y,w,h,f=float(m.group(2)),float(m.group(3)),float(m.group(4)),float(m.group(5)),m.group(6)
        if f not in cols: return m.group(0)
        n+=1
        r=min(9,w/3,h/2)
        d='M%g %gA%g %g 0 0 1 %g %gH%gA%g %g 0 0 1 %g %gV%gH%gZ'%(x,y+r,r,r,x+r,y,x+w-r,r,r,x+w,y+r,y+h,x)
        hi='<rect x="%g" y="%g" width="3" height="%g" rx="1.5" fill="#fff" opacity=".12"/>'%(x+3.5,y+r,max(4,h-r-6)) if h>44 else ''
        return m.group(1)+'<path d="%s" fill="url(#g%d)"/>'%(d,keys.index(f))+hi
    s=re.sub(r'(<g class="b[^"]*" style="[^"]*">)<rect x="(-?[\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="(#[0-9A-F]{6})"/>',bld,s)
    # windows
    s,nw=re.subn(r'(<rect class="f\d" x="-?[\d.]+" y="[\d.]+" width="[\d.]+" height="[\d.]+") fill="#7FE3DD"',r'\1 rx="1.3" fill="#8DF5F0"',s)
    s=re.sub(r'(<rect x="-?[\d.]+" y="[\d.]+" width="4" height="7") fill="#fff" opacity=".07"/>',r'\1 rx="1.3" fill="#fff" opacity=".09"/>',s)
    # mountains rounded
    s=s.replace('fill="#fff" opacity=".05"/></g>','fill="#fff" opacity=".06" stroke="#fff" stroke-opacity=".06" stroke-width="14" stroke-linejoin="round"/></g>',1)
    s=s.replace('fill="#0D1B2A" opacity=".22"/></g>','fill="#0D1B2A" opacity=".22" stroke="#0D1B2A" stroke-opacity=".22" stroke-width="12" stroke-linejoin="round"/></g>',1)
    # sails
    s=re.sub(r'(d="M\d+ 400l13-62 13 62Z") fill="#fff"',r'\1 fill="url(#sail)" stroke="#fff" stroke-width="2" stroke-linejoin="round"',s)
    # beacon halo
    s=s.replace('<circle class="bl" cx="945" cy="6" r="3" fill="#C7F2EF"/>','<circle cx="945" cy="6" r="12" fill="url(#hal)"/><circle class="bl" cx="945" cy="6" r="3.5" fill="#C7F2EF"/>')
    s=s.replace('(Design 1)','(Design 1, soft shaded style to sit closer to Vee)')
    open(name.replace('.svg','-soft.svg'),'w').write(s)
    print(name,'buildings',n,'windows',nw)
    return s
for f in ['vancouver-skyline-dusk-wide.svg','vancouver-skyline-dusk-wide-low.svg']: run(f)
