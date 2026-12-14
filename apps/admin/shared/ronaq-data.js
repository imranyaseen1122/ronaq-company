/* RONAQ COMPANY shared demo data layer.
   DEMO MODE: data lives in this browser (localStorage) until Supabase is connected.
   Admin edits on the same origin reflect on the public site immediately.
   Production backend: see backend/supabase/migrations + README. */
(function(){
const KEY='ronaq_company_db_v3';
const seed={
 demo:true,
 settings:{company:'RONAQ COMPANY',tagline:'CREATE. INNOVATE. GROW.',
  heroTitle:'A premium business ecosystem for the digital age',
  heroText:'RONAQ COMPANY brings web, AI, creative, marketing, commerce and academy brands together under one secure, scalable platform.',
  whatsapp:'923372856143',email:'',address:'',social:{facebook:'',instagram:'',tiktok:'',youtube:'',linkedin:''},
  seoTitle:'RONAQ COMPANY — Web, AI, Creative, Marketing, Mart & Academy',
  seoDescription:'RONAQ COMPANY: six independent brands — RONAQ WEB, RONAQ AI, RONAQ CREATIVE, RONAQ MARKETING, RONAQ MART and RONAQ ACADEMY.'},
 brands:[
  {id:'web',name:'RONAQ WEB',icon:'🌐',color:'#1d4ed8',active:true,category:'Web Development',
   desc:'Websites, web apps and e-commerce stores — designed, built and maintained end to end.',
   url:'',services:['Websites','E-commerce','Web Apps','Maintenance']},
  {id:'ai',name:'RONAQ AI',icon:'🤖',color:'#7c3aed',active:true,category:'Artificial Intelligence',
   desc:'AI chatbots, automation and smart assistants that help businesses serve customers faster.',
   url:'',services:['AI Tools','Automation','AI Content','Integrations']},
  {id:'creative',name:'RONAQ CREATIVE',icon:'🎨',color:'#db2777',active:true,category:'Design & Media',
   desc:'Logo design, brand identity, video editing and social media creative that stands out.',
   url:'https://ronaq-digital.vercel.app',services:['Logos','Branding','Design','Posters','Thumbnails','Video Editing']},
  {id:'marketing',name:'RONAQ MARKETING',icon:'📣',color:'#ea580c',active:true,category:'Digital Marketing',
   desc:'Social media management, account setup and growth marketing for brands of every size.',
   url:'',services:['Social Media','Digital Marketing','Campaigns','Strategy']},
  {id:'mart',name:'RONAQ MART',icon:'🛍️',color:'#059669',active:true,category:'Online Shopping',
   desc:'Online shopping in Pakistan — electronics, fashion, home & kitchen, beauty and more.',
   url:'https://ronaq-deals.vercel.app',services:['Products','Shopping','Inventory','Cart','Orders','COD','Delivery']},
  {id:'academy',name:'RONAQ ACADEMY',icon:'🎓',color:'#b45309',active:true,category:'Education',
   desc:'Practical digital-skills courses — video editing, design, marketing and online business.',
   url:'',services:['Courses','Lessons','Training','Student Accounts','Enrollment','Progress']}],
 services:[
  {id:1,brand:'web',name:'Business Website',price:'',unit:'project',desc:'Premium responsive website for your business.'},
  {id:2,brand:'web',name:'E-commerce Store',price:'',unit:'project',desc:'Full online store with cart, orders and admin.'},
  {id:3,brand:'ai',name:'AI Chatbot',price:'',unit:'project',desc:'Customer-support chatbot for your website or store.'},
  {id:4,brand:'creative',name:'Logo Design',price:'',unit:'design',desc:'Professional logo with source files.'},
  {id:5,brand:'creative',name:'Video Editing',price:'',unit:'video',desc:'TikTok, Reels, Shorts and YouTube editing.'},
  {id:6,brand:'marketing',name:'Social Media Management',price:'',unit:'month',desc:'Posts, captions and account growth, monthly.'},
  {id:7,brand:'academy',name:'Digital Marketing Course',price:'',unit:'course',desc:'Learn digital marketing step by step.'}],
 products:[
  {id:1,brand:'mart',category:'Catalogue',name:'RONAQ MART catalogue',price:'',stock:0,desc:'76 products live on the RONAQ MART store.',url:'https://ronaq-deals.vercel.app',variants:[]},
  {id:2,brand:'creative',category:'Services',name:'RONAQ CREATIVE services',price:'',stock:0,desc:'16 services live on the creative storefront.',url:'https://ronaq-digital.vercel.app',variants:[]},
  {id:3,brand:'mart',category:'Electronics',name:'Demo product — Smart Watch',price:1995,stock:5,desc:'DEMO product for cart/checkout testing. Real catalogue is on RONAQ MART.',url:'',variants:['Black','Silver']},
  {id:4,brand:'mart',category:'Electronics',name:'Demo product — Wireless Earbuds',price:877,stock:4,desc:'DEMO product for cart/checkout testing.',url:'',variants:['White']}],
 pricing:[
  {id:1,name:'Starter',price:'',period:'project',features:['1 brand service','Basic support','Delivery by agreement'],featured:false},
  {id:2,name:'Business',price:'',period:'month',features:['Priority support','Monthly reporting','All brand services'],featured:true},
  {id:3,name:'Enterprise',price:'',period:'custom',features:['Dedicated manager','Custom scope','SLA support'],featured:false}],
 portfolio:[
  {id:1,title:'Ronaq Deals online store',brand:'mart',desc:'76-product e-commerce store with admin, orders and WhatsApp ordering.',url:'https://ronaq-deals.vercel.app'},
  {id:2,title:'Ronaq Digital services store',brand:'creative',desc:'16 digital services with ordering and admin dashboard.',url:'https://ronaq-digital.vercel.app'}],
 pages:{about:'RONAQ COMPANY is a multi-brand business ecosystem. Company history, registration details and leadership information will be added here by the Super Admin — nothing is invented.',
  founder:'Founder profile is intentionally blank until the owner adds it in the Admin Dashboard.'},
 faq:[
  {q:'How do I order?',a:'Choose a brand or service, then contact us on WhatsApp +92 337 2856143. Prices are confirmed on WhatsApp before any payment.'},
  {q:'How do I pay?',a:'Cash on Delivery for shopping orders; JazzCash / Easypaisa (manual confirmation) for services. No payment is taken on this website yet.'},
  {q:'Can I become a partner, affiliate or franchise?',a:'Yes — use the Partners, Affiliate or Franchise page form and our team will reply on WhatsApp.'}],
 jobs:[], news:[], reviews:[],
 demoData:{
  orders:[{id:'DEMO-1001',customer:'Demo Customer',brand:'mart',total:1995,status:'Delivered',date:'2026-12-10'},
          {id:'DEMO-1002',customer:'Demo Customer',brand:'creative',total:0,status:'In Progress',date:'2026-12-12'}],
  customers:[{id:1,name:'Demo Customer',email:'demo@example.com',orders:2}],
  projects:[{id:1,name:'Demo website project',brand:'web',progress:65,status:'In Progress',client:'Demo Customer'}],
  payments:[{id:1,ref:'DEMO-PAY-1',method:'Manual (JazzCash)',amount:0,status:'Demo only'}],
  staff:[{id:1,name:'Super Admin',role:'super_admin'}],
  partners:[],affiliates:[],franchises:[],applications:[],tickets:[],notifications:[
   {id:1,text:'Welcome to RONAQ COMPANY (demo mode).',read:false}]},
 courses:[
  {id:1,name:'Digital Marketing Course',brand:'academy',lessons:12,price:''},
  {id:2,name:'Video Editing Course',brand:'academy',lessons:10,price:''},
  {id:3,name:'Online Business Course',brand:'academy',lessons:8,price:''}],
 coupons:[{id:1,code:'DEMO10',discount:'10% (demo)',active:true}],
 commissions:[{id:1,partner:'Demo Affiliate',rate:'10% (demo)',amount:0,status:'Demo only'}],
 tasks:[{id:1,title:'Demo task: homepage review',project:'Demo website project',status:'Open',assignee:'Staff'}],
 students:[{id:1,name:'Demo Student',course:'Digital Marketing Course',progress:40}],
 media:[],
 addresses:[{id:1,label:'Home (demo)',address:'Demo address — add your real address',city:'Mailsi'}],
 cart:[],
 activity:[{at:new Date().toISOString(),text:'Demo database initialised'}]
};
function load(){try{const raw=localStorage.getItem(KEY);if(raw)return JSON.parse(raw);}catch(e){}return JSON.parse(JSON.stringify(seed));}
function save(db){try{localStorage.setItem(KEY,JSON.stringify(db));}catch(e){}}
window.RonaqDB={load,save,seed,
 log(db,text){db.activity.unshift({at:new Date().toISOString(),text});db.activity=db.activity.slice(0,200);},
 reset(){localStorage.removeItem(KEY);}};
})();
