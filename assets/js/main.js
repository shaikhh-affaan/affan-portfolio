(function () {
  "use strict";

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "Close" : "Menu";
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menu";
    }
  });

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Interactive timeline */
  var tlItems = document.querySelectorAll(".tl-item");
  tlItems.forEach(function (item) {
    item.querySelector(".tl-btn").addEventListener("click", function () {
      tlItems.forEach(function (i) {
        i.classList.remove("active");
        i.querySelector(".tl-btn").setAttribute("aria-expanded", "false");
      });
      item.classList.add("active");
      item.querySelector(".tl-btn").setAttribute("aria-expanded", "true");
    });
  });

  /* Portfolio filters */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var projCards = document.querySelectorAll("#portGrid .proj-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      projCards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("hidden", !show);
        if (show) { card.classList.add("in"); }
      });
    });
  });

  /* Case studies */
  var CASES = {
    sketch: {
      cat: "Website Development — Demo Concept",
      title: "Sketch Coffee — Demo Website",
      img: "assets/img/sketch-coffee.png",
      alt: "Sketch Coffee demo website homepage",
      overview: "A complete demo homepage concept for Sketch Coffee, a 2D hand-drawn cafe in Malir Cantt, Karachi. The design carries the cafe's own black-and-white sketch identity — including its reversed-E logo character — into a bold, mobile-first website with the full menu and WhatsApp ordering on every item.",
      client: "Sketch Coffee, Malir Cantt, Karachi (demo concept prepared for the business; not presented as a completed client engagement).",
      objective: "Show the cafe exactly what its own website could look like: menu, combos, gallery, celebrations and directions, with ordering one tap away on WhatsApp.",
      role: "Design and development — direction, layout, copy structure, menu presentation and WhatsApp order flow.",
      tools: "HTML, CSS, JavaScript; deployed on Vercel; real shop photography with sketch-style product illustrations.",
      deliverables: "Live demo homepage: hero, 15 menu items across all categories each with its own Order Now WhatsApp button, combos, gallery, celebrations section, location and directions.",
      results: "Demo approved internally and published live for the business to review. No sales or traffic claims are made for a demo concept.",
      link: "https://sketch-coffee-demo-netlify.vercel.app/",
      linkLabel: "Open live demo"
    },
    izhar: {
      cat: "Website Development — Demo Concept",
      title: "Izhar Real Estate — Demo Website",
      img: "assets/img/izhar-real-estate.png",
      alt: "Izhar Real Estate demo website homepage",
      overview: "A demo homepage concept for Izhar Real Estate, a property agency in Orangi Town, Karachi. Navy and sky design, short simple-English copy, and a WhatsApp-first enquiry flow so a visitor can ask about a plot, house or shop without typing anything.",
      client: "Izhar Real Estate, Orangi Town Sector 11 & 11.5, Karachi (demo concept; the business agreed to see a free demo homepage).",
      objective: "Give the agency a credible online presence concept: buy, sell and rent services, property categories for its sectors, and instant contact from every section.",
      role: "Design and development — colour direction, layout, copy, property category presentation and enquiry flow.",
      tools: "HTML, CSS, JavaScript; deployed on Vercel; clearly-labelled sample property photography.",
      deliverables: "Live demo homepage: services, filterable Plots / Houses / Shops categories, how-it-works, sticky mobile Call + WhatsApp bar, prefilled WhatsApp enquiry messages.",
      results: "Demo published live for the owner's feedback. No listings, prices or results were invented for the concept.",
      link: "https://izhar-real-estate-demo.vercel.app",
      linkLabel: "Open live demo"
    },
    barakah: {
      cat: "Website Development — E-commerce",
      title: "Barakah Store — E-commerce Operations",
      img: "",
      overview: "Barakah Store is the e-commerce business I co-founded in October 2024. Beyond the storefront itself, my work is the operating layer: keeping products accurate, managing orders, maintaining the website and running daily e-commerce operations.",
      client: "Barakah Store (barakahstore.pk) — my own business, co-founded with Tayyab Shaikh.",
      objective: "Run a reliable online store: accurate product pages, smooth order handling and a website customers can trust.",
      role: "Co-Founder — order management, product management, website management and e-commerce operations.",
      tools: "E-commerce platform management, product and order workflows, website maintenance.",
      deliverables: "Ongoing store operations since October 2024: product catalogue upkeep, order processing and website management.",
      results: "A live, operating store. Sales figures are business-confidential and are not published here.",
      link: "https://www.barakahstore.pk",
      linkLabel: "Visit the store"
    },
    alfaaz: {
      cat: "Video Editing",
      title: "'Alfaaz' — Punjabi Music Video",
      img: "assets/img/alfaaz-cover.jpg",
      alt: "Alfaaz music video cover artwork",
      overview: "A full vertical music video for the Punjabi track 'Alfaaz': 15 scenes edited to the exact lyric timing of the supplied audio, with animated characters, lyric captions in the Instagram/TikTok safe zone, and cover artwork for upload.",
      client: "Personal production project.",
      objective: "Turn an audio track into a complete, upload-ready vertical music video where every scene matches the lyric being sung.",
      role: "Video editor — scene planning, timing, animation direction, captions, sound sync and cover design.",
      tools: "Motion-graphics and video editing pipeline, FFmpeg, caption timing measured from the actual audio track.",
      deliverables: "52.8-second vertical master at 1080x1920, cover artwork and upload copy.",
      results: "Completed and delivered as an upload-ready master. View counts are not claimed here.",
      link: "",
      linkLabel: ""
    },
    introreel: {
      cat: "Video Editing",
      title: "Personal Brand Intro Reel",
      img: "assets/img/intro-reel-frame.jpg",
      alt: "Frame from the personal brand intro motion-graphics reel",
      overview: "A motion-graphics introduction reel for @shaikhh.affaan: large-type scenes in my brand colours, visuals synced to the voiceover line by line, introducing Shaikh Digital Media and Barakah Store under one message — Learn. Build. Grow.",
      client: "My own personal brand, @shaikhh.affaan.",
      objective: "Introduce who I am and what I build in under 30 seconds, in a style recognisable as mine.",
      role: "Concept, storyboard, motion design and edit.",
      tools: "Motion-graphics pipeline, voiceover sync, brand colour and type system.",
      deliverables: "Vertical intro reel at 1080x1920 with synced captions and brand-consistent scenes.",
      results: "Used as the launch post for my Instagram and LinkedIn presence. Engagement figures are not claimed here.",
      link: "https://www.instagram.com/shaikhh.affaan",
      linkLabel: "See @shaikhh.affaan"
    },
    brandkit: {
      cat: "Graphic Design & Branding",
      title: "Personal Brand Identity & Templates",
      img: "",
      overview: "The identity system behind @shaikhh.affaan and this website: signature lime and sky blue on near-black and pale sage, Bricolage Grotesque ExtraBold headings with Manrope body text, and reusable templates so every post looks like it came from the same person.",
      client: "My own personal brand.",
      objective: "One recognisable visual system across Instagram, LinkedIn, video and web — defined once, applied consistently.",
      role: "Brand direction and design — palette, typography, templates and application rules.",
      tools: "Graphic design tools, colour and type system documentation, social templates.",
      deliverables: "Locked colour palette with usage roles, font pairing, Instagram templates and this website's design system.",
      results: "In daily use across my content and this portfolio. The palette was checked against existing brands before locking.",
      link: "",
      linkLabel: ""
    },
    leadgen: {
      cat: "Digital Marketing",
      title: "Shaikh Digital Media — Lead Generation System",
      img: "",
      overview: "The daily lead-generation operation behind Shaikh Digital Media: researching small businesses that genuinely need a website or store, preparing personalised pitches that explain the benefit to that business, and tracking every prospect across channels so nobody is contacted twice.",
      client: "Shaikh Digital Media — my own agency's client acquisition.",
      objective: "Reach small businesses with a real need, with a message about their problem — not a generic sales blast.",
      role: "Strategy and execution — targeting rules, pitch writing, demo-first offer and follow-up tracking.",
      tools: "Business research, LinkedIn, Instagram and WhatsApp outreach workflows, prospect tracking.",
      deliverables: "Daily researched prospect packs with personalised messages, demo offers and a no-repeat tracking system across channels.",
      results: "The system produced real demo requests, including the Sketch Coffee and Izhar Real Estate demo concepts in this portfolio. Reply-rate figures are not published.",
      link: "",
      linkLabel: ""
    },
    outreach: {
      cat: "AI & Automation",
      title: "AI-Assisted Outreach Workflow",
      img: "",
      overview: "An AI-assisted workflow that supports agency outreach end to end: researching businesses, drafting personalised pitches, preparing demo briefs and tracking replies — with human approval checkpoints before any message is sent or commitment made.",
      client: "Shaikh Digital Media — internal system.",
      objective: "Make thorough, personalised outreach sustainable every day without losing quality or control.",
      role: "Workflow design and operation — process mapping, AI tooling, quality checks and approval gates.",
      tools: "AI research and writing tools, structured prospect data, demo production workflow.",
      deliverables: "A repeatable daily system: research pack, personalised pitches, demo pipeline and reply tracking.",
      results: "Running as the agency's daily outreach process. Time-saved or reply metrics are not claimed without measurement.",
      link: "",
      linkLabel: ""
    },
    aicontent: {
      cat: "AI & Automation",
      title: "AI-Assisted Content Production",
      img: "",
      overview: "A short-form content pipeline that combines AI image generation and assisted scripting with human editing judgement: visuals are checked against the voiceover so every spoken step is actually shown on screen, inside a phone frame where the step happens in an app.",
      client: "My own content and Shaikh Digital Media production.",
      objective: "Produce consistent, high-quality short-form content faster, without the generic AI-generated feel.",
      role: "Pipeline design, AI visual direction, editing and quality control.",
      tools: "AI image generation, motion-graphics tooling, video editing, caption and timing checks.",
      deliverables: "Repeatable content workflow used for educational reels, intro videos and music-video production.",
      results: "In active use for my published content. Production-speed figures are not claimed without measurement.",
      link: "",
      linkLabel: ""
    }
  };

  var modal = document.getElementById("caseModal");
  var lastFocus = null;

  function openCase(key) {
    var c = CASES[key];
    if (!c) return;
    lastFocus = document.activeElement;
    document.getElementById("caseCat").textContent = c.cat;
    document.getElementById("caseTitle").textContent = c.title;
    document.getElementById("caseOverview").textContent = c.overview;
    document.getElementById("caseClient").textContent = c.client;
    document.getElementById("caseObjective").textContent = c.objective;
    document.getElementById("caseRole").textContent = c.role;
    document.getElementById("caseTools").textContent = c.tools;
    document.getElementById("caseDeliverables").textContent = c.deliverables;
    document.getElementById("caseResults").textContent = c.results;
    var media = document.getElementById("caseMedia");
    if (c.img) {
      media.innerHTML = '<img src="' + c.img + '" alt="' + c.alt + '">';
      media.style.display = "";
    } else {
      media.innerHTML = '<div class="placeholder-panel"><small>Case study</small><div class="big">' +
        c.title.replace(/&/g, "&amp;") + '</div><p style="color:#B9C7AE">Project screenshot to be added</p></div>';
      media.style.display = "";
    }
    var actions = document.getElementById("caseActions");
    actions.innerHTML = "";
    if (c.link) {
      var a = document.createElement("a");
      a.className = "btn dark small";
      a.href = c.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = c.linkLabel + " \u2197";
      actions.appendChild(a);
    }
    var contact = document.createElement("a");
    contact.className = "btn small";
    contact.href = "#contact";
    contact.textContent = "Start a similar project";
    contact.addEventListener("click", closeCase);
    actions.appendChild(contact);

    modal.hidden = false;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }

  function closeCase() {
    modal.classList.remove("open");
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-case]").forEach(function (btn) {
    btn.addEventListener("click", function () { openCase(btn.getAttribute("data-case")); });
  });
  modal.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", closeCase);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeCase();
  });

  /* Inquiry form -> mailto */
  var form = document.getElementById("inquiryForm");
  var note = document.getElementById("formNote");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var email = document.getElementById("fEmail").value.trim();
    var service = document.getElementById("fService").value;
    var desc = document.getElementById("fDesc").value.trim();
    if (!name || !email || !service || !desc) {
      note.textContent = "Please fill in all four fields, then press Send via Email again.";
      note.style.color = "#B3261E";
      return;
    }
    var subject = "Project inquiry — " + service + " — " + name;
    var body = "Assalamu Alaikum Affan,\n\n" +
      "My name is " + name + ".\n" +
      "Service required: " + service + "\n\n" +
      "Project description:\n" + desc + "\n\n" +
      "You can reply to me at: " + email + "\n";
    var href = "mailto:shaikhmuhammadaffanfarooqui@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    note.textContent = "Opening your email app with the message ready — just press send there.";
    note.style.color = "";
    window.location.href = href;
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
