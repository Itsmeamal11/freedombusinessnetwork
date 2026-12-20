// =====================================================================
// SETTINGS
// Add your WhatsApp number with country code and no + or spaces,
// for example "919876543210". It is used by the Enquire and
// Register free buttons. Leave it empty to show a message instead.
// =====================================================================
const WHATSAPP = "";
const BRAND_NAME = "Freedom Business Network";

// ---- Categories: icon and colours for each card ----
const CATS = {
  "Relationships":        {icon:"💞", hue:["#B5179E","#F15BB5"]},
  "Money & Abundance":    {icon:"💰", hue:["#2D6A4F","#74C69D"]},
  "Healing & Meditation": {icon:"🧘", hue:["#0F8B8D","#4CC9B0"]},
  "Personal Growth":      {icon:"🌱", hue:["#3B36F0","#7C6BFF"]},
  "Training & Coaching":  {icon:"🎓", hue:["#12142A","#3B4268"]},
  "Workshops":            {icon:"🎤", hue:["#E4572E","#FF8A5B"]},
  "Free & Membership":    {icon:"🎁", hue:["#C9820F","#FFD23F"]}
};

// ---- Course data (fallback until Supabase loads) ----
let COURSES = [
  {id:1, title:"21 Meditation Series", cat:"Healing & Meditation", type:"Recorded course", detail:"21 sessions", price:799, old:2000, img:"media/21 meditation series.png", desc:"A guided 21-part meditation series to build a steady daily practice."},
  {id:2, title:"Relationship Mastery", cat:"Relationships", type:"Recorded course", price:20000, old:35000, includes:[3], incNote:"Complimentary free access", img:"media/Relationship mastery.png", desc:"A complete programme on building deeper, healthier relationships."},
  {id:3, title:"Relationship Mastery Practice Series", cat:"Relationships", type:"Recorded course", price:999, old:2999, img:"media/Relationship practice series.png", desc:"Practice sessions that go with Relationship Mastery."},
  {id:4, title:"Confidence Mastery", cat:"Personal Growth", type:"Recorded course", detail:"10 powerful modules", price:1999, old:4999, img:"media/Confidence mastery.png", desc:"Ten powerful modules to build lasting self-confidence."},
  {id:5, title:"Train the Trainer", cat:"Training & Coaching", type:"Recorded course", price:15000, old:35000, includes:[4,7,6], incNote:"Also included", img:"media/TTP.png", desc:"Learn to teach and train others with confidence."},
  {id:6, title:"Body Language", cat:"Personal Growth", type:"Recorded course", price:2499, old:6000, img:"media/Body Language Mastery.png", desc:"Read body language and use it to communicate with impact."},
  {id:7, title:"Kadha Kosha", cat:"Personal Growth", type:"Recorded course", detail:"25 stories", price:4999, old:9999, img:"media/Kadha Kosha.png", desc:"Twenty-five stories with lessons for life and learning."},
  {id:8, title:"7 Chakra Healing", cat:"Healing & Meditation", type:"Recorded course", price:4999, old:15000, includes:[9,10,11], incNote:"Also included", img:"media/7 CHAKRA HEALING.jpeg", desc:"A guided journey through the seven chakras for balance and healing."},
  {id:9, title:"Forgiveness for Money & Abundance", cat:"Money & Abundance", type:"Recorded course", price:999, old:2999, img:"media/Forgiveness for money and abaundance.png", desc:"Release money blocks through forgiveness practice."},
  {id:10, title:"Gratitude Practice of Money & Abundance", cat:"Money & Abundance", type:"Recorded course", price:999, old:2999, img:"media/Gratitude practice for money and abundance.png", desc:"A gratitude practice to open yourself to money and abundance."},
  {id:11, title:"Money Magnetism", cat:"Money & Abundance", type:"Recorded course", detail:"31 day practice", price:999, old:2999, img:"media/Money Magnetism.png", desc:"A 31-day practice to build your money magnetism."},
  {id:12, title:"51 Days Gratitude", cat:"Personal Growth", type:"Recorded course", detail:"51 days", price:1999, old:4999, grad:true, img:"media/51 days gratitude.png", desc:"A 51-day gratitude practice."},
  {id:13, title:"Forgiveness", cat:"Personal Growth", type:"Recorded course", price:1999, old:4999, grad:true, img:"media/Forgiveness.png", desc:"A forgiveness programme to let go and move forward."},
  {id:14, title:"Self Love 30 Days", cat:"Personal Growth", type:"Recorded course", detail:"30 days", price:1999, old:4999, grad:true, img:"media/30 day self love challenge.png", desc:"A 30-day practice to build self-love."},
  {id:15, title:"Money Imprint Workshop", cat:"Workshops", type:"Workshop", price:499, old:999, img:"media/Money Imprint.png", desc:"Find the early money imprints that shape your habits today."},
  {id:16, title:"How to Create Miracle in Life", cat:"Workshops", type:"Workshop", price:299, old:599, img:"media/How to create miracle in your life.png", desc:"A workshop on creating miracles in your life."},
  {id:17, title:"Relationship Master Class", cat:"Workshops", type:"Workshop", price:599, old:999, img:"media/Relationship mastery workshop.png", desc:"A master class workshop on relationships."},
  {id:18, title:"Ho'oponopono 30 Days", cat:"Healing & Meditation", type:"Recorded course", detail:"30 days", price:1999, old:4999, img:"media/30 days Hooponopono.png", desc:"A 30-day Ho'oponopono practice."},
  {id:19, title:"Money Mastery", cat:"Money & Abundance", type:"Recorded course", price:15000, old:35000, img:"media/Money Mastery.png", desc:"Master your relationship with money."},
  {id:20, title:"Manifestation Mastery", cat:"Money & Abundance", type:"Recorded course", price:15000, old:35000, img:"media/Manifestation mastery.png", desc:"Master the art of manifestation."},
  {id:21, title:"Meditation Series: Aurora 30", cat:"Healing & Meditation", type:"Recorded course", detail:"30 sessions", price:999, old:2999, img:"media/Meditation series.png", desc:"A 30-day meditation series."},
  {id:22, title:"Inner Child Within", cat:"Healing & Meditation", type:"Online healing", price:6000, old:12000, img:"media/INNER CHILD.jpeg", desc:"Online healing sessions to reconnect with your inner child."},
  {id:23, title:"Why Me, What Next", cat:"Personal Growth", type:"Recorded course", price:999, old:2999, img:"media/why me.jpeg", desc:"Turn hard moments into direction for what comes next."},
  {id:24, title:"Foundation Group", cat:"Free & Membership", type:"Monthly subscription", price:299, old:399, img:"media/FOUNDATION GROUPP.jpeg", desc:"Join the Foundation Group with a monthly subscription."},
  {id:25, title:"Inner Architecture", cat:"Training & Coaching", type:"Course", detail:"21 chapters", price:null, img:"media/25.jpg", desc:"A 21-chapter programme to build your inner architecture."},
  {id:26, title:"NSDC", cat:"Training & Coaching", type:"Course", price:8280, old:12000, img:"media/NSDC.png", desc:"The NSDC programme at a special offer price."},
  {id:27, title:"Ubuntu Hour", cat:"Free & Membership", type:"Free webinar", price:0, img:"media/UBUNUT HOUR - FREE WEBINAR.jpeg", desc:"Join our free Ubuntu Hour webinar."},
  {id:28, title:"FBN ECCA Level 1", cat:"Training & Coaching", type:"Course", price:5999, old:15999, img:"media/FBN ECCA LEVEL .jpeg", desc:"Level 1 of the FBN ECCA programme."},
  {id:29, title:"Life Coaching, August 2025 Batch", cat:"Training & Coaching", type:"Life coaching batch", price:null, img:"media/29.jpg", desc:"Life coaching programme, August 2025 batch."},
  {id:30, title:"Life Coaching, January 2026 Batch", cat:"Training & Coaching", type:"Life coaching batch", price:null, img:"media/30.jpg", desc:"Life coaching programme, January 2026 batch."},
  {id:31, title:"Life Coaching, August 2026 Batch", cat:"Training & Coaching", type:"Life coaching batch", price:null, img:"media/31.jpg", desc:"Life coaching programme, August 2026 batch."},
  {id:32, title:"Money Mind Exercise", cat:"Personal Growth", type:"Recorded course", price:1999, old:4999, grad:true, img:"media/32.jpg", desc:"Exercises to reset your money mindset."},
  {id:33, title:"Webinar Series for Students", cat:"Free & Membership", type:"Free webinar series", price:0, img:"media/33.jpg", desc:"A free webinar series for students."}
];

const $ = s => document.querySelector(s);
const fmt = n => "₹" + n.toLocaleString("en-IN");
const byId = id => COURSES.find(c => c.id === id);
const pct = c => (c.old && c.price) ? Math.round((1 - c.price / c.old) * 100) : 0;
const isPaid = c => c.price > 0;

let cart = JSON.parse(localStorage.getItem("cart") || "[]").filter(id => { const c = byId(id); return c && isPaid(c); });
let cat = "All", query = "", sort = "featured";

// ---- Stats and hero tiles ----
function updateStats(){
  const paid = COURSES.filter(isPaid);
  const stPrograms = $("#stPrograms");
  const stFree = $("#stFree");
  const stOff = $("#stOff");
  const stFrom = $("#stFrom");

  const maxOff = paid.length ? Math.max(...paid.map(pct)) : 0;
  const minPrice = paid.length ? Math.min(...paid.map(c => c.price)) : 0;
  const freeCount = COURSES.filter(c => c.price === 0).length;

  stPrograms.dataset.count = COURSES.length;
  stFree.dataset.count = freeCount;
  stOff.dataset.count = maxOff;
  stFrom.dataset.count = minPrice;

  stPrograms.textContent = COURSES.length.toLocaleString("en-IN");
  stFree.textContent = freeCount.toLocaleString("en-IN");
  stOff.textContent = "Up to " + maxOff + "%";
  stFrom.textContent = "₹" + minPrice.toLocaleString("en-IN");

  document.querySelectorAll(".tile").forEach(t => {
    const n = COURSES.filter(c => c.cat === t.dataset.cat).length;
    t.querySelector("small").textContent = n + " programs";
  });
}

// ---- Price block and buy button ----
function priceHTML(c){
  if(c.price === null) return `<span class="price"><span class="ask">Price on request</span></span>`;
  if(c.price === 0)    return `<span class="price"><span class="freeprice">Free</span></span>`;
  return `<span class="price">${fmt(c.price)}${c.old ? `<s>${fmt(c.old)}</s>` : ""}</span>`;
}
function buttonHTML(c){
  if(c.price === null) return `<button type="button" class="add enq" data-id="${c.id}">Enquire</button>`;
  if(c.price === 0)    return `<button type="button" class="add free" data-id="${c.id}">Register free</button>`;
  const inCart = cart.includes(c.id);
  return `<button type="button" class="add ${inCart ? "in" : ""}" data-id="${c.id}">${inCart ? "In cart" : "Add to cart"}</button>`;
}

// ---- Update ONLY button states without rebuilding the cards ----
function syncCartButtons(){
  document.querySelectorAll(".add[data-id]").forEach(btn => {
    const c = byId(+btn.dataset.id);
    if(!c || !isPaid(c)) return;
    const inCart = cart.includes(c.id);
    btn.classList.toggle("in", inCart);
    btn.textContent = inCart ? "In cart" : "Add to cart";
  });
}

// ---- Render course grid ----
function renderChips(){
  const cats = ["All", ...Object.keys(CATS), "For Graduates"];
  $("#chips").innerHTML = cats.map(c => `<button type="button" class="chip ${c === cat ? "active" : ""}" data-cat="${c}" ${c === "For Graduates" ? 'title="Courses for Life Coaching graduates"' : ""}>${c}</button>`).join("");
}
function visibleCourses(){
  let list = COURSES.filter(c =>
    (cat === "All" || (cat === "For Graduates" ? c.grad : c.cat === cat)) &&
    (c.title + " " + c.desc + " " + c.cat + " " + c.type).toLowerCase().includes(query));
  const key = c => c.price === null ? Infinity : c.price;
  if(sort === "low")  list.sort((a, b) => key(a) - key(b));
  if(sort === "high") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  if(sort === "off")  list.sort((a, b) => pct(b) - pct(a));
  return list;
}
function renderGrid(){
  const list = visibleCourses();
  $("#empty").hidden = list.length > 0;
  $("#grid").innerHTML = list.map((c, i) => {
    const s = CATS[c.cat] || {icon:"🎓", hue:["#12142A","#3B4268"]}, off = pct(c);
    const meta = [c.cat, c.type, c.detail].filter(Boolean).join(" · ");
    return `
    <article class="card" style="animation-delay:${Math.min(i, 12) * 50}ms">
      <div class="art" style="background:linear-gradient(135deg,${s.hue[0]},${s.hue[1]})">
        <span class="icon">${s.icon}</span>
        ${c.img ? `<img class="card-img" src="${c.img}" alt="${c.title}" loading="lazy" onerror="this.remove()">` : ""}
        ${off ? `<span class="off">${off}% off</span>` : ""}
      </div>
      <div class="body">
        <span class="meta">${meta}</span>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        ${c.includes ? `<span class="has">Includes ${c.includes.length} more course${c.includes.length > 1 ? "s" : ""}</span>` : ""}
        <div class="buy">${priceHTML(c)}${buttonHTML(c)}</div>
      </div>
    </article>`;
  }).join("");
}

// ---- Combos section ----
function renderBundles(){
  const combos = COURSES.filter(c => c.includes).map(c => {
    const inc = c.includes.map(byId).filter(Boolean);
    return `
    <article class="bundle">
      <span class="tag">Combo</span>
      <h3>${c.title}</h3>
      <div class="buy">${priceHTML(c)}</div>
      <p class="incl">${c.incNote || "Also included"}</p>
      <ul>${inc.map(x => `<li>${x.title}</li>`).join("")}</ul>
      ${buttonHTML(c)}
    </article>`;
  });
  const grads = COURSES.filter(c => c.grad);
  combos.push(`
    <article class="bundle alt">
      <span class="tag">For graduates</span>
      <h3>Life Coaching Graduates</h3>
      <p class="incl">Programs for our life coaching graduates</p>
      <ul>${grads.map(x => `<li>${x.title}</li>`).join("")}</ul>
      <button type="button" class="add" data-grad="1">See these courses</button>
    </article>`);
  $("#bundleGrid").innerHTML = combos.join("");
}

function refresh(){ updateStats(); renderGrid(); renderBundles(); renderCart(); }

// ---- Filters ----
$("#chips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if(!b) return;
  cat = b.dataset.cat; renderChips(); renderGrid();
});
$("#search").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); renderGrid(); });
$("#sort").addEventListener("change", e => { sort = e.target.value; renderGrid(); });

// ---- Buttons on cards and combos ----
document.addEventListener("click", e => {
  const g = e.target.closest("[data-grad]");
  if(g){
    cat = "For Graduates"; renderChips(); renderGrid();
    $("#courses").scrollIntoView({behavior:"smooth"});
    return;
  }
  const b = e.target.closest(".add[data-id]"); if(!b) return;
  const c = byId(+b.dataset.id); if(!c) return;
  if(c.price === null) return reach(c, "enquire");
  if(c.price === 0)    return reach(c, "register");
  if(cart.includes(c.id)){ openCart(); return; }
  cart.push(c.id);
  saveCart();
  syncCartButtons(); // Only updates the button — no card reload or scroll jump!
  renderCart();
  toast("Added to cart");
  const cb = $(".cart-btn"); cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
});

function reach(c, kind){
  const text = kind === "register"
    ? `Hi, I would like to register for ${c.title}.`
    : `Hi, I would like to know the price and details for ${c.title}.`;
  if(WHATSAPP){
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  } else {
    toast(kind === "register" ? "Registration opens soon" : "Please contact the FBN team for this programme");
  }
}

// ---- Cart ----
function saveCart(){ localStorage.setItem("cart", JSON.stringify(cart)); }
function renderCart(){
  const items = cart.map(byId).filter(Boolean);
  $("#cartCount").textContent = items.length;
  $("#cartList").innerHTML = items.length ? items.map(c => `
    <li><div><strong>${c.title}</strong><small>${fmt(c.price)}</small></div>
    <button type="button" class="rm" data-rm="${c.id}">Remove</button></li>`).join("")
    : `<li class="none">Your cart is empty. Add a course to get started.</li>`;
  $("#cartTotal").textContent = fmt(items.reduce((s, c) => s + c.price, 0));
}
$("#cartList").addEventListener("click", e => {
  const b = e.target.closest("[data-rm]"); if(!b) return;
  cart = cart.filter(id => id !== +b.dataset.rm);
  saveCart();
  syncCartButtons(); // Only updates the button — no card reload!
  renderCart();
});
function openCart(){ document.body.classList.add("cart-open"); }
function closeCart(){ document.body.classList.remove("cart-open"); }
$("#openCart").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#overlay").onclick = closeCart;
document.addEventListener("keydown", e => { if(e.key === "Escape") closeCart(); });

// ---- Razorpay Checkout ----
$("#buyerForm").addEventListener("submit", async e => {
  e.preventDefault();
  if(!cart.length) return toast("Add a course first");

  const name = $("#buyerName").value.trim();
  const email = $("#buyerEmail").value.trim();
  const phone = $("#buyerPhone").value.trim();
  const btn = $("#checkout");

  btn.disabled = true;
  btn.textContent = "Opening payment...";

  try {
    // 1. Ask your serverless backend to create a Razorpay order
    const res = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseIds: cart, name, email, phone })
    });
    const data = await res.json();
    if(!res.ok) throw new Error(data.error || "Could not start payment");

    // 2. Open Razorpay Checkout popup
    const rzp = new Razorpay({
      key: data.keyId,
      amount: data.amount,
      currency: "INR",
      name: BRAND_NAME,
      description: `${cart.length} course${cart.length > 1 ? "s" : ""}`,
      order_id: data.orderId,
      prefill: { name, email, contact: phone },
      theme: { color: "#3B36F0" },
      handler: async function (response) {
        // 3. Verify payment signature on your backend
        const verifyRes = await fetch("/api/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response)
        });
        const verifyData = await verifyRes.json();
        if(!verifyRes.ok || !verifyData.verified){
          toast("Payment verification failed. Please contact support.");
          return;
        }
        // Success: clear cart and show confirmation modal
        cart = [];
        saveCart();
        syncCartButtons();
        renderCart();
        closeCart();
        $("#payId").textContent = response.razorpay_payment_id;
        $("#successModal").hidden = false;
      },
      modal: {
        ondismiss: () => toast("Payment cancelled")
      }
    });
    rzp.open();
  } catch (err) {
    toast(err.message || "Payment error. Try again.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Proceed to Pay";
  }
});

$("#closeSuccess").onclick = () => { $("#successModal").hidden = true; };

// ---- Toast ----
let tt;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2400);
}

// ---- Nav shadow on scroll ----
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 10), {passive:true});

// ---- Count-up stats ----
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if(!en.isIntersecting) return;
  io.unobserve(en.target);
  const el = en.target, end = +el.dataset.count, t0 = performance.now();
  const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
  (function tick(t){
    const p = Math.min((t - t0) / 1400, 1), v = end * (1 - Math.pow(1 - p, 3));
    el.textContent = pre + Math.round(v).toLocaleString("en-IN") + suf;
    if(p < 1) requestAnimationFrame(tick);
  })(t0);
}), {threshold:.6});
document.querySelectorAll("[data-count]").forEach(el => io.observe(el));

// ---- Hero tiles tilt with the mouse ----
const art = $("#heroArt");
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  art.parentElement.addEventListener("mousemove", e => {
    const r = art.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    art.querySelectorAll(".tile").forEach((t, i) => {
      const d = (i + 1) * 10;
      t.style.transform = `translate(${x * d}px,${y * d}px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
  });
}

renderChips(); refresh();

// ---- Load live courses from Supabase ----
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function loadCoursesFromSupabase() {
  try {
    const { data, error } = await sb
      .from("courses")
      .select("*")
      .order("id", { ascending: true });

    if (error) throw error;
    if (data && data.length > 0) {
      COURSES = data.map(c => ({
        id: c.id,
        title: c.title,
        cat: c.cat,
        type: c.type,
        detail: c.detail || undefined,
        price: c.price,
        old: c.old || undefined,
        img: c.img || undefined,
        desc: c.desc,
        includes: c.includes || undefined,
        incNote: c.inc_note || undefined,
        grad: c.grad || undefined
      }));
      refresh();
    }
  } catch (err) {
    console.error("Failed to load courses from Supabase:", err);
  }
}

loadCoursesFromSupabase();
