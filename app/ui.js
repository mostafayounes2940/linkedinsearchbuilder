function init(d){
 const $=id=>document.getElementById(id);const el=(tag,txt)=>{let e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 const title=$("title"),sector=$("sector"),custom=$("custom"),out=$("url"),filter=$("filter");let selected=new Set();
 let lang="en";try{lang=localStorage.getItem("lsb-lang")==="ar"?"ar":"en";}catch{}
 const tr=(en,ar)=>lang==="ar"?ar:en;
 const catAr={"Developers & Malls":"المطورون العقاريون والمراكز التجارية","Main & General Contractors":"المقاولون الرئيسيون والعامون","MEP Contractors":"المقاولات الكهروميكانيكية","Data Centers & Mission Critical":"مراكز البيانات والمنشآت الحرجة","Consultants & Project Management":"الاستشارات وإدارة المشاريع","HVAC Manufacturers & Suppliers":"مصنعو وموردو التكييف والتهوية","Plumbing Manufacturers & Suppliers":"مصنعو وموردو السباكة","Fire Fighting & Fire Protection":"مكافحة الحريق والحماية منه","Facilities Management":"إدارة المرافق","District Cooling & Energy":"التبريد المركزي والطاقة","Oil & Gas / EPC Contractors":"النفط والغاز ومقاولو EPC","Electrical & Power Systems":"الكهرباء وأنظمة القدرة","BMS & Automation":"أنظمة إدارة المباني والتحكم","Testing & Commissioning":"الاختبار والتشغيل"};
 const categoryName=c=>c?tr(c.name,catAr[c.name]||c.name):tr("Target companies","الشركات المستهدفة");
 const titleLabel=o=>o.value==="custom"?tr("Custom Job Title…","مسمى وظيفي مخصص…"):o.value==="group-est"?tr(o.textContent,"مديرو التسعير والمناقصات (مجموعة)"):o.value==="group-proc"?tr(o.textContent,"مديرو المشتريات (مجموعة)"):o.textContent;
 const optionLabel=(sel,o)=>sel.id==="sector"?categoryName(d.categories.find(c=>c.id===o.value))+" ("+companySet(d,o.value).size+")":titleLabel(o);
 const refreshPickers=[];
 
 const titles=[{id:"group-est",name:"Estimation & Tendering Managers (group)",query:'"Estimation Manager" OR "Tender Manager" OR "Tendering Manager"'},{id:"group-proc",name:"Procurement Managers (group)",query:'"Procurement Manager" OR "Purchasing Manager"'},...d.titles];
 titles.forEach(t=>title.add(new Option(t.name,t.id)));title.add(new Option("Custom Job Title…","custom"));title.value=titles.find(t=>t.name.toLowerCase()==="estimation manager")?.id||titles[0].id;
 d.categories.forEach(c=>sector.add(new Option(c.name+" ("+companySet(d,c.id).size+")",c.id)));sector.value=d.categories[0].id;
 $("stat-companies").textContent=d.companies.length;$("stat-sectors").textContent=d.categories.length;
 const query=()=>title.value==="custom"?(custom.value.replace(/"/g,"").trim()?'"'+custom.value.replace(/"/g,"").trim()+'"':""):titles.find(t=>t.id===title.value)?.query||"";
 const shareBase=()=>location.protocol==="https:"||location.protocol==="http:"?location.href.split(/[?#]/)[0]:"https://mostafayounes2940.github.io/linkedinsearchbuilder/";
 let activePlan=[];
 function renderPlan(plan){
 const panel=$("search-batches"),list=$("batch-list");list.replaceChildren();panel.hidden=plan.length<=1;
 $("batch-summary").textContent=tr("All search batches · "+plan.length,"كل دفعات البحث · "+plan.length);
 for(let i=0;i<plan.length;i++){
 const p=plan[i],row=el("div"),meta=el("div"),heading=el("strong",tr("Batch "+(i+1)+" of "+plan.length+" · "+p.companies.length+" companies","دفعة "+(i+1)+" من "+plan.length+" · "+p.companies.length+" شركة")),sub=el("span",p.kind==="exact"?tr("Current Company filter","فلتر جهة العمل الحالية"):p.names.join(" · ")),a=el("a",tr("Open ↗","فتح ↗"));
 row.className="batch-row";meta.className="batch-meta";sub.title=p.names.join(", ");meta.append(heading,sub);a.href=p.url;a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label",tr("Open LinkedIn batch "+(i+1),"افتح دفعة لينكدإن "+(i+1)));row.append(meta,a);list.append(row);
 }}
 async function copyText(value){if(!value)return;try{await navigator.clipboard.writeText(value);$("feedback").textContent=tr("Copied.","تم النسخ.");}catch{out.hidden=false;out.value=value;out.focus();out.select();let copied=false;try{copied=document.execCommand("copy");}catch{}$("feedback").textContent=copied?tr("Copied.","تم النسخ."):tr("Press Ctrl+C to copy.","اضغط Ctrl+C للنسخ.");}}
 $("copy-all-searches").onclick=()=>copyText(activePlan.map(x=>x.url).join("\n"));
 function sync(){
 $("sector-name").textContent=categoryName(d.categories.find(c=>c.id===sector.value));custom.hidden=title.value!=="custom";
 const total=companySet(d,sector.value).size,names=d.companies.filter(c=>selected.has(c.id)&&c.searchMode==="NAME_KEYWORD").length;
 $("count").textContent=tr(selected.size+" of "+total+" selected · "+(selected.size-names)+" exact / "+names+" by name","تم تحديد "+selected.size+" من "+total+" · "+(selected.size-names)+" بالمعرف / "+names+" بالاسم");
 const plan=automaticPlan(d,selected,query()),primary=plan[0],open=$("open");activePlan=plan;
 let url="";try{if(primary)url=plan.length===1?primary.url:shareBase()+encodePlan(d,sector.value,title.value,custom.value,selected);}catch{}
 if(out.value!==url)$("feedback").textContent="";out.value=url;out.hidden=true;renderPlan(plan);
 $("copy").disabled=!url;
 if(primary){open.href=primary.url;open.removeAttribute("aria-disabled");open.removeAttribute("tabindex");}else{open.removeAttribute("href");open.setAttribute("aria-disabled","true");open.setAttribute("tabindex","-1");}
 open.querySelector("span").textContent=plan.length>1?tr("Search LinkedIn · Batch 1","بحث لينكدإن · دفعة 1"):tr("Search LinkedIn","البحث على LinkedIn");
 $("global").disabled=!query();
 $("note").textContent=!selected.size?tr("Select at least one company.","اختر شركة واحدة على الأقل."):!primary?tr("Choose a job title.","اختر المسمى الوظيفي."):plan.length>1?tr(selected.size+" companies across "+plan.length+" searches. Open batch 1, then the remaining links below. Name matches are approximate.",""+selected.size+" شركة موزعة على "+plan.length+" بحثًا. افتح الدفعة الأولى ثم الروابط المتبقية أدناه. البحث بالاسم تقريبي."):primary.kind==="name"?tr("Keyword search: verify employer on LinkedIn.","بحث بالاسم: تحقق من جهة العمل داخل لينكدإن."):tr("Check company filters and set your location on LinkedIn.","راجع فلتر الشركات وحدد الموقع داخل لينكدإن.");
 }
 function toggle(set,on){for(const id of set)on?selected.add(id):selected.delete(id);render();}
 function row(name,set,depth=0){const l=el("label");l.className="check";l.style.paddingInlineStart=(7+depth*16)+"px";const b=el("input");b.type="checkbox";let n=[...set].filter(x=>selected.has(x)).length;b.disabled=!set.size;b.checked=!!set.size&&n===set.size;b.indeterminate=n>0&&n<set.size;b.onchange=()=>toggle(set,b.checked);l.append(b,el("span",name));return l;}
 function render(){const cat=sector.value,all=companySet(d,cat),g=$("groups"),list=$("companies");g.replaceChildren();list.replaceChildren();function visit(s,depth=0){const set=companySet(d,cat,s.id);g.append(row(s.name+" ("+set.size+")",set,depth));d.subs.filter(x=>x.category===cat&&x.parent===s.id).sort((a,b)=>a.order-b.order).forEach(x=>visit(x,depth+1));}d.subs.filter(s=>s.category===cat&&!s.parent).sort((a,b)=>a.order-b.order).forEach(s=>visit(s));d.companies.filter(c=>all.has(c.id)&&c.name.toLowerCase().includes(filter.value.trim().toLowerCase())).sort((a,b)=>a.name.localeCompare(b.name)).forEach(c=>list.append(row(c.name+(c.searchMode==="NAME_KEYWORD"?tr(" · name only"," · بالاسم"):""),new Set([c.id]))));if(!list.children.length)list.append(el("p",all.size?tr("No matching companies.","لا توجد شركات مطابقة."):tr("Research pending.","البحث عن الشركات قيد الاستكمال.")));sync();}
 function reset(){selected=companySet(d,sector.value);filter.value="";render();}
 sector.onchange=reset;title.onchange=sync;custom.oninput=sync;filter.oninput=render;$("all").onclick=()=>{selected=companySet(d,sector.value);render();};$("none").onclick=()=>{selected.clear();render();};
 $("global").onclick=()=>{if(query())window.open(buildUrl(query(),[],true),"_blank","noopener,noreferrer");};
 $("copy").onclick=()=>{const p=activePlan[0];if(!p)return;let value=p.url;try{if(activePlan.length>1)value=shareBase()+encodePlan(d,sector.value,title.value,custom.value,selected);}catch{return;}copyText(value);};function mountPicker(select, searchable){
 const host=$("picker-"+select.id),trigger=el("button"),label=el("span"),chev=el("span"),panel=el("div"),list=el("div");
 trigger.type="button";trigger.className="select-trigger";trigger.setAttribute("aria-labelledby","label-"+select.id+" value-"+select.id);trigger.setAttribute("aria-haspopup","listbox");trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-controls","list-"+select.id);label.className="selected-label";label.id="value-"+select.id;chev.className="chev";chev.setAttribute("aria-hidden","true");trigger.append(label,chev);panel.className="dropdown";panel.hidden=true;list.className="drop-list";list.id="list-"+select.id;list.setAttribute("role","listbox");list.setAttribute("aria-labelledby","label-"+select.id);
 let search=null;if(searchable){search=el("input");search.type="text";search.className="drop-search";search.placeholder="Search job titles…";search.setAttribute("aria-label","Search job titles");panel.append(search);}
 panel.append(list);host.append(trigger,panel);
 const options=Array.from(select.options);
 function update(){const opt=options.find(o=>o.value===select.value);label.textContent=opt?optionLabel(select,opt):tr("Select an option","اختر");if(search){search.placeholder=tr("Search job titles…","ابحث عن مسمى وظيفي…");search.setAttribute("aria-label",search.placeholder);}}
 function close(focus=false){panel.hidden=true;trigger.setAttribute("aria-expanded","false");if(focus)trigger.focus();}
 function populate(){list.replaceChildren();const q=(search?.value||"").trim().toLowerCase();for(const o of options.filter(o=>(o.textContent+" "+optionLabel(select,o)).toLowerCase().includes(q))){const b=el("button",optionLabel(select,o));b.type="button";b.className="drop-option";b.setAttribute("role","option");b.setAttribute("aria-selected",String(o.value===select.value));b.onclick=()=>{select.value=o.value;update();close(true);select.dispatchEvent(new Event("change",{bubbles:true}));};list.append(b);}if(!list.children.length)list.append(el("p",tr("No matching titles.","لا توجد مسميات مطابقة.")));}
 function open(){document.querySelectorAll(".select-trigger[aria-expanded=true]").forEach(b=>{if(b!==trigger)b.click();});if(search)search.value="";populate();panel.hidden=false;trigger.setAttribute("aria-expanded","true");if(search)search.focus();else(list.querySelector('[aria-selected=true]')||list.querySelector("button"))?.focus();}
 trigger.onclick=()=>panel.hidden?open():close();if(search)search.oninput=populate;
 host.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){e.preventDefault();close(true);}if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(panel.hidden){open();return;}const bs=Array.from(list.querySelectorAll("button"));if(!bs.length)return;const i=bs.indexOf(document.activeElement);bs[Math.max(0,Math.min(bs.length-1,i+(e.key==="ArrowDown"?1:-1)))].focus();}if(e.key==="Tab"&&!panel.hidden){setTimeout(()=>{if(!host.contains(document.activeElement))close();},0);}});
 document.addEventListener("pointerdown",e=>{if(!host.contains(e.target))close();});select.addEventListener("change",update);refreshPickers.push(()=>{update();if(!panel.hidden)populate();});update();
}
mountPicker(title,true);mountPicker(sector,false);
 const visits=$("visits-image"),fallback=$("visits-fallback");
 if(location.protocol==="https:"&&location.hostname==="mostafayounes2940.github.io"){
 visits.onload=()=>{visits.hidden=false;fallback.hidden=true;};visits.onerror=()=>{visits.hidden=true;fallback.hidden=false;fallback.textContent="—";};
 visits.src="https://hits.sh/mostafayounes2940.github.io/linkedinsearchbuilder.svg?view=total&style=flat-square&label=Views&color=334155&labelColor=475569";
 }
 for(const card of document.querySelectorAll(".stat,.builder,.how")){card.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"||e.pointerType==="pen")card.classList.add("motion-hover");});card.addEventListener("pointerleave",()=>card.classList.remove("motion-hover"));card.addEventListener("pointercancel",()=>card.classList.remove("motion-hover"));}
const theme=$("theme");let mode="dark";try{mode=localStorage.getItem("lsb-theme")==="light"?"light":"dark";}catch{}function setTheme(){document.documentElement.dataset.theme=mode;theme.textContent=mode==="dark"?"☼":"☾";theme.setAttribute("aria-label",mode==="dark"?tr("Switch to light theme","التبديل للوضع الفاتح"):tr("Switch to dark theme","التبديل للوضع الداكن"));}theme.onclick=()=>{mode=mode==="dark"?"light":"dark";try{localStorage.setItem("lsb-theme",mode);}catch{}setTheme();};setTheme();
function applyLanguage(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.querySelectorAll("[data-en][data-ar]").forEach(e=>{e.textContent=lang==="ar"?e.dataset.ar:e.dataset.en;});$("language").textContent=tr("عربي","EN");$("language").setAttribute("aria-label",tr("Switch to Arabic","التبديل إلى الإنجليزية"));custom.placeholder=tr("Enter your job title","أدخل المسمى الوظيفي");custom.setAttribute("aria-label",custom.placeholder);filter.placeholder=tr("Filter company names","ابحث باسم الشركة");out.setAttribute("aria-label",tr("Generated search or share URL","رابط البحث أو المشاركة الناتج"));document.querySelector(".profile").setAttribute("aria-label",tr("Mostafa Younes on LinkedIn","حساب مصطفى يونس على لينكدإن"));$("feedback").textContent="";refreshPickers.forEach(fn=>fn());setTheme();render();}
 $("language").onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("lsb-lang",lang);}catch{}applyLanguage();};reset();let restored=false;if(location.hash.startsWith(PLAN_PREFIX)){try{const p=decodePlan(d,location.hash);sector.value=p.sector;title.value=p.titleId;custom.value=p.custom;selected=p.selected;restored=true;}catch(e){$("plan-error").hidden=false;$("plan-error").textContent=tr("This saved search cannot be restored. Choose your role and sector again.","تعذر استعادة هذا البحث المحفوظ. اختر المسمى والقطاع من جديد.");selected.clear();}}applyLanguage();if(restored&&activePlan.length>1)$("search-batches").open=true;
}
