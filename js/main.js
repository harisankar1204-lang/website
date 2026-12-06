const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
const menu = {
  starters: { photo: U("photo-1476224203421-9ac39bcb3327"), items: [
    ["Smoked brinjal, sesame and curry leaf", "Charred over coals, whipped with tahini and pickled shallots.", 480, "Vegetarian"],
    ["Fire-roasted tiger prawns", "Chettinad butter, lime leaf, toasted rice crumb.", 780, ""],
    ["Dindigul goat croquette", "Slow-braised leg, green chilli chutney.", 620, ""],
    ["Beetroot and burrata", "Jaggery vinaigrette, roasted peanuts, tender herbs.", 560, "Vegetarian"]]},
  mains: { photo: U("photo-1544025162-d76694265947"), items: [
    ["Charcoal pomfret", "Whole fish, banana leaf, coconut and tamarind glaze.", 1450, ""],
    ["Wood-fired lamb chops", "Pepper rub, mint and green mango relish.", 1680, ""],
    ["Ember-baked cauliflower", "Cashew cream, brown butter, crisp curry leaves.", 980, "Vegetarian"],
    ["Slow-cooked chicken thigh", "Kuzhambu jus, millet pilaf, charred greens.", 1120, ""]]},
  desserts: { photo: U("photo-1567620905732-2d1ec7ab7445"), items: [
    ["Filter coffee tart", "Dark chocolate, cardamom cream, cocoa nib.", 440, "Vegetarian"],
    ["Burnt jaggery cheesecake", "Sesame brittle, roasted banana.", 460, "Vegetarian"],
    ["Tender coconut sorbet", "Lime zest, palm sugar crumble.", 380, "Vegetarian"]]},
  drinks: { photo: U("photo-1559339352-11d035aa65de"), items: [
    ["Smoked pineapple cooler", "Charred pineapple, mint, soda. Non-alcoholic.", 360, ""],
    ["Ember old fashioned", "Aged rum, jaggery, orange bitters.", 720, ""],
    ["Rose and cardamom spritz", "Sparkling wine, rose syrup, lime.", 680, ""],
    ["South Indian filter coffee", "Served the traditional way.", 180, ""]]}
};

const list = document.getElementById("dishes");
const photo = document.getElementById("menuPhoto");
const tabs = document.querySelectorAll(".tabs button");

function showTab(key){
  const m = menu[key];
  list.innerHTML = m.items.map(([n,d,p,t]) =>
    `<li><h3>${n}</h3><span class="p">₹${p}</span><p class="d">${d}${t ? ` <span class="tag">${t}</span>` : ""}</p></li>`).join("");
  photo.classList.add("swap");
  setTimeout(() => { photo.src = m.photo; photo.classList.remove("swap"); }, 250);
  tabs.forEach(b => b.setAttribute("aria-selected", b.dataset.tab === key));
}
tabs.forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
showTab("starters");

const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("solid", window.scrollY > 60);
window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

document.getElementById("dateInput").min = new Date().toISOString().split("T")[0];
document.getElementById("resForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = document.getElementById("formMsg");
  if (!f.checkValidity()) { msg.textContent = "Please fill every required field with valid details."; f.reportValidity(); return; }
  const d = new FormData(f);
  msg.textContent = `Thank you, ${d.get("name")}. Your request for ${d.get("guests")} guest(s) on ${d.get("date")} at ${d.get("time")} is received. We will confirm by phone shortly.`;
  f.reset();
});
