/* RONAQ COMPANY shared demo data layer — corporate group edition.
   RONAQ COMPANY is the parent corporation. Six independent divisions:
   WEB, AI, CREATIVE, MARKETING, MART (only e-commerce), ACADEMY.
   DEMO MODE: data lives in this browser (localStorage) until Supabase is connected.
   Admin edits on the same origin reflect on the public site immediately.
   Production backend: see backend/supabase/migrations + README. */
(function(){
const KEY='ronaq_company_db_v4';
const DEFAULT_COLORS={navy:'#060d24',navy2:'#0a1738',navy3:'#10204d',
 red:'#d7263d',red2:'#b3122a',gold:'#c9a227',gold2:'#e6c65c',
 button:'#d7263d',buttonText:'#ffffff',
 bg:'#f6f7fb',surface:'#ffffff',text:'#101a33',muted:'#5a6a8c',line:'#dde3f0',
 darkBg:'#050b1e',darkSurface:'#0a1738',darkText:'#eef2ff',darkMuted:'#a7b6d9',darkLine:'#1d2f63'};
const seed={
 demo:true,
 settings:{company:'RONAQ COMPANY',tagline:'CREATE. INNOVATE. GROW.',
  heroTitle:'One group. Six companies. Built for the digital future.',
  heroText:'RONAQ COMPANY is a multi-brand digital corporate group. Six independent divisions — web, artificial intelligence, creative, marketing, commerce and education — operating under one parent company.',
  whatsapp:'923372856143',email:'',address:'',social:{facebook:'',instagram:'',tiktok:'',youtube:'',linkedin:''},
  seoTitle:'RONAQ COMPANY — Multi-Brand Digital Corporate Group',
  seoDescription:'RONAQ COMPANY is the parent corporation of six independent divisions: RONAQ WEB, RONAQ AI, RONAQ CREATIVE, RONAQ MARKETING, RONAQ MART and RONAQ ACADEMY.',
  phone:'+92 337 2856143',footerText:'A parent corporation of six independent divisions: web, AI, creative, marketing, commerce and education.',
  language:'en',currency:'Rs',announcement:'',announcementOn:false,
  openingOn:true,openingText:'Grand Opening — 30 December, 3:00 AM',
  openingAt:'2026-12-30T03:00:00+05:00',openingOpenText:'We are OPEN',
  maintenance:false,maintenanceText:'We are updating the website. Please contact us on WhatsApp.',
  registrationOpen:true,codEnabled:true,deliveryCharge:200,freeDeliveryAbove:5000,
  commissionPercent:10,rewardPointsPerOrder:10,rewardPointValue:1,
  logoImage:'',faviconImage:'',heroImage:'',founderImage:'',
  logoVideo:'',faviconVideo:'',heroVideo:'',founderVideo:'',
  colors:Object.assign({},DEFAULT_COLORS)},
 company:{
  intro:'RONAQ COMPANY is a parent corporation that owns and manages six independent business divisions. Each division has its own identity, services and team, while strategy, quality and technology are governed centrally by the group.',
  vision:'To build a trusted digital corporate group whose divisions help businesses and people create, innovate and grow — in Pakistan and beyond.',
  mission:'To run six focused divisions under one accountable parent company, delivering professional digital services, commerce and education with honest pricing and real support.',
  values:['Integrity in every deal','Quality before quantity','Customer trust first','Innovation with purpose','Growth shared with partners'],
  leadership:'Leadership profiles are intentionally blank until the owner adds them in the Admin Dashboard. No names or biographies are invented.',
  history:'Company history and registration details will be added here by the Super Admin. Nothing on this page is invented.'},
 brands:[
  {id:'web',name:'RONAQ WEB',icon:'🌐',color:'#2563eb',active:true,category:'Web & Software',
   tagline:'Websites, software and web applications',
   desc:'Website development, software, web applications and e-commerce solutions — designed, built and maintained end to end.',
   url:'',services:['Website Development','Software Development','Web Applications','E-commerce Solutions','Landing Pages','Maintenance & Support']},
  {id:'ai',name:'RONAQ AI',icon:'🤖',color:'#7c3aed',active:true,category:'Artificial Intelligence',
   tagline:'AI tools, automation and intelligent solutions',
   desc:'Artificial intelligence tools, AI automation, AI content services and integrations that help businesses serve customers faster. Create AI videos on RONAQ AI Video.',
   url:'https://ronaq-ai-video.vercel.app',services:['AI Video','AI Tools','AI Automation','AI Chatbots','AI Content Services','AI Integrations','AI Consulting']},
  {id:'creative',name:'RONAQ CREATIVE',icon:'🎨',color:'#db2777',active:true,category:'Design & Media Production',
   tagline:'Branding, design and video production',
   desc:'Graphic design, branding, logo design, video editing and complete creative production for brands that want to stand out.',
   url:'https://ronaq-digital.vercel.app',services:['Logo Design','Branding','Graphic Design','Posters & Banners','Thumbnails','Video Editing']},
  {id:'marketing',name:'RONAQ MARKETING',icon:'📣',color:'#ea580c',active:true,category:'Digital Marketing & Growth',
   tagline:'Marketing, advertising and business growth',
   desc:'Digital marketing, social media management, advertising campaigns and content strategy that grow brands of every size.',
   url:'',services:['Digital Marketing','Social Media Management','Advertising Campaigns','Content Strategy','Account Setup','Business Growth']},
  {id:'mart',name:'RONAQ MART',icon:'🛍️',color:'#059669',active:true,category:'E-commerce Division',
   tagline:'The group’s online shopping division',
   desc:'The only online shopping and e-commerce division of RONAQ COMPANY — electronics, fashion, home & kitchen, beauty and more, delivered across Pakistan.',
   url:'https://ronaq-deals.vercel.app',services:['Online Shopping','Product Categories','Inventory','Cart & Checkout','Orders','Cash on Delivery','Delivery Management']},
  {id:'academy',name:'RONAQ ACADEMY',icon:'🎓',color:'#b45309',active:true,category:'Education & Training',
   tagline:'Online education and digital skills',
   desc:'Online education, technology courses, AI training and practical digital-skills programmes with student accounts and progress tracking.',
   url:'',services:['Online Courses','Technology Courses','AI Training','Digital Skills','Student Accounts','Progress Tracking']}],
 services:[
  {id:1,brand:'web',name:'Business Website',price:'',unit:'project',desc:'Premium responsive corporate website for your business.'},
  {id:2,brand:'web',name:'E-commerce Solution',price:'',unit:'project',desc:'Full online store with cart, orders, inventory and admin.'},
  {id:3,brand:'web',name:'Web Application',price:'',unit:'project',desc:'Custom web application built around your business process.'},
  {id:4,brand:'ai',name:'AI Chatbot',price:'',unit:'project',desc:'Customer-support chatbot for your website or store.'},
  {id:5,brand:'ai',name:'AI Automation',price:'',unit:'project',desc:'Automate repetitive business tasks with AI workflows.'},
  {id:6,brand:'creative',name:'Logo & Brand Identity',price:'',unit:'design',desc:'Professional logo and brand identity with source files.'},
  {id:7,brand:'creative',name:'Video Editing',price:'',unit:'video',desc:'TikTok, Reels, Shorts and YouTube video editing.'},
  {id:8,brand:'marketing',name:'Social Media Management',price:'',unit:'month',desc:'Posts, captions and account growth, managed monthly.'},
  {id:9,brand:'marketing',name:'Advertising Campaign',price:'',unit:'campaign',desc:'Planned ad campaigns with reporting.'},
  {id:10,brand:'academy',name:'Digital Marketing Course',price:'',unit:'course',desc:'Learn digital marketing step by step.'},
  {id:11,brand:'academy',name:'AI Training',price:'',unit:'course',desc:'Practical AI tools training for work and business.'}],
 products:[
  {id:1,brand:'mart',category:'Catalogue',name:'RONAQ MART live catalogue',price:'',stock:0,desc:'76 products live on the RONAQ MART store.',url:'https://ronaq-deals.vercel.app',variants:[]},
  {id:3,brand:'mart',category:'Electronics',name:'Demo product — Smart Watch',price:1995,stock:5,desc:'DEMO product for MART cart/checkout testing. Real catalogue is on RONAQ MART.',url:'',variants:['Black','Silver']},
  {id:4,brand:'mart',category:'Electronics',name:'Demo product — Wireless Earbuds',price:877,stock:4,desc:'DEMO product for MART cart/checkout testing.',url:'',variants:['White']}],
 pricing:[
  {id:1,name:'Starter',price:'',period:'project',features:['One division service','Basic support','Delivery by agreement'],featured:false},
  {id:2,name:'Business',price:'',period:'month',features:['Priority support','Monthly reporting','All division services'],featured:true},
  {id:3,name:'Enterprise',price:'',period:'custom',features:['Dedicated manager','Custom scope','SLA support'],featured:false}],
 portfolio:[
  {id:1,title:'Ronaq Deals online store',brand:'mart',desc:'76-product e-commerce store with admin, orders and WhatsApp ordering — operated by RONAQ MART.',url:'https://ronaq-deals.vercel.app'},
  {id:2,title:'Ronaq Digital services store',brand:'creative',desc:'16 digital services with ordering and admin dashboard — operated by RONAQ CREATIVE.',url:'https://ronaq-digital.vercel.app'},
  {id:4,title:'RONAQ AI Video',brand:'ai',desc:'Create AI videos online — operated by RONAQ AI.',url:'https://ronaq-ai-video.vercel.app'},
  {id:3,title:'Demo project — corporate website',brand:'web',desc:'DEMO portfolio entry. Real completed projects are added by the Super Admin.',url:''}],
 solutions:[
  {id:1,title:'For small businesses',desc:'Website, logo, social media and online selling — set up by WEB, CREATIVE, MARKETING and MART together.'},
  {id:2,title:'For growing brands',desc:'AI support, advertising campaigns and creative production that scale with your brand.'},
  {id:3,title:'For students & freelancers',desc:'Practical courses from ACADEMY in design, video, marketing and AI tools.'},
  {id:4,title:'For partners & affiliates',desc:'Earn with the group through partner, affiliate and franchise programmes.'}],
 innovation:[
  {id:1,title:'AI-first operations',desc:'RONAQ AI builds assistants and automation used across the group’s own divisions.'},
  {id:2,title:'One platform, six divisions',desc:'Shared technology, security and admin — independent brands, central governance.'},
  {id:3,title:'Digital skills pipeline',desc:'ACADEMY trains the next generation of creators, marketers and builders.'}],
 pages:{about:'RONAQ COMPANY is a multi-brand digital corporate group. Company history, registration details and leadership information will be added here by the Super Admin — nothing is invented.',
  founder:'Founder profile is intentionally blank until the owner adds it in the Admin Dashboard.'},
 faq:[
  {id:1,q:'Is RONAQ COMPANY an online store?',a:'No. RONAQ COMPANY is the parent corporation. Online shopping is only one division — RONAQ MART. The other divisions provide web, AI, creative, marketing and education services.'},
  {id:2,q:'How do I start a project or order a service?',a:'Choose a division, then send an inquiry or contact us on WhatsApp +92 337 2856143. Prices are confirmed before any payment.'},
  {id:3,q:'How do I pay?',a:'Cash on Delivery for MART shopping orders; JazzCash / Easypaisa (manual confirmation) for services. No payment is taken on this website yet.'},
  {id:4,q:'Can I become a partner, affiliate or franchise?',a:'Yes — use the Partners, Affiliate or Franchise page form and our team will reply on WhatsApp.'}],
 jobs:[], news:[], reviews:[], inquiries:[], ads:[],
 departments:[
  {id:1,name:'Group Management',division:'company'},
  {id:2,name:'Web Development',division:'web'},
  {id:3,name:'AI & Automation',division:'ai'},
  {id:4,name:'Creative Production',division:'creative'},
  {id:5,name:'Marketing & Growth',division:'marketing'},
  {id:6,name:'Commerce Operations',division:'mart'},
  {id:7,name:'Education & Training',division:'academy'}],
 demoData:{
  orders:[{id:'DEMO-1001',customer:'Demo Customer',brand:'mart',total:1995,status:'Delivered',date:'2026-12-10'},
          {id:'DEMO-1002',customer:'Demo Customer',brand:'creative',total:0,status:'In Progress',date:'2026-12-12'}],
  customers:[{id:1,name:'Demo Customer',email:'demo@example.com',orders:2}],
  projects:[{id:1,name:'Demo website project',brand:'web',progress:65,status:'In Progress',client:'Demo Customer'}],
  payments:[{id:1,ref:'DEMO-PAY-1',method:'Manual (JazzCash)',amount:0,status:'Demo only'}],
  staff:[{id:1,name:'Super Admin',role:'super_admin',department:'Group Management'}],
  partners:[],affiliates:[],franchises:[],applications:[],tickets:[],notifications:[
   {id:1,text:'Welcome to RONAQ COMPANY (demo mode).',read:false}]},
 courses:[
  {id:1,name:'Digital Marketing Course',brand:'academy',lessons:12,price:''},
  {id:2,name:'Video Editing Course',brand:'academy',lessons:10,price:''},
  {id:3,name:'Online Business Course',brand:'academy',lessons:8,price:''},
  {id:4,name:'AI Tools Training',brand:'academy',lessons:8,price:''}],
 coupons:[{id:1,code:'DEMO10',discount:'10% (demo)',active:true}],
 commissions:[{id:1,partner:'Demo Affiliate',rate:'10% (demo)',amount:0,status:'Demo only'}],
 tasks:[{id:1,title:'Demo task: homepage review',project:'Demo website project',status:'Open',assignee:'Staff'}],
 students:[{id:1,name:'Demo Student',course:'Digital Marketing Course',progress:40}],
 media:[],customSettings:[],roleImages:{},roleVideos:{},
 addresses:[{id:1,label:'Home (demo)',address:'Demo address — add your real address',city:'Mailsi'}],
 cart:[],
 policies:[
  {id:1,title:'Code of Conduct (draft)',body:'Draft — published by the Super Admin after review.'},
  {id:2,title:'Privacy & Data Policy (draft)',body:'Draft — reviewed before publication. Not legal advice.'},
  {id:3,title:'Refund & Delivery Policy (draft)',body:'Draft — MART delivery/refund terms confirmed by the owner.'}],
 documents:[
  {id:1,title:'Corporate profile (placeholder)',kind:'Company',note:'Added by Super Admin when ready.'},
  {id:2,title:'Division brand guidelines (placeholder)',kind:'Branding',note:'Per-division identity files live here.'}],
 invoices:[{id:'DEMO-INV-1',client:'Demo Customer',division:'web',amount:0,status:'Draft (demo)',due:'2026-12-31'}],
 expenses:[{id:1,title:'Demo expense — hosting',division:'company',amount:0,date:'2026-12-01',status:'Demo only'}],
 crm:[{id:1,name:'Demo Customer',stage:'Client',division:'web',note:'Demo CRM record — real clients added by admin.'}],
 navConfig:['home','about','divisions','solutions','innovation','portfolio','news','careers','contact'],
 homepage:{showAds:true,showSolutions:true,showInnovation:true,showPortfolio:true,showStats:true,showPartners:true,showDivisions:true,showReviews:true},
 languages:[{code:'en',name:'English',active:true}],
 permissions:{
  ceo:['View group reports','Approve divisions','View finance'],
  super_admin:['Full website control','Division control','Employee permissions','Global settings'],
  department_manager:['Manage department tasks','View division analytics'],
  employee:['View assigned tasks','Update task status'],
  client:['View own orders & projects','Open support tickets'],
  partner:['View referrals & commissions','Request payout']},
 activity:[{at:new Date().toISOString(),text:'Demo database initialised'}]
};
function load(){try{const raw=localStorage.getItem(KEY);if(raw){const db=JSON.parse(raw);
 /* migrate older demo data: products belong to MART only */
 if(db.products)db.products=db.products.filter(p=>p.brand==='mart');
 if(!db.company)db.company=JSON.parse(JSON.stringify(seed.company));
 /* RONAQ AI live website link for existing visitors */
 if(Array.isArray(db.brands)){const ai=db.brands.find(b=>b.id==='ai');if(ai&&!ai.url)ai.url='https://ronaq-ai-video.vercel.app';}
 if(!db.inquiries)db.inquiries=[];
 if(!db.ads)db.ads=[];
 if(!db.departments)db.departments=JSON.parse(JSON.stringify(seed.departments));
 if(!db.solutions)db.solutions=JSON.parse(JSON.stringify(seed.solutions));
 if(!db.innovation)db.innovation=JSON.parse(JSON.stringify(seed.innovation));
 ['policies','documents','invoices','expenses','crm','navConfig','languages'].forEach(k=>{
  if(!db[k])db[k]=JSON.parse(JSON.stringify(seed[k]));});
 if(!db.homepage)db.homepage=JSON.parse(JSON.stringify(seed.homepage));
 if(!db.permissions)db.permissions=JSON.parse(JSON.stringify(seed.permissions));
 const sd=JSON.parse(JSON.stringify(seed.settings));
 const savedSettings=db.settings||{};
 db.settings=Object.assign({},sd,savedSettings);
 db.settings.colors=Object.assign({},DEFAULT_COLORS,savedSettings.colors||{});
 db.settings.social=Object.assign({},sd.social,savedSettings.social||{});
 if(!db.customSettings)db.customSettings=[];
 if(!db.roleImages)db.roleImages={};
 if(!db.roleVideos)db.roleVideos={};
 return db;}}catch(e){}return JSON.parse(JSON.stringify(seed));}
function save(db){try{localStorage.setItem(KEY,JSON.stringify(db));return true;}
 catch(e){return false;}}
/* Company colour control: admin colour pickers save settings.colors;
   both apps apply them as CSS variables (light + dark variants). */
function applyBranding(db){
 const c=Object.assign({},DEFAULT_COLORS,((db||{}).settings||{}).colors||{});
 const dark=document.documentElement.dataset.theme==='dark';
 const r=document.documentElement.style;
 const map={'--navy':c.navy,'--navy2':c.navy2,'--navy3':c.navy3,'--ink':c.navy3,
  '--red':c.red,'--red2':c.red2,'--gold':c.gold,'--gold2':c.gold2,
  '--btn':c.button,'--btn-text':c.buttonText,
  '--bg':dark?c.darkBg:c.bg,'--surface':dark?c.darkSurface:c.surface,
  '--text':dark?c.darkText:c.text,'--muted':dark?c.darkMuted:c.muted,
  '--line':dark?c.darkLine:c.line};
 Object.keys(map).forEach(k=>{if(map[k])r.setProperty(k,map[k]);});
 return c;}
/* Owner-only admin restriction (demo layer): the Super Admin / CEO area
   opens for ONE owner email only. The email itself is never written in the
   code or shown on any page — only a hash of it is compared here.
   Production MUST enforce this server-side: Supabase Auth + RLS policy that
   grants super_admin only to the owner email (see README). */
const OWNER_EMAIL_HASH='f8fa173e';
function isOwnerEmail(email){
 const e=String(email||'').trim().toLowerCase();let h=5381;
 for(let i=0;i<e.length;i++)h=((h<<5)+h+e.charCodeAt(i))>>>0;
 return h.toString(16)===OWNER_EMAIL_HASH;}

/* Video everywhere a picture can go: YouTube / TikTok embeds, direct
   mp4/webm links and small uploaded videos (data URLs, demo layer).
   The picture stays as poster/fallback. */
function vesc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function videoHtml(url,poster,cls,title){
 const u=String(url||'').trim();if(!u)return '';
 const c=vesc(cls||'card-video'),tt=vesc(title||'Video');
 let m=u.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{6,})/);
 if(m)return `<iframe class="${c} video-frame" src="https://www.youtube-nocookie.com/embed/${m[1]}?rel=0" title="${tt}" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
 m=u.match(/tiktok\.com\/(?:@[^/]+\/video\/|embed\/v2\/)(\d+)/);
 if(m)return `<iframe class="${c} video-frame video-frame-tall" src="https://www.tiktok.com/embed/v2/${m[1]}" title="${tt}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
 if(/^data:video\//.test(u)||/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u))
  return `<video class="${c}" src="${vesc(u)}" ${poster?`poster="${vesc(poster)}"`:''} autoplay muted loop playsinline controls preload="metadata"></video>`;
 if(/^https?:\/\//i.test(u))
  return `<a class="btn small ghost video-link" href="${vesc(u)}" target="_blank" rel="noopener">▶️ Watch video</a>`;
 return '';}
function mediaHtml(item,cls,alt){
 const it=item||{};
 if(it.video){const v=videoHtml(it.video,it.image,cls,alt);if(v)return v;}
 return it.image?`<img class="${vesc(cls||'card-img')}" src="${vesc(it.image)}" alt="${vesc(alt||'')}">`:'';}
window.RonaqDB={load,save,seed,isOwnerEmail,DEFAULT_COLORS,applyBranding,videoHtml,mediaHtml,
 ADMIN_RESTRICTED_MSG:'This admin area is restricted to the owner email.',
 log(db,text){db.activity.unshift({at:new Date().toISOString(),text});db.activity=db.activity.slice(0,200);},
 reset(){localStorage.removeItem(KEY);}};
})();
