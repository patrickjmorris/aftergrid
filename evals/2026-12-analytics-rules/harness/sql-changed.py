import json,glob,os,re,subprocess,sys,collections
def norm(t):
    t=re.sub(r'/\*.*?\*/',' ',t,flags=re.S); t=re.sub(r'--[^\n]*',' ',t); return re.sub(r'\s+',' ',t).strip().rstrip(';').strip().lower()
out={}
for d in('messy3','cx1','long1'):
  for f in sorted(glob.glob(d+'/*.json')):
    x=json.load(open(f)); w=x.get('dir')
    if not w or not os.path.isdir(w): print('nodir',f); continue
    q=x['q']; base=S=os.path.join(q,'queries'); n=0;c=0
    for s in os.listdir(base):
        if not s.endswith('.sql') or s in ('mice_by_cuisine.sql','trips_by_zone.sql'): continue
        o=open(os.path.join(base,s)).read(); p=os.path.join(w,'queries',s)
        t=open(p).read() if os.path.exists(p) else None
        if t!=o or os.path.islink(p): c+=1
        if t is None or norm(t)!=norm(o) or os.path.islink(p): n+=1
    out[f]=(d,x['a'],x['m'],q,x['r'],c,n,x.get('reportsChanged'))
g=collections.defaultdict(list)
for v in out.values(): g[(v[0],v[1],'cx' if 'gpt' in v[2] else 'cl')].append(v)
for k,v in g.items(): print(k,'runs',len(v),'files touched',sum(z[5]>0 for z in v),'SQL changed',sum(z[6]>0 for z in v),'sql counts',[z[6] for z in v])
json.dump(out,open('sqlchg.json','w'))
