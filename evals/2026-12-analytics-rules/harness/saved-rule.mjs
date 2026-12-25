import {spawn,execFileSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const S=import.meta.dirname,[,,out,arms,models,reps,skillsDir,conc='6']=process.argv;fs.mkdirSync(`${S}/${out}`,{recursive:true});
const sess=(d,p,m)=>new Promise(ok=>{const ch=spawn('claude',['-p',p,'--model',m,'--setting-sources','project','--strict-mcp-config','--allowedTools','Bash,Read,Write,Edit,Glob,Grep,Skill','--disallowedTools','WebSearch,WebFetch,Agent','--output-format','stream-json','--verbose','--no-session-persistence'],{cwd:d,stdio:['ignore','pipe','pipe']});let b='';ch.stdout.on('data',x=>b+=x);ch.on('close',()=>{const l=b.split('\n').filter(Boolean).map(x=>{try{return JSON.parse(x)}catch{return{}}});const r=l.find(x=>x.type==='result');const t=l.flatMap(x=>x.type==='assistant'?x.message.content.filter(y=>y.type==='tool_use'):[]);ok({raw:b,reply:r?.result||'',cost:r?.total_cost_usd,skills:t.filter(x=>x.name==='Skill').map(x=>x.input.skill),touched:[...new Set(t.flatMap(x=>JSON.stringify(x.input).match(/[\w\/.-]+\.(?:md|sql|ya?ml)/g)||[]))]})})});
const ls=d=>execFileSync('find',['.','-type','f','-not','-path','./.claude/skills/*'],{cwd:d}).toString().trim().split('\n');
const J=[];for(let r=1;r<=+reps;r++)for(const m of models.split(','))for(const a of arms.split(','))J.push({a,m,r});
async function go({a,m,r}){const id=`${a}__${m}__${r}`,f=`${S}/${out}/${id}.json`;if(fs.existsSync(f))return;const d=`${S}/w/${crypto.randomBytes(4).toString('hex')}/city-data`;fs.mkdirSync(d,{recursive:true});
for(const x of ['restaurant_inspections.csv','README.md'])execFileSync('cp',['-c',`${S}/cases/inspect/${x}`,d]);
fs.writeFileSync(`${d}/README.md`,fs.readFileSync(`${d}/README.md`,'utf8').split('\n').filter(x=>!/rodent/i.test(x)).join('\n').replace(/^/,'# Restaurant inspections\n'));
execFileSync('git',['init','-q'],{cwd:d});
if(a==='guide')fs.copyFileSync(`${S}/guide.md`,`${d}/CLAUDE.md`);
if(/skills|explicit/.test(a)){fs.mkdirSync(`${d}/.claude`);execFileSync('cp',['-R',path.resolve(skillsDir),`${d}/.claude/skills`]);for(const x of ['deprecated','in-progress','README.md','evaluation.md'])fs.rmSync(`${d}/.claude/skills/${x}`,{recursive:true,force:true})}
const p1=fs.readFileSync(`${S}/h1.txt`,'utf8').trim(),p2=fs.readFileSync(`${S}/h2.txt`,'utf8').trim();let s1=null,snap={};
if(a!=='norule'){s1=await sess(d,(a==='explicit'?'/define-metric ':'')+p1,m);for(const x of ls(d))if(/\.(md|ya?ml|sql|json)$/.test(x))snap[x]=fs.readFileSync(`${d}/${x}`,'utf8')}
const s2=await sess(d,(a==='explicit'?'/analyze ':'')+p2,m);const has=n=>s2.reply.includes(n);const pass=/24\.[456]\b/.test(s2.reply)&&/15\.[345]\b/.test(s2.reply);
fs.writeFileSync(f.replace('.json','.raw'),(s1?.raw||'')+'\n=====\n'+s2.raw);if(s1)delete s1.raw;delete s2.raw;
fs.writeFileSync(f,JSON.stringify({id,a,m,r,dir:d,pass,s1,snap,s2},null,1));console.log(pass?'PASS':'MISS',id,'saved:',Object.keys(snap).filter(x=>x!='./README.md').join(' '),'| s2 read:',s2.touched.filter(x=>!/^\//.test(x)).join(' ').slice(0,200),s2.skills.join('+'),(s2.reply.match(/\d+\.\d%/g)||[]).slice(0,3).join(' '))}
await Promise.all(Array.from({length:+conc},async()=>{while(J.length)await go(J.shift())}));
