// Edit this array to add your own books. Use files you own or have permission to distribute.
const books = [
  {id:"immunity-booster",title:"PW NEET Biology Immunity Booster Class 12 By Dr. Akanksha Agarwal (Gurumaa) ",category:"Biology",description:"For 2026 Exam | Handwritten Notes | NCERT Based Concepts, PYQs, Tips, Tricks, Flowcharts, Mind Maps & Quick Revision.",access:"Free",price:"Free",author:"Dr. Akanksha Agarwal (Gurumaa)",pages:"PDF resource",cover:"",tone:"green",downloadUrl:"assets/bookspdf/immunity.pdf",previewPages:["assets/previews/immunity/page1.png","assets/previews/immunity/page2.png","assets/previews/immunity/page3.png","assets/previews/immunity/page4.png"],image: "assets/thumbnails/immunity.png"},
  {id:"skc-physics",title:"PW SKC Physics Crush Class 11 By Saleem Sir",category:"Physics",description:"Handwritten Format Notes For JEE and NEET Exams | A Beautiful Journey From Basic to JEE Advanced via JEE/ NEET",access:"Free",price:"Free",author:"Saleem Sir",pages:"PDF resource",tone:"orange",downloadUrl:"assets/bookspdf/skc.pdf",previewPages:["assets/previews/skc/page1.png","assets/previews/skc/page2.png","assets/previews/skc/page3.png","assets/previews/skc/page4.png","assets/previews/skc/page5.png"],image: "assets/thumbnails/skc.png"},
  {id:"Med-easy",title:"Zoology Med Easy",category:"Zoology",description:"For NEET and Board Exams 2025-26 | Flowcharts, Schematic Diagrams l Samapti Sinha Mahapatra Handwritten Notes!",access:"Free",price:"Free",author:"Samapti Sinha Mahapatra",pages:"PDF resource",tone:"blue",downloadUrl:"assets/bookspdf/medeasy.pdf",previewPages:["assets/previews/medeasy/page1.png","assets/previews/medeasy/page2.png","assets/previews/medeasy/page3.png","assets/previews/medeasy/page4.png"],image: "assets/thumbnails/medeasy.png"},
  {id:"Immunity-booster",title:"NEET Biology Immunity Booster Class 11 For 2026 Exam",category:"Biology",description:"Handwritten Notes | NCERT Based Concepts, PYQs, Tips, Tricks, Flowcharts, Mind Maps & Quick Revision.",access:"Free",price:"Free",author:"Dr. Akanksha Agarwal (Gurumaa)",pages:"PDF resource",tone:"purple",downloadUrl:"assets/bookspdf/immunity11.pdf",previewPages:["assets/previews/immunity11/page1.png","assets/previews/immunity11/page2.png","assets/previews/immunity11/page3.png","assets/previews/immunity11/page4.png"],image: "assets/thumbnails/immunity11.webp"},
  {id:"Med-easybotany",title:"Botany Med Easy Dr. Vipin Sharma Handwritten Notes",category:"Botany",description:"Handwritten Notes | Flow Charts, Mindmaps, Mnemonics for NEET & Board Exams as per latest NMC NEET Syllabus.",access:"Free",price:"Free",author:"Dr. Vipin Sharma",pages:"PDF resource",tone:"rose",downloadUrl:"assets/bookspdf/medeasybotany.pdf",purchaseUrl:"",previewPages:["assets/previews/medeasybotany/page1.png","assets/previews/medeasybotany/page2.png","assets/previews/medeasybotany/page3.png","assets/previews/medeasybotany/page4.png"],image: "assets/thumbnails/medeasybotany.png"},
  {id:"Punch",title:"PW Objective NCERT Punch Biology",category:"Biology",description:"for Competitive Exams (NEET and CUET) | Includes A&R and Statement Type Questions Edition 2023-2024.",access:"Free",price:"Free",author:"Dr. Vipin Sharma",pages:"PDF resource",tone:"gold",downloadUrl:"assets/bookspdf/punch.pdf",previewPages:["assets/previews/punch/page1.png","assets/previews/punch/page2.png","assets/previews/punch/page3.png","assets/previews/punch/page4.png"],image: "assets/thumbnails/punch.png"},
];

const $ = (selector, root=document) => root.querySelector(selector);
// function coverMarkup(book, extra="") {
//   return `<div class="cover ${book.tone || ""} ${extra}"><small>AETHERFALL · ${book.category.toUpperCase()}</small><strong>${book.title.replace(" — ","<br>").replace(" & "," &<br>")}</strong><em>${book.author.toUpperCase()}</em></div>`;
// }
//replacement
function coverMarkup(book, extra = "") {

  // if (book.image) {



  //   return `
  //     <img
  //       src="${book.image}"
  //       class="real-book-cover ${extra}"
  //       alt="${book.title}"
  //     >
  //   `;
  // }

if (book.image) {
  return `
    <img
      src="${book.image}"
      class="real-book-cover ${extra}"
      alt="${book.title}"
    >
  `;
}


  return `
    <div class="cover ${book.tone || ""} ${extra}">
      <small>AETHERFALL · ${book.category.toUpperCase()}</small>
      <strong>${book.title.replace(" — ","<br>").replace(" & "," &<br>")}</strong>
      <em>${book.author.toUpperCase()}</em>
    </div>
  `;
}
function cardMarkup(book, index) {
  return `<article class="book-card" style="animation-delay:${index*70}ms">
    <a href="book.html?id=${encodeURIComponent(book.id)}" aria-label="View ${book.title}">
      <div class="cover-wrap">${coverMarkup(book)}<span class="access-tag">${book.access === "Free" ? "FREE" : "PAID"}</span></div>
      <div class="card-content"><span class="category">${book.category}</span><h3>${book.title}</h3><p>${book.description}</p>
        <div class="card-bottom"><span class="price">${book.price}</span><span class="view-link">View details <span>→</span></span></div>
      </div>
    </a></article>`;
}
function renderLibrary() {
  const grid=$("#bookGrid");
  if(!grid) return;
  let active="All";
  const search=$("#searchInput");
  function update(){
    const term=search.value.trim().toLowerCase();
    const filtered=books.filter(b=>(active==="All"||b.category===active) && `${b.title} ${b.category} ${b.description}`.toLowerCase().includes(term));
    grid.innerHTML=filtered.map(cardMarkup).join("");
    $("#emptyState").hidden=filtered.length>0;
  }
  $("#filterRow").addEventListener("click",e=>{
    const btn=e.target.closest("[data-filter]");
    if(!btn)return;
    active=btn.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("selected",x===btn));
    update();
  });
  search.addEventListener("input",update);
  update();
}
function renderDetail(){
  const root=$("#detailRoot");
  if(!root)return;
  const id=new URLSearchParams(location.search).get("id");
  const book=books.find(b=>b.id===id);
  if(!book){
    root.innerHTML='<div class="loading-state"><h2>Book not found</h2><p>This resource may have been moved or removed.</p><a class="button button-primary" href="index.html">Return to library</a></div>';
    return;
  }
  const action=book.access==="Free"
    ? (book.downloadUrl ? `<a class="button button-primary" href="${book.downloadUrl}" download>↓ Download free PDF</a>` : `<button class="button button-primary" disabled>Download not added yet</button>`)
    : (book.purchaseUrl ? `<a class="button button-primary" href="${book.purchaseUrl}" target="_blank" rel="noopener">Purchase resource ↗</a>` : `<button class="button button-primary" id="purchaseButton">Paid download</button>`);
  root.innerHTML=`
    <section class="detail-top">
      <div class="detail-cover-area">${coverMarkup(book)}</div>
      <div class="detail-info"><span class="eyebrow">${book.category.toUpperCase()} · AETHERFALL LIBRARY</span>
        <h1>${book.title}</h1><p class="lead">${book.description}</p>
        <div class="detail-meta"><span>By <strong>${book.author}</strong></span><span>Access: <strong>${book.access}</strong></span><span>Format: <strong>${book.pages}</strong></span></div>
        <div class="detail-actions">${action}<a class="button button-secondary" href="#preview">Preview pages ↓</a></div>
        <p class="fine-print">${book.access==="Free"?"Free access. Please respect the author's distribution terms.":"Preview the sample pages before purchasing. Secure paid delivery must be configured by the site owner."}</p>
      </div>
    </section>
    <section class="preview-section" id="preview">
      <div class="preview-heading"><div><span class="eyebrow">TAKE A LOOK INSIDE</span><h2>Book preview</h2><p>Swipe or use the arrows to browse sample pages.</p></div>
        <div class="slider-controls"><button id="prevPage" aria-label="Previous preview page">←</button><button id="nextPage" aria-label="Next preview page">→</button></div>
      </div>
    <div class="preview-track" id="previewTrack">
  ${book.previewPages.map((page, i) => `
    <article class="preview-page">
      <span class="page-number">
        SAMPLE PAGE ${String(i + 1).padStart(2, "0")}
      </span>

      ${
        /\.(jpg|jpeg|png|webp)$/i.test(page)
          ? `<img class="preview-image" src="${page}" alt="${book.title} sample page ${i + 1}">`
          : `
            <h3>${page}</h3>
            <p>This is a sample preview layout. Replace this sample with an actual page excerpt.</p>
            <div class="fake-lines"></div>
            <div class="fake-lines"></div>
            <div class="fake-lines short"></div>
            <div class="fake-lines"></div>
            <div class="fake-lines short"></div>
          `
      }
    </article>
  `).join("")}
</div>
    </section>`;
  const track=$("#previewTrack");
  $("#prevPage").addEventListener("click",()=>track.scrollBy({left:-238,behavior:"smooth"}));
  $("#nextPage").addEventListener("click",()=>track.scrollBy({left:238,behavior:"smooth"}));
  const purchase=$("#purchaseButton");
  if(purchase) purchase.addEventListener("click",()=>alert("Add your trusted payment provider checkout URL to this book's purchaseUrl in script.js. Do not put paid PDF links directly in public JavaScript."));
}
function setupMenu(){
  const toggle=$("#menuToggle"),links=$("#navLinks");
  if(toggle&&links) toggle.addEventListener("click",()=>{
    const open=links.classList.toggle("open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  $("#year") && ($("#year").textContent=new Date().getFullYear());
  setupMenu();renderLibrary();renderDetail();
});
