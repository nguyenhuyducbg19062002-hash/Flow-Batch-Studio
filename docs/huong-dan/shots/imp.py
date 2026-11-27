import json,urllib.request,sys,os
p=os.path.normpath(sys.argv[1]+'/co-san')
r=urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8092/api/projects/1/assets/import-folder',json.dumps({'path':p}).encode(),{'Content-Type':'application/json'}))
print(r.read()[:300].decode())
