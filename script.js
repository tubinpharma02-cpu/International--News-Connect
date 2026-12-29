const stories = [
 {category:"World",title:"Global cooperation takes centre stage at international summit",summary:"Leaders and policy experts are discussing shared priorities, from economic resilience to cross-border cooperation.",date:"World Desk",read:"4 min read"},
 {category:"India",title:"India’s cities explore new approaches to sustainable growth",summary:"Urban planners are highlighting public transport, cleaner energy and greener public spaces in development plans.",date:"India Desk",read:"3 min read"},
 {category:"Business",title:"Markets watch changing trade and economic signals",summary:"Businesses are assessing supply chains, consumer demand and policy developments as the global outlook evolves.",date:"Business Desk",read:"5 min read"},
 {category:"Technology",title:"Responsible technology becomes a global priority",summary:"Researchers and policymakers are focusing on digital trust, data protection and the responsible use of AI.",date:"Tech Desk",read:"4 min read"},
 {category:"Sports",title:"International sport brings fans together across borders",summary:"Athletes and teams are preparing for a busy calendar of competitions and major sporting events.",date:"Sports Desk",read:"2 min read"},
 {category:"World",title:"Climate resilience remains high on the world agenda",summary:"Communities are sharing ideas on adaptation, disaster preparedness and protecting vital natural resources.",date:"World Desk",read:"4 min read"},
 {category:"India",title:"Education and skills shape conversations about the future",summary:"New discussions are placing emphasis on practical learning, digital access and opportunities for young people.",date:"India Desk",read:"3 min read"},
 {category:"Business",title:"Small businesses look to digital tools for new opportunities",summary:"Online services and digital payments are helping entrepreneurs connect with customers and manage operations.",date:"Business Desk",read:"3 min read"},
 {category:"Technology",title:"The next chapter of clean-energy innovation",summary:"Engineers are working on ways to improve energy storage, efficiency and access to renewable power.",date:"Tech Desk",read:"5 min read"}
];
const grid=document.getElementById('newsGrid'), search=document.getElementById('searchInput'), empty=document.getElementById('emptyState');
let category='All';
function render(){
 const term=search.value.trim().toLowerCase();
 const shown=stories.filter(s=>(category==='All'||s.category===category)&&(`${s.title} ${s.summary} ${s.category}`).toLowerCase().includes(term));
 grid.innerHTML=shown.map(s=>`<article class="news-card"><div class="card-top"><span class="category">${s.category}</span><span class="read-time">${s.read}</span></div><h3>${s.title}</h3><p>${s.summary}</p><div class="card-bottom"><span>${s.date}</span><span>Sample story</span></div></article>`).join('');
 empty.hidden=shown.length!==0;
}
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;category=b.dataset.category;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render();});
search.addEventListener('input',render);
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mobileNav').classList.toggle('open'));
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('formMessage').textContent='Thanks! This demo form does not collect email addresses.';e.target.reset();});
document.getElementById('today').textContent=new Intl.DateTimeFormat('en',{weekday:'long',month:'short',day:'numeric',year:'numeric'}).format(new Date());
document.getElementById('year').textContent=new Date().getFullYear();
render();