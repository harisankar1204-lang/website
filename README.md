# Ex.05 Restaurant Website
# Date:6/12/26
# AIM:
To develop a static Restaurant website to display the food items and services provided by them.

# DESIGN STEPS:
## Step 1:
Requirement collection.

## Step 2:
Creating the layout using HTML and CSS.

## Step 3:
Updating the sample content.

## Step 4:
Choose the appropriate style and color scheme.

## Step 5:
Validate the layout in various browsers.

## Step 6:
Validate the HTML code.

## Step 7:
Publish the website in the given URL.

# PROGRAM:
style.css
```
:root{
  --green:#10251F; --green-2:#17332B; --moss:#2C5646;
  --brass:#C6A15B; --brass-2:#E0C38A;
  --bone:#EEEAE0; --ink:#0B1612;
  --serif:'Fraunces',Georgia,'Times New Roman',serif;
  --sans:'Figtree',system-ui,-apple-system,'Segoe UI',sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:80px}
body{font-family:var(--sans);background:var(--green);color:var(--bone);line-height:1.65;font-size:17px;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;background:var(--green-2)}
a{color:inherit}
h1,h2,h3{font-family:var(--serif);font-weight:500;line-height:1.1;letter-spacing:-.01em}
h2{font-size:clamp(2rem,4vw,3.2rem);margin-bottom:1rem}
p{max-width:60ch}
:focus-visible{outline:2px solid var(--brass-2);outline-offset:3px}
.visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}

.nav{position:fixed;inset:0 0 auto 0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem clamp(1rem,4vw,3rem);transition:background .3s,padding .3s}
.nav.solid{background:rgba(16,37,31,.94);backdrop-filter:blur(8px);padding-block:.7rem}
.brand{font-family:var(--serif);font-size:1.5rem;font-weight:700;text-decoration:none;color:var(--bone)}
.nav nav{display:flex;gap:1.6rem}
.nav nav a{text-decoration:none;font-size:.95rem;opacity:.85}
.nav nav a:hover{opacity:1;color:var(--brass-2)}

.btn{display:inline-block;background:var(--brass);color:var(--ink);padding:.85rem 1.7rem;border-radius:2px;border:1px solid var(--brass);font:600 1rem var(--sans);text-decoration:none;cursor:pointer;transition:background .2s,color .2s}
.btn:hover{background:var(--brass-2)}
.btn-ghost{background:transparent;color:var(--bone);border-color:rgba(238,234,224,.5)}
.btn-ghost:hover{background:rgba(238,234,224,.12)}
.btn-small{padding:.55rem 1.1rem;font-size:.92rem}
.link{display:inline-block;margin-top:1rem;color:var(--brass-2);text-underline-offset:5px}

.hero{position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:flex-end;padding:0 clamp(1rem,4vw,3rem) 4.5rem;overflow:hidden}
.hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:settle 2.4s ease-out both}
@keyframes settle{from{transform:scale(1.08);opacity:.4}to{transform:scale(1);opacity:1}}
.hero-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(11,22,18,.92) 5%,rgba(11,22,18,.35) 55%,rgba(11,22,18,.55))}
.hero-copy{position:relative;max-width:760px}
.hero-note{color:var(--brass-2);margin-bottom:1rem}
.hero h1{font-size:clamp(2.8rem,8vw,6.2rem);font-weight:300;margin-bottom:1.2rem}
.hero-sub{font-size:1.2rem;opacity:.9;margin-bottom:2rem}
.hero-actions{display:flex;gap:1rem;flex-wrap:wrap}
.hero-hours{position:absolute;right:clamp(1rem,4vw,3rem);bottom:4.5rem;display:grid;gap:.9rem;border-left:1px solid var(--brass);padding-left:1.2rem}
.hero-hours dt{font-size:.85rem;color:var(--brass-2)}
.hero-hours dd{font-family:var(--serif);font-size:1.15rem}

.story{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(2rem,6vw,6rem);padding:7rem clamp(1rem,6vw,6rem);align-items:center}
.story-text p{margin-bottom:1.1rem;opacity:.88}
.story-imgs{display:grid;grid-template-columns:1.4fr 1fr;gap:1rem;align-items:end}
.story-imgs img{width:100%;object-fit:cover}
.story-imgs img:first-child{aspect-ratio:3/4}
.story-imgs img:last-child{aspect-ratio:1/1.3;margin-bottom:-3rem}

.menu{background:var(--bone);color:var(--ink);padding:6rem clamp(1rem,6vw,6rem)}
.section-head{margin-bottom:2rem}
.section-head p{opacity:.75}
.tabs{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:2.5rem;border-bottom:1px solid rgba(11,22,18,.2)}
.tabs button{background:none;border:0;padding:.8rem 1.3rem;font:500 1.05rem var(--sans);color:var(--ink);opacity:.6;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}
.tabs button[aria-selected="true"]{opacity:1;border-color:var(--moss)}
.menu-body{display:grid;grid-template-columns:1.3fr 1fr;gap:clamp(2rem,5vw,5rem);align-items:start}
.dishes{list-style:none}
.dishes li{display:grid;grid-template-columns:1fr auto;gap:.2rem 1.5rem;padding:1.2rem 0;border-bottom:1px solid rgba(11,22,18,.15)}
.dishes h3{font-size:1.35rem}
.dishes .p{font-family:var(--serif);font-size:1.2rem;color:var(--moss)}
.dishes .d{grid-column:1/-1;opacity:.72;font-size:.98rem}
.dishes .tag{font-size:.8rem;color:var(--moss);font-weight:600}
.menu-photo img{width:100%;aspect-ratio:4/5;object-fit:cover;transition:opacity .3s}
.menu-photo img.swap{opacity:0}

.tasting{display:flex;justify-content:space-between;align-items:center;gap:2rem;flex-wrap:wrap;padding:5rem clamp(1rem,6vw,6rem);background:var(--moss)}
.tasting h2{margin-bottom:.5rem}
.price{display:flex;align-items:center;gap:1.2rem}
.price strong{font-family:var(--serif);font-size:3rem;font-weight:500;color:var(--brass-2)}
.price span{font-size:.95rem;opacity:.9}

.gallery{display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:240px;gap:.6rem;padding:.6rem}
.gallery img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.gallery img:hover{transform:scale(1.02)}
.g1{grid-column:span 3;grid-row:span 2}
.g2{grid-column:span 3}
.g3{grid-column:span 2}
.g4{grid-column:span 1}
.g5{grid-column:span 6}

.reviews{padding:6rem clamp(1rem,6vw,6rem)}
.review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5rem}
blockquote{border-top:2px solid var(--brass);padding-top:1.3rem}
blockquote p{font-family:var(--serif);font-size:1.3rem;line-height:1.4;margin-bottom:1rem}
cite{font-style:normal;font-size:.92rem;color:var(--brass-2)}

.reserve{display:grid;grid-template-columns:1fr 1.3fr;gap:clamp(2rem,6vw,6rem);padding:6rem clamp(1rem,6vw,6rem);background:var(--green-2)}
.reserve-info p{opacity:.85}
form{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem}
label{display:grid;gap:.4rem;font-size:.92rem;color:var(--brass-2)}
input,select{background:transparent;border:0;border-bottom:1px solid rgba(238,234,224,.4);color:var(--bone);font:1.05rem var(--sans);padding:.55rem 0;border-radius:0;color-scheme:dark}
select option{color:#000}
input:focus,select:focus{outline:0;border-color:var(--brass-2)}
input:user-invalid,select:user-invalid{border-color:#e58a7a}
form .btn,.form-msg{grid-column:1/-1}
form .btn{justify-self:start;margin-top:.5rem}
.form-msg{min-height:1.6em;color:var(--brass-2)}

.visit{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;padding:4rem clamp(1rem,6vw,6rem) 2rem;background:var(--ink)}
.visit h3{font-size:1.2rem;margin-bottom:.6rem;color:var(--brass-2)}
.legal{grid-column:1/-1;margin-top:2rem;font-size:.85rem;opacity:.55}

@media (max-width:900px){
  .nav nav{display:none}
  .hero{flex-direction:column;justify-content:flex-end;align-items:flex-start;padding-bottom:2.5rem}
  .hero-hours{position:static;margin-top:2rem;grid-auto-flow:column;gap:1.5rem;border-left:0;border-top:1px solid var(--brass);padding:1rem 0 0;position:relative}
  .story,.menu-body,.reserve,.review-grid,.visit{grid-template-columns:1fr}
  .story-imgs img:last-child{margin-bottom:0}
  .gallery{grid-template-columns:repeat(2,1fr);grid-auto-rows:180px}
  .g1,.g5{grid-column:span 2}.g2,.g3,.g4{grid-column:span 1}
  form{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

```

# OUTPUT:
![alt text](<Screenshot 2026-12-06 205728.png>)
![alt text](<Screenshot 2026-12-06 205716.png>)
# RESULT:
The program for designing software company website using HTML and CSS is completed successfully.
