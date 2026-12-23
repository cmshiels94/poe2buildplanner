#!/usr/bin/env python3
"""Builds site/gear.json from the item data: bases, stat tiers, runes, flasks, charms and chosen uniques."""
import json,re,glob,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));ITEMS=ROOT+'/data/items/'
STR=r'"((?:[^"\\]|\\.)*)"'
clean=lambda s:s.replace('\\n',' / ').replace('\\"','"')
# The 1.0 notes cut belts to 1 or 2 charm slots; some bases in the export still say 3.
fix=lambda s:s.replace('Has (1-3) Charm Slot','Has (1-2) Charm Slots').replace('Has (1-2) Charm Slot;','Has (1-2) Charm Slots;')

def bases():
    out={}
    for f in sorted(glob.glob(ITEMS+'bases/*.lua')):
        for m in re.finditer(r'\nitemBases\["([^"]+)"\] = \{(.*?)\n\}',open(f,encoding='utf-8').read(),re.S):
            i,b=m[1].split('/')[-1],m[2]
            text=lambda k:(re.search(r'\n\t'+k+' = '+STR,b) or ['',''])[1]
            nums=lambda k:{a:float(v) for a,v in re.findall(r'(\w+) = (-?[\d.]+)',(re.search(r'\n\t'+k+r' = \{(.*?)\}',b) or ['',''])[1])}
            tags=re.findall(r'(\w+) = true',(re.search(r'\ttags = \{(.*?)\}',b) or ['',''])[1])
            buff=re.search(r'buff = \{ (.*?) \}',b);amount=re.search(r'(?:life|mana) = (\d+), duration = ([\d.]+)',b)
            r=nums('req')
            d=dict(id=i,n=text('name'),t=text('type'),s=text('subType'),l=int(r.get('level',0)),r=[int(r.get(k,0)) for k in('str','dex','int')],
                   x=fix(clean(text('implicit'))),g=tags,w=nums('weapon'),a=nums('armour'),b=re.findall(STR,buff[1]) if buff else [],f=amount and amount.groups())
            # Not ordinary drops: runeforged versions, bases only a unique uses, and items that are never sold or found.
            d['drop']=not('runeforged' in tags or 'Verisium' in i or 'Unique' in i or {'not_for_sale','demigods'}&set(tags) or d['n'].startswith(('Energy Blade','Golden Blade','Keyblade','Garment')))
            out.setdefault(d['n'],[]).append(d)
    return out

def mods(want):
    out={}
    for m in re.finditer(r'\n\t\["([^"]+)"\] = \{ type = "(\w+)", affix = "[^"]*", (.*?)statOrder = .*?level = (\d+), group = "[^"]+", weightKey = \{(.*?)\}, weightVal = \{(.*?)\}',open(ITEMS+'ModItem.lua',encoding='utf-8').read()):
        k=re.sub(r'\d+_*$','',m[1])
        if k not in want: continue
        keys=re.findall(r'"([^"]+)"',m[5]);vals=[int(v) for v in re.findall(r'\d+',m[6])]
        out.setdefault(k,[m[2][0],[]])[1].append([int(m[4]),' and '.join(re.findall(STR,m[3])),[[a,int(v>0)] for a,v in zip(keys,vals) if 'genesis' not in a]])
    for v in out.values(): v[1].sort(key=lambda t:t[0])
    missing=set(want)-set(out);assert not missing,missing
    return out

def uniques(B,chosen):
    out={}
    for f in sorted(glob.glob(ITEMS+'uniques/*.lua')):
        for m in re.finditer(r'\[\[\n(.*?)\n\]\]',open(f,encoding='utf-8').read(),re.S):
            L=m[1].split('\n')
            if L[0] not in chosen: continue
            ver=[l for l in L if l.startswith('Version: ')];var=[l for l in L if l.startswith('Variant: ')]
            cur=len(ver);cv=var.index('Variant: Current')+1 if 'Variant: Current' in var else 1
            base=None;lvl=None;keep=[]
            for l in L[1:]:
                if any({'version':cur,'variant':cv}[k] not in map(int,v.split(',')) for k,v in re.findall(r'\{(version|variant):([\d,]+)\}',l)): continue
                t=re.sub(r'\{[^}]*\}','',l).strip()
                if not base and t in B: base=B[t][0];continue
                q=re.match(r'(?:LevelReq:|Requires Level) (\d+)',t)
                if q: lvl=int(q[1]);continue
                if t and not re.match(r'(Version|Variant|League|Source|Implicits|Selected [\w ]+|Has Alt [\w ]+|Limited to|Radius|Sockets|Base Type Id|Allow Duplicate Variants): ',t): keep.append(fix(t))
            assert base,L[0]
            tok,until=chosen[L[0]]
            out[L[0]]=dict(n=L[0],b=base['n'],t=base['t'],s=base['s'],l=base['l'] if lvl is None else lvl,r=base['r'],m=keep,k=tok.split(),u=until)
    missing=set(chosen)-set(out);assert not missing,missing
    return list(out.values())

def runes():
    s=open(ITEMS+'ModRunes.lua',encoding='utf-8').read();out=[]
    for kind in('Iron','Body','Desert','Glacial','Storm'):
        for i,tier in enumerate(('Lesser ','','Greater ','Perfect ')):
            b=re.search(r'\n\t\["'+tier+kind+r' Rune"\] = \{(.*?)\n\t\},',s,re.S)[1]
            slot=lambda k:clean(re.search(r'\["'+k+r'"\] = \{.*?\n\t\t\t\t'+STR,b,re.S)[1])
            out.append([tier+kind+' Rune',int(re.search(r'levelReq = (\d+)',b)[1]),slot('weapon'),slot('wand'),slot('armour')])
    return out

def build(out):
    B=bases();spec=json.load(open(ROOT+'/src/gear-uniques.json',encoding='utf-8'))
    want=re.search(r'/\* stat keys \*/(.*?)/\* end \*/',open(ROOT+'/src/gear.js',encoding='utf-8').read(),re.S)[1]
    W=['PhysicalMin','PhysicalMax','FireMin','FireMax','ColdMin','ColdMax','LightningMin','LightningMax','ChaosMin','ChaosMax','AttackRateBase','CritChanceBase']
    drop=[d for v in B.values() for d in v if d['drop'] and d['t'] not in('Jewel','Fishing Rod','Transcendent Limb','Flail','Claw','One Hand Axe','Two Hand Axe')]
    data=dict(b=[[d['n'],d['t'],d['s'],d['l'],d['r'],[d['w'].get(k,0) for k in W] if d['w'] else [d['a'].get(k,0) for k in('Armour','Evasion','EnergyShield')],d['x'],[t for t in d['g'] if t!='default'],d['b'],d['f']] for d in drop],
              m=mods(set(re.findall(r"'(\w+)'",want))),u=uniques(B,{n:v for g in spec.values() for n,v in g.items()}),r=runes())
    json.dump(data,open(out,'w',encoding='utf-8'),separators=(',',':'),ensure_ascii=False)
    print(len(data['b']),'bases,',len(data['m']),'stat groups,',len(data['u']),'uniques')
if __name__=='__main__': build(ROOT+'/site/gear.json')
