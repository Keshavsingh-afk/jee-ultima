import re,glob,json,subprocess,os
def txt(f,raw=False,lay=False):
    return subprocess.run(["pdftotext"]+(["-raw"] if raw else (["-layout"] if lay else []))+[f,"-"],capture_output=True,text=True).stdout
def clean(s): return re.sub(r"\s+"," ",s.replace("\f"," ")).strip()
def opts(qp):
    m=re.search(r"\(1\)(.*?)\(2\)(.*?)\(3\)(.*?)\(4\)(.*)$",qp,re.S)
    if not m: return None
    return clean(qp[:m.start()]),[clean(m.group(i)) for i in range(1,5)]
R=[];lab=[]
# 2026 subject-wise
for f in sorted(glob.glob("x/JEE_Main_2026_PYQ_by_Subject/**/*.pdf",recursive=True)):
    m=re.search(r"_(11th|12th)_(Maths|Physics|Chemistry)_(.+)\.pdf",f)
    if not m: continue
    s,ch=m.group(2),m.group(3).strip()
    t=txt(f,True);k=t.find("Answer Key")
    body,key=(t[:k],t[k:]) if k>0 else (t,"")
    key=key.split("Hints")[0]
    ans=dict(re.findall(r"Q(\d+)\s+(\(\d\)|[\-\d.]+)",key))
    parts=re.split(r"(?m)^Q(\d+)\b",body)
    for i in range(1,len(parts),2):
        n,qp=parts[i],parts[i+1]
        qp=re.sub(r"JEE MAIN 2026 \(PYQ\)|^JEE$","",qp,flags=re.M)
        o=opts(qp);stem=clean(qp if not o else o[0])
        if stem: lab.append((s,ch,stem))
        a=ans.get(n,"")
        if o and re.fullmatch(r"\(\d\)",a) and o[0]:
            R.append(dict(s=s,t=ch,q=o[0],o=o[1],a=int(a[1])-1,y="2026",ss="Subject-wise PYQs",sh=ch))
n26=len(R)
# 2024 papers
Z=[];
for f in sorted(glob.glob("x/JEE_Main_2024_P*/*/*")):
    t=txt(f,lay=True)
    h=re.search(r"2024 \((\d+)\w* (\w+)[- ]+(First|Second) Shift",t)
    if not h: continue
    d,mo,sf=h.group(1),h.group(2),"1" if h.group(3)=="First" else "2"
    ss="January Session" if mo[:3] in("Jan","Feb") else "April Session"
    sh=f"{int(d):02d} {mo[:3]} · Shift {sf}"
    segs=re.split(r"PART\s*[–-]\s*[A-C]\s*\((MATHEMATICS|PHYSICS|CHEMISTRY)\)",t)
    for i in range(1,len(segs),2):
        s={"MATHEMATICS":"Maths","PHYSICS":"Physics","CHEMISTRY":"Chemistry"}[segs[i]];seg=segs[i+1]
        pos=[];e=None
        for m in re.finditer(r"(?m)^\s*\*?(\d{1,2})\.\s",seg):
            n_=int(m.group(1))
            if e is None or n_==e or (n_==1 and e>=21): pos.append(m.start());e=n_+1
        pos.append(len(seg))
        for a,b in zip(pos,pos[1:]):
            blk=seg[a:b];blk=re.sub(r"^\s*\*?\d{1,2}\.\s","",blk)
            qa=re.split(r"\n\s*Ans\.",blk,1)
            if len(qa)<2: continue
            am=re.match(r"\s*\((\d)\)",qa[1]);o=opts(qa[0])
            if not(am and o and o[0]): continue
            sol=clean(qa[1].split("Sol.",1)[1])[:700] if "Sol." in qa[1] else ""
            Z.append(dict(s=s,q=o[0],o=o[1],a=int(am.group(1))-1,e=sol,y="2024",ss=ss,sh=sh))
# classify 2024 chapters
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.pipeline import make_pipeline
for s in("Maths","Physics","Chemistry"):
    L=[(c,x) for ss_,c,x in lab if ss_==s]
    if not L: continue
    p=make_pipeline(TfidfVectorizer(sublinear_tf=True,ngram_range=(1,2),min_df=1),LinearSVC()).fit([x for c,x in L],[c for c,x in L])
    zs=[z for z in Z if z["s"]==s]
    if zs:
        for z,c in zip(zs,p.predict([z["q"]+" "+" ".join(z["o"]) for z in zs])): z["t"]=c
R+=Z
json.dump(R,open("pyq.json","w"),ensure_ascii=False,separators=(",",":"))
from collections import Counter
print("2026",n26,"2024",len(Z),Counter((r["y"],r["s"]) for r in R),len(json.dumps(R))//1000,"KB")
print(len(set(r["t"] for r in R if r["y"]=="2026")),"chapters")
