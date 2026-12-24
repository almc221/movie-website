// FRAME frontend interactions.
// Created: sample movie catalogue, live search, genre filtering, sorting,
// movie-detail dialog, persistent watchlist (localStorage), and toast feedback.
// This is a frontend prototype: replace the sample data with an API/backend later.
const movies = [
  {id:1,title:"Dune: Part Two",year:2024,genre:"Sci-Fi",runtime:"166 min",rating:"8.5",director:"Denis Villeneuve",description:"Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. A vast, hypnotic journey through destiny, power and belief.",poster:"https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",popularity:98},
  {id:2,title:"The Grand Budapest Hotel",year:2014,genre:"Comedy",runtime:"99 min",rating:"8.1",director:"Wes Anderson",description:"A legendary concierge and his young protégé become tangled in the theft of a priceless painting and a family dispute. A wonderfully precise caper with a huge heart.",poster:"https://image.tmdb.org/t/p/w780/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",popularity:94},
  {id:3,title:"Arrival",year:2016,genre:"Sci-Fi",runtime:"116 min",rating:"7.9",director:"Denis Villeneuve",description:"When mysterious spacecraft touch down around the world, a linguist is recruited to communicate with their occupants. A thoughtful story about language, time and the choices that shape us.",poster:"https://image.tmdb.org/t/p/w780/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",popularity:91},
  {id:4,title:"Whiplash",year:2014,genre:"Drama",runtime:"107 min",rating:"8.5",director:"Damien Chazelle",description:"A young drummer enrols at a cut-throat music conservatory, where an instructor's relentless standards push him toward obsession. Intense, rhythmic and impossible to look away from.",poster:"https://image.tmdb.org/t/p/w780/7fn624j5lj3xTme2SgiLCeuedmO.jpg",popularity:96},
  {id:5,title:"Prisoners",year:2013,genre:"Thriller",runtime:"153 min",rating:"8.2",director:"Denis Villeneuve",description:"After two young girls disappear, a desperate father takes matters into his own hands while a detective follows the increasingly disturbing trail. A gripping moral maze.",poster:"https://image.tmdb.org/t/p/w780/uhviyknTT5cEQXbn6vWIqfM4vGm.jpg",popularity:89},
  {id:6,title:"The Secret Life of Walter Mitty",year:2013,genre:"Adventure",runtime:"114 min",rating:"7.3",director:"Ben Stiller",description:"A daydreaming photo editor embarks on a real-world adventure that takes him far beyond his comfort zone. A warm reminder that life happens outside the frame.",poster:"https://image.tmdb.org/t/p/w780/tY6ypjKOOtujhxiSwTmvA4OZ5IE.jpg",popularity:87}
];
const grid = document.querySelector("#movieGrid");
const searchInput = document.querySelector("#searchInput");
const genreFilters = document.querySelector("#genreFilters");
const sortSelect = document.querySelector("#sortSelect");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const dialog = document.querySelector("#movieDialog");
const dialogContent = document.querySelector("#dialogContent");
const toast = document.querySelector("#toast");
let activeGenre = "All";
let watchlist = JSON.parse(localStorage.getItem("frame-watchlist") || "[]");

function saveWatchlist(){localStorage.setItem("frame-watchlist",JSON.stringify(watchlist));updateWatchlistCount();}
function updateWatchlistCount(){document.querySelector("#watchlistCount").textContent=watchlist.length;}
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2100);}
function toggleWatchlist(id){
  const exists=watchlist.includes(id);
  watchlist=exists?watchlist.filter(item=>item!==id):[...watchlist,id];
  saveWatchlist();
  renderMovies();
  if(dialog.open) openMovie(id);
  notify(exists?"Removed from your watchlist":"Saved to your watchlist");
}
function movieCard(movie,index){
  const saved=watchlist.includes(movie.id);
  return `<article class="movie-card" data-id="${movie.id}" tabindex="0" aria-label="View ${movie.title} details">
    <div class="poster-wrap"><img src="${movie.poster}" alt="${movie.title} poster" loading="lazy" onerror="this.style.opacity='.15';this.alt='Poster unavailable'"><div class="poster-shade"></div>
      <span class="rating"><b>★</b> ${movie.rating}</span>
      <button class="save-button ${saved?"saved":""}" data-save="${movie.id}" aria-label="${saved?"Remove from":"Add to"} watchlist" title="Save film">${saved?"✓":"＋"}</button>
      <span class="poster-number">0${index+1} / FRAME PICK</span>
    </div>
    <div class="movie-info"><div class="movie-title-row"><h3 class="movie-title">${movie.title}</h3><span class="movie-year">${movie.year}</span></div><div class="movie-meta"><span>${movie.genre}</span><span>${movie.runtime}</span></div></div>
  </article>`;
}
function getVisibleMovies(){
  const query=searchInput.value.trim().toLowerCase();
  let list=movies.filter(movie=>(activeGenre==="All"||movie.genre===activeGenre)&&[movie.title,movie.director,movie.genre,movie.description].join(" ").toLowerCase().includes(query));
  const sort=sortSelect.value;
  if(sort==="rating")list.sort((a,b)=>Number(b.rating)-Number(a.rating));
  if(sort==="year")list.sort((a,b)=>b.year-a.year);
  if(sort==="popular")list.sort((a,b)=>b.popularity-a.popularity);
  return list;
}
function renderMovies(){
  const list=getVisibleMovies();
  grid.innerHTML=list.map(movieCard).join("");
  resultCount.textContent=`${String(list.length).padStart(2,"0")} FILMS`;
  emptyState.hidden=list.length!==0;
  grid.hidden=list.length===0;
}
function openMovie(id){
  const movie=movies.find(item=>item.id===id);if(!movie)return;
  const saved=watchlist.includes(id);
  dialogContent.innerHTML=`<div class="dialog-layout"><img class="dialog-poster" src="${movie.poster}" alt="${movie.title} poster"><div class="dialog-copy"><p class="eyebrow">FRAME SELECTION · ★ ${movie.rating}</p><h2>${movie.title}</h2><p>${movie.year} &nbsp;·&nbsp; ${movie.runtime} &nbsp;·&nbsp; Directed by ${movie.director}</p><p>${movie.description}</p><div class="dialog-tags"><span>${movie.genre}</span><span>Editor's pick</span><span>Worth the time</span></div><button class="dialog-save" data-save="${movie.id}">${saved?"✓ IN YOUR WATCHLIST":"＋ ADD TO WATCHLIST"}</button></div></div>`;
  if(!dialog.open)dialog.showModal();
}
grid.addEventListener("click",event=>{
  const saveButton=event.target.closest("[data-save]");
  if(saveButton){event.stopPropagation();toggleWatchlist(Number(saveButton.dataset.save));return;}
  const card=event.target.closest(".movie-card");if(card)openMovie(Number(card.dataset.id));
});
grid.addEventListener("keydown",event=>{if((event.key==="Enter"||event.key===" ")&&event.target.matches(".movie-card")){event.preventDefault();openMovie(Number(event.target.dataset.id));}});
dialogContent.addEventListener("click",event=>{const button=event.target.closest("[data-save]");if(button)toggleWatchlist(Number(button.dataset.save));});
genreFilters.addEventListener("click",event=>{
  const chip=event.target.closest("[data-genre]");if(!chip)return;
  activeGenre=chip.dataset.genre;
  genreFilters.querySelectorAll(".genre-chip").forEach(item=>item.classList.toggle("selected",item===chip));
  renderMovies();
});
searchInput.addEventListener("input",renderMovies);
sortSelect.addEventListener("change",renderMovies);
document.querySelector("#dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
document.querySelector("#showWatchlist").addEventListener("click",()=>{
  if(!watchlist.length){notify("Your watchlist is waiting for its first film.");return;}
  activeGenre="All";searchInput.value="";
  genreFilters.querySelectorAll(".genre-chip").forEach(item=>item.classList.toggle("selected",item.dataset.genre==="All"));
  grid.innerHTML=movies.filter(movie=>watchlist.includes(movie.id)).map(movieCard).join("");
  resultCount.textContent=`${watchlist.length} SAVED FILMS`;
  emptyState.hidden=true;grid.hidden=false;
  document.querySelector("#trending").scrollIntoView({behavior:"smooth"});
});
document.querySelector("#profileButton").addEventListener("click",()=>notify("Profile features are coming soon."));
document.addEventListener("keydown",event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();searchInput.focus();}
});
updateWatchlistCount();
renderMovies();
