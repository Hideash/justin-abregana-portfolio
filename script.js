document.getElementById('year')?.textContent=new Date().getFullYear();
const file=location.pathname.split('/').pop()||'index.html';
const group=['programming.html','web-development.html','databases.html','analytics.html','tools.html'].includes(file)?'systems':['ibm.html','aws.html','kaggle.html'].includes(file)?'credentials':file.replace('.html','');
document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.dataset.page===group));
