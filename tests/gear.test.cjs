// Checks every build, defence and act: node tests/gear.test.cjs
const fs=require('fs'),path=require('path'),assert=require('assert');
const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../site/gear.json')));
const G=require('../src/gear.js').load(J);
const ACTS=[[1,16],[16,33],[33,46],[46,54],[54,61],[61,65],[65,80],[80,92],[92,100]];
const names=new Set(J.b.map(b=>b[0])),shown=new Set;let n=0;
for(const id in G.BUILDS)for(const d in G.DEF)for(const[lo,hi]of ACTS){
  const rows=G.gear(id,d,lo,hi),at=`${id} ${d} ${lo}-${hi}`;
  assert(rows.length>=12,at);
  for(const r of rows){
    const w=`${at} ${r.slot}`;
    assert(r.opts.length>=2,w+' has '+r.opts.length);
    if(hi>16)assert.equal(r.opts.length,3,w+' has '+r.opts.length);
    assert.equal(new Set(r.opts.map(o=>o.n)).size,r.opts.length,w+' repeats an item');
    for(const o of r.opts){n++;assert(o.l<=hi,w+' too high: '+o.n);
      if(!/sockets|Charms|Flasks/.test(r.slot)){assert(o.stats.length,w+' no stats: '+o.n);assert(names.has(o.n)||/^Ruby/.test(o.n),o.n)}}
    if(!/sockets|Charms/.test(r.slot)&&r.opts[2])assert(r.opts[2].l<=Math.max(lo,4),w+' stopgap not wearable: '+r.opts[2].n);
    for(const u of r.uniq||[]){shown.add(u.n);assert(u.l<=hi,w+' '+u.n)}
  }}
const never=J.u.filter(u=>!shown.has(u.n)).map(u=>u.n);assert(!never.length,'never shown: '+never);
console.log(n,'picks checked,',shown.size,'uniques reachable');
