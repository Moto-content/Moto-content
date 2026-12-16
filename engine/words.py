"""python3 engine/words.py raw.json stories/<id>/words.json
raw.json = the "words" list that the ElevenLabs run status returns. Then edit words.json by hand where the screen should
differ from speech (e.g. "fifty c-c" -> one entry "50cc"), and mark "hide":1 on words shown in the art."""
import sys,json,re
o=[];skip=False
for w in json.load(open(sys.argv[1])):
    t=w.get('text','').strip()
    if w.get('type')!='word' or not t: continue
    if t.startswith('['): skip=True
    if skip:
        if ']' in t: skip=False
        continue
    o.append(dict(w=t,a=round(w['start'],3),b=round(w['end'],3)))
assert o and all(x['a']<=y['a'] for x,y in zip(o,o[1:])); json.dump(o,open(sys.argv[2],'w')); print(len(o),'words, ends',o[-1]['b'])
