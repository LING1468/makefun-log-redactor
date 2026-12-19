import fs from 'node:fs';
import path from 'node:path';
const KEY=/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL=/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD=/\b(?:\d{4}[- ]?){3}\d{4}\b/g;
// exact-order replacement: keys, then emails, then cards; single pass each, no other bytes touched
function scrub(s:string):string{return s.replace(KEY,'[KEY]').replace(EMAIL,'[EMAIL]').replace(CARD,'[CARD]');}
let files:string[]=[];
try{files=fs.readdirSync('/input').filter((f:string)=>f.endsWith('.in')).sort();}catch{}
if(files.length&&fs.existsSync('/output')){
  for(const f of files){
    const data=fs.readFileSync(path.join('/input',f),'utf8');
    fs.writeFileSync(path.join('/output',f.slice(0,-3)+'.out'),scrub(data));
  }
}else{
  process.stdout.write(scrub(fs.readFileSync(0,'utf8')));
}
