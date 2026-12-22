import fs from 'fs';import z from 'zlib';
for(const f of process.argv.slice(3)){const b=z.zstdDecompressSync(fs.readFileSync(f));const o=process.argv[2]+'/'+f.split('/').pop().replace('.zst','');fs.writeFileSync(o,b);
console.log(o,b.length,'h',b.readUInt32LE(12),'w',b.readUInt32LE(16),'mips',b.readUInt32LE(28),'fourcc',b.toString('latin1',84,88),'dxgi',b.readUInt32LE(128),'arr',b.readUInt32LE(140))}
