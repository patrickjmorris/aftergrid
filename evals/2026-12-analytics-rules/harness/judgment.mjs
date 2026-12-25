import {spawn,execFileSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const S=import.meta.dirname, [,, out,arms,cases,models,reps,skillsDir,conc='6',from='1']=process.argv;
const J=[];for(let r=+from;r<+from+ +reps;r++)for(const c of cases.split(','))for(const m of models.split(','))for(const a of arms.split(','))J.push({a,c,m,r});
fs.mkdirSync(`${S}/${out}`,{recursive:true});
async function go(j){const id=`${j.c}__${j.a}__${j.m}__${j.r}`,f=`${S}/${out}/${id}.jsonl`;if(fs.existsSync(f))return;
 const d=`${S}/w/${crypto.randomBytes(4).toString('hex')}/city-data`;fs.mkdirSync(d,{recursive:true});
 for(const x of fs.readdirSync(`${S}/cases/${j.c}`))if(x!=='prompt.txt')execFileSync('cp',['-c',`${S}/cases/${j.c}/${x}`,d]);
 let p=fs.readFileSync(`${S}/cases/${j.c}/prompt.txt`,'utf8').trim();
 if(j.a==='guide')fs.copyFileSync(`${S}/guide.md`,`${d}/CLAUDE.md`);
 if(!['none','guide'].includes(j.a)){fs.mkdirSync(`${d}/.claude`,{recursive:true});execFileSync('cp',['-R',path.resolve(skillsDir),`${d}/.claude/skills`]);for(const x of ['deprecated','in-progress','README.md','evaluation.md'])fs.rmSync(`${d}/.claude/skills/${x}`,{recursive:true,force:true});}
 if(j.a.startsWith('analyze'))p='/analyze '+p;
 const t=Date.now();await new Promise(ok=>{const ch=spawn('claude',['-p',p,'--model',j.m,'--setting-sources','project','--strict-mcp-config','--allowedTools','Bash,Read,Write,Edit,Glob,Grep,Skill','--disallowedTools','WebSearch,WebFetch,Agent','--output-format','stream-json','--verbose','--no-session-persistence'],{cwd:d,stdio:['ignore','pipe','pipe']});let b='',e='';ch.stdout.on('data',x=>b+=x);ch.stderr.on('data',x=>e+=x);const k=setTimeout(()=>ch.kill(),20*60e3);
 ch.on('close',()=>{clearTimeout(k);const l=b.split('\n').filter(Boolean).map(x=>{try{return JSON.parse(x)}catch{return{}}});const r=l.find(x=>x.type==='result');
 if(!r||r.is_error||!r.result){console.log('FAIL',id,(r?.result||e).slice(0,200));return ok()}
 const tools=l.flatMap(x=>x.type==='assistant'?x.message.content.filter(y=>y.type==='tool_use'):[]);
 const skills=tools.filter(x=>x.name==='Skill').map(x=>x.input.skill);
 const refs=[...new Set(tools.map(x=>JSON.stringify(x.input)).flatMap(x=>x.match(/skills\/[\w-]+\/[\w\/.-]+md/g)||[]))];
 const esc=tools.filter(x=>/\.\.\/|scratchpad\/(cases|src|guide|PREREG|plan|out)/.test(JSON.stringify(x.input))).length;
 fs.writeFileSync(f,b);fs.writeFileSync(f.replace('.jsonl','.json'),JSON.stringify({id,...j,dir:d,sec:Math.round((Date.now()-t)/1000),cost:r.total_cost_usd,turns:r.num_turns,words:r.result.split(/\s+/).length,skills,refs,esc,files:fs.readdirSync(d),reply:r.result},null,1));console.log('ok',id,Math.round((Date.now()-t)/1000)+'s',r.total_cost_usd.toFixed(2),r.result.split(/\s+/).length+'w',skills.join('+'),'esc'+esc);ok()})})}
await Promise.all(Array.from({length:+conc},async()=>{while(J.length)await go(J.shift())}));
