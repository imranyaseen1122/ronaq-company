-- Seed: six brands (verified info only). No fake history/reviews/jobs/sales.
insert into brands(id,name,category,description,website_url,sort) values
('web','RONAQ WEB','Web Development','Websites, web apps and e-commerce stores.','',1),
('ai','RONAQ AI','Artificial Intelligence','AI chatbots, automation and smart assistants.','',2),
('creative','RONAQ CREATIVE','Design & Media','Logo design, brand identity, video editing.','https://ronaq-digital.vercel.app',3),
('marketing','RONAQ MARKETING','Digital Marketing','Social media management and growth marketing.','',4),
('mart','RONAQ MART','Online Shopping','Online shopping in Pakistan.','https://ronaq-deals.vercel.app',5),
('academy','RONAQ ACADEMY','Education','Practical digital-skills courses.','',6)
on conflict(id) do nothing;
insert into settings(key,value) values
('company','{"name":"RONAQ COMPANY","whatsapp":"923372856143"}')
on conflict(key) do nothing;
-- After owner signs up via Supabase Auth, promote him (run once, his email):
-- update profiles set role='super_admin' where email='OWNER_EMAIL_HERE';
