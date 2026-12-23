"""Builds site/ from data/ and src/page.html. Run scripts/fetch-data.sh first."""
import json,re,os,io,struct,math
from PIL import Image
import route as R
n=R.n;d=R.d;C=R.C;G=R.G
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
DATA=os.path.join(ROOT,'data','')
O=os.path.join(ROOT,'site','')
def layer(f,i):  # 0-based
  b=open(f'{DATA}dds/{f}','rb').read();h,w=struct.unpack_from('<II',b,12);m,=struct.unpack_from('<I',b,28);arr,=struct.unpack_from('<I',b,140);fmt,=struct.unpack_from('<I',b,128)
  sz=(len(b)-148)//arr;p=148+sz*i
  if fmt==28: return Image.frombytes('RGBA',(w,h),b[p:p+w*h*4]).convert('RGB')
  l=((w+3)//4)*((h+3)//4)*8
  hd=bytearray(b[:148]);struct.pack_into('<I',hd,140,1);struct.pack_into('<I',hd,28,1)
  return Image.open(io.BytesIO(bytes(hd)+b[p:p+l])).convert('RGB')
where={}
for f,m in d['ddsCoords'].items():
  if f.startswith('skills_') and 'BC1' in f:
    for k,v in m.items():
      if isinstance(v,int): where.setdefault(k.lower(),(f.replace('.zst',''),v-1))
def pos(v):
  g=G[v['group']-1];a=C['orbitAnglesByOrbit'][v['orbit']][v['orbitIndex']];r=C['orbitRadii'][v['orbit']];return g['x']+math.sin(a)*r,g['y']-math.cos(a)*r,a
asc={};classes=[]
start={}
for k,v in n.items():
  for c in v.get('classesStart') or []: start[c]=int(k)
for c in d['classes']:
  al=[]
  for a in c['ascendancies']:
    b=a['background'];st=[k for k,v in n.items() if v.get('ascendancyName')==a['name'] and v.get('isAscendancyStart')]
    if not st: print('no asc start',c['name'],a['name']);continue
    asc[a['name']]=(b['x'],b['y']);al.append([a['name'],int(st[0])])
  classes.append(dict(name=c['name'],start=start[c['name']],str=c['base_str'],dex=c['base_dex'],int=c['base_int'],asc=al))
icons={};order=[]
def ic(p):
  p=(p or '').lower()
  if p not in where: 
    miss[p]=miss.get(p,0)+1;return -1
  if p not in icons: icons[p]=len(order);order.append(where[p])
  return icons[p]
miss={}
rec=[];keep=set()
for k,v in n.items():
  if v.get('isOnlyImage') or v.get('isQuestReward'): continue
  if v.get('ascendancyName') and v['ascendancyName'] not in asc: continue
  if v.get('classesStart') is None and not v['connections'] and not any(int(k)==c['id'] for w in () for c in w): pass
  keep.add(k)
for k in sorted(keep,key=int):
  v=n[k];x,y,a=pos(v);an=v.get('ascendancyName')
  if an: x-=asc[an][0];y-=asc[an][1]
  t='s'
  if v.get('classesStart'): t='c'
  elif v.get('isAscendancyStart'): t='as'
  elif v.get('isKeystone'): t='k'
  elif v.get('isJewelSocket'): t='j'
  elif v.get('isNotable'): t='n'
  elif v.get('isAttribute'): t='a'
  r=dict(id=int(k),n=v['name'].strip(),t=t,x=round(x,1),y=round(y,1),s=v['stats'])
  if t not in('c','as'): r['i']=ic(v['icon'])
  if an: r['a']=an
  if v.get('isFreeAllocate'): r['f']=1
  if v.get('unlockConstraint'): r['u']=v['unlockConstraint'].get('nodes',[]); r['ua']=v['unlockConstraint'].get('ascendancy')
  o=v.get('options')
  if isinstance(o,dict):
    r['o']={c:[q['name'],q['stats'],ic(q['icon'])] for c,q in o.items() if 'stats' in q}
  elif isinstance(o,list) and t!='a' : r['ch']=[[q['name'],q['stats']] for q in o]
  rec.append(r)
print('missing icons',list(miss.items())[:10])
ids={r['id']:r for r in rec}
E=[];seen=set()
for k in sorted(keep,key=int):
  v=n[k]
  for c in v['connections']:
    j=str(c['id'])
    if j not in keep or tuple(sorted((k,j))) in seen: continue
    w=n[j]
    if v.get('ascendancyName')!=w.get('ascendancyName'): continue
    seen.add(tuple(sorted((k,j))))
    A,B=ids[int(k)],ids[int(j)];ob=c['orbit'];e=[int(k),int(j)]
    if ob and abs(ob)<len(C['orbitRadii']):
      r=C['orbitRadii'][abs(ob)];dx,dy=B['x']-A['x'],B['y']-A['y'];D=math.hypot(dx,dy)
      if 0<D<2*r:
        p=math.sqrt(r*r-D*D/4)*(1 if ob>0 else -1);e+=[round(A['x']+dx/2+p*dy/D,1),round(A['y']+dy/2-p*dx/D,1),r]
    elif v['group']==w['group'] and v['orbit']==w['orbit'] and ob==0 and v['orbit']>0:
      g=G[v['group']-1];ox,oy=asc.get(v.get('ascendancyName'),(0,0));e+=[round(g['x']-ox,1),round(g['y']-oy,1),C['orbitRadii'][v['orbit']]]
    if v.get('isHideConnection') or w.get('isHideConnection'): e=e[:2]+[None]
    E.append(e)
rec.sort(key=lambda r:r['id'])
rows=[{'k':'classes','v':classes}]+[{'k':'n',**r} for r in rec]+[{'k':'e','v':E[i:i+40]} for i in range(0,len(E),40)]
open(O+'tree.json','w').write('[\n'+',\n'.join(json.dumps(r,separators=(',',':'),ensure_ascii=False) for r in rows)+'\n]')
S=48;W=30
at=Image.new('RGB',(W*S,math.ceil(len(order)/W)*S))
for i,(f,l) in enumerate(order): at.paste(layer(f,l).resize((S,S),Image.LANCZOS),(i%W*S,i//W*S))
at.save(O+'passives.webp',quality=82);print('icons',len(order),at.size)
# plan
seq=R.run(R.ORDER,False);at_={28:'I',30:'D',60:'I',61:'I'}
plan=[[int(k),(at_.get(i+1,'S') if n[k].get('isAttribute') else '')] for i,k in enumerate(seq)]
for i in at_: assert n[seq[i-1]].get('isAttribute'),i
print(len(plan))
# gems
txt=open(DATA+'Gems.lua').read()
b=re.findall(r'\n\t\["([^"]+)"\] = \{(.*?)\n\t\}',txt,re.S);SK={}
for f in ['act_str','act_dex','act_int','sup_str','sup_dex','sup_int','other']:
  s=open(f'{DATA}{f}.lua').read()
  for m in re.finditer(r'\nskills\["([^"]+)"\] = \{(.*?)(?=\nskills\[|\Z)',s,re.S): SK[m[1]]=m[2]
sa=open(DATA+'SkillAssets.lua').read();gi={}
for m in re.finditer(r'\["(gem-icons_[^"]+)"\]=\{(.*?)\n\t\t\}',sa,re.S):
  for q in re.finditer(r'\["([^"]+)"\]=(\d+)',m[2]): gi.setdefault(q[1].lower(),(m[1].replace('.zst',''),int(q[2])-1))
want="Rolling Slam,Boneshatter,Infernal Cry,Herald of Ash,Mace Strike,Leap Slam,Perfect Strike,Earthquake,Sunder,Forge Hammer,Stampede,Hammer of the Gods,Overwhelming Presence,Time of Need,Fist of War I,Fist of War II,Fist of War III,Rage I,Rage III,Fire Attunement,Window of Opportunity I,Tireless,Magnified Area I,Magnified Area II,Impact Shockwave,Rapid Attacks I,Rapid Attacks II,Efficiency I,Efficiency II,Infernal Empowerment,Unstable Ground,Aftershock I,Aftershock II,Raging Cry,Heavy Swing,Heft,Elemental Armament I,Elemental Armament II,Elemental Penetration,Cooldown Recovery II,Concentrated Area,Crater".split(',')
cod=json.load(open(ROOT+'/src/cod-build.json',encoding='utf-8'))
want=list(dict.fromkeys(want+[x for s in cod['skills'] for x in [s[0]]+s[2]]))
gems={};gl=[]
for w in want:
  v=[v for k,v in b if f'name = "{w}"' in v][-1];g=re.search(r'grantedEffectId = "([^"]+)"',v)[1];e=SK[g]
  D=re.search(r'description = "(.*?)",\n',e);I=re.search(r'icon = "([^"]*)"',e)
  rq=[int(re.search(f'req{a} = (\\d+)',v)[1]) for a in('Str','Dex','Int')];col='rgb'[rq.index(max(rq))] if max(rq) else 'w'
  p=I and I[1].lower();i=-1
  if p in gi: i=len(gl);gl.append(gi[p])
  gems[w]=[i,col,D[1].replace('\\n',' ').replace('\\"','"') if D else '',int(re.search(r'Tier = (\d+)',v)[1])]
gt=Image.new('RGB',(64*len(gl),64))
for i,(f,l) in enumerate(gl): gt.paste(layer(f,l).resize((64,64)),(64*i,0))
gt.save(O+'gems.webp',quality=85)
p=dict(plan=plan,gems=gems,nskill=len(gl))
html=open(ROOT+'/src/page.html',encoding='utf-8').read()
html=html.replace('/*GEAR*/',open(ROOT+'/src/gear.js',encoding='utf-8').read())
html=html.replace('/*COD*/',json.dumps(cod,separators=(',',':'),ensure_ascii=False).replace('<','\\u003c'))
open(O+'index.html','w',encoding='utf-8').write(html.replace('/*PLAN*/',json.dumps(p,separators=(',',':'),ensure_ascii=False).replace('<','\\u003c')))
import gear
gear.build(O+'gear.json')
print('Built site/')
