"""Render the two replacement C-Team comics with Pillow. Run from any directory."""
from pathlib import Path
from math import sin, cos, pi
import random
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter

SOURCE = Path(__file__).resolve().parent
ASSETS = SOURCE.parent / 'Game_Files/Game/assets'
OUT = ASSETS / 'v1266'
SIZE = (1672, 941)
PANEL = (819, 426)
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
TITLE_FONT = '/usr/share/fonts/truetype/open-sans/OpenSans-ExtraBold.ttf'
ART = {
    'patrick': ('patrick', [(0.53, .23), (.60, .23)]),
    'zoidberg': ('zoidberg', [(.31, .23), (.42, .19)]),
    'dora': ('dora', [(.45, .26), (.65, .26)]),
    'flamingo': ('flamingo', [(.14,.085)]),
    'wonder': ('wonder', [(.87, .115)]),
    'perry': ('v1259/perry/walk-0', [(.69, .35), (.82, .34)]),
    'perry-kick': ('v1259/perry/kung-fu-1', [(.49, .32), (.62, .32)]),
    'perry-shot': ('v1259/perry/gadget-1', [(.53, .33), (.65, .32)]),
    'amy': ('v1231/amy-walk-0', [(.66, .30)]),
    'amy-hammer': ('v1231/amy-hammer-1', [(.78, .51)]),
    'lara': ('v1015/lara-idle', [(.49, .065)]),
    'lara-ready': ('v1015/lara-pistol-1', [(.48, .055)]),
    'rock': ('v1236/rock/walk-0', [(.64, .085)]),
    'explorer': ('v1236/rock/smolder-0', [(.59, .078)]),
}

def place(scene, name, x, feet, height, flip=False, angle=0):
    asset, eyes = ART[name]
    path = (ASSETS if '/' in asset else SOURCE) / (asset + '.webp')
    im = Image.open(path).convert('RGBA')
    im = im.crop(im.getbbox())
    # The old comic crops end at the trouser cuffs. Draw the visible feet
    # on a separate layer so the cutouts can stand clear of the panel edge.
    extension = 0
    if name in ('zoidberg','patrick','dora'):
        iw, ih = im.size
        extension = round(ih*.088)
        full = Image.new('RGBA',(iw,ih+extension))
        ink = ImageDraw.Draw(full)
        def foot(coords, fill, edge):
            pts = [(round(x*iw),round(y*ih)) for x,y in coords]
            ink.polygon(pts,fill=fill,outline=edge,width=max(2,iw//90))
        if name=='zoidberg':
            foot([(.29,.98),(.51,.96),(.49,1.02),(.44,1.055),(.25,1.07),(.22,1.04)],'#db493c','#5c271f')
            foot([(.72,.975),(.89,.975),(.95,1.035),(.94,1.063),(.71,1.061),(.70,1.037)],'#ee5b4d','#5c271f')
        elif name=='dora':
            foot([(.16,.97),(.34,.97),(.34,1.045),(.29,1.066),(.10,1.07),(.09,1.04)],'#fff0df','#493030')
            foot([(.55,.97),(.72,.96),(.74,1.042),(.77,1.065),(.55,1.068),(.52,1.04)],'#fff0df','#493030')
        else:
            foot([(.55,.95),(.78,.94),(.78,1.022),(.75,1.06),(.56,1.065),(.51,1.044)],'#fa9985','#6b332c')
        full.alpha_composite(im)
        im=full
    if flip:
        im = ImageOps.mirror(im)
    extra = round(height*extension/(im.height-extension))
    im = im.resize((round(im.width*height/(im.height-extension)),height+extra),Image.Resampling.LANCZOS)
    feet += extra
    w, h = im.size
    alpha = angle*pi/180
    if angle:
        im = im.rotate(angle, Image.Resampling.BICUBIC, expand=True)
    left, upper = x-im.width//2, feet-im.height
    shadow = Image.new('RGBA', scene.size)
    ImageDraw.Draw(shadow).ellipse((x-w*.37,feet-15,x+w*.37,feet+10), fill=(0,5,12,150))
    scene.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(9)))
    scene.alpha_composite(im, (left, upper))
    points = []
    for u,v in eyes:
        dx,dy=((1-u if flip else u)-.5)*w,v*(h-extra)-h/2
        points.append((x+dx*cos(alpha)+dy*sin(alpha),upper+im.height/2-dx*sin(alpha)+dy*cos(alpha)))
    return points

def bubble(scene, lines, x, y, tip):
    d = ImageDraw.Draw(scene)
    font = ImageFont.truetype(FONT, 27)
    w = max(d.textlength(line,font=font) for line in lines)+58
    h = len(lines)*32+31
    x = min(max(12,x),PANEL[0]-w-12)
    ink = '#171423'
    tx,ty = tip
    if ty > y+h-6:
        a = max(x+25,min(tx,x+w-25))
        tail = [(a-17,y+h-12),(a+17,y+h-12),(tx,ty)]
    elif tx < x+w/2:
        tail = [(x+12,y+h*.45),(x+11,y+h*.77),(tx,ty)]
    else:
        tail = [(x+w-12,y+h*.45),(x+w-11,y+h*.77),(tx,ty)]
    d.polygon(tail,fill='white',outline=ink,width=5)
    d.rounded_rectangle((x,y,x+w,y+h),radius=min(40,h//2),fill='white',outline=ink,width=5)
    a,b,_ = tail
    d.polygon([a,b,((b[0]+tx)/2,(b[1]+ty)/2),((a[0]+tx)/2,(a[1]+ty)/2)],fill='white')
    for i,line in enumerate(lines):
        d.text((x+w/2,y+16+32*i),line,font=font,fill=ink,anchor='mt')

def hypnosis(scene, source, eyes, finish):
    fx = Image.new('RGBA',scene.size)
    d = ImageDraw.Draw(fx)
    sx,sy=source
    for x,y in eyes:
        if not finish:
            wave=[(sx+(x-sx)*i/60, sy+(y-sy)*i/60+sin(i*.31)*9*sin(pi*i/60)) for i in range(61)]
            d.line(wave,fill=(255,116,227,200),width=3)
        r=11 if finish else 7
        d.ellipse((x-r,y-r,x+r,y+r),fill=(255,172,239,225))
        pts=[(x+cos(i*.23)*i*r/60,y+sin(i*.23)*i*r/60) for i in range(59)]
        d.line(pts,fill='#b91e88',width=3)
    if not finish:
        for r in (14,27,43):
            d.ellipse((sx-r,sy-r,sx+r,sy+r),outline=(255,132,228,205),width=3)
    scene.alpha_composite(fx.filter(ImageFilter.GaussianBlur(9)))
    scene.alpha_composite(fx)

OCEAN = [
    ([('perry',492,433,318,True,-3),('patrick',255,437,294,False,7)], ['A platypus?'], 102,16,(251,156)),
    ([('perry',318,451,345,False,2),('zoidberg',583,455,325,False,-5)], ['A suspicious platypus.'], 408,13,(576,159)),
    ([('zoidberg',103,448,250,True,0),('patrick',267,450,220,False,4),('amy-hammer',704,430,292,True,-4),('perry-kick',485,452,232,False,0),('flamingo',382,291,173,False,2)], ['That is Perry.', 'And he’s hypnotized.'], 461,10,(661,209)),
    ([('zoidberg',139,444,302,True,2),('perry-shot',310,441,225,False,-6),('amy',708,446,262,True,4),('patrick',512,450,348,False,-5)], ['Good. I was worried', 'he was normal.'], 338,10,(600,178)),
]
JUNGLE = [
    ([('rock',680,432,265,True,0),('wonder',511,430,221,True,-3),('lara',379,433,279,True,0),('dora',172,445,290,False,-3)], ['Can you say Jumanji?'], 24,14,(176,201)),
    ([('rock',575,466,373,True,-2),('lara-ready',257,467,355,False,4),('dora',740,462,171,True,1)], ['Dora, do NOT say that', 'in a jungle.'], 33,12,(273,172)),
    ([('wonder',725,437,232,True,0),('lara',98,441,268,False,6),('dora',249,454,219,False,-6),('explorer',525,442,317,True,0),('flamingo',344,327,176,False,-5)], ['Why am I suddenly dressed', 'like a Bass Pro Shops employee?'], 251,9,(554,169)),
    ([('wonder',121,444,248,False,3),('lara-ready',275,433,261,True,-4),('explorer',666,449,360,True,3),('dora',459,464,325,False,0)], ['Can you say “we’re about', 'to get our butts kicked”?'], 162,12,(402,238)),
]

def render(key,title,panels,bg):
    comic=Image.new('RGBA',SIZE,'#141922')
    d=ImageDraw.Draw(comic)
    d.rectangle((10,9,1661,63),fill='#ffda6b')
    d.text((30,32),title,font=ImageFont.truetype(TITLE_FONT,46),fill='#191621',anchor='lm')
    for i,(cast,words,x,y,tip) in enumerate(panels):
        background=Image.open(SOURCE/(bg+'.webp')).convert('RGB')
        if bg=='jungle-bg':
            left=[410,1300,2040,820][i]
            background=background.crop((left,0,left+980,512))
        panel=ImageOps.fit(background,PANEL,centering=([.31,.7,.51,.57][i],.6))
        panel=ImageEnhance.Color(panel).enhance(.87)
        panel=ImageEnhance.Brightness(panel).enhance(.82 if i<2 else .72).convert('RGBA')
        if i%2:
            panel=ImageOps.mirror(panel)
        # Frame the entire cast inside the panel, leaving room below the feet.
        actors = Image.new('RGBA',(PANEL[0]+100,PANEL[1]+100))
        scale = .80
        def point(p):
            return (round(81+p[0]*scale),round(33+p[1]*scale))
        eyes=[]
        bird_eyes=[]
        zoidberg_eyes=[]
        for n,cx,fy,h,flip,turn in cast:
            if n=='zoidberg':
                zoidberg_eyes = place(actors,n,cx+45,fy+34,h,flip,turn)
            elif n=='flamingo':
                bird_eyes = place(actors,n,cx+45,fy+34,h,flip,turn)
            else:
                place(actors,n,cx+45,fy+34,h,flip,turn)
        actors = actors.resize(tuple(round(v*scale) for v in actors.size),Image.Resampling.LANCZOS)
        panel.alpha_composite(actors,(45,6))
        zoidberg_eyes=[point((x-45,y-34)) for x,y in zoidberg_eyes]
        tip=point(tip)
        if i==2:
            landmarks = {
                'coral': ((368,125), [(282,268),(300,272),(651,246),(484,293),(516,294)]),
                'jungle': ((334,155), [(641,232),(101,182),(253,284),(293,288),(515,157)]),
            }
            source, eyes = landmarks[key]
            hypnosis(panel,point((bird_eyes[0][0]-45,bird_eyes[0][1]-34)),[point(e) for e in eyes]+zoidberg_eyes,False)
        elif i==3:
            eyes = {
                'coral': [(307,282),(344,283),(679,257),(552,163),(576,174)],
                'jungle': [(205,220),(268,193),(650,127),(455,225),(511,223)],
            }[key]
            hypnosis(panel,(0,0),[point(e) for e in eyes]+zoidberg_eyes,True)
        bubble(panel,words,x,y,tip)
        comic.alpha_composite(panel,(10+(i%2)*833,76+(i//2)*438))
    OUT.mkdir(exist_ok=True)
    comic.convert('RGB').save(OUT/f'story-{key}.webp',quality=96,method=6)
    comic.thumbnail((480,270),Image.Resampling.LANCZOS)
    comic.convert('RGB').save(OUT/f'thumb-{key}.webp',quality=92,method=6)

if __name__=='__main__':
    render('coral','#10. Bikini Bottom',OCEAN,'ocean-bg')
    render('jungle','#11. ¡Vámonos! Jungle',JUNGLE,'jungle-bg')
