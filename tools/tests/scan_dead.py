import re,collections
h=open('/home/user/Golden-Globe/GOLDEN_GLOBE.html',encoding='utf-8').read()
# only the script parts, without the big data block lines
lines=h.split('\n')
code='\n'.join(l for l in lines if len(l)<20000)
decl=collections.defaultdict(list)
for m in re.finditer(r'(?<![\w.$])function\s+([A-Za-z_$][\w$]*)\s*\(',code):
    ln=code.count('\n',0,m.start())+1;decl[m.group(1)].append(ln)
dups={k:v for k,v in decl.items() if len(v)>1}
print("functions declared more than once:",len(dups))
for k,v in sorted(dups.items(),key=lambda x:-len(x[1]))[:40]: print(" ",k,v)
dead=[]
for k,v in decl.items():
    n=len(re.findall(r'(?<![\w$])'+re.escape(k)+r'(?![\w$])',code))
    if n<=len(v): dead.append((k,v))
print("declared but never used:",len(dead))
for k,v in dead[:80]: print(" ",k,v)
# CSS: identical rules repeated
css=re.findall(r'<style>([\s\S]*?)</style>',h)[0]
rules=re.findall(r'([^{}]+)\{([^{}]*)\}',css)
cnt=collections.Counter((a.strip(),b.strip()) for a,b in rules)
rep=[(k,c) for k,c in cnt.items() if c>1]
print("identical CSS rules repeated:",len(rep),sum(c-1 for k,c in rep))
for k,c in rep[:15]: print("  ",c,k[0][:60])
