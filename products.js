// Individual product pictures: images/products/p001.png ... p180.png (same order as the list below).
// "!" = prescription (Rx) needed.  "-" = item not shown on the website.
const ROWS = [
  ["Pain, Fever & Allergy", "Panadol|Calpol|Advil|Tylenol|Aspirin|Brufen|Disprin|Cetirizine|Loratadine|Allegra|Zyrtec|Benadryl|Claritin|Mucinex|Decolgen"],
  ["Skin & Creams", "Vicks VapoRub|Daktarin Cream|Canesten Cream|Fucidin Cream!|Betnovate Cream!|Hydrocortisone Cream|Neosporin Ointment|Bepanthen Ointment|Sudocrem|Vaseline|Dove Cream|Nivea Cream|Ponds Cream|Fair & Lovely|Olay Cream"],
  ["Throat & Stomach", "Pain Relief Herbal|Strepsils|Vicks Cough Drops|Halls|Ricola Herbs|Fisherman's Friend|Imodium|Pepto-Bismol|Tums|Gaviscon Liquid|Mylanta|Rennie|ENO|ORS|Dioralyte"],
  ["Digestive & Pain Tablets", "Zantac!|Ranitidine!|Omeprazole!|Esomeprazole!|Esomeprazole Pack!|Domperidone!|Metoclopramide!|Buscopan|Spasfon|Drotaverine!|Drotaverine Tablets!|Diclofenac!|Ibuprofen|Naproxen|Aceclofenac!"],
  ["Heart, Sugar & Antibiotics", "Aspirin Tablets|Clopidogrel!|Atorvastatin!|Rosuvastatin!|Simvastatin!|Losartan!|Amlodipine!|Amlodipine Tablets!|Metformin!|Gliclazide!|Gliclazide Tablets!|Paracetamol Drops|Azithromycin!|Cefixime!|Ciprofloxacin!"],
  ["Antibiotics & Vitamins", "Levofloxacin!|Ofloxacin!|Moxifloxacin!|Ceftriaxone!|Amikacin!|Gentamicin!|Vitamin C|Vitamin D3|Multivitamin|Calcium|Iron|Zinc|Folic Acid|B Complex|Omega 3"],
  ["Injections & Syrups", "B12 Injection!|Dexamethasone Injection!|Diclofenac Injection!|-|-|Insulin!|Heparin!|Adrenaline!|Atropine!|Vitamin B1 Injection!|Vitamin B6 Injection!|Vitamin B12 Injection!|Cough Syrup|Paracetamol Syrup|Ibuprofen Syrup"],
  ["Syrups", "Ambroxol Syrup|Guaifenesin Syrup|Cetirizine Syrup|Loratadine Syrup|Bromhexine Syrup|Salbutamol Syrup!|Terbutaline Syrup!|Domperidone Syrup!|Metoclopramide Syrup!|Ondansetron Syrup!|Pediatric Syrup|Calpol Syrup|Chlorpheniramine Syrup|Rupatapp Syrup|Ascoril Syrup"],
  ["Sprays, Inhalers & Allergy", "Azelastine Nasal Spray|Oxymetazoline Nasal Spray|Saline Nasal Spray|Fluticasone Nasal Spray!|Budesonide Inhaler!|Salbutamol Inhaler!|Ipratropium Inhaler!|Tiotropium Inhaler!|Montelukast!|Theophylline!|Cetirizine Tablets|Levocetirizine|Fexofenadine|Antihistamine Tablets|Vitamin E Capsules"],
  ["Lozenges & Tablets", "Fish Oil Capsules|Strepsils Lozenges|Vicks Lozenges|Herbal Lozenges|Mouth Fresh Lozenges|Dulcolax Tablets|Laxative Tablets|Gaviscon Tablets|Antacid Tablets|Panadol Extra|Ibuprofen Tablets|Naproxen Tablets|Paracetamol Tablets|Aspirin Pack|Vitamin E"],
  ["Supplements", "Fish Oil|Calcium D3|Zinc Capsules|Omega 3 Capsules|Coenzyme Q10|Hair Skin Nails|Biotin|Magnesium|Probiotic|Lycopene|Selenium|Vitamin K2|Ashwagandha|Ginkgo Biloba|Ginseng"],
  ["Ointments & Gels", "Mupirocin Ointment!|Clotrimazole Cream|Ketoconazole Cream|Terbinafine Cream|Hydrocortisone Ointment|Bacitracin Ointment|Neomycin Ointment|Tetracycline Ointment!|Lidocaine Cream|Diclofenac Gel|Volini Gel|Fast Relief Gel|Icy Hot Gel|Moov Cream|Deep Heat Cream"]
];

const WA = "923222750127";
const wa = t => "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);

const PRODUCTS = [];
let n = 0;
ROWS.forEach(([cat, list]) => list.split("|").forEach(raw => {
  n++;
  if (raw === "-") return;
  const rx = raw.endsWith("!");
  PRODUCTS.push({ name: rx ? raw.slice(0, -1) : raw, cat, rx, img: "images/products/p" + String(n).padStart(3, "0") + ".png" });
}));

const grid = document.getElementById("catalogGrid");
const search = document.getElementById("productSearch");
const catSel = document.getElementById("productCat");
const empty = document.getElementById("noResults");

catSel.innerHTML = '<option value="">All categories</option>' +
  [...new Set(PRODUCTS.map(p => p.cat))].map(c => "<option>" + c + "</option>").join("");

function render() {
  const q = search.value.trim().toLowerCase(), c = catSel.value;
  const list = PRODUCTS.filter(p => (!c || p.cat === c) && (!q || p.name.toLowerCase().includes(q)));
  grid.innerHTML = "";
  empty.hidden = list.length > 0;
  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "pc";
    if (p.rx) { const b = document.createElement("span"); b.className = "rx-badge"; b.textContent = "Rx"; card.appendChild(b); }
    const im = document.createElement("img");
    im.src = p.img; im.alt = p.name; im.loading = "lazy";
    const h = document.createElement("h3"); h.textContent = p.name;
    const a = document.createElement("a");
    a.className = "order-link"; a.target = "_blank"; a.rel = "noopener";
    a.textContent = p.rx ? "Send prescription →" : "Enquire on WhatsApp →";
    a.href = wa(p.rx ? "Hello, I need " + p.name + ". I will send the prescription photo." : "Hello, please share availability and price of " + p.name + ".");
    card.append(im, h, a);
    grid.appendChild(card);
  });
}
search.addEventListener("input", render);
catSel.addEventListener("change", render);
render();
