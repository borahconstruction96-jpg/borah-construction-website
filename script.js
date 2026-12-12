const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();let lang='en';const lb=document.getElementById('langBtn');if(lb)lb.addEventListener('click',()=>{lang=lang==='en'?'as':'en';document.documentElement.lang=lang==='as'?'as':'en';document.querySelectorAll('[data-en][data-as]').forEach(el=>el.innerHTML=el.dataset[lang]);lb.textContent=lang==='en'?'অসমীয়া':'English';});const mb=document.getElementById('menuBtn'),nav=document.getElementById('nav');if(mb&&nav){mb.addEventListener('click',()=>{nav.classList.toggle('open');mb.textContent=nav.classList.contains('open')?'✕':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.textContent='☰';}));}

<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#102d49">
<meta name="description" content="BORAH CONSTRUCTION — Building, RCC and civil works across Assam and Arunachal Pradesh">
<title>BORAH CONSTRUCTION | Build with Confidence</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>

<body>

<header class="header">
<a class="brand" href="#home">
<span class="mark">BC</span>
<span>BORAH <b>CONSTRUCTION</b><small>BUILD WITH CONFIDENCE</small></span>
</a>

<button id="menuBtn" class="menu">☰</button>

<nav id="nav">
<a href="#home" data-en="Home" data-as="আৰম্ভণি">Home</a>
<a href="#about" data-en="About" data-as="আমাৰ বিষয়ে">About</a>
<a href="#services" data-en="Services" data-as="সেৱাসমূহ">Services</a>
<a href="#projects" data-en="Our Work" data-as="আমাৰ কাম">Our Work</a>
<a href="#contact" data-en="Contact" data-as="যোগাযোগ">Contact</a>
<button id="langBtn" class="lang">অসমীয়া</button>
</nav>
</header>

<main>

<section class="hero" id="home">
<div class="hero-copy">

<div class="eyebrow"
data-en="CONSTRUCTION SERVICES · ASSAM & ARUNACHAL PRADESH"
data-as="নিৰ্মাণ সেৱা · অসম আৰু অৰুণাচল প্ৰদেশ">
CONSTRUCTION SERVICES · ASSAM & ARUNACHAL PRADESH
</div>

<h1 data-en="Building your vision.<em>Creating trust.</em>"
data-as="আপোনাৰ সপোনৰ নিৰ্মাণ।<em>বিশ্বাসৰ প্ৰতিশ্ৰুতি।</em>">
Building your vision.<em>Creating trust.</em>
</h1>

<p data-en="Your construction partner for building, RCC and civil works. From foundation to finishing, we focus on practical planning and reliable workmanship."
data-as="গৃহ নিৰ্মাণ, RCC আৰু অসামৰিক নিৰ্মাণ কাৰ্যৰ বাবে আপোনাৰ বিশ্বাসযোগ্য সহযোগী। ভেটি নিৰ্মাণৰ পৰা সম্পূৰ্ণ কামলৈকে আমি সঠিক পৰিকল্পনা আৰু মানসম্পন্ন কামত গুৰুত্ব দিওঁ।">
Your construction partner for building, RCC and civil works. From foundation to finishing, we focus on practical planning and reliable workmanship.
</p>

<div class="actions">
<a class="btn gold" href="#contact"
data-en="Discuss Your Project ↗"
data-as="আপোনাৰ প্ৰকল্পৰ বিষয়ে আলোচনা কৰক ↗">
Discuss Your Project ↗
</a>

<a class="btn outline" href="#services"
data-en="Explore Services"
data-as="আমাৰ সেৱাসমূহ চাওক">
Explore Services
</a>
</div>

<div class="note"
data-en="— Practical planning. Reliable workmanship."
data-as="— সঠিক পৰিকল্পনা। বিশ্বাসযোগ্য নিৰ্মাণ কাৰ্য।">
— Practical planning. Reliable workmanship.
</div>

</div>

<div class="hero-photo">
<img src="https://images.unsplash.com/photo-1600585154340-be6161a56c0a?auto=format&fit=crop&w=1400&q=85" alt="আধুনিক অট্টালিকা">
<div class="seal">BC<small>BUILD WITH<br>CONFIDENCE</small></div>
</div>
</section>

<div class="strip">
<div><b>ASSAM</b><small data-en="Service coverage" data-as="সেৱাৰ কৰ্মক্ষেত্ৰ">Service coverage</small></div>
<div><b>ARUNACHAL</b><small data-en="Service coverage" data-as="সেৱাৰ কৰ্মক্ষেত্ৰ">Service coverage</small></div>
<div><b>07</b><small data-en="Construction services" data-as="নিৰ্মাণ সেৱাসমূহ">Construction services</small></div>
<div><b>BC</b><small data-en="Build with confidence" data-as="বিশ্বাসেৰে নিৰ্মাণ কৰক">Build with confidence</small></div>
</div>

<section class="section" id="about">
<div class="eyebrow" data-en="WHO WE ARE" data-as="আমি কোন">WHO WE ARE</div>

<div class="about">
<h2 data-en="A dependable partner for your construction needs."
data-as="আপোনাৰ নিৰ্মাণ প্ৰয়োজনীয়তাৰ বাবে এজন নিৰ্ভৰযোগ্য সহযোগী।">
A dependable partner for your construction needs.
</h2>

<p data-en="BORAH CONSTRUCTION undertakes residential and other building construction, RCC works and civil construction activities. We aim to coordinate site work carefully, communicate clearly and deliver work in line with project requirements and agreed instructions."
data-as="BORAH CONSTRUCTION-এ আৱাসিক আৰু অন্যান্য অট্টালিকা নিৰ্মাণ, RCC কাৰ্য আৰু বিভিন্ন অসামৰিক নিৰ্মাণৰ কাম সম্পাদন কৰে। আমি নিৰ্মাণস্থলীৰ কাম-কাজ সঠিকভাৱে পৰিচালনা কৰা, স্পষ্ট যোগাযোগ ৰক্ষা কৰা আৰু প্ৰকল্পৰ প্ৰয়োজনীয়তা তথা নিৰ্ধাৰিত নিৰ্দেশনা অনুসৰি কাম সম্পন্ন কৰাত গুৰুত্ব দিওঁ।">
BORAH CONSTRUCTION undertakes residential and other building construction, RCC works and civil construction activities. We aim to coordinate site work carefully, communicate clearly and deliver work in line with project requirements and agreed instructions.
</p>
</div>
</section>

<section class="section services" id="services">

<div class="heading">
<div>
<div class="eyebrow" data-en="WHAT WE DO" data-as="আমাৰ কাৰ্যক্ষেত্ৰ">WHAT WE DO</div>
<h2 data-en="Construction services" data-as="নিৰ্মাণ সেৱাসমূহ">Construction services</h2>
</div>

<p data-en="From groundwork to building execution, explore the services offered by BORAH CONSTRUCTION."
data-as="প্ৰাৰম্ভিক ভূমি প্ৰস্তুতিৰ পৰা অট্টালিকা নিৰ্মাণলৈকে BORAH CONSTRUCTION-এ আগবঢ়োৱা সেৱাসমূহৰ বিষয়ে জানক।">
From groundwork to building execution, explore the services offered by BORAH CONSTRUCTION.
</p>
</div>

<div class="cards">

<article>
<img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80" alt="আৱাসিক অট্টালিকা">
<div>
<i>01</i>
<h3 data-en="Building Construction" data-as="অট্টালিকা নিৰ্মাণ">Building Construction</h3>
<p data-en="Residential and other building construction from foundation to finishing."
data-as="ভেটি নিৰ্মাণৰ পৰা সম্পূৰ্ণ কামলৈকে আৱাসিক আৰু অন্যান্য অট্টালিকা নিৰ্মাণ।">
Residential and other building construction from foundation to finishing.
</p>
</div>
</article>

<article>
<img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80" alt="অসামৰিক নিৰ্মাণ কাৰ্য">
<div>
<i>02</i>
<h3 data-en="RCC & Civil Work" data-as="RCC আৰু অসামৰিক নিৰ্মাণ কাৰ্য">RCC & Civil Work</h3>
<p data-en="RCC columns, beams, slabs, concrete and associated civil works."
data-as="RCC স্তম্ভ, বীম, স্লেব, কংক্ৰিট আৰু আনুষংগিক অসামৰিক নিৰ্মাণ কাৰ্য।">
RCC columns, beams, slabs, concrete and associated civil works.
</p>
</div>
</article>

<article>
<img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80" alt="নিৰ্মাণ পৰিকল্পনা">
<div>
<i>03</i>
<h3 data-en="Foundation Work" data-as="ভেটি নিৰ্মাণৰ কাম">Foundation Work</h3>
<p data-en="Foundation and structural groundwork coordinated to project requirements."
data-as="প্ৰকল্পৰ প্ৰয়োজনীয়তা অনুসৰি ভেটি আৰু গাঁথনিগত প্ৰাৰম্ভিক নিৰ্মাণ কাৰ্য।">
Foundation and structural groundwork coordinated to project requirements.
</p>
</div>
</article>

<article>
<img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80" alt="গৃহ মেৰামতি">
<div>
<i>04</i>
<h3 data-en="Renovation & Extension" data-as="গৃহ মেৰামতি আৰু সম্প্ৰসাৰণ">Renovation & Extension</h3>
<p data-en="Repair, renovation, alteration and building extension work."
data-as="মেৰামতি, পুনৰ নিৰ্মাণ, সালসলনি আৰু অট্টালিকা সম্প্ৰসাৰণৰ কাম।">
Repair, renovation, alteration and building extension work.
</p>
</div>
</article>

<article>
<img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80" alt="চৰকাৰী অট্টালিকা">
<div>
<i>05</i>
<h3 data-en="Government Building Construction" data-as="চৰকাৰী অট্টালিকা নিৰ্মাণ">Government Building Construction</h3>
<p data-en="Public building and civil-work projects, subject to applicable approvals and requirements."
data-as="প্ৰযোজ্য অনুমোদন আৰু চৰ্ত অনুসৰি ৰাজহুৱা অট্টালিকা আৰু অসামৰিক নিৰ্মাণ প্ৰকল্পৰ কাম।">
Public building and civil-work projects, subject to applicable approvals and requirements.
</p>
</div>
</article>

<article>
<img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80" alt="টেণ্ডাৰৰ নথিপত্ৰ">
<div>
<i>06</i>
<h3 data-en="Government Tender Participation" data-as="চৰকাৰী নিবিদাত অংশগ্ৰহণ">Government Tender Participation</h3>
<p data-en="Participation in eligible tenders subject to contractor registration, qualification and tender conditions."
data-as="ঠিকাদাৰ পঞ্জীয়ন, যোগ্যতা আৰু নিবিদাৰ চৰ্তাৱলী পূৰণ সাপেক্ষে চৰকাৰী নিবিদাত অংশগ্ৰহণ।">
Participation in eligible tenders subject to contractor registration, qualification and tender conditions.
</p>
</div>
</article>

<article>
<img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80" alt="ব্যক্তিগত অট্টালিকা">
<div>
<i>07</i>
<h3 data-en="Private Building Construction" data-as="ব্যক্তিগত অট্টালিকা নিৰ্মাণ">Private Building Construction</h3>
<p data-en="Private building projects with coordinated labour and site execution."
data-as="শ্ৰমিকৰ সমন্বয় আৰু নিৰ্মাণস্থলীৰ সঠিক পৰিচালনাৰ জৰিয়তে ব্যক্তিগত অট্টালিকা নিৰ্মাণ।">
Private building projects with coordinated labour and site execution.
</p>
</div>
</article>

</div>
</section>

<section class="band">
<div>
<div class="eyebrow" data-en="OUR APPROACH" data-as="আমাৰ কৰ্মপদ্ধতি">OUR APPROACH</div>
<h2 data-en="Clear communication.<br>Coordinated execution."
data-as="স্পষ্ট যোগাযোগ।<br>সমন্বিতভাৱে কাম সম্পাদন।">
Clear communication.<br>Coordinated execution.
</h2>
</div>

<p data-en="Every project begins with understanding the scope, site conditions and client requirements. Work is carried out according to agreed scope, available drawings and applicable instructions."
data-as="প্ৰতিটো প্ৰকল্পৰ কাম আৰম্ভ হয় কামৰ পৰিসৰ, নিৰ্মাণস্থলীৰ পৰিস্থিতি আৰু গ্ৰাহকৰ প্ৰয়োজনীয়তা ভালদৰে বুজি লোৱাৰ জৰিয়তে। নিৰ্ধাৰিত কামৰ পৰিসৰ, উপলব্ধ নক্সা আৰু প্ৰযোজ্য নিৰ্দেশনা অনুসৰি সকলো কাম সম্পন্ন কৰা হয়।">
Every project begins with understanding the scope, site conditions and client requirements. Work is carried out according to agreed scope, available drawings and applicable instructions.
</p>
</section>

<section class="section" id="projects">

<div class="heading">
<div>
<div class="eyebrow" data-en="CONSTRUCTION GALLERY" data-as="নিৰ্মাণ কাৰ্যৰ ফটো গেলেৰী">CONSTRUCTION GALLERY</div>
<h2 data-en="Work from our sites" data-as="আমাৰ নিৰ্মাণস্থলীৰ কামৰ দৃশ্য">Work from our sites</h2>
</div>

<p data-en="Site photographs shared for the BORAH CONSTRUCTION gallery."
data-as="BORAH CONSTRUCTION-ৰ ফটো গেলেৰীৰ বাবে সংগ্ৰহ কৰা নিৰ্মাণস্থলীৰ ফটোগ্ৰাফ।">
Site photographs shared for the BORAH CONSTRUCTION gallery.
</p>
</div>

<div class="gallery">

<figure>
<img src="IMG-20261129-WA0003.jpg" alt="নিৰ্মাণস্থলীৰ ফটো">
<figcaption data-en="Construction Site · 01" data-as="নিৰ্মাণস্থলী · ০১">Construction Site · 01</figcaption>
</figure>

<figure>
<img src="IMG-20261129-WA0004.jpg" alt="নিৰ্মাণস্থলীৰ ফটো">
<figcaption data-en="Construction Site · 02" data-as="নিৰ্মাণস্থলী · ০২">Construction Site · 02</figcaption>
</figure>

<figure>
<img src="IMG-20261129-WA0005.jpg" alt="নিৰ্মাণস্থলীৰ ফটো">
<figcaption data-en="Construction Site · 03" data-as="নিৰ্মাণস্থলী · ০৩">Construction Site · 03</figcaption>
</figure>

<figure>
<img src="IMG-20261129-WA0006.jpg" alt="নিৰ্মাণস্থলীৰ ফটো">
<figcaption data-en="Construction Site · 04" data-as="নিৰ্মাণস্থলী · ০৪">Construction Site · 04</figcaption>
</figure>

<figure>
<img src="IMG-20261129-WA0008.jpg" alt="নিৰ্মাণস্থলীৰ ফটো">
<figcaption data-en="Construction Site · 05" data-as="নিৰ্মাণস্থলী · ০৫">Construction Site · 05</figcaption>
</figure>

</div>
</section>

<section class="contact" id="contact">

<div>
<div class="eyebrow" data-en="LET'S BUILD TOGETHER" data-as="আহক, একেলগে নিৰ্মাণ কৰোঁ">LET'S BUILD TOGETHER</div>

<h2 data-en="Have a project in mind?" data-as="আপোনাৰ কোনো নিৰ্মাণ প্ৰকল্পৰ পৰিকল্পনা আছেনে?">
Have a project in mind?
</h2>

<p data-en="Tell us about your building or civil-work requirements. We will be happy to discuss the next steps."
data-as="আপোনাৰ গৃহ নিৰ্মাণ অথবা অসামৰিক নিৰ্মাণ সম্পৰ্কীয় প্ৰয়োজনীয়তাৰ বিষয়ে আমাক জনাওক। পৰৱৰ্তী পদক্ষেপসমূহৰ বিষয়ে আলোচনা কৰিবলৈ আমি সদায় আগ্ৰহী।">
Tell us about your building or civil-work requirements. We will be happy to discuss the next steps.
</p>
</div>

<div class="contact-links">
<a class="btn gold" href="https://wa.me/916908875745" target="_blank" rel="noopener"
data-en="WhatsApp Us ↗" data-as="WhatsApp-যোগে যোগাযোগ কৰক ↗">
WhatsApp Us ↗
</a>

<a href="mailto:borah7403@gmail.com">borah7403@gmail.com</a>

<small data-en="Assam & Arunachal Pradesh, India"
data-as="অসম আৰু অৰুণাচল প্ৰদেশ, ভাৰত">
Assam & Arunachal Pradesh, India
</small>
</div>

</section>
</main>

<footer>
<a class="brand" href="#home">
<span class="mark">BC</span>
<span>BORAH <b>CONSTRUCTION</b><small>BUILD WITH CONFIDENCE</small></span>
</a>

<small data-en="© BORAH CONSTRUCTION. All rights reserved."
data-as="© BORAH CONSTRUCTION। সকলো অধিকাৰ সংৰক্ষিত।">
© BORAH CONSTRUCTION. All rights reserved.
</small>

<a href="#home" data-en="Back to top ↑" data-as="ওপৰলৈ উভতি যাওক ↑">
Back to top ↑
</a>
</footer>

<script src="script.js"></script>
</body>
</html>
