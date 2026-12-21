(() => {
 const search=document.getElementById("changelog-search");
 const filters=[...document.querySelectorAll("[data-filter]")];
 const entries=[...document.querySelectorAll(".release-entry")];
 const empty=document.getElementById("changelog-empty");
 let active="all";
 function apply(){
  const q=(search.value||"").trim().toLowerCase();
  let visible=0;
  entries.forEach(entry=>{
   const typeMatch=active==="all"||entry.dataset.types?.split(" ").includes(active)||[...entry.querySelectorAll(".change-group")].some(g=>g.dataset.type===active);
   const searchMatch=!q||(entry.dataset.search+" "+entry.innerText).toLowerCase().includes(q);
   const show=typeMatch&&searchMatch;
   entry.hidden=!show;
   if(show) visible++;
   if(show&&active!=="all") entry.querySelectorAll(".change-group").forEach(group=>group.hidden=group.dataset.type!==active);
   else entry.querySelectorAll(".change-group").forEach(group=>group.hidden=false);
  });
  empty.hidden=visible!==0;
 }
 filters.forEach(button=>button.addEventListener("click",()=>{
  active=button.dataset.filter;
  filters.forEach(item=>item.classList.toggle("active",item===button));
  apply();
 }));
 search.addEventListener("input",apply);
 document.getElementById("clear-filters").addEventListener("click",()=>{
  search.value="";active="all";filters.forEach(item=>item.classList.toggle("active",item.dataset.filter==="all"));apply();
 });
})();