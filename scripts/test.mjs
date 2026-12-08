import {readFileSync} from 'node:fs';
import {project,runTests} from '../app/core.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');const m=JSON.parse(read('app/preview-source.json')),db=JSON.parse(read(m.source)),d=m.format==='frontend_projection'?db:project(db);const n=runTests(d);const embedded=JSON.parse(read('index.html').split('<script id="dataset" type="application/json">')[1].split('</script>')[0]);if(JSON.stringify(d)!==JSON.stringify(embedded))throw Error('Stale generated preview');console.log(n+' assertions passed, embedded data matches');
