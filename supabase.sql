create table admins(user_id uuid primary key references auth.users on delete cascade);
alter table admins enable row level security;
create function is_admin() returns boolean language sql security definer set search_path=public
 as 'select exists(select 1 from admins where user_id=auth.uid())';
create table entries(id bigint generated always as identity primary key, kind text check(kind in('experience','achievement','education','training')), title text not null, subtitle text, period text, body text, sort int default 0, published boolean default true);
create table projects(id bigint generated always as identity primary key, title text not null, overview text, tags text, details text, image_url text, github_url text check(github_url ~ '^https://'), live_url text check(live_url ~ '^https://'), published boolean default true);
create table posts(id bigint generated always as identity primary key, title text not null, category text, body text, published boolean default false);
create table skills(id bigint generated always as identity primary key, category text not null, name text not null, level int check(level between 0 and 100), published boolean default true);
create table messages(id bigint generated always as identity primary key, name text not null check(length(name) between 2 and 100), email text not null check(email ~ '^\S+@\S+\.\S+$' and length(email)<200), subject text not null check(length(subject) between 2 and 150), body text not null check(length(body) between 10 and 3000), read boolean default false, created_at timestamptz default now());
do $$ declare t text; begin
 foreach t in array array['entries','projects','posts','skills','messages'] loop
  execute format('alter table %I enable row level security',t);
  execute format('create policy admin on %I for all using(is_admin()) with check(is_admin())',t);
  if t<>'messages' then execute format('create policy public_read on %I for select using(published)',t); end if;
 end loop; end $$;
create policy send on messages for insert with check(read=false);

insert into entries(kind,sort,title,subtitle,period,body) values
('experience',1,'IT Assistant','Singer Bangladesh Limited (Subsidiary of Arçelik A.Ş.), Gulshan-2, Dhaka','October 2023 – Present','- Automated OS provisioning using SCCM and Windows Autopilot.
- Joined machines directly to the global Arçelik Domain.
- Troubleshot corporate workstation hardware and software.
- Maintained routers, switches, and client peripherals.
- Managed hardware servicing and warranty processes.
- Supported projection systems, biometric attendance devices, and CCTV systems.'),
('experience',2,'Support Executive (IT)','Discovery Internet (ISP), Narsingdi','March 2021 – June 2022','- Deployed and monitored FTTH and wireless networks.
- Installed and configured IP CCTV camera systems.
- Maintained client ERP modules.
- Supported biometric attendance terminals.'),
('experience',3,'Supervisor','Akij Food & Beverage Ltd., Dhamrai, Dhaka','January 2020 – March 2021','- Supervised digital weighing scale controller configurations.
- Managed daily delivery operations.
- Prepared ledger reports and billing charts in MS Excel.'),
('achievement',1,'Pioneers Award: “Shape the Future Digitalization”','Singer Bangladesh Limited',null,'For active contributions to the countrywide Singer Intune Autopilot Migration across shop floors, area offices, service centers and main warehouses.'),
('education',1,'Diploma in Engineering, Computer Engineering','Kurigram Polytechnic Institute','2019','CGPA 3.18 / 4.00'),
('education',2,'SSC, Science','Deutirhat High School','2014','GPA 4.81 / 5.00'),
('training',1,'Industrial Training in Basic Networking','Dot Internet, Dhanmondi, Dhaka','3 months, 2019',null),
('training',2,'General Electrical Works','Technical Training Center, Kurigram','6 months, 2017',null);
insert into projects(title,tags) values
('Singer Intune Autopilot Migration','Intune, Autopilot'),('Enterprise Windows Deployment Using SCCM','SCCM, Windows'),('Corporate Network & Hardware Support','Networking, Hardware'),('FTTH & Wireless Network Deployment','FTTH, Wireless, Networking'),('IP CCTV Surveillance Integration','CCTV, Networking'),('Biometric Attendance System Support','Biometrics, Hardware');
insert into skills(category,name) select c,unnest(string_to_array(n,'|')) from (values
('Systems deployment','Windows Autopilot|SCCM Installation|Active Directory Administration|Domain Integration'),
('Hardware and networking','Hardware Troubleshooting|Router Configuration|LAN/WAN Setup|CCTV IP Integration'),
('Support and infrastructure','Hardware Diagnostics|MS Office (Excel, Word)|Vendor Servicing Liaison|IT Asset Control Forms')) v(c,n);
