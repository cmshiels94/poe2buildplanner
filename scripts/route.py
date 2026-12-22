"""Finds shortest paths through the passive tree. Run it to print the plan's route."""
import json,sys,math
from collections import deque
import os
d=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","data","tree.json")));n=d['nodes'];C=d['constants'];G=d['groups']
def ok(k):
  v=n[k];return not(v.get('ascendancyName') or v.get('unlockConstraint') or v.get('isOnlyImage') or v.get('isQuestReward') or v.get('classesStart'))
adj={k:set() for k in n}
for k,v in n.items():
  for c in v['connections']:
    c=str(c['id'])
    if c in n: adj[k].add(c);adj[c].add(k)
def W(v):
  o=v.get('options'); return o['Warrior'] if isinstance(o,dict) and 'Warrior' in o else v
name={}
for k in n:
  if ok(k) and (n[k].get('isNotable') or n[k].get('isKeystone')): name.setdefault(W(n[k])['name'],[]).append(k)
def path(al,t):
  q=deque([t]);p={t:None}
  while q:
    c=q.popleft()
    if c in al:
      r=[];c=p[c]
      while c: r.append(c);c=p[c]
      return r
    for x in sorted(adj[c],key=int):
      if x not in p and (x in al or ok(x)): p[x]=c;q.append(x)
def run(order,show=True):
  al={'47175'};seq=[]
  for t in order:
    if t in al: continue
    k=t if t.isdigit() else name[t][0]
    if len(name.get(t,[1]))>1: print('DUP',t,name[t])
    if k in al: print('   have',t,len(seq)); continue
    r=path(al,k); 
    for x in r: al.add(x);seq.append(x)
    if show: print(len(seq),'+%d'%len(r),t,'|',' ; '.join(W(n[x])['name']+(':'+','.join(W(n[x])['stats']) if not n[x].get('isAttribute') else '') for x in r)[:420])
  return seq
# Notables in the order the plan takes them. A number is a node id, for names that occur twice.
ORDER="Brutal,Smash,Sturdy Metal,Relentless,48006,Singular Purpose,Shockwaves,Burning Strikes,Aftershocks,Crushing Verdict,Behemoth,Overheating Blow,Prism Guard,Impact Force,Skullcrusher,Flip the Script,Split the Earth,Unbending,Polished Iron,Made to Last,Perfect Opportunity,Breaking Blows,Impact Area,Clawed Hammer,Groundbreaking,Heavy Armour,Honourless,Shattering Blow,Guided Hand,Channelled Heritage,Burn Away,Giants Bellow,Bolstering Yell".split(',')
if __name__=='__main__': run(ORDER)
