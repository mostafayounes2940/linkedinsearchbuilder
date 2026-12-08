function project(db){
 const ids=new Map();const eligible=new Set(db.companies.filter(c=>c.production_eligible===true&&c.verification_status==="VERIFIED").map(c=>c.company_id));
 for(const e of db.company_linkedin_entities){if(!eligible.has(e.company_id)||!e.search_eligible||e.verification_status!=="VERIFIED"||e.id_verification_status!=="CONFIRMED")continue;if(!/^[1-9]\d*$/.test(e.linkedin_company_id)||typeof e.linkedin_company_id!=="string")throw Error("Invalid ID");ids.set(e.company_id,[...(ids.get(e.company_id)||[]),e.linkedin_company_id]);}
 return {version:db.database_version,updated:db.last_updated,companies:db.companies.filter(c=>ids.has(c.company_id)).map(c=>({id:c.company_id,name:c.display_name,ids:[...new Set(ids.get(c.company_id))]})),categories:db.categories.slice().sort((a,b)=>a.display_order-b.display_order).map(c=>({id:c.category_id,name:c.name_en})),subs:db.subcategories.map(s=>({id:s.subcategory_id,category:s.category_id,parent:s.parent_subcategory_id,name:s.name_en,order:s.display_order})),memberships:db.company_sector_memberships.filter(m=>ids.has(m.company_id)&&m.production_eligible===true&&m.verification_status==="VERIFIED"&&m.market_codes.includes("AE")).map(m=>({company:m.company_id,category:m.category_id,subs:m.subcategory_ids})),titles:db.job_titles.filter(t=>t.recommended_search_keyword?.trim()).map(t=>({id:t.title_id,name:t.display_name,query:t.recommended_search_keyword})).sort((a,b)=>a.name.localeCompare(b.name))};
}

function companySet(d,cat,sub=null){const branch=new Set(sub?[sub]:[]);if(sub){let more=true;while(more){more=false;for(const s of d.subs)if(s.category===cat&&branch.has(s.parent)&&!branch.has(s.id)){branch.add(s.id);more=true;}}}return new Set(d.memberships.filter(m=>m.category===cat&&(!sub||m.subs.some(s=>branch.has(s)))).map(m=>m.company));}

function idsFor(d,selected){return [...new Set(d.companies.filter(c=>selected.has(c.id)).flatMap(c=>c.ids))];}

function buildUrl(q,ids,global=false){if(typeof q!=="string"||!q.trim())throw Error("Choose a title");if(!Array.isArray(ids)||ids.some(x=>typeof x!=="string"||!/^[1-9]\d*$/.test(x)))throw Error("Invalid IDs");ids=[...new Set(ids)];if(!global&&!ids.length)throw Error("Select a company");return "https://www.linkedin.com/search/results/people/?keywords="+encodeURIComponent(q)+(global?"":"&currentCompany="+encodeURIComponent(JSON.stringify(ids)));}

function runTests(d){let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};const parse=u=>Object.fromEntries(u.split("?")[1].split("&").map(x=>{let i=x.indexOf("=");return [x.slice(0,i),decodeURIComponent(x.slice(i+1))];}));const q='"Estimation Manager"';const companies=new Set(d.companies.map(c=>c.id)), cats=new Set(d.categories.map(c=>c.id)), subs=new Map(d.subs.map(s=>[s.id,s]));ok(cats.size===d.categories.length&&cats.size>=11,"unique sectors");ok(companies.size===d.companies.length,"unique companies");ok(new Set(d.titles.map(t=>t.id)).size===d.titles.length,"unique titles");ok(d.memberships.every(m=>companies.has(m.company)&&cats.has(m.category)&&m.subs.every(s=>subs.get(s)?.category===m.category)),"membership integrity");ok(d.subs.every(s=>!s.parent||subs.get(s.parent)?.category===s.category),"hierarchy");
 for(const c of d.categories){const all=companySet(d,c.id),ids=idsFor(d,all);ok(ids.length===new Set(ids).size,"unique IDs");if(ids.length){const p=parse(buildUrl(q,ids));ok(p.keywords===q,"title");ok(JSON.stringify(JSON.parse(p.currentCompany))===JSON.stringify(ids),"all selected IDs retained");ok(!("geoUrn" in p),"no location");const one=[...all][0];all.delete(one);ok(!all.has(one),"deselect");if(all.size)ok(JSON.stringify(JSON.parse(parse(buildUrl(q,idsFor(d,all))).currentCompany))===JSON.stringify(idsFor(d,all)),"subset");}for(const s of d.subs.filter(s=>s.category===c.id)){const set=companySet(d,c.id),g=companySet(d,c.id,s.id);ok([...g].every(x=>set.has(x)),"subcategory subset");for(const x of g)set.delete(x);ok([...g].every(x=>!set.has(x)),"group deselect");for(const x of g)set.add(x);ok(set.size===companySet(d,c.id).size,"group restore");}}
 ok(!("currentCompany" in parse(buildUrl(q,[],true))),"global explicit");ok(JSON.parse(parse(buildUrl(q,["123","123","456"])).currentCompany).length===2,"dedup");ok(parse(buildUrl('"مدير & Engineer" OR "Bid Manager"',['123'])).keywords==='"مدير & Engineer" OR "Bid Manager"',"encoding");let rejected=0;for(const [q,ids] of [["",["1"]],["x",[]],["x",["bad"]]])try{buildUrl(q,ids)}catch{rejected++;}ok(rejected===3,"invalid input");return n;}

function buildBatches(q,ids,size=25){
 if(!Number.isSafeInteger(size)||size<1)throw Error("Invalid batch size");
 buildUrl(q,ids);
 const unique=[...new Set(ids)],out=[];
 for(let i=0;i<unique.length;i+=size)out.push({ids:unique.slice(i,i+size),url:buildUrl(q,unique.slice(i,i+size))});
 return out;
}
function runExpansionTests(d,baseline){
 let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};const q='"Estimation Manager"';
 ok(JSON.stringify(d.titles)===JSON.stringify(baseline.titles),"titles unchanged");
 ok(baseline.categories.every(c=>JSON.stringify(d.categories.find(x=>x.id===c.id))===JSON.stringify(c)),"previous sectors preserved");
 ok(baseline.subs.every(s=>JSON.stringify(d.subs.find(x=>x.id===s.id))===JSON.stringify(s)),"previous taxonomy preserved");
 for(const c of baseline.companies)ok(JSON.stringify(d.companies.find(x=>x.id===c.id))===JSON.stringify(c),"company preserved");
 for(const m of baseline.memberships){const a=d.memberships.find(x=>x.company===m.company&&x.category===m.category);ok(a&&m.subs.every(s=>a.subs.includes(s)),"membership preserved");}
 ok(new Set(d.memberships.map(m=>m.company+"|"+m.category)).size===d.memberships.length,"unique memberships");
 for(const size of [10,25,50,75,100,150,200,250]){const ids=Array.from({length:251},(_,i)=>String(i+1));const b=buildBatches(q,[...ids,ids[0]],size);ok(JSON.stringify(b.flatMap(x=>x.ids))===JSON.stringify(ids),"lossless batches");ok(b.every(x=>x.ids.length<=size&&x.url===buildUrl(q,x.ids)),"batch URLs");}
 for(const c of d.categories){const ids=idsFor(d,companySet(d,c.id));if(!ids.length)continue;const batches=buildBatches(q,ids,25);ok(JSON.stringify(batches.flatMap(x=>x.ids))===JSON.stringify(ids),"sector batches");ok(batches.every(b=>JSON.stringify(JSON.parse(decodeURIComponent(b.url.split("&currentCompany=")[1])))===JSON.stringify(b.ids)),"roundtrip");}
 return n;
}


function nameSearches(d,selected,q,size=1){
 if(!Number.isSafeInteger(size)||size<1||size>5)throw Error("Invalid name batch size");
 if(typeof q!=="string"||!q.trim())return [];
 const names=d.companies.filter(c=>selected.has(c.id)&&c.searchMode==="NAME_KEYWORD"&&c.ids.length===0);
 const out=[];
 for(let i=0;i<names.length;i+=size){const group=names.slice(i,i+size);const terms=group.map(c=>'"'+c.name.replace(/"/g,"").trim()+'"');const query="("+q+") AND ("+terms.join(" OR ")+")";out.push({companies:group.map(c=>c.id),names:group.map(c=>c.name),url:buildUrl(query,[],true)});}
 return out;
}
function runNameTests(d,baseline){
 let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};const q='"Estimation Manager" OR "Tender Manager"';
 for(const c of baseline.companies)ok(JSON.stringify(d.companies.find(x=>x.id===c.id))===JSON.stringify(c),"old company unchanged");
 ok(d.companies.filter(c=>c.searchMode==="NAME_KEYWORD").every(c=>c.ids.length===0&&c.directoryListed===true),"no guessed IDs");
 for(const cat of d.categories){const all=companySet(d,cat.id),exact=idsFor(d,all),previous=idsFor(baseline,companySet(baseline,cat.id));ok(previous.every(id=>exact.includes(id)),"all previous exact IDs retained");const expected=d.companies.filter(c=>all.has(c.id)&&c.searchMode==="NAME_KEYWORD").map(c=>c.id);for(const size of [1,2,3]){const links=nameSearches(d,all,q,size);ok(JSON.stringify(links.flatMap(x=>x.companies))===JSON.stringify(expected),"name coverage");ok(links.every(x=>x.companies.length<=size&&!x.url.includes("currentCompany")&&decodeURIComponent(x.url).includes(q)),"name URL isolation");}ok(nameSearches(d,new Set(),q).length===0,"empty selection");}
 return n;
}


const PLAN_PREFIX="#search=";
function encodePlan(d,sector,titleId,custom,selected){
 const all=companySet(d,sector);
 if(!d.categories.some(c=>c.id===sector)||!selected.size||[...selected].some(id=>!all.has(id)))throw Error("Invalid selection");
 if(!["custom","group-est","group-proc"].includes(titleId)&&!d.titles.some(t=>t.id===titleId))throw Error("Invalid title");
 const text=titleId==="custom"?String(custom).trim():"";
 if(titleId==="custom"&&(!text.replace(/"/g,"").trim()||text.length>200))throw Error("Invalid custom title");
 const included=[...all].filter(x=>selected.has(x)),excluded=[...all].filter(x=>!selected.has(x));
 const useExcluded=excluded.length<included.length;
 return PLAN_PREFIX+encodeURIComponent(JSON.stringify({v:d.version,s:sector,t:titleId,c:text,m:useExcluded?"exclude":"include",ids:useExcluded?excluded:included}));
}
function decodePlan(d,hash){
 if(typeof hash!=="string"||!hash.startsWith(PLAN_PREFIX)||hash.length>50000)throw Error("Invalid search link");
 const p=JSON.parse(decodeURIComponent(hash.slice(PLAN_PREFIX.length)));
 if(!p||(p.v!==d.version&&!Object.prototype.hasOwnProperty.call(d.legacySelections||{},p.v)))throw Error("Search link uses another database release");
 if(!d.categories.some(x=>x.id===p.s)||(!["custom","group-est","group-proc"].includes(p.t)&&!d.titles.some(t=>t.id===p.t))||typeof p.c!=="string"||p.c.length>200||(p.t==="custom"&&!p.c.replace(/"/g,"").trim())||!["include","exclude"].includes(p.m)||!Array.isArray(p.ids))throw Error("Invalid search link");
 const current=companySet(d,p.s),legacy=p.v===d.version?null:d.legacySelections[p.v]?.[p.s];if(p.v!==d.version&&!Array.isArray(legacy))throw Error("Invalid legacy sector");const all=legacy?new Set(legacy.filter(id=>current.has(id))):current,ids=new Set(p.ids);
 if(ids.size!==p.ids.length||[...ids].some(id=>typeof id!=="string"||!all.has(id)))throw Error("Invalid company selection");
 const selected=new Set([...all].filter(id=>p.m==="include"?ids.has(id):!ids.has(id)));
 if(!selected.size)throw Error("Empty selection");
 return {sector:p.s,titleId:p.t,custom:p.c,selected};
}
function runPlanTests(d){
 let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};
 for(const c of d.categories){const all=companySet(d,c.id);for(const selected of [all,new Set([...all].slice(0,1)),new Set([...all].slice(1))]){if(!selected.size)continue;const h=encodePlan(d,c.id,"custom",'مدير & Tender / MEP #1',selected),p=decodePlan(d,h);ok(p.sector===c.id&&p.titleId==="custom"&&p.custom==='مدير & Tender / MEP #1',"plan title roundtrip");ok(JSON.stringify([...p.selected])===JSON.stringify([...selected]),"plan selection roundtrip");const ids=idsFor(d,p.selected),links=nameSearches(d,p.selected,'"Estimation Manager"');ok(d.companies.filter(x=>p.selected.has(x.id)&&x.searchMode==="NAME_KEYWORD").length===links.flatMap(x=>x.companies).length,"all name searches");ok(JSON.stringify(ids)===JSON.stringify(idsFor(d,selected)),"exact IDs unchanged");}}
 const cat=d.categories[0].id,all=companySet(d,cat),valid=encodePlan(d,cat,"group-est","",all);let rejected=0;for(const h of ["#search=%",valid.replace(d.version,"0.0.0"),PLAN_PREFIX+encodeURIComponent(JSON.stringify({v:d.version,s:cat,t:"group-est",c:"",m:"include",ids:["fake"]})),PLAN_PREFIX+encodeURIComponent(JSON.stringify({v:d.version,s:cat,t:"group-est",c:"",m:"include",ids:[]}))])try{decodePlan(d,h)}catch{rejected++;}ok(rejected===4,"invalid plans rejected");return n;
}


function runConsultantTests(d,baseline){
 let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};
 for(const c of baseline.companies)ok(JSON.stringify(d.companies.find(x=>x.id===c.id))===JSON.stringify(c),"original company unchanged");
 for(const m of baseline.memberships)ok(d.memberships.some(x=>x.company===m.company&&x.category===m.category&&m.subs.every(s=>x.subs.includes(s))),"original membership unchanged");
 for(const cat of baseline.categories){const all=companySet(baseline,cat.id),restored=decodePlan(d,encodePlan(baseline,cat.id,"group-est","",all));ok(restored.selected.size===all.size&&[...all].every(id=>restored.selected.has(id)),"legacy share preserves original selection");}
 return n;
}


function primarySearch(d,selected,q){
 if(typeof q!=="string"||!q.trim()||!selected.size)return null;
 const ids=idsFor(d,selected),names=nameSearches(d,selected,q,1);
 if(ids.length)return {url:buildUrl(q,ids),kind:"exact",covered:d.companies.filter(c=>selected.has(c.id)&&c.ids.length).length,remaining:names.length};
 if(names.length)return {url:names[0].url,kind:"name",covered:1,remaining:names.length-1};
 return null;
}
function runPrimaryTests(d){
 let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};const q='"Estimation Manager"';
 for(const cat of d.categories){
 const all=companySet(d,cat.id),exact=new Set(d.companies.filter(c=>all.has(c.id)&&c.ids.length).map(c=>c.id)),names=new Set(d.companies.filter(c=>all.has(c.id)&&c.searchMode==="NAME_KEYWORD").map(c=>c.id));
 for(const sel of [all,exact,names,new Set([...names].slice(0,1)),new Set()]){
 const p=primarySearch(d,sel,q),ids=idsFor(d,sel),nl=nameSearches(d,sel,q);
 if(!sel.size){ok(p===null,"empty selection");continue;}
 ok(p.url.startsWith("https://www.linkedin.com/search/results/people/"),"native destination");
 ok(p.covered+p.remaining===sel.size,"coverage accounting");
 if(ids.length)ok(p.url===buildUrl(q,ids)&&p.kind==="exact"&&p.remaining===nl.length,"exact route");
 else ok(p.url===nl[0].url&&p.kind==="name"&&p.remaining===nl.length-1,"first name route");
 }
 }ok(primarySearch(d,companySet(d,d.categories[0].id),"")===null,"empty title");return n;
}


function automaticPlan(d,selected,q){
 if(typeof q!=="string"||!q.trim()||!selected.size)return [];
 const exact=d.companies.filter(c=>selected.has(c.id)&&c.ids.length),out=[];
 let group=[],ids=new Set();
 const flush=()=>{if(group.length)out.push({kind:"exact",companies:group.map(c=>c.id),names:group.map(c=>c.name),url:buildUrl(q,[...ids])});group=[];ids=new Set();};
 for(const c of exact){const next=new Set([...ids,...c.ids]);if(group.length&&(next.size>27||buildUrl(q,[...next]).length>1800))flush();group.push(c);for(const id of c.ids)ids.add(id);}flush();
 const titleOps=(q.replace(/"[^"]*"/g,'').match(/\b(?:AND|OR|NOT)\b/g)||[]).length;
 const nameSize=Math.max(1,Math.min(5,5-titleOps));
 for(const n of nameSearches(d,selected,q,nameSize))out.push({kind:"name",...n});
 return out;
}
function runAutomaticTests(d){
 let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};
 for(const cat of d.categories){
 const all=companySet(d,cat.id),exact=new Set(d.companies.filter(c=>all.has(c.id)&&c.ids.length).map(c=>c.id)),names=new Set([...all].filter(id=>!exact.has(id)));
 for(const sel of [all,exact,names,new Set([...all].slice(0,1)),new Set([...all].slice(1)),new Set()]){
 const q='"Estimation Manager" OR "Tender Manager"',plan=automaticPlan(d,sel,q),flat=plan.flatMap(x=>x.companies);
 ok(flat.length===sel.size&&new Set(flat).size===sel.size&&flat.every(id=>sel.has(id)),"lossless unique company coverage");
 ok(plan.every(p=>p.url.startsWith("https://www.linkedin.com/search/results/people/")),"native URLs");
 ok(plan.every(p=>p.kind==="name"?p.companies.length<=4&&!p.url.includes("currentCompany="):JSON.parse(decodeURIComponent(p.url.split("currentCompany=")[1])).length<=27),"bounded groups");
 const allIds=plan.filter(p=>p.kind==="exact").flatMap(p=>JSON.parse(decodeURIComponent(p.url.split("currentCompany=")[1])));
 ok(JSON.stringify([...new Set(allIds)].sort())===JSON.stringify(idsFor(d,sel).sort()),"all numeric IDs");
 ok(!plan.length||!idsFor(d,sel).length||plan[0].kind==="exact","exact first");
 }
 }
 ok(automaticPlan(d,companySet(d,d.categories[0].id),"").length===0,"blank title");
 return n;
}

export {project,companySet,idsFor,buildUrl,runTests,buildBatches,runExpansionTests,nameSearches,runNameTests,encodePlan,decodePlan,runPlanTests,runConsultantTests,primarySearch,runPrimaryTests,automaticPlan,runAutomaticTests};
