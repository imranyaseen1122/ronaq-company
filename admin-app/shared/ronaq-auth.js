/* RONAQ COMPANY — real Google Sign-In via Supabase Auth.
   ACTIVATION (owner, one time): create the free Supabase project, run
   backend/supabase/migrations 001-004 + seed, enable the Google provider in
   Supabase Auth with a Google Cloud OAuth client, then fill the two public
   values below (project URL + anon key — anon key is safe in frontend with
   RLS; NEVER put the service-role key or Google client secret here).
   Until filled, configured=false and the UI says setup is pending honestly. */
window.RONAQ_AUTH_CONFIG={
 supabaseUrl:'',
 supabaseAnonKey:''
};
window.RonaqAuth=(function(){
 const cfg=window.RONAQ_AUTH_CONFIG||{};
 const configured=!!(cfg.supabaseUrl&&cfg.supabaseAnonKey);
 let client=null,user=null,profile=null,readyResolve;
 const listeners=[];
 const ready=new Promise(r=>readyResolve=r);
 const esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function notify(){listeners.forEach(fn=>{try{fn(user,profile)}catch(e){}});}
 function loadSdk(){
  return new Promise((res,rej)=>{
   if(window.supabase&&window.supabase.createClient)return res();
   const s=document.createElement('script');
   s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
   s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
 async function syncProfile(u){
  if(!client||!u){profile=null;return;}
  const md=u.user_metadata||{};
  const row={id:u.id,email:(u.email||'').toLowerCase(),
   full_name:md.full_name||md.name||'',
   avatar_url:md.avatar_url||md.picture||'',
   provider:(u.app_metadata&&u.app_metadata.provider)||'google',
   last_login_at:new Date().toISOString()};
  /* role is intentionally not sent: new rows default to 'client',
     existing roles (set by admin) are never overwritten by sign-in. */
  const {error}=await client.from('profiles').upsert(row,{onConflict:'id'});
  if(error)console.warn('profile sync',error.message);
  const {data}=await client.from('profiles').select('*').eq('id',u.id).single();
  profile=data||row;
 }
 async function init(){
  if(!configured){readyResolve(false);return false;}
  try{
   await loadSdk();
   client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
   const {data}=await client.auth.getSession();
   user=data&&data.session?data.session.user:null;
   await syncProfile(user);notify();
   client.auth.onAuthStateChange(async(_event,session)=>{
    user=session?session.user:null;
    await syncProfile(user);notify();});
   readyResolve(true);return true;
  }catch(e){console.warn('RonaqAuth init',e);readyResolve(false);return false;}
 }
 async function signInGoogle(){
  if(!configured)return {error:'Google sign-in setup is pending. The owner must activate the secure backend first.'};
  await ready;
  if(!client)return {error:'Google sign-in could not start. Please try again.'};
  const redirectTo=location.origin+location.pathname+'#/account';
  const {error}=await client.auth.signInWithOAuth(
   {provider:'google',options:{redirectTo}});
  return {error:error?error.message:null};
 }
 async function signOut(){
  if(client)await client.auth.signOut();
  user=null;profile=null;notify();
 }
 async function updateOwnProfile(patch){
  if(!client||!user)return {error:'Not signed in.'};
  const clean={};
  if(patch.full_name!==undefined)clean.full_name=patch.full_name;
  if(patch.phone!==undefined)clean.phone=patch.phone;
  const {data,error}=await client.from('profiles').update(clean)
   .eq('id',user.id).select().single();
  if(!error)profile=data;
  return {error:error?error.message:null};
 }
 /* ---- Admin: Google-signed-in users (RLS: super_admin only) ---- */
 async function listUsers(search){
  if(!configured)return {error:'pending',users:[]};
  await ready;
  if(!client)return {error:'Backend unavailable.',users:[]};
  let q=client.from('profiles')
   .select('id,email,full_name,avatar_url,provider,role,phone,created_at,last_login_at')
   .order('created_at',{ascending:false});
  if(search)q=q.or('email.ilike.%'+search.replace(/[%_,]/g,'')+
   '%,full_name.ilike.%'+search.replace(/[%_,]/g,'')+'%');
  const {data,error}=await q;
  return {error:error?error.message:null,users:data||[]};
 }
 async function setUserRole(id,role){
  if(!client)return {error:'Backend unavailable.'};
  const {error}=await client.from('profiles').update({role}).eq('id',id);
  return {error:error?error.message:null};
 }
 async function deleteUser(id){
  if(!client)return {error:'Backend unavailable.'};
  const {error}=await client.from('profiles').delete().eq('id',id);
  return {error:error?error.message:null};
 }
 function buttonHtml(label){
  return `<p><button type="button" class="btn ghost google-btn" data-google-login style="width:100%">
   <span class="g-mark" aria-hidden="true">G</span> ${esc(label||'Continue with Google')}</button></p>`
   +(configured?''
    :`<p class="sub"><span class="demo-flag">Setup pending</span> Google sign-in is built and ready — it switches on when the owner activates the secure backend (one-time setup). Until then, use the demo account below.</p>`);
 }
 function bindButtons(toastFn){
  document.querySelectorAll('[data-google-login]').forEach(b=>{
   b.onclick=async()=>{
    b.disabled=true;
    const r=await signInGoogle();
    if(r.error){b.disabled=false;if(toastFn)toastFn(r.error);}
   };});
 }
 return {configured,ready,init,signInGoogle,signOut,updateOwnProfile,
  listUsers,setUserRole,deleteUser,buttonHtml,bindButtons,
  onChange(fn){listeners.push(fn);},
  get user(){return user;},get profile(){return profile;}};
})();
