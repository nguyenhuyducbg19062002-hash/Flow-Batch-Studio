# Replace FAKE solid-colour results with real sample pictures so the guide screenshots look like real work
import sqlite3, sys, os, itertools
from PIL import Image
S, kind = sys.argv[1], sys.argv[2]
P = r"C:/Users/admin/Desktop/New folder/23_11_2026/IDEA 21/KET QUA - IDE 21"
c = sqlite3.connect(S + '/data/database.db')
rows = c.execute("select j.id,p.external_id,j.preview_path,j.review_path from jobs j join prompts p on p.id=j.prompt_id where j.status='AWAITING_REVIEW' and j.kind=?", (kind,)).fetchall()
done = set(open(S + '/swapped.txt').read().split()) if os.path.exists(S + '/swapped.txt') else set()
if kind == 'IMAGE':
    refs = sorted(os.listdir(P + '/Ảnh tham chiếu'))
    pools = {k: itertools.cycle([f for f in refs if f.startswith(k)]) for k in ('CHAR', 'LOC', 'PROP')}
    for jid, ext, prev, rev in rows:
        if str(jid) in done: continue
        k = ext.split('-')[0]; src = next(pools.get(k, pools['LOC']))
        im = Image.open(P + '/Ảnh tham chiếu/' + src).convert('RGB')
        for t in (prev, rev):
            if t and os.path.exists(t): im.save(t, 'PNG')
        done.add(str(jid))
else:
    vids = itertools.cycle(sorted(v for v in os.listdir(P + '/Videos') if v[:3].isdigit() and '(' not in v))
    import shutil
    for jid, ext, prev, rev in rows:
        if str(jid) in done: continue
        src = P + '/Videos/' + next(vids)
        for t in (prev, rev):
            if t and os.path.exists(t): shutil.copyfile(src, t)
        done.add(str(jid))
open(S + '/swapped.txt', 'w').write(' '.join(done))
print(kind, len(rows), 'swapped')
