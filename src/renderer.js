const $=s=>document.querySelector(s);
const state={games:[],search:""};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(s){const n=$("#toast");n.textContent=s;n.classList.add("show");setTimeout(()=>n.classList.remove("show"),2500)}
function render(){
 const games=state.games.filter(g=>g.name.toLowerCase().includes(state.search.toLowerCase()));
 $("#count").textContent=state.games.length;
 $("#content").innerHTML=games.length?'<div class="grid">'+games.map(g=>'<article class="card"><div class="art"><div class="orbit"></div><strong>'+esc(g.name.split(/[\s_-]+/).slice(0,2).map(x=>x[0]).join("").toUpperCase())+'</strong><small>YOUR LIBRARY</small></div><div class="details"><div class="title"><b title="'+esc(g.name)+'">'+esc(g.name)+'</b><button class="remove" data-id="'+esc(g.id)+'" title="Remove">×</button></div><p>'+(g.lastPlayed?"Last played "+new Date(g.lastPlayed).toLocaleDateString():"Ready for your first launch")+'</p><button class="launch" data-id="'+esc(g.id)+'">▶ &nbsp; Launch game</button></div></article>').join("")+'</div>':state.search?'<div class="empty"><h2>No games found</h2><p>Try another search.</p></div>':'<div class="empty"><div class="orb">W</div><small>THE NEXT LEVEL STARTS HERE</small><h2>Your library is waiting.</h2><p>Add your first game or application and keep everything you play in one place.</p><button class="add" id="first-add">＋ Add your first game</button></div>';
 document.querySelectorAll(".launch").forEach(b=>b.onclick=()=>launch(b.dataset.id));
 document.querySelectorAll(".remove").forEach(b=>b.onclick=()=>remove(b.dataset.id));
 $("#first-add")?.addEventListener("click",add);
}
async function add(){try{const r=await window.whiplash.addGame();if(r.game){state.games=(await window.whiplash.getState()).games;render();toast(r.duplicate?"Already in your library.":"Game added.");}else if(r.error)toast(r.error);}catch{toast("Could not add that file.");}}
async function launch(id){const b=document.querySelector('.launch[data-id="'+CSS.escape(id)+'"]');if(b){b.disabled=true;b.textContent="Launching…";}const r=await window.whiplash.launchGame(id);if(r.ok){state.games=(await window.whiplash.getState()).games;render();toast("Launch request sent.");}else{toast(r.error||"Launch failed.");if(b){b.disabled=false;b.textContent="▶  Launch game";}}}
async function remove(id){const g=state.games.find(x=>x.id===id);if(!g||!confirm('Remove "'+g.name+'" from your library? The original files will not be deleted.'))return;await window.whiplash.removeGame(id);state.games=state.games.filter(x=>x.id!==id);render();toast("Removed from library.");}
$("#add").onclick=add;$("#search").oninput=e=>{state.search=e.target.value;render();$("#search").focus();};
(async()=>{try{state.games=(await window.whiplash.getState()).games||[];}catch{toast("Could not load library.");}render();})();
