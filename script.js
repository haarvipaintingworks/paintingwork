const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "en";

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "gu" : "en";
  document.documentElement.lang = currentLanguage === "gu" ? "gu" : "en";
  document.body.classList.toggle("gujarati", currentLanguage === "gu");
  document.querySelectorAll("[data-en][data-gu]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageToggle.textContent = currentLanguage === "en" ? "ગુજરાતી" : "English";
});

document.getElementById("year").textContent = new Date().getFullYear();

/* ===== Blog ===== */
const U = "https://images.unsplash.com/";
const blogPosts = [
  {
    img: U + "photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    tag: { en: "COLOUR GUIDE", gu: "કલર ગાઇડ" },
    title: { en: "How to Choose the Right Colour for Your Home", gu: "તમારા ઘર માટે યોગ્ય રંગ કેવી રીતે પસંદ કરવો" },
    excerpt: { en: "A few simple checks that make colour choices easier and help you avoid regret.", gu: "રંગની પસંદગી સરળ બનાવવા અને પછી પસ્તાવો ટાળવા માટેની થોડી સરળ બાબતો." },
    body: {
      en: [
        "<p>Choosing a colour can feel difficult because a shade on a card often looks different on your wall. These simple steps help.</p>",
        "<h4>1. See it in your own light</h4><p>Paint a small patch and look at it in the morning, afternoon and evening. Natural and artificial light can change how a colour looks.</p>",
        "<h4>2. Think about the size of the room</h4><p>Lighter shades usually make a small room feel more open, while deeper shades add warmth to larger spaces.</p>",
        "<h4>3. Use a feature wall</h4><p>If you like a bold colour, try it on one wall and keep the others softer for a balanced look.</p>",
        "<h4>4. Match with your furniture and floor</h4><p>Consider your curtains, furniture and flooring so the whole room feels connected.</p>",
        "<p>Not sure which shade suits your home? Send us a few photos and we will guide you.</p>"
      ],
      gu: [
        "<p>રંગ પસંદ કરવો મુશ્કેલ લાગી શકે છે, કારણ કે શેડ કાર્ડ પરનો રંગ દીવાલ પર ઘણી વાર જુદો દેખાય છે. આ સરળ પગલાં મદદરૂપ થશે.</p>",
        "<h4>1. તમારા ઘરના અજવાળામાં જુઓ</h4><p>દીવાલ પર નાનો પેચ લગાવો અને સવારે, બપોરે અને સાંજે જુઓ. કુદરતી અને લાઇટના અજવાળામાં રંગ જુદો દેખાઈ શકે છે.</p>",
        "<h4>2. રૂમના કદનો વિચાર કરો</h4><p>હળવા રંગો નાના રૂમને વધુ ખુલ્લો બતાવે છે, જ્યારે ઘેરા રંગો મોટી જગ્યામાં હૂંફ ઉમેરે છે.</p>",
        "<h4>3. ફીચર વોલ બનાવો</h4><p>જો તમને ઘેરો રંગ ગમતો હોય તો એક દીવાલ પર અજમાવો અને બાકીની દીવાલો હળવી રાખો.</p>",
        "<h4>4. ફર્નિચર અને ફ્લોર સાથે મેળ બેસાડો</h4><p>પડદા, ફર્નિચર અને ફ્લોરિંગનો વિચાર કરો, જેથી આખો રૂમ એકસરખો લાગે.</p>",
        "<p>કયો રંગ તમારા ઘરને સારો લાગશે એ નક્કી ન થાય તો અમને થોડા ફોટા મોકલો, અમે માર્ગદર્શન આપીશું.</p>"
      ]
    }
  },
  {
    img: U + "photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
    tag: { en: "PREPARATION", gu: "તૈયારી" },
    title: { en: "Why Wall Preparation Matters Before Painting", gu: "પેઇન્ટિંગ પહેલાં દીવાલની તૈયારી કેમ જરૂરી છે" },
    excerpt: { en: "A smooth, long-lasting finish begins long before the first coat of paint.", gu: "સુંદર અને લાંબો ચાલે એવું ફિનિશ પહેલા કોટ પહેલાં જ શરૂ થાય છે." },
    body: {
      en: [
        "<p>The final look of a wall depends a lot on the surface underneath. Skipping preparation can lead to uneven colour, rough patches or peeling.</p>",
        "<h4>Clean the surface</h4><p>Dust, grease and loose paint should be removed so the new paint can hold properly.</p>",
        "<h4>Repair cracks and holes</h4><p>Fill cracks and small damage with putty and let it dry fully before moving ahead.</p>",
        "<h4>Sand until smooth</h4><p>Sanding levels the putty and gives a smooth base for a neat finish.</p>",
        "<h4>Apply primer</h4><p>Primer helps the paint stick better and gives a more even colour.</p>",
        "<p>Good preparation takes a little more time, but the result looks better and is easier to maintain.</p>"
      ],
      gu: [
        "<p>દીવાલનો અંતિમ દેખાવ નીચેની સપાટી પર ઘણો આધાર રાખે છે. તૈયારી છોડી દેવાથી રંગ અસમાન દેખાઈ શકે છે, ખરબચડા ભાગ રહી શકે છે અથવા પોપડા ઊખડી શકે છે.</p>",
        "<h4>સપાટી સાફ કરો</h4><p>ધૂળ, ચીકાશ અને ઢીલો રંગ દૂર કરવો જોઈએ, જેથી નવો રંગ બરાબર ચોંટે.</p>",
        "<h4>તિરાડો અને ખાડા ભરો</h4><p>તિરાડો અને નાના નુકસાનને પુટ્ટીથી ભરો અને આગળ વધતા પહેલાં સંપૂર્ણ સુકાવા દો.</p>",
        "<h4>લીસું થાય ત્યાં સુધી ઘસો</h4><p>ઘસવાથી પુટ્ટી સપાટ થાય છે અને સુઘડ ફિનિશ માટે લીસો આધાર મળે છે.</p>",
        "<h4>પ્રાઇમર લગાવો</h4><p>પ્રાઇમરથી રંગ સારી રીતે ચોંટે છે અને રંગ વધુ એકસરખો દેખાય છે.</p>",
        "<p>સારી તૈયારીમાં થોડો વધુ સમય લાગે છે, પરંતુ પરિણામ વધુ સુંદર હોય છે અને સંભાળ રાખવી સરળ બને છે.</p>"
      ]
    }
  },
  {
    img: U + "photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    tag: { en: "CARE TIPS", gu: "સંભાળની ટિપ્સ" },
    title: { en: "Simple Tips to Keep Your Walls Looking Fresh", gu: "દીવાલોને લાંબા સમય સુધી તાજી રાખવાની સરળ ટિપ્સ" },
    excerpt: { en: "Small habits that help your painted walls stay clean and bright for longer.", gu: "નાની ટેવો જે તમારી દીવાલોને લાંબા સમય સુધી સ્વચ્છ અને ચમકદાર રાખે છે." },
    body: {
      en: [
        "<p>A little regular care can help your freshly painted walls look good for longer.</p>",
        "<h4>Clean gently</h4><p>Wipe marks with a soft, slightly damp cloth. Avoid harsh scrubbing, especially in the first few weeks after painting.</p>",
        "<h4>Fix dampness first</h4><p>If a wall has seepage or leakage, get the cause repaired before repainting. Otherwise the paint may peel again.</p>",
        "<h4>Let fresh air in</h4><p>Good ventilation helps reduce moisture inside the house.</p>",
        "<h4>Touch up early</h4><p>Small marks and scratches are easier to fix early. Keep a little leftover paint with the shade name for touch-ups.</p>",
        "<p>Planning a repaint? Contact us for a free discussion and estimate.</p>"
      ],
      gu: [
        "<p>થોડી નિયમિત સંભાળથી નવી રંગાયેલી દીવાલો લાંબા સમય સુધી સારી દેખાય છે.</p>",
        "<h4>હળવેથી સાફ કરો</h4><p>ડાઘ નરમ અને થોડા ભીના કપડાથી લૂછો. ખાસ કરીને રંગકામ પછીના પહેલા થોડા અઠવાડિયા જોરથી ઘસવાનું ટાળો.</p>",
        "<h4>પહેલાં ભેજ સુધારો</h4><p>જો દીવાલમાં સીલન કે લીકેજ હોય તો રંગ કરતાં પહેલાં તેનું કારણ ઠીક કરાવો, નહીંતર રંગ ફરી ઊખડી શકે છે.</p>",
        "<h4>તાજી હવા આવવા દો</h4><p>સારી હવાની અવરજવરથી ઘરની અંદરનો ભેજ ઓછો રહે છે.</p>",
        "<h4>નાના ડાઘ વહેલા સુધારો</h4><p>નાના ડાઘ અને સ્ક્રેચ શરૂઆતમાં સુધારવા સરળ છે. ટચ-અપ માટે બચેલો રંગ શેડના નામ સાથે સાચવી રાખો.</p>",
        "<p>ફરીથી રંગકામ કરાવવાનું વિચારો છો? ચર્ચા અને અંદાજ માટે અમારો સંપર્ક કરો.</p>"
      ]
    }
  }
];

const blogGrid = document.getElementById("blogGrid");
const blogModal = document.getElementById("blogModal");

function esc(s){ return s.replace(/"/g, "&quot;"); }

blogGrid.innerHTML = blogPosts.map((p, i) => `
  <button class="blog-card" type="button" data-post="${i}">
    <div class="blog-img" style="background-image:url('${p.img}')"></div>
    <div class="blog-info">
      <span class="blog-tag" data-en="${esc(p.tag.en)}" data-gu="${esc(p.tag.gu)}">${p.tag.en}</span>
      <h3 data-en="${esc(p.title.en)}" data-gu="${esc(p.title.gu)}">${p.title.en}</h3>
      <p data-en="${esc(p.excerpt.en)}" data-gu="${esc(p.excerpt.gu)}">${p.excerpt.en}</p>
      <span class="blog-more" data-en="Read more →" data-gu="વધુ વાંચો →">Read more →</span>
    </div>
  </button>`).join("");

function openPost(i){
  const p = blogPosts[i], l = currentLanguage;
  document.getElementById("blogModalImg").style.backgroundImage = `url('${p.img}')`;
  document.getElementById("blogModalTag").textContent = p.tag[l];
  document.getElementById("blogModalTitle").textContent = p.title[l];
  document.getElementById("blogModalText").innerHTML = p.body[l].join("");
  const cta = document.getElementById("blogModalCta");
  cta.textContent = l === "gu" ? "વોટ્સએપ પર પૂછો ↗" : "Ask on WhatsApp ↗";
  blogModal.classList.add("open");
  blogModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  blogModal.querySelector(".blog-modal-box").scrollTop = 0;
}

function closePost(){
  blogModal.classList.remove("open");
  blogModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

blogGrid.addEventListener("click", e => {
  const card = e.target.closest(".blog-card");
  if (card) openPost(Number(card.dataset.post));
});
document.getElementById("blogClose").addEventListener("click", closePost);
blogModal.addEventListener("click", e => { if (e.target === blogModal) closePost(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closePost(); });
