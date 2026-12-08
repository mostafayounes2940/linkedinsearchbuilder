import {readFileSync,writeFileSync} from 'node:fs';
import {project,runTests} from '../app/core.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const m=JSON.parse(read('app/preview-source.json')),db=JSON.parse(read(m.source));if(db.database_version!==m.version)throw Error('Version mismatch');const d=m.format==='frontend_projection'?db:project(db);const n=runTests(d);const core=read('app/core.mjs').replace(/\nexport \{[^\n]*\};\s*$/,'').trim();const html=read('app/template.html').replace('__DATA__',()=>JSON.stringify(d).replace(/</g,'\\u003c')).replace('__CORE__',()=>core).replace('__INIT__',()=>read('app/ui.js').trim());writeFileSync(new URL('../index.html',import.meta.url),html);console.log('Built preview; '+n+' assertions passed');
