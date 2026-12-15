/* RONAQ COMPANY assistant — honest rule-based helper (DEMO layer).
   Answers completely from this website's own data (divisions, services,
   MART products, offers/ads, courses, careers, contact, accounts).
   It never invents prices or facts: anything not on the site is routed
   to the admin (WhatsApp / leave-a-message). English replies; understands
   English, Roman Urdu and Urdu keywords. No fake "AI" claims — the panel
   is labelled as answering from website information until a real AI
   backend is connected. */
(function(){
'use strict';
const WA_FALLBACK='https://wa.me/923372856143';
const norm=s=>String(s||'').toLowerCase().replace(/[؟?!.,،:;'"()\[\]]/g,' ').replace(/\s+/g,' ').trim();
const has=(q,...words)=>words.some(w=>q.includes(w));
function waLink(db){
 const n=String(((db||{}).settings||{}).whatsapp||'923372856143').replace(/\D/g,'');
 return 'https://wa.me/'+(n||'923372856143');}
function waDisplay(db){
 const p=((db||{}).settings||{}).phone;
 if(p)return p;
 const n=String(((db||{}).settings||{}).whatsapp||'923372856143').replace(/\D/g,'');
 return '+'+n;}
const cur=db=>((db||{}).settings||{}).currency||'Rs';
const money=(db,v)=>cur(db)+' '+Number(v).toLocaleString('en-PK');
const brandName=(db,id)=>{const b=(db.brands||[]).find(x=>x.id===id);return b?b.name:id;};
const activeBrands=db=>(db.brands||[]).filter(b=>b.active!==false);
function activeAds(db){
 const today=new Date().toISOString().slice(0,10);
 return (db.ads||[]).filter(a=>a.active!==false
  &&(!a.startDate||a.startDate<=today)&&(!a.endDate||a.endDate>=today))
  .sort((x,y)=>(+x.order||0)-(+y.order||0));}
const contactActions=db=>[
 {label:'💬 WhatsApp Admin',href:waLink(db),external:true},
 {label:'✉️ Leave a message',action:'message'},
 {label:'Contact page',href:'#/contact'}];
function contactText(db){
 const S=db.settings||{};
 let t='You can contact the admin directly:\n• WhatsApp: '+waDisplay(db)+' (fastest reply)';
 if(S.phone&&S.phone!==waDisplay(db))t+='\n• Phone: '+S.phone;
 if(S.email)t+='\n• Email: '+S.email;
 if(S.address)t+='\n• Address: '+S.address;
 t+='\nOr leave a message here and the admin will see it in the dashboard.';
 return t;}
const DIV_KEYS={
 web:['web','website','ویب سائٹ','ویبسائٹ','software','سافٹ ویئر'],
 ai:[' ai ','artificial intelligence','chatbot','automation','اے آئی'],
 creative:['creative','logo','design','video editing','branding','لوگو','ڈیزائن','ویڈیو ایڈیٹنگ'],
 marketing:['marketing','social media','advertis','مارکیٹنگ','ایڈورٹائز'],
 mart:['mart','shopping','shop','store','product','خرید','شاپنگ','سٹور','دکان'],
 academy:['academy','course','training','student','کورس','اکیڈمی','ٹریننگ','تعلیم']};
function findDivision(db,q){
 const padded=' '+q+' ';
 for(const b of activeBrands(db)){
  if(q.includes(norm(b.name)))return b;
  const keys=DIV_KEYS[b.id]||[];
  if(keys.some(k=>padded.includes(k)||q.includes(k.trim())))return b;}
 return null;}
function divisionAnswer(db,b){
 let t=b.icon+' '+b.name+' — '+(b.category||'')+'\n'+(b.tagline||'')+'\n'+(b.desc||'');
 const svcs=(db.services||[]).filter(s=>s.brand===b.id&&s.active!==false);
 if(svcs.length)t+='\n\nServices:\n'+svcs.map(s=>'• '+s.name+(s.price?' — '+money(db,s.price)+' / '+(s.unit||'project'):' — price confirmed on inquiry')).join('\n');
 else if((b.services||[]).length)t+='\n\nServices: '+b.services.join(', ')+'\nPrices are confirmed on inquiry.';
 if(b.id==='mart')t+='\n\nShopping, cart and Cash on Delivery are only in RONAQ MART. Delivery is '
  +money(db,db.settings.deliveryCharge??200)+', free above '+money(db,db.settings.freeDeliveryAbove??5000)+'.';
 if(b.id==='academy'&&(db.courses||[]).length)
  t+='\n\nCourses:\n'+db.courses.map(c=>'• '+c.name+' ('+(c.lessons||0)+' lessons)'+(c.price?' — '+money(db,c.price):' — fee confirmed on inquiry')).join('\n');
 const actions=[{label:'Open '+b.name,href:'#/division/'+b.id}];
 if(b.url)actions.push({label:'Live website ↗',href:b.url,external:true});
 actions.push({label:'💬 WhatsApp Admin',href:waLink(db),external:true});
 return {text:t,actions};}
function serviceLine(db,s){
 return '• '+s.name+' ('+brandName(db,s.brand)+')'+(s.desc?' — '+s.desc:'')
  +(s.price?'\n  Price: '+money(db,s.price)+' / '+(s.unit||'project')
           :'\n  Price: confirmed on inquiry (ask the admin for the exact price).');}
function matchItems(db,q){
 /* Match a named service / product / course inside the question. */
 const pools=[...(db.services||[]).map(s=>({kind:'service',item:s})),
  ...(db.products||[]).map(p=>({kind:'product',item:p})),
  ...(db.courses||[]).map(c=>({kind:'course',item:c}))];
 const stop=['price','rate','cost','kitna','kitne','kitni','hai','hain','the','for','of','قیمت','کتنا','کتنے','کتنی','ہے','کا','کی','what','is','me','mujhe','batao','bata','please','chahiye','ronaq','company','mart','division','divisions','services','service'];
 const qwords=norm(q).split(' ').filter(w=>w.length>2&&!stop.includes(w));
 let best=null,bestScore=0;
 for(const e of pools){
  const name=norm(e.item.name);
  let score=0;
  if(name&&q.includes(name))score=name.length;
  else qwords.forEach(w=>{if(name.includes(w))score+=w.length;});
  if(score>bestScore){bestScore=score;best=e;}}
 return bestScore>=4?best:null;}
function itemAnswer(db,e){
 const it=e.item;let t='',actions=[];
 if(e.kind==='service'){
  t=it.name+' — '+brandName(db,it.brand)+'\n'+(it.desc||'')
   +(it.price?'\nPrice: '+money(db,it.price)+' / '+(it.unit||'project')
             :'\nPrice is not listed on the website — it is confirmed on inquiry before any payment. Ask the admin for the exact price.');
  actions=[{label:'Start an inquiry',href:'#/contact'},
   {label:'💬 WhatsApp Admin',href:waLink(db),external:true}];
 }else if(e.kind==='product'){
  t=it.name+' — RONAQ MART'+(it.category?' ('+it.category+')':'')+'\n'+(it.desc||'')
   +(it.price?'\nPrice: '+money(db,it.price)+(it.stock!=null?'\nStock: '+it.stock:'')
             :'\nPrice and stock are on the live MART store.');
  actions=[{label:'Open RONAQ MART',href:'#/mart'}];
  if(it.url)actions.push({label:'Live store ↗',href:it.url,external:true});
  actions.push({label:'💬 WhatsApp Admin',href:waLink(db),external:true});
 }else{
  t=it.name+' — RONAQ ACADEMY\n'+(it.lessons||0)+' lessons, student account and progress tracking.'
   +(it.price?'\nFee: '+money(db,it.price)
             :'\nFee is not listed on the website — it is confirmed on inquiry. Ask the admin for the exact fee.');
  actions=[{label:'See courses',href:'#/academy'},
   {label:'💬 WhatsApp Admin',href:waLink(db),external:true}];
 }
 return {text:t,actions};}

function answer(db,raw){
 db=db||{};db.settings=db.settings||{};
 const q=norm(raw);
 const S=db.settings;
 if(!q)return {text:'Please type your question — for example "What services do you offer?" or "MART delivery charges?"',
  actions:contactActions(db)};
 /* Greeting */
 if(/^(hi|hello|hey|salam|assalam|aoa|السلام|سلام|ہیلو)\b/.test(q)||q==='assalam o alaikum')
  return {text:'Wa alaikum assalam! Welcome to '+(S.company||'RONAQ COMPANY')+'.\nI answer from this website\'s information — divisions, services, MART shopping, courses, jobs and contact. What would you like to know?',
   actions:[{label:'Divisions',ask:'What are your divisions?'},{label:'Services & prices',ask:'Services and prices'},
    {label:'MART shopping',ask:'How do I order from MART?'},{label:'Contact Admin',ask:'Contact admin'}]};
 /* Contact admin */
 if(has(q,'contact admin','admin se','admin ko','rabta','رابطہ','ایڈمن','contact','whatsapp number','phone number','number do','number batao','email','address','pata','پتہ','location','kahan hai','کہاں'))
  return {text:contactText(db),actions:contactActions(db)};
 /* Offers / ads */
 if(has(q,'offer','discount','sale','coupon','آفر','رعایت','ڈسکاؤنٹ')){
  const ads=activeAds(db);
  const coupons=(db.coupons||[]).filter(c=>c.active!==false&&!/demo/i.test(c.code||''));
  if(!ads.length&&!coupons.length)
   return {text:'There is no active offer or advertisement on the website right now. When the admin adds an offer, it appears on the homepage. You can ask the admin on WhatsApp about current deals.',
    actions:contactActions(db)};
  let t='Current offers on the website:';
  ads.forEach(a=>{t+='\n• '+(a.title||'Offer')+(a.text?' — '+a.text:'')+(a.endDate?' (until '+a.endDate+')':'');});
  coupons.forEach(c=>{t+='\n• Coupon '+c.code+': '+c.discount;});
  return {text:t,actions:[{label:'See homepage offers',href:'#/home'},
   {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};}
 /* Delivery */
 if(has(q,'delivery','deliver','shipping','ڈیلیوری','پہنچ','charges','charge'))
  return {text:'RONAQ MART delivery:\n• Delivery charge: '+money(db,S.deliveryCharge??200)
   +'\n• Free delivery on orders above '+money(db,S.freeDeliveryAbove??5000)
   +'\n• Cash on Delivery is '+(S.codEnabled===false?'currently off':'available')
   +'; JazzCash / Easypaisa are confirmed manually on WhatsApp.\nDelivery time depends on your city — confirm on WhatsApp before ordering.',
   actions:[{label:'Open RONAQ MART',href:'#/mart'},
    {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};
 /* Payment */
 if(has(q,'payment','pay','jazzcash','easypaisa','cod','cash on delivery','ادائیگی','پیسے','پیمنٹ'))
  return {text:'Payment methods:\n• RONAQ MART shopping: Cash on Delivery'+(S.codEnabled===false?' (currently off)':'')
   +'\n• Services & courses: JazzCash / Easypaisa, confirmed manually on WhatsApp\nNo payment is taken on this website, and the price is always confirmed before you pay.',
   actions:contactActions(db)};
 /* Order / track */
 if(has(q,'track','order status','mera order','میرا آرڈر'))
  return {text:'You can track a MART order with its order number on the Track Order page. For a real store order, send your order number to the admin on WhatsApp '+waDisplay(db)+'.',
   actions:[{label:'Track order',href:'#/mart/track'},
    {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};
 if(has(q,'order kaise','order kar','how to order','order karna','آرڈر کیسے','خریدنا','buy','purchase'))
  return {text:'How to order:\n1. Shopping products: open RONAQ MART (the only shopping division) or the full live store, add to cart and check out — or order on WhatsApp '+waDisplay(db)+'.\n2. Services/courses: send an inquiry from the Contact page or WhatsApp; the price is confirmed before any payment.\nDelivery is '+money(db,S.deliveryCharge??200)+', free above '+money(db,S.freeDeliveryAbove??5000)+'.',
   actions:[{label:'Open RONAQ MART',href:'#/mart'},{label:'Start an inquiry',href:'#/contact'},
    {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};
 /* Account help */
 if(has(q,'account','signup','sign up','register','login','password','اکاؤنٹ','لاگ ان','رجسٹر')){
  if(has(q,'password','forgot','recover','بھول'))
   return {text:'Forgot your password? Open the Password Recovery page and enter your account email. (Demo mode: the recovery code is shown on this device; real email recovery arrives with the secure backend.) If you still cannot login, contact the admin on WhatsApp.',
    actions:[{label:'Password recovery',href:'#/recover'},
     {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};
  if(S.registrationOpen===false)
   return {text:'New account registration is currently closed by the admin. You can still contact the admin on WhatsApp '+waDisplay(db)+' for any service or order.',
    actions:contactActions(db)};
  return {text:'One account works for the whole group. Create Account → name, email, WhatsApp number, account type (Client / Student / Partner / Affiliate) and a password of 8+ characters. Then Login with the same email and password. Staff accounts are created by the admin only. (Demo mode: accounts are stored on this device until the secure backend is connected.)',
   actions:[{label:'Create account',href:'#/signup'},{label:'Login',href:'#/login'}]};}
 /* Careers / jobs */
 if(has(q,'job','career','hiring','vacancy','نوکری','ملازمت','کام چاہیے')){
  const jobs=db.jobs||[];
  if(!jobs.length)
   return {text:'There are no open jobs listed on the website right now. You can still send a general application from the Careers page, or ask the admin on WhatsApp.',
    actions:[{label:'Careers page',href:'#/careers'},
     {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};
  return {text:'Open jobs:\n'+jobs.map(j=>'• '+j.title+' ('+brandName(db,j.brand)+')'+(j.location?' — '+j.location:'')+(j.desc?'\n  '+j.desc:'')).join('\n')
   +'\nApply from the Careers page.',
   actions:[{label:'Apply on Careers page',href:'#/careers'}]};}
 /* Partner / affiliate / franchise */
 if(has(q,'partner','affiliate','franchise','commission','پارٹنر','کمیشن','فرنچائز'))
  return {text:'You can earn with the group:\n• Affiliate: refer clients to any division and earn '+(S.commissionPercent??10)+'% commission on approved, paid work.\n• Partner: business partnership across all six divisions.\n• Franchise: operate a RONAQ division presence in your city under group standards.\nTerms are confirmed before you start — apply from the website or ask the admin.',
   actions:[{label:'Affiliate program',href:'#/affiliate'},{label:'Partners',href:'#/partners'},
    {label:'Franchise',href:'#/franchise'},{label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};
 /* Courses */
 if(has(q,'course','academy','training','class','کورس','ٹریننگ','سیکھنا','پڑھنا')){
  const courses=db.courses||[];
  if(!courses.length)return {text:'No courses are listed right now. Ask the admin on WhatsApp about upcoming ACADEMY courses.',
   actions:contactActions(db)};
  return {text:'RONAQ ACADEMY courses:\n'+courses.map(c=>'• '+c.name+' — '+(c.lessons||0)+' lessons'
   +(c.price?', fee '+money(db,c.price):', fee confirmed on inquiry')).join('\n')
   +'\nCreate a Student account to track progress, or send an enroll inquiry.',
   actions:[{label:'See courses',href:'#/academy'},{label:'Create account',href:'#/signup'},
    {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};}
 /* Named item (service/product/course) — before generic lists */
 const named=matchItems(db,q);
 if(named&&(has(q,'price','rate','cost','kitna','kitne','kitni','قیمت','کتنا','کتنے','کتنی','fee','فیس')
   ||q.split(' ').length<=5))
  return itemAnswer(db,named);
 /* Services list */
 if(has(q,'service','services','سروس','خدمات','kya kya','کیا کیا','offer karte','provide')){
  const b=findDivision(db,q);
  const svcs=(db.services||[]).filter(s=>s.active!==false&&(!b||s.brand===b.id));
  if(!svcs.length)return {text:'No services are listed for that division right now. Ask the admin on WhatsApp.',
   actions:contactActions(db)};
  return {text:(b?b.name+' services:':'Services across all divisions:')+'\n'
   +svcs.map(s=>serviceLine(db,s)).join('\n')
   +'\n\nTo start, send an inquiry or message the admin on WhatsApp — price is confirmed before any payment.',
   actions:[{label:'All services',href:'#/services'},{label:'Start an inquiry',href:'#/contact'},
    {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};}
 /* Price generic */
 if(has(q,'price','rate','cost','kitna','kitne','kitni','قیمت','کتنا','کتنے','کتنی','fee','فیس','charges')){
  const priced=(db.services||[]).filter(s=>s.price);
  const pkgs=(db.pricing||[]);
  let t='Prices on the website:';
  if(priced.length)t+='\n'+priced.map(s=>'• '+s.name+': '+money(db,s.price)+' / '+(s.unit||'project')).join('\n');
  if(pkgs.length)t+='\nPackages: '+pkgs.map(p=>p.name+(p.price?' '+money(db,p.price)+' / '+p.period:' (on inquiry)')).join(', ')+'.';
  t+='\nMost service prices are confirmed on inquiry, because they depend on your project. Tell me the service name, or ask the admin on WhatsApp '+waDisplay(db)+' for the exact price.';
  return {text:t,actions:[{label:'Pricing page',href:'#/pricing'},
   {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};}
 /* Products / MART */
 if(has(q,'product','shopping','shop','store','mart','خرید','پروڈکٹ','سامان')){
  const prods=(db.products||[]).filter(p=>p.brand==='mart');
  let t='RONAQ MART is the only shopping division of '+(S.company||'RONAQ COMPANY')+'.';
  if(prods.length)t+='\nOn this website:\n'+prods.map(p=>'• '+p.name
   +(p.price?' — '+money(db,p.price)+(p.stock!=null?', stock '+p.stock:''):' — live catalogue with prices and stock')).join('\n');
  t+='\nDelivery '+money(db,S.deliveryCharge??200)+', free above '+money(db,S.freeDeliveryAbove??5000)
   +'. Cash on Delivery available'+(S.codEnabled===false?' (currently off)':'')+'.';
  return {text:t,actions:[{label:'Open RONAQ MART',href:'#/mart'},
   {label:'Full live store ↗',href:'https://ronaq-deals.vercel.app',external:true},
   {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};}
 /* News */
 if(has(q,'news','update','خبر','نیوز')){
  const news=db.news||[];
  if(!news.length)return {text:'No company news is published on the website yet. New announcements will appear on the News page.',
   actions:[{label:'News page',href:'#/news'}]};
  return {text:'Latest company news:\n'+news.slice(0,5).map(n=>'• '+(n.title||'')+(n.date?' ('+n.date+')':'')+(n.body?'\n  '+n.body:'')).join('\n'),
   actions:[{label:'News page',href:'#/news'}]};}
 /* Portfolio */
 if(has(q,'portfolio','project','work sample','کام دکھاؤ','پورٹ فولیو')){
  const pf=db.portfolio||[];
  if(!pf.length)return {text:'No portfolio projects are published yet. Ask the admin on WhatsApp for work samples.',
   actions:contactActions(db)};
  return {text:'Our projects:\n'+pf.map(p=>'• '+p.title+' ('+brandName(db,p.brand)+')'+(p.desc?'\n  '+p.desc:'')).join('\n'),
   actions:[{label:'Portfolio page',href:'#/portfolio'}]};}
 /* About / company */
 if(has(' '+q+' ',' about ','company kya','ye company',' vision ',' mission ','کون ہو','کمپنی کیا','تعارف','who are you','tum kon','آپ کون')){
  const c=db.company||{};
  return {text:(S.company||'RONAQ COMPANY')+' — '+(S.tagline||'')+'\n'+(c.intro||S.heroText||'')
   +(c.vision?'\n\nVision: '+c.vision:'')+(c.mission?'\nMission: '+c.mission:'')
   +'\n\nIt is a parent corporation, not a single store — shopping is only the RONAQ MART division.',
   actions:[{label:'About the group',href:'#/about'},{label:'Divisions',ask:'What are your divisions?'}]};}
 /* Divisions list / specific division */
 const div=findDivision(db,q);
 if(has(q,'division','divisions','brands','companies','ڈویژن','شعبے','کون کون سی کمپنی')||div){
  if(div&&!has(q,'all divisions','sab division','تمام','سارے'))
   return divisionAnswer(db,div);
  const brands=activeBrands(db);
  return {text:(S.company||'RONAQ COMPANY')+' has '+brands.length+' divisions:\n'
   +brands.map(b=>b.icon+' '+b.name+' — '+(b.tagline||b.category||'')).join('\n')
   +'\nAsk me about any division, for example "RONAQ WEB services" or "MART delivery".',
   actions:[{label:'All divisions',href:'#/divisions'},
    {label:'Services & prices',ask:'Services and prices'}]};}
 /* FAQ match */
 const faq=(db.faq||[]).find(f=>{
  const words=norm(f.q).split(' ').filter(w=>w.length>3);
  return words.filter(w=>q.includes(w)).length>=2;});
 if(faq)return {text:faq.q+'\n'+faq.a,
  actions:[{label:'FAQ page',href:'#/faq'},
   {label:'💬 WhatsApp Admin',href:waLink(db),external:true}]};
 if(named)return itemAnswer(db,named);
 /* Unknown — never invent */
 return {text:'I could not find that in this website\'s information, so I will not guess. I can answer about divisions, services and prices, MART shopping and delivery, courses, jobs, offers and accounts.\nFor anything else, contact the admin directly:',
  actions:contactActions(db)};
}

/* ---------------- Floating assistant UI ---------------- */
const QUICK=['What are your divisions?','Services and prices','How do I order from MART?',
 'Courses','Jobs','Current offers','Contact admin'];
function initUI(){
 if(typeof document==='undefined'||document.getElementById('ronaqAssistant'))return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const root=document.createElement('div');
 root.id='ronaqAssistant';
 root.innerHTML=`
 <button type="button" id="raBtn" aria-label="Open assistant">🤖 Assistant</button>
 <div id="raPanel" hidden role="dialog" aria-label="RONAQ Assistant">
  <div class="ra-head">
   <div><b>🤖 Ronaq Assistant</b> <span class="demo-flag">Demo</span>
   <div class="ra-sub">Answers from this website's information. For anything else, contact the admin.</div></div>
   <button type="button" id="raClose" aria-label="Close assistant">✕</button>
  </div>
  <div id="raMsgs"></div>
  <div id="raQuick">${QUICK.map(q=>`<button type="button" data-ra-ask="${esc(q)}">${esc(q)}</button>`).join('')}</div>
  <form id="raForm">
   <input id="raInput" type="text" autocomplete="off"
    placeholder="Ask about services, prices, MART, courses…">
   <button type="submit" class="btn small">Send</button>
  </form>
  <div class="ra-foot">
   <a class="btn small" id="raWa" href="${WA_FALLBACK}" target="_blank" rel="noopener">💬 WhatsApp Admin</a>
   <button type="button" class="btn small ghost" id="raLeave">✉️ Leave a message</button>
  </div>
  <form id="raMsgForm" hidden>
   <h4>Leave a message for the admin</h4>
   <label>Your name</label><input name="name" required>
   <label>WhatsApp number</label><input name="phone" required placeholder="03xx xxxxxxx">
   <label>Message</label><textarea name="message" required></textarea>
   <p><button class="btn small">Send message</button>
   <button type="button" class="btn small ghost" id="raMsgCancel">Cancel</button></p>
   <p class="sub">Saved for the admin dashboard (demo, this device). For a fast reply use WhatsApp.</p>
  </form>
 </div>`;
 document.body.appendChild(root);
 const panel=root.querySelector('#raPanel'),msgs=root.querySelector('#raMsgs');
 const loadDb=()=>{try{return window.RonaqDB.load();}catch(e){return {settings:{}};}};
 function addMsg(text,who,actions){
  const d=document.createElement('div');
  d.className='ra-msg '+(who==='user'?'ra-user':'ra-bot');
  d.innerHTML=esc(text).replace(/\n/g,'<br>');
  if(actions&&actions.length){
   const row=document.createElement('div');row.className='ra-actions';
   actions.forEach(a=>{
    if(a.ask){const b=document.createElement('button');b.type='button';b.textContent=a.label;
     b.onclick=()=>ask(a.ask);row.appendChild(b);}
    else if(a.action==='message'){const b=document.createElement('button');b.type='button';
     b.textContent=a.label;b.onclick=showMsgForm;row.appendChild(b);}
    else{const l=document.createElement('a');l.textContent=a.label;l.href=a.href;
     if(a.external){l.target='_blank';l.rel='noopener';}
     l.onclick=()=>{if(!a.external)panel.hidden=true;};row.appendChild(l);}});
   d.appendChild(row);}
  msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
 function ask(q){
  addMsg(q,'user');
  const db=loadDb();
  const r=answer(db,q);
  setTimeout(()=>addMsg(r.text,'bot',r.actions),250);}
 function showMsgForm(){
  panel.hidden=false;
  const f=root.querySelector('#raMsgForm');f.hidden=false;
  f.scrollIntoView({behavior:'smooth',block:'nearest'});
  const n=f.querySelector('[name="name"]');if(n)n.focus();}
 let greeted=false;
 function open(){
  panel.hidden=false;
  const db=loadDb();
  root.querySelector('#raWa').href=waLink(db);
  if(!greeted){greeted=true;
   addMsg('Assalam o alaikum! I am the Ronaq Assistant. Ask me about divisions, services, prices, MART shopping, courses or jobs — or contact the admin below.','bot',
    [{label:'Divisions',ask:'What are your divisions?'},{label:'Services & prices',ask:'Services and prices'},
     {label:'Contact Admin',ask:'Contact admin'}]);}
  root.querySelector('#raInput').focus();}
 root.querySelector('#raBtn').onclick=()=>{panel.hidden?open():panel.hidden=true;};
 root.querySelector('#raClose').onclick=()=>{panel.hidden=true;};
 root.querySelector('#raLeave').onclick=showMsgForm;
 root.querySelector('#raMsgCancel').onclick=()=>{root.querySelector('#raMsgForm').hidden=true;};
 root.querySelectorAll('[data-ra-ask]').forEach(b=>b.onclick=()=>ask(b.dataset.raAsk));
 root.querySelector('#raForm').onsubmit=e=>{
  e.preventDefault();
  const inp=root.querySelector('#raInput'),v=inp.value.trim();
  if(!v)return;inp.value='';ask(v);};
 root.querySelector('#raMsgForm').onsubmit=e=>{
  e.preventDefault();
  const fd=new FormData(e.target);
  const db=loadDb();
  db.inquiries=db.inquiries||[];
  db.inquiries.unshift({id:Date.now(),kind:'message',at:new Date().toISOString(),
   name:fd.get('name'),phone:fd.get('phone'),message:fd.get('message'),
   division:'Assistant message',subject:'Message for admin',status:'New',read:false});
  if(window.RonaqDB&&window.RonaqDB.log)window.RonaqDB.log(db,'New admin message from '+(fd.get('name')||'visitor'));
  const ok=window.RonaqDB?window.RonaqDB.save(db):false;
  e.target.reset();e.target.hidden=true;
  addMsg(ok?'Thank you — your message is saved for the admin. For a fast reply, also message on WhatsApp '+waDisplay(db)+'.'
           :'Sorry, the message could not be saved on this device. Please contact the admin on WhatsApp '+waDisplay(db)+'.',
   'bot',[{label:'💬 WhatsApp Admin',href:waLink(db),external:true}]);};
 /* Contact-section buttons anywhere on the page can open the assistant. */
 document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-open-assistant]');
  if(t){e.preventDefault();open();
   if(t.dataset.openAssistant==='message')showMsgForm();}});
 window.RonaqAssistant.open=open;
}
if(typeof window!=='undefined'){
 window.RonaqAssistant={answer,initUI,waLink};
 if(typeof document!=='undefined'){
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initUI);
  else initUI();}}
if(typeof module!=='undefined'&&module.exports)module.exports={answer,waLink};
})();
