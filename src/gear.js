/* Gear picks. Everything shown comes from gear.json (bases, stat tiers, uniques); the lists below only decide the order. */
const GEAR=(()=>{
const DEF={A:['Armour',['Armour']],E:['Evasion',['Evasion']],S:['Energy Shield',['Energy Shield']],AE:['Armour and Evasion',['Armour/Evasion']],AS:['Armour and Energy Shield',['Armour/Energy Shield']],ES:['Evasion and Energy Shield',['Evasion/Energy Shield']]};
/* w weapon type, d default defence, k what it scales, tok which uniques fit, lv the skill level stat, off off-hand */
const BUILDS={
mace2:{n:'Two-hand mace slams',c:'Titan, Warbringer',w:'Two Hand Mace',d:'A',k:'phys',lv:'Melee',tok:'attack melee slam physattack mace2',at:'S'},
mace1:{n:'One-hand mace and shield',c:'Warbringer, Smith of Kitava',w:'One Hand Mace',d:'A',k:'phys',lv:'Melee',off:'Shield',tok:'attack melee slam physattack mace1 shield',at:'S'},
sword2:{n:'Two-hand sword',c:'Master at Arms, Knight',w:'Two Hand Sword',d:'AE',k:'phys',lv:'Melee',tok:'attack melee physattack sword2',at:'S'},
sword1:{n:'One-hand sword and shield',c:'Knight',w:'One Hand Sword',d:'AE',k:'phys',lv:'Melee',off:'Shield',tok:'attack melee physattack sword1 shield',at:'S'},
staffphys:{n:'Quarterstaff, physical',c:'Martial Artist',w:'Staff',sub:'Warstaff',d:'ES',k:'phys',crit:1,lv:'Melee',tok:'attack melee crit physattack quarterstaff staffphys',at:'D'},
staffele:{n:'Quarterstaff, elemental',c:'Invoker',w:'Staff',sub:'Warstaff',d:'ES',k:'ele',crit:1,lv:'Melee',tok:'attack melee crit eleattack quarterstaff staffele',at:'D'},
spear:{n:'Spear and buckler',c:'Amazon, Ritualist',w:'Spear',d:'E',k:'phys',crit:1,lv:'Melee',off:'Shield',tok:'attack crit physattack spear shield',at:'D'},
bowphys:{n:'Bow, physical',c:'Deadeye, Pathfinder',w:'Bow',d:'E',k:'phys',crit:1,lv:'Projectile',off:'Quiver',tok:'attack crit physattack bow bowphys quiver',at:'D'},
bowele:{n:'Bow, elemental',c:'Deadeye',w:'Bow',d:'E',k:'ele',crit:1,lv:'Projectile',off:'Quiver',tok:'attack crit eleattack bow bowele quiver',at:'D'},
crossbow:{n:'Crossbow',c:'Tactician, Witchhunter, Gemling Legionnaire',w:'Crossbow',d:'AE',k:'phys',lv:'Projectile',tok:'attack physattack crossbow',at:'D'},
dagger:{n:'Dagger and buckler',c:'Assassin',w:'Dagger',d:'ES',k:'phys',crit:1,lv:'Melee',off:'Shield',tok:'attack melee crit physattack dagger shield',at:'D'},
trap:{n:'Traps',c:'Infiltrator',w:'Trap',d:'ES',k:'phys',lv:'Trap',tok:'attack physattack trap',at:'D'},
talisman:{n:'Shapeshifting talisman',c:'Shaman, Oracle',w:'Talisman',d:'AS',k:'phys',lv:'Melee',tok:'attack melee physattack talisman',at:'S'},
fire:{n:'Fire spells',c:'Infernalist, Stormweaver',el:'Fire',d:'S',tok:'caster elespell fire',at:'I'},
cold:{n:'Cold spells',c:'Stormweaver, Chronomancer',el:'Cold',d:'S',tok:'caster elespell cold',at:'I'},
lightning:{n:'Lightning spells',c:'Stormweaver',el:'Lightning',d:'S',tok:'caster elespell lightning',at:'I'},
chaos:{n:'Chaos spells',c:'Lich',el:'Chaos',d:'S',tok:'caster chaos',at:'I'},
physspell:{n:'Physical spells',c:'Blood Mage',el:'Physical',d:'S',tok:'caster phys',at:'I'},
minion:{n:'Minions',c:'Infernalist, Lich',w:'Sceptre',d:'S',lv:'Minion',tok:'minion',at:'I'}};
const CLASS={Warrior:'mace2',Duelist:'sword2',Ranger:'bowele',Huntress:'spear',Mercenary:'crossbow',Druid:'talisman',Witch:'minion',Sorceress:'lightning',Shadow:'dagger',Monk:'staffele'};
/* stat keys */
const K={life:['IncreasedLife'],mana:['IncreasedMana'],speed:['MovementVelocity'],chaos:['ChaosResist'],all:['AllResistances'],spirit:['IncreasedSpirit'],
S:['Strength'],D:['Dexterity'],I:['Intelligence'],
phys:['LocalIncreasedPhysicalDamagePercent'],flat:['LocalAddedPhysicalDamage','LocalAddedPhysicalDamageTwoHand'],physacc:['LocalIncreasedPhysicalDamagePercentAndAccuracyRating'],
wfire:['LocalAddedFireDamage','LocalAddedFireDamageTwoHand'],wcold:['LocalAddedColdDamage','LocalAddedColdDamageTwoHand'],wlight:['LocalAddedLightningDamage','LocalAddedLightningDamageTwoHand'],
Melee:['GlobalMeleeSkillGemLevelWeapon','GlobalMeleeSkillGemLevelTwoHandWeapon','GlobalMeleeSkillGemLevel'],Projectile:['GlobalProjectileSkillGemLevelWeapon','GlobalProjectileSkillGemLevelTwoHandWeapon','GlobalProjectileSkillGemLevel'],Trap:['GlobalTrapSkillGemLevelWeapon','GlobalTrapSkillGemLevel'],Minion:['GlobalMinionSpellSkillGemLevelWeaponPrefix','GlobalMinionSpellSkillGemLevel'],Spell:['GlobalSpellGemsLevel','GlobalSpellGemsLevelFociPrefix'],
as:['LocalIncreasedAttackSpeed','IncreasedAttackSpeed'],crit:['LocalIncreasedCriticalStrikeChance','CriticalStrikeChance','AttackCriticalStrikeChance'],critx:['LocalCriticalMultiplier','CriticalMultiplier','AttackCriticalStrikeMultiplier'],stun:['StunDamageIncrease'],trapcd:['TrapCooldownRecoveryWeapon'],
Fire:['GlobalFireSpellGemsLevelWeaponPrefix','GlobalFireSpellGemsLevelTwoHandWeaponPrefix'],Cold:['GlobalColdSpellGemsLevelWeaponPrefix','GlobalColdSpellGemsLevelTwoHandWeaponPrefix'],Lightning:['GlobalLightningSpellGemsLevelWeaponPrefix','GlobalLightningSpellGemsLevelTwoHandWeaponPrefix'],Chaos:['GlobalChaosSpellGemsLevelWeaponPrefix','GlobalChaosSpellGemsLevelTwoHandWeaponPrefix'],Physical:['GlobalPhysicalSpellGemsLevelWeaponPrefix','GlobalPhysicalSpellGemsLevelTwoHandWeaponPrefix'],
spell:['MoreSpellDamageOnWeapon','MoreSpellDamageOnTwoHandWeapon','MoreSpellDamageOnFocus','SpellDamage'],spellmana:['MoreSpellDamageAndManaOnWeapon','MoreSpellDamageAndManaOnTwoHandWeapon'],
exFire:['SpellDamageGainedAsFire','SpellDamageGainedAsFireTwoHand'],exCold:['SpellDamageGainedAsCold','SpellDamageGainedAsColdTwoHand'],exLightning:['SpellDamageGainedAsLightning','SpellDamageGainedAsLightningTwoHand'],
cast:['IncreasedCastSpeed','IncreasedCastSpeedTwoHand','CastSpeedJewellery'],scrit:['SpellCriticalStrikeChance','SpellCriticalStrikeChanceTwoHand'],regen:['ManaRegeneration','ManaRegenerationTwoHand'],
dFire:['FireDamagePercent'],dCold:['ColdDamagePercent'],dLightning:['LightningDamagePercent'],dChaos:['ChaosDamagePercent'],
sspirit:['LocalIncreasedSpiritPercent'],allies:['NearbyAlliesAllDamage'],mlife:['MinionLife'],allyas:['NearbyAlliesIncreasedAttackSpeed'],
aphys:['AddedPhysicalDamage'],alight:['AddedLightningDamage'],acold:['AddedColdDamage'],bowdmg:['DamageWithBows'],arrow:['AdditionalArrowChanceQuiver','AdditionalArrowChance'],bolt:['AdditionalAmmo'],leech:['LifeLeech','LifeLeechLocal'],
block:['LocalBlockChance'],armele:['ArmourAppliesToElementalDamage'],deflect:['EvasionGrantsDeflection'],recharge:['EnergyShieldRechargeRate'],armour:['IncreasedPhysicalDamageReductionRating'],es:['IncreasedEnergyShield'],flask:['BeltFlaskChargeGeneration'],charges:['BeltIncreasedFlaskChargesGained'],
pA:['LocalIncreasedPhysicalDamageReductionRatingPercent'],fA:['LocalIncreasedPhysicalDamageReductionRating'],pE:['LocalIncreasedEvasionRatingPercent'],fE:['LocalIncreasedEvasionRating'],pS:['LocalIncreasedEnergyShieldPercent'],fS:['LocalIncreasedEnergyShield'],
pAE:['LocalIncreasedArmourAndEvasion'],fAE:['LocalBaseArmourAndEvasionRating'],pAS:['LocalIncreasedArmourAndEnergyShield'],fAS:['LocalBaseArmourAndEnergyShield'],pES:['LocalIncreasedEvasionAndEnergyShield'],fES:['LocalBaseEvasionRatingAndEnergyShield'],
fire:['FireResist'],cold:['ColdResist'],light:['LightningResist']};
/* end */
let G=null,B=[];
const load=j=>{G=j;B=j.b.map(b=>({n:b[0],t:b[1],s:b[2],l:b[3],r:b[4],v:b[5],x:b[6],g:new Set(b[7]),buff:b[8],f:b[9]})).filter((b,i,l)=>l.findIndex(x=>x.n===b.n)===i);return api};
/* The game reads a stat's tags in order, and the first one the item has decides if the stat can roll. */
const rolls=(tier,b)=>{for(const[t,w]of tier[2])if(b.g.has(t))return w>0;return false};
const stat=(key,b,ilvl,down=0)=>{for(const id of K[key]){const m=G.m[id],ok=m[1].filter(t=>t[0]<=ilvl&&rolls(t,b));if(ok.length)return{t:ok[Math.max(0,ok.length-1-down)][1],a:m[0]}}return null};
/* Fills an item the way the game does: at most three prefixes and three suffixes. 'res' stands for fire, cold or lightning resistance. */
function fill(b,want,ilvl,n,down){const out=[];let p=0,s=0;for(const k of want){if(out.length>=n)break;if(k==='res'){const m=stat('fire',b,ilvl,down);if(!m||s>2)continue;const two=n>3&&s<2;s+=two?2:1;out.push(m.t.replace('to Fire Resistance',two?'to two of Fire, Cold and Lightning Resistance':'to Fire, Cold or Lightning Resistance'));continue}
const m=stat(k,b,ilvl,down);if(!m||(m.a==='P'?p:s)>2)continue;m.a==='P'?p++:s++;out.push(m.t)}return out}
const avg=(v,i)=>(v[i]+v[i+1])/2;
const dps=(b,ele)=>{const v=b.v;return(avg(v,0)+(avg(v,2)+avg(v,4)+avg(v,6)+avg(v,8))*(ele?1:.5))*v[10]};
/* Best: strongest you can wear by the end of the act. Good: the next one down. Stopgap: wearable the moment the act starts. */
function three(list,lo,hi,score){const can=list.filter(b=>b.l<=hi).sort((a,b)=>score(b)-score(a)||a.l-b.l);const best=can[0];if(!best)return[];const good=can.find(b=>b!==best&&b.l<best.l)||can.find(b=>b!==best);const stop=can.find(b=>b!==best&&b!==good&&b.l<=lo&&(!good||b.l<=good.l))||can.find(b=>b!==best&&b!==good&&b.l<=lo);return[best,good,stop].filter(Boolean)}
const ordered=(names,lo,hi)=>{const L=names.map((n,i)=>{const b=B.find(b=>b.n===n[0]);return{...b,n:n[1]||n[0],o:-i}}),can=L.filter(b=>b.l<=hi),best=can[0],good=can[1],stop=can.slice(2).find(b=>b.l<=lo);return[best,good,stop].filter(Boolean)};
const TIER=['Best','Good','Stopgap'];
const row=(slot,picks,want,lo,hi,extra={})=>({slot,opts:picks.map((b,i)=>({tier:TIER[i],n:b.n,l:b.l,r:b.r,v:b.v,t:b.t,x:extra.x?extra.x(b):b.x,stats:fill(b,want,Math.min(82,i===0?hi:i===1?Math.max(lo,b.l,1):Math.max(1,lo)),[6,3,2][i],i)})),...extra.row});
function gear(id,def,lo,hi){const b=BUILDS[id],d=DEF[def]?def:b.d,attack=!!b.k,caster=!!b.el,hasS=d.includes('S'),rows=[],arm=t=>B.filter(x=>x.t===t&&DEF[d][1].includes(x.s)),defs=x=>x.v[0]+x.v[1]+x.v[2]*(d==='S'?1:3);
const top=Math.min(hi,100),ilvl=top>80?82:top,P='p'+d,F='f'+d,hp=d==='S'?[P,F,'life']:['life',P,F],need=b.at;
if(attack){const L=B.filter(x=>x.t===b.w&&(!b.sub||x.s===b.sub)&&x.v[11]>0&&!/Cannot load/.test(x.x));const want=b.k==='ele'?['wlight','wcold','wfire',b.lv,'as','crit','critx']:['phys','flat',b.lv,'physacc',...(b.w==='Trap'?['trapcd']:[]),'as',...(b.crit?['crit','critx']:b.tok.includes('slam')?['stun','leech']:['crit','leech'])];
rows.push(row(b.w==='Staff'?'Quarterstaff':b.w==='Trap'?'Trap':'Weapon',three(L,lo,hi,x=>dps(x,b.k==='ele')),want,lo,ilvl,{row:{note:b.k==='ele'?'Ranked by base damage per second. Added elemental damage on the weapon does most of the work.':'Ranked by base damage per second. Elemental base damage counts half, because % Physical Damage doesn\u2019t raise it.'}}))}
if(caster){const kind=t=>B.filter(x=>x.t===t&&x.s!=='Warstaff'),fits=t=>kind(t).filter(x=>stat(b.el,x,82));
/* Early on some elements have only one or two matching bases, so the gaps are filled with others that still roll spell damage. */
const casters=t=>{const m=three(fits(t),lo,hi,x=>x.l);return m.concat(kind(t).filter(x=>x.l<=Math.max(lo,m.length?lo:hi)&&!m.includes(x)).sort((a,b)=>b.l-a.l)).slice(0,3)};
const none=t=>fits(t).some(x=>x.l<=hi)?'':' No '+t.toLowerCase()+' you can wear yet rolls '+b.el+' skill levels, so look for general spell damage.';
const ex=K['ex'+b.el]?['ex'+b.el]:[],want=['spell',b.el,...ex,'cast','scrit','regen','spellmana'];
rows.push(row('Wand',casters('Wand'),want,lo,ilvl,{row:{note:'A wand has no damage of its own, so a well-rolled older wand beats a new plain one. Wands that can roll '+b.el+' skill levels come first.'+none('Wand')}}));
rows.push(row('Focus',three(B.filter(x=>x.t==='Focus'),lo,hi,x=>x.v[2]),['spell','Spell','pS','cast','scrit','res'],lo,ilvl));
rows.push(row('Staff, instead of wand and focus',casters('Staff'),want,lo,ilvl,{row:{note:'A staff fills both hands and rolls bigger numbers. Swap to one when its spell damage beats your wand and focus together.'+none('Staff')}}))}
if(id==='minion'){rows.push(row('Sceptre',three(B.filter(x=>x.t==='Sceptre'&&/Skeletal Warrior/.test(x.x)),lo,hi,x=>x.l),['sspirit','Minion','allies','mlife','allyas','regen'],lo,ilvl,{row:{note:'Spirit decides how many minions you can keep. These sceptres also raise free Skeletal Warriors.'}}));
rows.push(row('Focus',three(B.filter(x=>x.t==='Focus'),lo,hi,x=>x.v[2]),['pS','fS','res','regen'],lo,ilvl))}
if(b.off==='Shield'){const sub={A:'Armour',E:'Evasion',S:'Armour/Energy Shield',AE:'Armour/Evasion',AS:'Armour/Energy Shield',ES:'Evasion'}[d],q={Armour:'A',Evasion:'E','Armour/Evasion':'AE','Armour/Energy Shield':'AS'}[sub];rows.push(row(sub==='Evasion'?'Buckler':'Shield',three(B.filter(x=>x.t==='Shield'&&x.s===sub),lo,hi,x=>x.v[0]+x.v[1]+3*x.v[2]),['life','p'+q,'block','res','chaos'],lo,ilvl))}
if(b.off==='Quiver')rows.push(row('Quiver',ordered([['Primed Quiver'],['Visceral Quiver'],['Penetrating Quiver'],['Two-Point Quiver'],['Fire Quiver'],['Sacral Quiver'],['Broadhead Quiver']],lo,hi),[...(b.k==='ele'?['bowdmg','aphys']:['aphys','bowdmg']),'as','arrow','crit','critx'],lo,ilvl));
rows.push(row('Helmet',three(arm('Helmet'),lo,hi,defs),[...hp,'res',...(b.crit?['crit']:[]),'chaos',need],lo,ilvl));
rows.push(row('Body armour',three(arm('Body Armour'),lo,hi,defs),[...hp,'res',...(d.includes('A')?['armele']:d==='S'?['recharge']:['deflect']),'chaos'],lo,ilvl));
rows.push(row('Gloves',three(arm('Gloves'),lo,hi,defs),attack?[b.k==='ele'?'alight':'aphys','life','as','res',P,'leech']:[...hp,'res','chaos',need],lo,ilvl));
rows.push(row('Boots',three(arm('Boots'),lo,hi,defs),['speed',...(d==='S'?[P,'life']:['life',P]),'res','chaos'],lo,ilvl,{row:{note:'Movement speed first. A plain pair with speed beats a rare pair without it.'}}));
const belts=caster?[['Invoking Belt'],['Fine Belt'],['Ornate Belt'],['Wide Belt'],['Linen Belt'],['Rawhide Belt']]:d.includes('A')&&attack?[['Plate Belt'],['Sinew Belt'],['Wide Belt'],['Rawhide Belt'],['Linen Belt']]:[['Fine Belt'],['Utility Belt'],['Double Belt'],['Wide Belt'],['Rawhide Belt'],['Linen Belt']];
rows.push(row('Belt',ordered(belts,lo,hi),['life','res',need,...(d.includes('A')?['armour']:['mana']),'flask','charges'],lo,ilvl));
const attr={S:'Amber Amulet',D:'Jade Amulet',I:'Lapis Amulet'}[need];
rows.push(row('Amulet',ordered(attack?[['Solar Amulet'],['Pearlescent Amulet'],['Stellar Amulet'],['Bloodstone Amulet'],[attr],['Crimson Amulet'],['Azure Amulet']]:[['Solar Amulet'],['Pearlescent Amulet'],['Stellar Amulet'],['Lunar Amulet'],[attr],['Azure Amulet'],['Crimson Amulet']],lo,hi),[b.lv||'Spell','life','spirit',...(caster?['spell','cast']:b.crit?['critx']:[]),...(hasS&&!attack?['es']:[]),'res',need],lo,ilvl));
const colour=lo>=16||hi<16?'Ruby, Sapphire or Topaz Ring':hi>=16?'Ruby, Sapphire or Topaz Ring':'Ruby or Sapphire Ring';
rows.push(row('Rings (two)',ordered(attack?[['Kinetic Ring'],['Prismatic Ring'],['Ruby Ring',colour],['Iron Ring'],['Lazuli Ring']]:caster?[['Pearl Ring'],['Prismatic Ring'],['Ruby Ring',colour],['Lazuli Ring'],['Iron Ring']]:[['Prismatic Ring'],['Pearl Ring'],['Ruby Ring',colour],['Lazuli Ring'],['Iron Ring']],lo,hi),attack?[b.k==='ele'?'alight':'aphys','life','res','leech',need]:caster?['mana',...(K['d'+b.el]?['d'+b.el]:[]),'life','res','cast']:['life','mana','res','chaos'],lo,ilvl,{x:x=>x.n===colour?'+(20-30)% to that Resistance. Ruby is level 8, Sapphire 12, Topaz 16.':x.x,row:{note:'Use rings to plug whichever resistance is lowest, and carry a spare for the next boss.'}}));
/* sockets, charms, flasks */
const rune=(i,kind)=>{const L=G.r.filter(r=>r[0].endsWith(kind+' Rune')&&r[1]<=hi).reverse();const u=[L[0],L[1],L[2]&&L[2]].filter(Boolean);return u.map((r,j)=>({tier:TIER[j],n:r[0],l:r[1],x:r[i],stats:[]}))};
rows.push({slot:'Weapon sockets',opts:rune(attack?2:3,b.k==='ele'?'Storm':K['ex'+b.el]&&b.el!=='Physical'?{Fire:'Desert',Cold:'Glacial',Lightning:'Storm'}[b.el]:id==='minion'?'Body':'Iron')});
rows.push({slot:'Armour sockets',note:'Fix resistances first with Desert (fire), Glacial (cold) and Storm (lightning) runes, then use these.',opts:rune(4,'Body')});
rows.push({slot:'Charms',note:'Belts give 1 or 2 charm slots. Fill the first with the Best pick, the next with Good.',opts:ordered([['Thawing Charm'],['Stone Charm'],['Staunching Charm'],['Silver Charm'],['Ruby Charm','Ruby, Sapphire or Topaz Charm']],lo,hi).map((c,i)=>({tier:TIER[i],n:c.n,l:c.l,x:c.o===-4?'Used when you take that damage from a Hit: +25% to that Resistance':c.x+': '+c.buff.join(', '),stats:[]}))});
const fl=s=>B.filter(x=>x.t==='Flask'&&x.s===s&&x.l<=hi).sort((a,b)=>b.l-a.l),lf=fl('Life'),mf=fl('Mana');
rows.push({slot:'Flasks',opts:lf.slice(0,3).map((x,i)=>({tier:TIER[i],n:x.n+' and '+mf[i].n,l:x.l,x:x.f[0]+' Life over '+x.f[1]+' seconds, and '+mf[i].f[0]+' Mana over '+mf[i].f[1]+' seconds',stats:[]}))});
/* uniques */
const tok=new Set(b.tok.split(' ').concat('any')),SL={'Two Hand Mace':0,'One Hand Mace':0,'Two Hand Sword':0,'One Hand Sword':0,Staff:0,Spear:0,Bow:0,Crossbow:0,Dagger:0,Trap:0,Talisman:0,Wand:'Wand',Sceptre:0,Focus:'Focus',Shield:'Shield',Quiver:'Quiver',Helmet:'Helmet','Body Armour':'Body armour',Gloves:'Gloves',Boots:'Boots',Belt:'Belt',Amulet:'Amulet',Ring:'Rings (two)'};
const letters=s=>s.split('/').map(x=>x==='Energy Shield'?'S':x[0]);
for(const u of G.u){if(u.l>hi||u.u<=lo||!u.k.some(t=>tok.has(t)))continue;if(['Helmet','Body Armour','Gloves','Boots','Shield'].includes(u.t)&&!(u.k.includes('any')||letters(u.s).some(x=>d.includes(x))))continue;
let r;if(u.t==='Staff'&&caster)r=rows.find(x=>x.slot.startsWith('Staff'));else if(u.t==='Shield')r=rows.find(x=>x.slot==='Shield'||x.slot==='Buckler');else r=SL[u.t]===0?rows[0]:rows.find(x=>x.slot===SL[u.t]);if(r)(r.uniq??=[]).push(u)}
for(const r of rows)r.uniq?.sort((a,b)=>b.l-a.l);return rows}
const api={DEF,BUILDS,CLASS,load,gear,dps};return api})();
if(typeof module!=='undefined')module.exports=GEAR;
