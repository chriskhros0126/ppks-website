(function () {
      const WA_ANG = "60178640709";
      const DEFAULT_MSG = "Hi Chef Ang, I'm interested in PPKS Baking & Cooking Academy";

      function waLink(number, text) {
        return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
      }

      function setWa(el, number, text) {
        if (!el) return;
        el.href = waLink(number, text);
        if (el.tagName === "A") {
          el.target = "_blank";
          el.rel = "noopener noreferrer";
        }
      }

      setWa(document.getElementById("heroWa"), WA_ANG, DEFAULT_MSG);
      setWa(document.getElementById("floatWa"), WA_ANG, DEFAULT_MSG);
      setWa(document.getElementById("footerWaAng"), WA_ANG, DEFAULT_MSG);

      document.querySelectorAll("[data-prefill-course]").forEach(function (a) {
        a.addEventListener("click", function () {
          var val = a.getAttribute("data-prefill-course");
          var sel = document.getElementById("course");
          if (val && sel) sel.value = val;
        });
      });

      document.getElementById("year").textContent = String(new Date().getFullYear());

      var I18N = {
        en: {
          "logo.sub": "Baking & Cooking Academy",
          "nav.courses": "Courses",
          "nav.curriculum": "Modules",
          "nav.careers": "Hotels",
          "nav.register": "Register",
          "nav.location": "Visit",
          "nav.kitchen": "Kitchen",
          "nav.facial": "Facial",
          "cta.wa": "WhatsApp",
          "cta.waNow": "WhatsApp Us Now",
          "cta.courses": "See Courses",
          "cta.waCourse": "WhatsApp this course",
          "cta.register": "Register",
          "cta.registerNow": "Register Now",
          "cta.learn": "Learn more",
          "cta.promo": "Ask about the promo",
          "cta.hotels": "WhatsApp about placements",
          "cta.xhs": "Xiaohongshu / 小红书",
          "hero.brand": "Baking & Cooking Academy · Est. 1999",
          "hero.badge": "PPKS Baking & Cooking Academy",
          "hero.h1": "Turn your passion for baking & cooking into a career",
          "hero.sub": "Professional culinary and baking training in Penampang, Sabah. 2-year pathway, 9 certificates, hotel practical, and allowance of RM1,500 / month or above. No SPM required.",
          "pill.years": "2-Year Programme",
          "pill.certs": "9 Certificates",
          "pill.practical": "Practical Training",
          "pill.allow": "Allowance RM1,500+/month",
          "pill.spm": "No SPM Required",
          "nav.why": "Why PPKS",
          "nav.life": "Student Life",
          "nav.programs": "Programmes",
          "prog.title": "Community programmes & activities",
          "prog.lead": "Holiday courses, weekend classes, workshop partnerships, and food-handler training — use the arrows to see every programme.",
          "prog.tag.student": "Students",
          "prog.tag.event": "Events",
          "prog.tag.cert": "Certification",
          "prog.tag.community": "Community",
          "prog.tag.school": "Schools",
          "prog.holiday": "Student school holiday short course",
          "prog.holidayp": "Hands-on baking during school holidays for students.",
          "prog.weekend": "Student weekend class",
          "prog.weekendp": "Weekend kitchen practice for students who want extra skills.",
          "prog.judge": "Competition judge",
          "prog.judgep": "PPKS chefs supporting culinary competitions as judges.",
          "prog.food": "Food Handler Course",
          "prog.foodp": "Kursus Pengendalian Makanan — food safety training for kitchens and F&B.",
          "prog.yb": "Course with YB",
          "prog.ybp": "Community cooking programmes run together with YB partners.",
          "prog.ngo": "Course with NGO",
          "prog.ngop": "Skill workshops delivered with NGO partners.",
          "prog.assoc": "Programme with associations",
          "prog.assocp": "Baking programmes organised with community associations.",
          "prog.school": "School programme",
          "prog.schoolp": "On-campus cooking & baking sessions for schools.",
          "aria.progPrev": "Previous programmes",
          "aria.progNext": "Next programmes",
          "aria.progTrack": "Programme cards",
          "why.title": "Why students choose PPKS",
          "why.lead": "A Sabah academy built for careers — not a brochure full of guarantees we cannot make.",
          "why.certs": "9 certificates per course",
          "why.certsp": "SKM Levels 1–3, centre professional diplomas, a diploma, an advanced diploma, and a hotel practical certificate.",
          "why.years": "2-year programme",
          "why.yearsp": "1 year at the training centre + 1 year hotel practical at a 5-star hotel.",
          "why.spm": "No SPM required",
          "why.spmp": "Beginners and career-switchers are welcome. Age is not limited.",
          "why.chefs": "Experienced instructors",
          "why.chefsp": "Chef is a Halal Certificate Holder.",
          "why.hotels": "Workplace practical",
          "why.hotelsp": "Partner hotels. Practical allowance RM1,500 / month or above.",
          "why.pay": "Tuition installment",
          "why.payp": "Interest-free instalment plans are available.",
          "why.sch": "Financial aid application help",
          "why.schp": "For eligible students.",
          "cat.pro": "Professional programmes",
          "cat.biz": "Business & career",
          "cat.life": "Short courses",
          "cat.flag": "Flagship",
          "cat.shop": "Start a shop",
          "cat.adv": "Advanced",
          "tile.skm1": "SKM Level 1",
          "tile.skm1p": "Malaysian Skills Certificate. Ask Chef Ang for current intake.",
          "tile.skm2": "SKM Level 2",
          "tile.skm2p": "Build on Level 1. Culinary, pastry, or bread track.",
          "tile.skm3": "SKM Level 3",
          "tile.skm3p": "Advanced skills certificate. Details via WhatsApp.",
          "tile.dipc": "Diploma in Culinary Arts",
          "tile.dipcp": "Warnborough College UK pathway. Tuition: ask Chef Ang.",
          "tile.dipp": "Diploma in Patisserie",
          "tile.dippp": "Pastry pathway. Promo: first 5 registrations, 50% off SKM / diploma.",
          "tile.bizp": "Setup, location, suppliers, machines, costing — not only kitchen skills.",
          "tile.adv": "Advanced Commercial Course",
          "tile.advp": "For people already cooking who want commercial production. Ask for details.",
          "tile.hobby": "Hobby Class",
          "tile.hobbyp": "Bake for home and weekends.",
          "tile.kids": "Children Class (Age 6–15)",
          "tile.kidsp": "For ages 6 to 15.",
          "tile.fam": "Parent & Child Class",
          "tile.famp": "Parents learn together with their children.",
          "tile.priv": "Private one-to-one",
          "tile.privp": "Specialist session with the chef.",
          "trial.title": "Free 1-week trial",
          "trial.lead": "Try one week before you decide. Fill in the form and we will contact you.",
          "trial.cta": "Book my free trial",
          "certs.title": "One course, 9 certificates",
          "cert.1": "SKM Level 1",
          "cert.2": "SKM Level 2",
          "cert.3": "SKM Level 3",
          "cert.4": "Centre Professional Diploma Level 1",
          "cert.5": "Centre Professional Diploma Level 2",
          "cert.6": "Centre Professional Diploma Level 3",
          "cert.7": "Diploma in Patisserie / Culinary Arts",
          "cert.8": "Advanced Diploma",
          "cert.9": "Hotel Practical Certificate",
          "certs.note": "Bonus: Annual Best Performance Certificate",
          "hotels.genting": "Recruitment / visit — not a confirmed internship",
          "biz.title": "Want to start your own bakery?",
          "biz.lead": "One-stop consulting and resources for bakery owners.",
          "biz.1": "Site selection consulting",
          "biz.2": "Renovation and fit-out",
          "biz.3": "Funding and financing introduction",
          "biz.4": "Technical consulting",
          "biz.5": "Direct contact with equipment supplier factories",
          "biz.6": "Factory supply of materials",
          "biz.7": "Staff training",
          "biz.8": "And more — just ask",
          "path.title": "What would you like to learn?",
          "path.cook": "Baking & Cooking",
          "path.cookp": "The main academy. Courses are open now.",
          "path.beauty": "Beauty & Facial",
          "path.beautyp": "Coming soon. Join the waitlist — not open yet.",
          "path.wait": "Join waitlist",
          "faq.title": "Frequently asked questions",
          "faq.q1": "Do I need SPM?",
          "faq.a1": "No. Beginners can join.",
          "faq.q2": "How long is the flagship programme?",
          "faq.a2": "2 years: 1 year at the training centre + 1 year hotel practical at a 5-star hotel.",
          "faq.q3": "How many certificates can I receive?",
          "faq.a3": "9 per course: SKM Levels 1–3, centre professional diplomas, a diploma, an advanced diploma, and a hotel practical certificate.",
          "faq.q4": "Is practical training provided?",
          "faq.a4": "Yes — placements are not limited to Sabah; other places are possible too.",
          "faq.q5": "How much is the allowance?",
          "faq.a5": "RM1,500 per month or above.",
          "faq.q6": "Can I pay by instalment?",
          "faq.a6": "Interest-free instalment plans are available.",
          "faq.q7": "Can I apply for financial aid?",
          "faq.a7": "We can help eligible students apply.",
          "faq.q8": "Do you have children’s, hobby, or private classes?",
          "faq.a8": "Yes. Choose them on the form and we will arrange dates.",
          "faq.q9": "How do I register?",
          "faq.a9": "Fill the form. WhatsApp opens to Chef Ang with your details. Or tap WhatsApp.",
          "faq.q10": "Can I find a job after graduation?",
          "faq.a10": "We help with job placement, and partner hotels often take practical students on as permanent staff.",
          "faq.q11": "Do you provide accommodation for outstation students?",
          "faq.a11": "Yes, accommodation is available for outstation students. Ask Chef Ang for details.",
          "final.title": "Ready to start your culinary journey?",
          "final.lead": "Book your free 1-week trial and find which programme fits you.",
          "reg.ok": "WhatsApp is opening with your details. If it does not open, tap the WhatsApp button.",
          "reg.opt.cul": "Culinary Arts",
          "reg.opt.pat": "Patisserie",
          "reg.opt.hob": "Hobby Class",
          "reg.opt.kid": "Children Class",
          "reg.opt.fam": "Parent & Child Class",
          "reg.opt.priv": "Private Class",
          "trust.est": "<strong>Est. 1999</strong>",
          "trust.jpk": "JPK · 技能发展局",
          "trust.uk": "Warnborough College UK",
          "trust.certs": "2 years · 9 certificates",
          "trust.halal": "Chef: Halal Certificate Holder",
          "courses.eyebrow": "Programmes",
          "courses.title": "Choose your path",
          "courses.lead": "Pick a path — or choose “Not sure yet” on the form and Chef Ang will recommend one.",
          "courses.a.badge": "2 years · 9 certs",
          "courses.a.kicker": "Flagship",
          "courses.a.h": "2-Year Chef Course",
          "courses.a.meta": "1 year at the training centre + 1 year practical at a 5-star hotel",
          "courses.a.allowLabel": "Practical allowance",
          "courses.a.allow": "RM1,500 / month or above",
          "courses.a.allowNote": "At 5-star partner hotels.",
          "courses.tuition": "Tuition: ask Chef Ang",
          "courses.a.l1": "9 certificates on completion.",
          "courses.a.l2": "UK Diploma and Advanced Diploma in Patisserie and Culinary Art available",
          "courses.a.l3": "Hotel practical at 5-star partner hotels",
          "courses.a.l4": "No SPM requirement · unlimited age",
          "courses.b.badge": "Promo",
          "courses.b.kicker": "SKM",
          "courses.b.h": "1-Year SKM Course",
          "courses.b.meta": "6 months academy + 6 months bakery or hotel · 5 days/week",
          "courses.b.fee": "Tuition",
          "courses.b.save": "Limited promo price",
          "courses.b.inc": "Uniform, ingredients, notes and exam fees included",
          "courses.b.l1": "Chef shirt, apron, cap included",
          "courses.b.l2": "SKM Level 1 and 2 + PPKS Professional Certificates",
          "courses.b.l3": "5-star hotel placement pathway",
          "courses.c.badge": "Start a shop",
          "courses.c.kicker": "Business",
          "courses.c.h": "Bakery Business Course",
          "courses.c.meta": "For people who want to open a bakery, not only work in a hotel kitchen.",
          "courses.c.fee": "Details",
          "courses.c.price": "Ask Chef Ang",
          "courses.c.note": "Costing, production, and shop operations from the 9 course modules.",
          "courses.c.l1": "Built around bakery management and costing",
          "courses.c.l2": "Same kitchen standards, aimed at owners",
          "courses.c.l3": "1-week free trial class available",
          "courses.promo": "<strong>50% discount</strong> for the first 5 new registrations on Diploma in Patisserie Art, Diploma in Culinary Art, and SKM.",
          "mod.eyebrow": "Course modules",
          "mod.title": "What you study",
          "mod.lead": "Nine core modules.",
          "mod.1": "Ingredient knowledge and function<br /><small>配料的认识和作用</small>",
          "mod.2": "Mixing and processing techniques<br /><small>搅拌和制作过程</small>",
          "mod.3": "Storage of ingredients<br /><small>原料的储存</small>",
          "mod.4": "Baking skill and product finishing<br /><small>烘焙技巧及成品研讨</small>",
          "mod.5": "Personal hygiene check list<br /><small>个人卫生条例</small>",
          "mod.6": "Food handling principles<br /><small>食物处理原则</small>",
          "mod.7": "Costing<br /><small>成本计算</small>",
          "mod.8": "Safety at work<br /><small>厨房安全</small>",
          "mod.9": "Bakery Management<br /><small>管理学</small>",
          "gal.eyebrow": "What you’ll learn",
          "gal.title": "From classroom to plate",
          "gal.lead": "Real student kitchens and finished work.",
          "gal.videos": "Watch kitchen videos",
          "gal.tiktok": "More on TikTok @ppks.official",
          "gal.facebook": "Facebook",
          "gal.instagram": "Instagram",
          "gal.wa": "WhatsApp us",
          "gal.cap.chef": "Chef whites & finished cakes",
          "gal.cap.station": "Hands-on school programme",
          "gal.cap.collab": "Hobby class baking",
          "gal.cap.citrus": "School holiday short course",
          "gal.cap.dishes": "Swiss roll from class",
          "gal.cap.kitchen": "Dim sum practice",
          "gal.cap.puffs": "Cream puffs & pastry",
          "gal.cap.handler": "Food Handler training",
          "gal.cap.comp": "Competition judging",
          "gal.cap.zest": "Weekend kitchen class",
          "gal.cap.uk": "Youth skills programme",
          "gal.cap.rhythm": "Community hobby baking",
          "gal.cap.super": "Fresh bakery results",
          "gal.cap.skm": "Money-bag dumplings",
          "gal.cap.team": "Cookies & tarts",
          "gal.cap.yb": "Community programme with YB",
          "gal.cap.ngo": "NGO partnership course",
          "gal.cap.assoc": "Association programme",
          "vid.eyebrow": "Kitchen clips",
          "vid.title": "See the training in motion",
          "vid.lead": "Short clips from real PPKS kitchens. The 9 modules, hotel practical, 1-week trial, and 2-year / 9-certificate story.",
          "vid.clip1": "Clip 1",
          "vid.clip2": "Clip 2",
          "vid.clip3": "Clip 3",
          "vid.clip4": "Clip 4",
          "vid.tiktok": "TikTok @ppks.official",
          "vid.facebook": "Facebook",
          "vid.instagram": "Instagram",
          "vid.visit": "WhatsApp about a class visit",
          "train.eyebrow": "Inside the kitchen",
          "train.title": "Small class. Real supervision.",
          "train.lead": "Professional equipment, chef instructors, and focused station work — not a lecture hall.",
          "train.1h": "Guided technique, every session",
          "train.1p": "Chefs work side-by-side with students on the bench — zesting, mixing, plating — so habits form the right way from day one.",
          "train.1wa": "WhatsApp about class size",
          "train.2h": "Train on real kitchen equipment",
          "train.2p": "Stand mixers, scales, commercial prep tables — the same rhythm you’ll meet in hotel kitchens during practical placement.",
          "train.2wa": "WhatsApp about facilities",
          "train.3wa": "Chat with Chef Ang",
          "train.3h": "Halal Certificate Holder chef",
          "train.3p": "Our chef holds a Halal Certificate. Instruction in Bahasa Malaysia and English. Uniforms and hotel-kitchen standards.",
          "hotels.eyebrow": "Hotel practical",
          "hotels.title": "Workplace practical training",
          "hotels.quote": "We normally take practical students as permanent employees after their practical training with us.",
          "hotels.lead": "Practical allowance is RM1,500 per month or above.",
          "hotels.mou": "Partnership / MOU",
          "press.est": "Established 30 March 1999",
          "press.p1": "Pusat Pembangunan Kemahiran Sabah. Baking and cooking now. Facial beauty coming soon, not yet open.",
          "press.p2": "JPK = Jabatan Pembangunan Kemahiran (技能发展局). Warnborough College UK Centre Approval. Chef is a Halal Certificate Holder.",
          "reg.eyebrow": "Online registration",
          "reg.title": "Register or try 1 free week for SKM and diploma course",
          "reg.cert": "Register for your certificate",
          "reg.hobby": "Hobby class",
          "reg.ic": "IC number",
          "reg.contact": "Contact number",
          "reg.address": "Address",
          "reg.ph.ic": "e.g. 000000-12-0000",
          "reg.ph.address": "Your full address",
          "reg.err.ic": "Enter your IC number.",
          "reg.err.contact": "Enter a contact number.",
          "reg.err.address": "Enter your address.",
          "reg.p": "Submit the form and WhatsApp opens to Chef Ang with your details. For the free trial week, Chef Ang will contact you to arrange class.",
          "reg.reg": "Online registration",
          "reg.trial": "1-week free trial class",
          "reg.name": "Name",
          "reg.phone": "WhatsApp number",
          "reg.course": "Course interest",
          "reg.select": "Select a course",
          "reg.intake": "Preferred start",
          "reg.msg": "Message (optional)",
          "reg.submit": "Send via WhatsApp",
          "reg.required": " (required)",
          "reg.errTitle": "Please fix the following:",
          "reg.err.name": "Enter your name.",
          "reg.err.phone": "Enter a WhatsApp number.",
          "reg.err.course": "Select a course.",
          "reg.opt.a": "2-Year Chef Course / 两年厨师课程",
          "reg.opt.b": "1-Year SKM Course",
          "reg.opt.c": "Bakery Business Course / 烘焙创业课",
          "reg.opt.d": "Facial / 美容课程",
          "reg.opt.e": "Not sure yet",
          "reg.ph.name": "Your full name",
          "reg.ph.phone": "e.g. 017-xxx xxxx",
          "reg.ph.intake": "e.g. September 2026",
          "reg.ph.msg": "Anything we should know?",
          "loc.eyebrow": "Visit us",
          "loc.title": "Location",
          "loc.maps": "Get Directions",
          "loc.wa": "WhatsApp us",
          "footer.about": "Baking & Cooking Academy<br />Pusat Pembangunan Kemahiran Sabah<br />Est. 30 March 1999",
          "footer.contact": "Contact",
          "footer.visit": "Visit",
          "footer.copy": "PPKS Baking & Cooking Academy. All rights reserved.",
          "chat.fab": "ASK AI",
          "chat.title": "PPKS Assistant",
          "chat.sub": "Ask about courses, fees, and placements",
          "chat.send": "Send",
          "chat.ph": "Ask a question…",
          "chat.hello": "Hi. I can help with the 2-year course (9 certificates), SKM fees, hotel practical (RM1,500/month or above), 1-week free trial, and registration.",
          "chat.human": "Ready to talk to a human?",
          "chat.wa": "WhatsApp Chef Ang",
          "chat.thinking": "Thinking…",
          "chat.fail": "I could not reach the assistant just now. Please message Chef Ang on WhatsApp: 017-864 0709.",
          "chat.q1": "SKM fees",
          "chat.q2": "2-year course",
          "chat.q3": "Location & register",
          "chat.q1q": "What is the SKM course fee and promo price?",
          "chat.q2q": "Tell me about the 2-year course, 9 certificates, and practical allowance.",
          "chat.q3q": "Where is PPKS located and how do I register or try one free week?",
          "meta.desc": "PPKS Baking & Cooking Academy, Kota Kinabalu. 2-year chef course, 9 certificates. Practical allowance RM1,500/month or above. WhatsApp Chef Ang 017-864 0709.",
          "aria.skip": "Skip to content",
          "aria.home": "PPKS Baking & Cooking Academy home",
          "aria.nav": "Primary",
          "aria.track": "Landing",
          "aria.lang": "Language",
          "aria.openMenu": "Open menu",
          "aria.closeMenu": "Close menu",
          "aria.hero": "Hero",
          "aria.slides": "Hero slides",
          "aria.slide": "Show photo %s",
          "aria.trust": "Trust signals",
          "aria.gallery": "Photo gallery",
          "aria.clip1": "Play clip 1",
          "aria.clip2": "Play clip 2",
          "aria.clip3": "Play clip 3",
          "aria.clip4": "Play clip 4",
          "aria.press": "Credibility",
          "aria.tt": "TikTok @ppks.official",
          "aria.fb": "Facebook — Pusat Pembangunan Kemahiran Sabah",
          "aria.ig": "Instagram",
          "aria.wa": "Chat on WhatsApp",
          "aria.lightbox": "Enlarged photo",
          "aria.close": "Close",
          "aria.chat": "PPKS course assistant",
          "aria.closeChat": "Close chat",
          "aria.chatInput": "Your message"
        },
        zh: {
          "logo.sub": "烘焙与烹饪学院",
          "nav.courses": "课程",
          "nav.curriculum": "课程模块",
          "nav.careers": "酒店实习",
          "nav.register": "报名",
          "nav.location": "参观",
          "nav.kitchen": "烹饪",
          "nav.facial": "美容",
          "cta.wa": "WhatsApp",
          "cta.waNow": "立刻 WhatsApp",
          "cta.courses": "查看课程",
          "cta.waCourse": "WhatsApp 询问此课",
          "cta.register": "去报名",
          "cta.registerNow": "立即报名",
          "cta.learn": "了解更多",
          "cta.promo": "询问优惠",
          "cta.hotels": "询问酒店实习",
          "cta.xhs": "小红书",
          "hero.brand": "烘焙与烹饪学院 · 创办于 1999",
          "hero.h1": "把烘焙与烹饪的热情变成事业",
          "hero.badge": "PPKS 烘焙烹饪学院",
          "hero.sub": "沙巴兵南邦专业烹饪与烘焙培训。两年路径、9 张证书、酒店实习，津贴每月 RM1,500 或以上。无需 SPM。",
          "pill.years": "两年课程",
          "pill.certs": "9 张证书",
          "pill.practical": "酒店实习",
          "pill.allow": "津贴每月 RM1,500 或以上",
          "pill.spm": "无需 SPM",
          "nav.why": "为何选 PPKS",
          "nav.life": "校园生活",
          "nav.programs": "活动项目",
          "prog.title": "社区课程与活动",
          "prog.lead": "假期班、周末班、合作工作坊与食物处理课程 —— 点左右按钮查看全部。",
          "prog.tag.student": "学生",
          "prog.tag.event": "赛事",
          "prog.tag.cert": "认证",
          "prog.tag.community": "社区",
          "prog.tag.school": "学校",
          "prog.holiday": "学生假期短期班",
          "prog.holidayp": "学校假期期间的动手烘焙课程。",
          "prog.weekend": "学生周末班",
          "prog.weekendp": "周末厨房练习，帮助学生加强技能。",
          "prog.judge": "比赛评审",
          "prog.judgep": "PPKS 主厨担任烹饪比赛评审。",
          "prog.food": "食物处理课程",
          "prog.foodp": "Kursus Pengendalian Makanan —— 厨房与餐饮食品安全培训。",
          "prog.yb": "与州议员合作课程",
          "prog.ybp": "与 YB 合作举办的社区烹饪课程。",
          "prog.ngo": "与 NGO 合作课程",
          "prog.ngop": "与非政府组织合作的技能工作坊。",
          "prog.assoc": "与社团合作项目",
          "prog.assocp": "与社区社团合作的烘焙项目。",
          "prog.school": "走进校园项目",
          "prog.schoolp": "到学校开办的烹饪与烘焙课程。",
          "aria.progPrev": "上一组项目",
          "aria.progNext": "下一组项目",
          "aria.progTrack": "项目卡片",
          "why.title": "为什么学生选 PPKS",
          "why.lead": "沙巴的职业学院——我们不写无法兑现的保证。",
          "why.certs": "一个课程 9 张文凭",
          "why.certsp": "含 SKM Level 1、2、3、学院专业文凭 Level 1、2、3、文凭、高级文凭与酒店实习文凭。",
          "why.years": "两年课程",
          "why.yearsp": "一年在培训中心 + 一年在五星级酒店实习。",
          "why.spm": "无需 SPM",
          "why.spmp": "欢迎零基础与转行。年龄不限。",
          "why.chefs": "资深导师",
          "why.chefsp": "主厨为 Halal Certificate Holder。",
          "why.hotels": "职场实习",
          "why.hotelsp": "合作酒店实习。津贴每月 RM1,500 或以上。",
          "why.pay": "学费可分期付款（无利息）",
          "why.payp": "可分期付款，无利息。条款请问 Chef Ang。",
          "why.sch": "可协助申请助学金（合格者）",
          "why.schp": "合格者适用。",
          "cat.pro": "专业课程",
          "cat.biz": "创业与职业",
          "cat.life": "短期课程",
          "cat.flag": "旗舰",
          "cat.shop": "开店",
          "cat.adv": "进阶",
          "tile.skm1": "SKM Level 1",
          "tile.skm1p": "马来西亚技能证书。开课时间问 Chef Ang。",
          "tile.skm2": "SKM Level 2",
          "tile.skm2p": "在 1 级之上继续。烹饪、糕点或面包。",
          "tile.skm3": "SKM Level 3",
          "tile.skm3p": "进阶技能证书。详情 WhatsApp。",
          "tile.dipc": "烹饪文凭",
          "tile.dipcp": "英国 Warnborough 路径。学费请问 Chef Ang。",
          "tile.dipp": "糕点文凭",
          "tile.dippp": "糕点路径。前 5 名报名 SKM／文凭 50% 优惠。",
          "tile.bizp": "开店、选址、供应商、设备与成本——不只是下厨。",
          "tile.adv": "商业进阶课",
          "tile.advp": "给已会做、想做商业量产的人。详情另询。",
          "tile.hobby": "兴趣班",
          "tile.hobbyp": "周末在家也能烤。",
          "tile.kids": "儿童班（6–15 岁）",
          "tile.kidsp": "适合 6–15 岁。",
          "tile.fam": "亲子班",
          "tile.famp": "家长带孩子一起学习。",
          "tile.priv": "一对一私教",
          "tile.privp": "跟主厨单独上课。",
          "trial.title": "免费试课一周",
          "trial.lead": "先试一周再决定，填表后我们会联络你。",
          "trial.cta": "预约免费试课",
          "certs.title": "一个课程 9 张文凭",
          "cert.1": "SKM Level 1",
          "cert.2": "SKM Level 2",
          "cert.3": "SKM Level 3",
          "cert.4": "学院专业文凭 Level 1",
          "cert.5": "学院专业文凭 Level 2",
          "cert.6": "学院专业文凭 Level 3",
          "cert.7": "Diploma in Patisserie / Culinary Arts",
          "cert.8": "Advanced Diploma",
          "cert.9": "酒店实习文凭",
          "certs.note": "年度最佳表现证书",
          "hotels.genting": "招聘／参观——不是确认实习",
          "hotels.title": "职场实习培训",
          "biz.title": "想开自己的烘焙店？",
          "biz.lead": "提供一条龙咨询与资料，助你开店。",
          "biz.1": "选址咨询",
          "biz.2": "装潢",
          "biz.3": "资金介绍",
          "biz.4": "技术（Consult）",
          "biz.5": "设备供应商直接厂家联络（Consult）",
          "biz.6": "厂家供应材料（Consult）",
          "biz.7": "员工培训",
          "biz.8": "等等（Consult）",
          "path.title": "你想学什么？",
          "path.cook": "烘焙与烹饪",
          "path.cookp": "主学院。现在开课。",
          "path.beauty": "美容课程",
          "path.beautyp": "即将开课。先加入等候名单。",
          "path.wait": "加入等候",
          "faq.title": "常问问题",
          "faq.q1": "一定要有 SPM 吗？",
          "faq.a1": "不用。零基础可以来。",
          "faq.q2": "旗舰课程多久？",
          "faq.a2": "两年：一年培训中心 + 一年五星级酒店实习。",
          "faq.q3": "可以拿到几张证书？",
          "faq.a3": "一个课程 9 张：SKM Level 1、2、3、学院专业文凭 Level 1、2、3、文凭、高级文凭与酒店实习文凭。",
          "faq.q4": "有实习吗？",
          "faq.a4": "有。不一定要在沙巴，其他地区也可以。",
          "faq.q5": "津贴多少？",
          "faq.a5": "每月 RM1,500 或以上。",
          "faq.q6": "可以分期吗？",
          "faq.a6": "可以，分期付款无利息。",
          "faq.q7": "可以申请助学金吗？",
          "faq.a7": "可协助申请助学金（合格者）。",
          "faq.q8": "有儿童班、兴趣班、私教吗？",
          "faq.a8": "有。在表格里选，我们再安排日期。",
          "faq.q9": "怎么报名？",
          "faq.a9": "填表后 WhatsApp 会打开发给 Chef Ang。也可以直接 WhatsApp。",
          "faq.q10": "毕业之后能找到工作吗？",
          "faq.a10": "我们会协助就业安排，合作酒店也常把实习生转为正式员工。",
          "faq.q11": "提供住宿与外地学生吗？",
          "faq.a11": "有，为外地学生提供住宿。详情请问 Chef Ang。",
          "final.title": "准备开始你的厨师之路？",
          "final.lead": "先预约一周免费试课，再决定适合哪一门。",
          "reg.ok": "正在打开 WhatsApp。如果没开，请点 WhatsApp 按钮。",
          "reg.opt.cul": "烹饪",
          "reg.opt.pat": "糕点",
          "reg.opt.hob": "兴趣班",
          "reg.opt.kid": "儿童班",
          "reg.opt.fam": "亲子班",
          "reg.opt.priv": "私教",
          "gal.title": "PPKS 日常",
          "hero.sub": "沙巴兵南邦专业烹饪与烘焙培训。两年路径、9 张证书、酒店实习，津贴每月 RM1,500 或以上。无需 SPM。",
          "trust.est": "<strong>创办于 1999</strong>",
          "trust.jpk": "JPK · 技能发展局",
          "trust.uk": "英国 Warnborough College",
          "trust.certs": "两年 · 9 张文凭",
          "trust.halal": "主厨：Halal Certificate Holder",
          "courses.eyebrow": "课程",
          "courses.title": "选择你的路径",
          "courses.lead": "选择一条路径 — 或在表格选「还不确定」，由 Chef Ang 为你推荐。",
          "courses.a.badge": "两年 · 9 证",
          "courses.a.kicker": "主力课程",
          "courses.a.h": "两年厨师课程",
          "courses.a.meta": "培训中心上课 1 年 + 五星级酒店实习 1 年",
          "courses.a.allowLabel": "实习津贴",
          "courses.a.allow": "每月 RM1,500 或以上",
          "courses.a.allowNote": "五星级合作酒店。",
          "courses.tuition": "学费请询问 Chef Ang",
          "courses.a.l1": "毕业可获 9 张证书。",
          "courses.a.l2": "可报英国糕点与烹饪 Diploma / Advanced Diploma",
          "courses.a.l3": "五星级合作酒店实习",
          "courses.a.l4": "无需 SPM · 不限年龄",
          "courses.b.badge": "优惠",
          "courses.b.kicker": "SKM",
          "courses.b.h": "一年 SKM 课程",
          "courses.b.meta": "学院 6 个月 + 面包店或酒店 6 个月 · 每周 5 天",
          "courses.b.fee": "学费",
          "courses.b.save": "限时优惠价",
          "courses.b.inc": "含制服、原料、笔记与考试费",
          "courses.b.l1": "含厨师衣、围裙、帽",
          "courses.b.l2": "SKM 1、2 级 + PPKS 专业证书",
          "courses.b.l3": "五星酒店实习路径",
          "courses.c.badge": "开店",
          "courses.c.kicker": "创业",
          "courses.c.h": "烘焙创业课程",
          "courses.c.meta": "给想开烘焙店的人，不只是进酒店厨房打工。",
          "courses.c.fee": "详情",
          "courses.c.price": "询问 Chef Ang",
          "courses.c.note": "围绕九大模块里的成本计算、制作与管理。",
          "courses.c.l1": "以烘焙管理与成本计算为主",
          "courses.c.l2": "同一套厨房标准，面向老板",
          "courses.c.l3": "可申请一周免费试课",
          "courses.promo": "<strong>前 5 名报名 50% 优惠</strong>：糕点文凭、烹饪文凭与 SKM。",
          "mod.eyebrow": "课程模块",
          "mod.title": "课程内容",
          "mod.lead": "九大核心模块。",
          "mod.1": "配料的认识和作用<br /><small>Ingredient knowledge and function</small>",
          "mod.2": "搅拌和制作过程<br /><small>Mixing and processing techniques</small>",
          "mod.3": "原料的储存<br /><small>Storage of ingredients</small>",
          "mod.4": "烘焙技巧及成品研讨<br /><small>Baking skill and product finishing</small>",
          "mod.5": "个人卫生条例<br /><small>Personal hygiene check list</small>",
          "mod.6": "食物处理原则<br /><small>Food handling principles</small>",
          "mod.7": "成本计算<br /><small>Costing</small>",
          "mod.8": "厨房安全<br /><small>Safety at work</small>",
          "mod.9": "管理学<br /><small>Bakery Management</small>",
          "gal.eyebrow": "课堂所学",
          "gal.title": "从课堂到成品",
          "gal.lead": "真实学生厨房与成品。",
          "gal.videos": "观看厨房短片",
          "gal.tiktok": "更多 TikTok @ppks.official",
          "gal.facebook": "Facebook",
          "gal.instagram": "Instagram",
          "gal.wa": "WhatsApp 我们",
          "gal.cap.chef": "厨师服与成品蛋糕",
          "gal.cap.station": "校园实作课程",
          "gal.cap.collab": "兴趣班烘焙",
          "gal.cap.citrus": "学校假期短课",
          "gal.cap.dishes": "课堂瑞士卷",
          "gal.cap.kitchen": "点心实作",
          "gal.cap.puffs": "泡芙与糕点",
          "gal.cap.handler": "食物处理员课程",
          "gal.cap.comp": "比赛评审",
          "gal.cap.zest": "周末厨房课",
          "gal.cap.uk": "青少年技能课程",
          "gal.cap.rhythm": "社区兴趣烘焙",
          "gal.cap.super": "新鲜烘焙成品",
          "gal.cap.skm": "福袋饺子",
          "gal.cap.team": "曲奇与挞",
          "gal.cap.yb": "与议员的社区课程",
          "gal.cap.ngo": "NGO 合作课程",
          "gal.cap.assoc": "社团合作课程",
          "vid.eyebrow": "厨房短片",
          "vid.title": "看实际上课",
          "vid.lead": "真实厨房短片。九大模块、酒店实习、一周试课、两年八证。",
          "vid.clip1": "短片 1",
          "vid.clip2": "短片 2",
          "vid.clip3": "短片 3",
          "vid.clip4": "短片 4",
          "vid.tiktok": "TikTok @ppks.official",
          "vid.facebook": "Facebook",
          "vid.instagram": "Instagram",
          "vid.visit": "WhatsApp 预约参观课堂",
          "train.eyebrow": "走进厨房",
          "train.title": "小班教学。现场指导。",
          "train.lead": "专业设备、厨师导师、工位实作——不是大教室听课。",
          "train.1h": "每堂课都有技法指导",
          "train.1p": "厨师在台边和学生一起刨皮、搅拌、摆盘，从第一天养成正确习惯。",
          "train.1wa": "询问班级人数",
          "train.2h": "用真实厨房设备上课",
          "train.2p": "搅拌机、秤、商用备料台——和酒店实习时会遇到的节奏一样。",
          "train.2wa": "询问设备",
          "train.3wa": "联络 Chef Ang",
          "train.3h": "主厨为 Halal Certificate Holder",
          "train.3p": "我们的厨师持有 Halal 证书。课堂用马来文与英文。",
          "hotels.eyebrow": "酒店实习",
          "hotels.title": "职场实习培训",
          "hotels.quote": "实习结束后，我们通常会把实习生转为正式员工。",
          "hotels.lead": "实习津贴每月 RM1,500 或以上。",
          "hotels.mou": "合作备忘录",
          "press.est": "创办于 1999 年 3 月 30 日",
          "press.p1": "沙巴技能发展中心。目前做烘焙与烹饪。美容课程尚未开课。",
          "press.p2": "JPK = 技能发展局（Jabatan Pembangunan Kemahiran）。英国 Warnborough College 中心批准。主厨为 Halal Certificate Holder。",
          "reg.eyebrow": "网上报名",
          "reg.title": "SKM 与文凭课程：报名，或免费试课一周",
          "reg.cert": "证书报名",
          "reg.hobby": "兴趣班",
          "reg.ic": "身份证号码",
          "reg.contact": "联络号码",
          "reg.address": "地址",
          "reg.ph.ic": "例如 000000-12-0000",
          "reg.ph.address": "您的完整地址",
          "reg.err.ic": "请填写身份证号码。",
          "reg.err.contact": "请填写联络号码。",
          "reg.err.address": "请填写地址。",
          "reg.p": "提交后会打开 WhatsApp 把资料发给 Chef Ang。若选免费试课，Chef Ang 会再联络你安排一周试课。",
          "reg.reg": "网上报名",
          "reg.trial": "一周免费试课",
          "reg.name": "姓名",
          "reg.phone": "WhatsApp 号码",
          "reg.course": "意向课程",
          "reg.select": "请选择课程",
          "reg.intake": "希望开学时间",
          "reg.msg": "留言（选填）",
          "reg.submit": "经 WhatsApp 送出",
          "reg.required": "（必填）",
          "reg.errTitle": "请先补上这些资料：",
          "reg.err.name": "请填写姓名。",
          "reg.err.phone": "请填写 WhatsApp 号码。",
          "reg.err.course": "请选择课程。",
          "reg.opt.a": "两年厨师课程 / 2-Year Chef Course",
          "reg.opt.b": "一年 SKM 课程",
          "reg.opt.c": "烘焙创业课 / Bakery Business Course",
          "reg.opt.d": "美容课程 / Facial",
          "reg.opt.e": "还不确定",
          "reg.ph.name": "你的姓名",
          "reg.ph.phone": "例如 017-xxx xxxx",
          "reg.ph.intake": "例如 2026 年 9 月",
          "reg.ph.msg": "还有什么要告诉我们？",
          "loc.eyebrow": "参观",
          "loc.title": "地址",
          "loc.maps": "打开地图",
          "loc.wa": "WhatsApp 我们",
          "footer.about": "烘焙与烹饪学院<br />沙巴技能发展中心<br />创办于 1999 年 3 月 30 日",
          "footer.contact": "联络",
          "footer.visit": "参观",
          "footer.copy": "PPKS 烘焙烹饪学院。版权所有。",
          "chat.fab": "问 AI",
          "chat.title": "PPKS 助手",
          "chat.sub": "询问课程、学费与酒店实习",
          "chat.send": "发送",
          "chat.ph": "输入问题…",
          "chat.hello": "你好。可以问两年九证课程、SKM 学费、酒店实习（每月 RM1,500 或以上）、一周免费试课和报名。",
          "chat.human": "要找真人咨询吗？",
          "chat.wa": "WhatsApp Chef Ang",
          "chat.thinking": "思考中…",
          "chat.fail": "助理暂时连不上。请 WhatsApp Chef Ang：017-864 0709。",
          "chat.q1": "SKM 学费",
          "chat.q2": "两年课程",
          "chat.q3": "地址与报名",
          "chat.q1q": "SKM 学费和优惠价是多少？",
          "chat.q2q": "两年课程、9 张证书和实习津贴怎么算？",
          "chat.q3q": "PPKS 在哪里？怎么报名或申请一周免费试课？",
          "meta.desc": "PPKS 烘焙烹饪学院，亚庇。两年厨师课程，9 张证书。实习津贴每月 RM1,500 或以上。WhatsApp Chef Ang 017-864 0709。",
          "aria.skip": "跳到正文",
          "aria.home": "PPKS 烘焙烹饪学院首页",
          "aria.nav": "主导航",
          "aria.track": "页面切换",
          "aria.lang": "语言",
          "aria.openMenu": "打开菜单",
          "aria.closeMenu": "关闭菜单",
          "aria.hero": "首页主视觉",
          "aria.slides": "首页照片",
          "aria.slide": "显示第 %s 张照片",
          "aria.trust": "信任标志",
          "aria.gallery": "照片相册",
          "aria.clip1": "播放短片 1",
          "aria.clip2": "播放短片 2",
          "aria.clip3": "播放短片 3",
          "aria.clip4": "播放短片 4",
          "aria.press": "资质",
          "aria.tt": "TikTok @ppks.official",
          "aria.fb": "Facebook — 沙巴技能发展中心",
          "aria.ig": "Instagram",
          "aria.wa": "用 WhatsApp 联络",
          "aria.lightbox": "放大照片",
          "aria.close": "关闭",
          "aria.chat": "PPKS 课程助手",
          "aria.closeChat": "关闭对话",
          "aria.chatInput": "输入你的问题"
        },
        ms: {
          "cta.register": "Daftar",
          "cta.registerNow": "Daftar Sekarang",
          "cta.learn": "Ketahui lanjut",
          "cta.courses": "Lihat kursus",
          "cta.waNow": "WhatsApp Kami",
          "cta.promo": "Tanya promosi",
          "nav.courses": "Kursus",
          "nav.why": "Kenapa PPKS",
          "nav.careers": "Latihan industri",
          "nav.life": "Kehidupan pelajar",
          "nav.programs": "Program",
          "prog.title": "Program komuniti & aktiviti",
          "prog.lead": "Kursus cuti sekolah, kelas hujung minggu, kerjasama bengkel, dan kursus pengendali makanan — guna anak panah untuk lihat semua.",
          "prog.tag.student": "Pelajar",
          "prog.tag.event": "Acara",
          "prog.tag.cert": "Persijilan",
          "prog.tag.community": "Komuniti",
          "prog.tag.school": "Sekolah",
          "prog.holiday": "Kursus pendek cuti sekolah",
          "prog.holidayp": "Kelas baking praktikal semasa cuti sekolah.",
          "prog.weekend": "Kelas hujung minggu pelajar",
          "prog.weekendp": "Latihan dapur hujung minggu untuk pelajar.",
          "prog.judge": "Juri pertandingan",
          "prog.judgep": "Chef PPKS menyokong pertandingan kulinari sebagai juri.",
          "prog.food": "Kursus Pengendalian Makanan",
          "prog.foodp": "Latihan keselamatan makanan untuk dapur dan F&B.",
          "prog.yb": "Kursus bersama YB",
          "prog.ybp": "Program memasak komuniti bersama rakan YB.",
          "prog.ngo": "Kursus bersama NGO",
          "prog.ngop": "Bengkel kemahiran bersama rakan NGO.",
          "prog.assoc": "Program bersama persatuan",
          "prog.assocp": "Program baking bersama persatuan komuniti.",
          "prog.school": "Program di sekolah",
          "prog.schoolp": "Sesi memasak & baking di sekolah.",
          "aria.progPrev": "Program sebelum",
          "aria.progNext": "Program seterusnya",
          "aria.progTrack": "Kad program",
          "nav.register": "Daftar",
          "nav.location": "Hubungi",
          "nav.kitchen": "Dapur",
          "nav.facial": "Facial",
          "hero.badge": "PPKS Baking & Cooking Academy",
          "hero.h1": "Jadikan minat baking & cooking sebagai kerjaya",
          "hero.sub": "Latihan kulinari profesional di Penampang, Sabah. Program 2 tahun, 9 sijil, latihan hotel, elaun RM1,500 / bulan atau lebih. SPM tidak wajib.",
          "pill.years": "Program 2 Tahun",
          "pill.certs": "9 Sijil",
          "pill.practical": "Latihan Praktikal",
          "pill.allow": "Elaun RM1,500+/bulan",
          "pill.spm": "SPM tidak wajib",
          "why.title": "Kenapa pelajar pilih PPKS",
          "why.lead": "Akademi kerjaya di Sabah — kami tidak menulis jaminan yang tidak boleh ditepati.",
          "why.certs": "9 sijil setiap kursus",
          "why.certsp": "SKM Level 1–3, diploma profesional pusat, diploma, diploma lanjutan, dan sijil praktikal hotel.",
          "why.years": "Program 2 tahun",
          "why.yearsp": "1 tahun di pusat latihan + 1 tahun latihan hotel di hotel 5 bintang.",
          "why.spm": "SPM tidak wajib",
          "why.spmp": "Pemula dan penukar kerjaya dialu-alukan.",
          "why.chefs": "Jurulatih berpengalaman",
          "why.chefsp": "Chef ialah Halal Certificate Holder.",
          "why.hotels": "Latihan tempat kerja",
          "why.hotelsp": "Hotel rakan kongsi. Elaun praktikal RM1,500 / bulan atau lebih.",
          "why.pay": "Yuran boleh ansuran",
          "why.payp": "Ansuran tanpa faedah disediakan.",
          "why.sch": "Bantuan permohonan bantuan kewangan",
          "why.schp": "Untuk pelajar yang layak.",
          "courses.title": "Apa yang boleh anda pelajari",
          "courses.lead": "Pilih laluan — atau pilih “Belum pasti” dan Chef Ang akan cadangkan.",
          "cat.pro": "Program profesional",
          "cat.biz": "Perniagaan & kerjaya",
          "cat.life": "Kursus jangka pendek",
          "trial.title": "Percubaan percuma 1 minggu",
          "trial.lead": "Cuba seminggu dahulu sebelum putuskan. Isi borang dan kami akan hubungi anda.",
          "trial.cta": "Tempah percubaan percuma",
          "certs.title": "Satu kursus, 9 sijil",
          "cert.1": "SKM Level 1",
          "cert.2": "SKM Level 2",
          "cert.3": "SKM Level 3",
          "cert.4": "Diploma Profesional Pusat Level 1",
          "cert.5": "Diploma Profesional Pusat Level 2",
          "cert.6": "Diploma Profesional Pusat Level 3",
          "cert.7": "Diploma dalam Patisserie / Seni Kulinari",
          "cert.8": "Diploma Lanjutan",
          "cert.9": "Sijil Praktikal Hotel",
          "certs.note": "Bonus: Sijil Prestasi Terbaik Tahunan",
          "hotels.title": "Latihan praktikal tempat kerja",
          "hotels.genting": "Pengambilan / lawatan — bukan intern tetap",
          "gal.title": "Kehidupan di PPKS",
          "gal.cap.chef": "Baju chef & kek siap",
          "gal.cap.station": "Program di sekolah",
          "gal.cap.collab": "Kelas hobi baking",
          "gal.cap.citrus": "Kursus cuti sekolah",
          "gal.cap.dishes": "Swiss roll dari kelas",
          "gal.cap.kitchen": "Latihan dim sum",
          "gal.cap.puffs": "Cream puff & pastri",
          "gal.cap.handler": "Kursus Pengendali Makanan",
          "gal.cap.comp": "Pengadilan pertandingan",
          "gal.cap.zest": "Kelas dapur hujung minggu",
          "gal.cap.uk": "Program kemahiran belia",
          "gal.cap.rhythm": "Baking komuniti",
          "gal.cap.super": "Hasil bakery segar",
          "gal.cap.skm": "Dumpling beg wang",
          "gal.cap.team": "Biskut & tart",
          "gal.cap.yb": "Program komuniti bersama YB",
          "gal.cap.ngo": "Kursus bersama NGO",
          "gal.cap.assoc": "Program bersama persatuan",
          "biz.title": "Nak buka bakery sendiri?",
          "biz.lead": "Perundingan dan sumber sehenti untuk pemilik bakery.",
          "path.title": "Anda mahu belajar apa?",
          "path.cook": "Baking & Cooking",
          "path.cookp": "Akademi utama. Kursus sedang dibuka.",
          "path.beauty": "Beauty & Facial",
          "path.beautyp": "Akan datang. Sertai senarai menunggu.",
          "path.wait": "Sertai senarai",
          "faq.title": "Soalan lazim",
          "faq.q1": "Perlu SPM ke?",
          "faq.a1": "Tidak. Pemula boleh sertai.",
          "faq.q2": "Berapa lama program utama?",
          "faq.a2": "2 tahun: 1 tahun di pusat latihan + 1 tahun latihan hotel di hotel 5 bintang.",
          "faq.q3": "Berapa sijil boleh saya terima?",
          "faq.a3": "9 setiap kursus: SKM Level 1–3, diploma profesional pusat, diploma, diploma lanjutan, dan sijil praktikal hotel.",
          "faq.q4": "Ada latihan praktikal?",
          "faq.a4": "Ya, penempatan tidak terhad kepada Sabah; tempat lain juga boleh.",
          "faq.q5": "Berapa elaun?",
          "faq.a5": "RM1,500 sebulan atau lebih.",
          "faq.q6": "Boleh bayar ansuran?",
          "faq.a6": "Ya, ansuran tanpa faedah disediakan.",
          "faq.q7": "Boleh mohon bantuan kewangan?",
          "faq.a7": "Kami boleh bantu pelajar yang layak memohon.",
          "faq.q8": "Ada kelas kanak-kanak, hobi atau persendirian?",
          "faq.a8": "Ya. Pilih dalam borang dan kami aturkan tarikh.",
          "faq.q9": "Macam mana nak daftar?",
          "faq.a9": "Isi borang. WhatsApp akan dibuka kepada Chef Ang. Atau tekan WhatsApp.",
          "final.title": "Sedia mulakan perjalanan kulinari anda?",
          "final.lead": "Tempah percubaan percuma seminggu dan cari program yang sesuai.",
          "reg.title": "Daftar atau cuba 1 minggu percuma untuk kursus SKM dan diploma",
          "reg.cert": "Daftar untuk sijil anda",
          "reg.hobby": "Kelas hobi",
          "reg.ic": "Nombor kad pengenalan",
          "reg.contact": "Nombor telefon",
          "reg.address": "Alamat",
          "reg.ph.ic": "cth. 000000-12-0000",
          "reg.ph.address": "Alamat penuh anda",
          "reg.err.ic": "Masukkan nombor kad pengenalan.",
          "reg.err.contact": "Masukkan nombor telefon.",
          "reg.err.address": "Masukkan alamat anda.",
          "reg.p": "Hantar borang dan WhatsApp dibuka kepada Chef Ang. Untuk percubaan, Chef Ang akan hubungi anda.",
          "reg.submit": "Daftar Sekarang",
          "reg.ok": "WhatsApp sedang dibuka. Jika tidak, tekan butang WhatsApp.",
          "reg.opt.e": "Belum pasti",
          "reg.opt.cul": "Culinary Arts",
          "reg.opt.pat": "Patisserie",
          "reg.opt.b": "SKM",
          "reg.opt.a": "Kursus Chef 2 Tahun",
          "reg.opt.c": "Kursus Perniagaan Bakery",
          "reg.opt.hob": "Kelas Hobi",
          "reg.opt.kid": "Kelas Kanak-kanak",
          "reg.opt.fam": "Kelas Ibu Bapa & Anak",
          "reg.opt.priv": "Kelas Persendirian",
          "reg.opt.d": "Beauty / Facial",
          "loc.maps": "Arah Google Maps",
          "chat.fab": "Tanya AI"
        }
      };

      function applyLang(lang) {
        var pack = I18N[lang] || I18N.en;
        document.documentElement.lang = lang === "zh" ? "zh-CN" : lang === "ms" ? "ms" : "en";
        document.querySelectorAll("[data-i18n]").forEach(function (el) {
          var k = el.getAttribute("data-i18n");
          if (pack[k]) el.textContent = pack[k];
        });
        document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
          var k = el.getAttribute("data-i18n-html");
          if (pack[k]) el.innerHTML = pack[k];
        });
        document.querySelectorAll("[data-i18n-caption]").forEach(function (el) {
          var k = el.getAttribute("data-i18n-caption");
          if (pack[k]) el.setAttribute("data-caption", pack[k]);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
          var k = el.getAttribute("data-i18n-placeholder");
          if (pack[k]) el.setAttribute("placeholder", pack[k]);
        });
        document.querySelectorAll("[data-i18n-q]").forEach(function (el) {
          var k = el.getAttribute("data-i18n-q");
          if (pack[k]) el.setAttribute("data-q", pack[k]);
        });
        document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
          var k = el.getAttribute("data-i18n-aria");
          if (!pack[k]) return;
          var n = el.getAttribute("data-n");
          el.setAttribute("aria-label", n ? pack[k].replace("%s", n) : pack[k]);
        });
        var menuBtn = document.querySelector(".nav-toggle");
        if (menuBtn) {
          var open = menuBtn.getAttribute("aria-expanded") === "true";
          menuBtn.setAttribute("aria-label", pack[open ? "aria.closeMenu" : "aria.openMenu"]);
        }
        if (pack["meta.desc"]) {
          var desc = document.querySelector('meta[name="description"]');
          var og = document.getElementById("ogDesc");
          var tw = document.getElementById("twDesc");
          if (desc) desc.setAttribute("content", pack["meta.desc"]);
          if (og) og.setAttribute("content", pack["meta.desc"]);
          if (tw) tw.setAttribute("content", pack["meta.desc"]);
        }
        document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
          btn.classList.toggle("is-on", btn.getAttribute("data-lang") === lang);
        });
        try { localStorage.setItem("ppks_lang", lang); } catch (e) {}
      }

      document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyLang(btn.getAttribute("data-lang"));
        });
      });
      var savedLang = "en";
      try { savedLang = localStorage.getItem("ppks_lang") || "en"; } catch (e) {}
      applyLang(savedLang);

      /* Mobile nav */
      var toggle = document.querySelector(".nav-toggle");
      var mobile = document.getElementById("navMobile");
      toggle.addEventListener("click", function () {
        var open = mobile.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        var pack = packLang();
        toggle.setAttribute("aria-label", pack[open ? "aria.closeMenu" : "aria.openMenu"]);
      });
      mobile.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobile.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });

      function packLang() {
        var l = document.documentElement.lang;
        if (l === "zh-CN") return I18N.zh;
        if (l === "ms") return I18N.ms;
        return I18N.en;
      }
      function setFieldError(id, on) {
        var input = document.getElementById(id);
        var err = document.getElementById(id + "Err");
        var field = input && input.closest(".field");
        if (field) field.classList.toggle("is-invalid", on);
        if (input) input.setAttribute("aria-invalid", on ? "true" : "false");
        if (err) err.hidden = !on;
      }
      function currentIntent() {
        var el = document.querySelector("input[name='intent']:checked");
        return el ? el.value : "register";
      }
      function requiredFields() {
        if (currentIntent() === "certificate") return ["name", "ic", "phone", "address"];
        if (currentIntent() === "hobby") return ["name", "phone"];
        return ["name", "phone", "course"];
      }
      function errKey(id) {
        return id === "phone" && currentIntent() === "certificate" ? "reg.err.contact" : "reg.err." + id;
      }
      function updateFormMode() {
        var intent = currentIntent();
        var isCert = intent === "certificate";
        /* Parents come before children in this list, so the nested course dropdown gets the final say. */
        document.querySelectorAll("#regForm [data-mode]").forEach(function (el) {
          var mode = el.getAttribute("data-mode");
          var show = mode === "certificate" ? isCert
            : mode === "course-select" ? !isCert && intent !== "hobby"
            : !isCert;
          el.hidden = !show;
          el.querySelectorAll("input, select, textarea").forEach(function (input) { input.disabled = !show; });
        });
        var pack = packLang();
        [["phoneLabel", isCert ? "reg.contact" : "reg.phone"], ["phoneErr", isCert ? "reg.err.contact" : "reg.err.phone"]].forEach(function (pair) {
          var el = document.getElementById(pair[0]);
          el.setAttribute("data-i18n", pair[1]);
          el.textContent = pack[pair[1]] || I18N.en[pair[1]];
        });
        ["name", "ic", "phone", "address", "course"].forEach(function (id) { setFieldError(id, false); });
        document.getElementById("formErrors").hidden = true;
        document.getElementById("formErrorList").innerHTML = "";
        document.getElementById("formSuccess").hidden = true;
      }
      document.querySelectorAll("input[name='intent']").forEach(function (radio) {
        radio.addEventListener("change", updateFormMode);
      });
      updateFormMode();

      /* Registration → WhatsApp */
      document.getElementById("regForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var nameEl = document.getElementById("name");
        var phoneEl = document.getElementById("phone");
        var courseEl = document.getElementById("course");
        var name = nameEl.value.trim();
        var phone = phoneEl.value.trim();
        var course = courseEl.value;
        var intake = document.getElementById("intake").value.trim();
        var message = document.getElementById("message").value.trim();
        var intent = currentIntent();
        var pack = packLang();
        var missing = [];
        requiredFields().forEach(function (id) {
          var empty = !document.getElementById(id).value.trim();
          setFieldError(id, empty);
          if (empty) missing.push({ id: id, msg: pack[errKey(id)] || I18N.en[errKey(id)] });
        });
        var box = document.getElementById("formErrors");
        var list = document.getElementById("formErrorList");
        if (missing.length) {
          list.innerHTML = "";
          missing.forEach(function (item) {
            var li = document.createElement("li");
            var a = document.createElement("a");
            a.href = "#" + item.id;
            a.textContent = item.msg;
            li.appendChild(a);
            list.appendChild(li);
          });
          box.hidden = false;
          box.focus();
          return;
        }
        box.hidden = true;
        list.innerHTML = "";
        var lines;
        if (intent === "certificate") {
          lines = [
            "Hi Chef Ang, I'd like to register for my certificate at PPKS.",
            "我想办理证书报名。",
            "",
            "Name / 姓名: " + name,
            "IC number / 身份证号码: " + document.getElementById("ic").value.trim(),
            "Contact number / 联络号码: " + phone,
            "Address / 地址: " + document.getElementById("address").value.trim()
          ];
        } else if (intent === "hobby") {
          lines = [
            "Hi Chef Ang, I'd like to join a hobby class at PPKS.",
            "我想报名兴趣班。",
            "",
            "Name / 姓名: " + name,
            "WhatsApp: " + phone,
            "Course interest / 课程: Hobby Class / 兴趣班",
            "Preferred start / 入学: " + (intake || "Not specified"),
            "Message / 留言: " + (message || "-")
          ];
        } else if (intent === "trial") {
          lines = [
            "Hi Chef Ang, I want to book the 1-week FREE trial class at PPKS.",
            "请安排一周免费试课。",
            "",
            "Name / 姓名: " + name,
            "WhatsApp: " + phone,
            "Course interest / 课程: " + course,
            "Preferred start / 入学: " + (intake || "Not specified"),
            "Message / 留言: " + (message || "-")
          ];
        } else {
          lines = [
            "Hi Chef Ang, I'd like to register at PPKS Baking & Cooking Academy.",
            "我想报名 PPKS 烘焙烹饪学院。",
            "",
            "Name / 姓名: " + name,
            "WhatsApp: " + phone,
            "Course interest / 课程: " + course,
            "Preferred start / 入学: " + (intake || "Not specified"),
            "Message / 留言: " + (message || "-")
          ];
        }
        window.open(waLink(WA_ANG, lines.join("\n")), "_blank", "noopener,noreferrer");
        var ok = document.getElementById("formSuccess");
        if (ok) ok.hidden = false;
      });

      document.querySelectorAll("[data-intent='trial']").forEach(function (el) {
        el.addEventListener("click", function () {
          var trial = document.querySelector("input[name='intent'][value='trial']");
          if (trial) { trial.checked = true; updateFormMode(); }
        });
      });

      function refreshFormErrors() {
        var pack = packLang();
        var checks = requiredFields().map(function (id) {
          return { id: id, ok: document.getElementById(id).value.trim(), msg: pack[errKey(id)] || I18N.en[errKey(id)] };
        });
        var box = document.getElementById("formErrors");
        var list = document.getElementById("formErrorList");
        var missing = [];
        checks.forEach(function (item) {
          var stillBad = document.getElementById(item.id).getAttribute("aria-invalid") === "true" && !item.ok;
          setFieldError(item.id, stillBad);
          if (stillBad) missing.push(item);
        });
        if (!box.hidden) {
          if (!missing.length) {
            box.hidden = true;
            list.innerHTML = "";
          } else {
            list.innerHTML = "";
            missing.forEach(function (item) {
              var li = document.createElement("li");
              var a = document.createElement("a");
              a.href = "#" + item.id;
              a.textContent = item.msg;
              li.appendChild(a);
              list.appendChild(li);
            });
          }
        }
      }
      ["name", "phone", "course", "ic", "address"].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.addEventListener("input", refreshFormErrors);
        el.addEventListener("change", refreshFormErrors);
      });

      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

      /* Reveal on scroll */
      var revealEls = document.querySelectorAll(".reveal");
      if (reduceMotion) {
        revealEls.forEach(function (el) { el.classList.add("in"); });
      } else if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        revealEls.forEach(function (el) { io.observe(el); });
      } else {
        revealEls.forEach(function (el) { el.classList.add("in"); });
      }

      /* Parallax */
      var heroBg = document.querySelector(".hero-bg");
      var parallaxImgs = document.querySelectorAll("[data-parallax-img]");
      function onScrollParallax() {
        if (reduceMotion) return;
        var sy = window.scrollY || 0;
        if (heroBg) {
          heroBg.style.transform = "translate3d(0," + (sy * 0.28) + "px,0) scale(1.08)";
        }
        parallaxImgs.forEach(function (img) {
          var media = img.parentElement;
          var rect = media.getBoundingClientRect();
          var mid = rect.top + rect.height / 2 - window.innerHeight / 2;
          var factor = parseFloat(img.getAttribute("data-parallax-img")) || 0.2;
          img.style.transform = "translate3d(0," + (-mid * factor) + "px,0)";
        });
      }
      if (!reduceMotion) {
        window.addEventListener("scroll", onScrollParallax, { passive: true });
        onScrollParallax();
      }

      /* Magnetic + tilt (system cursor stays visible) */
      if (!isTouch && !reduceMotion) {
        document.querySelectorAll(".magnetic").forEach(function (btn) {
          if (btn.id === "floatWa") return;
          btn.addEventListener("mousemove", function (e) {
            var r = btn.getBoundingClientRect();
            var x = e.clientX - (r.left + r.width / 2);
            var y = e.clientY - (r.top + r.height / 2);
            btn.style.transform = "translate(" + (x * 0.18) + "px," + (y * 0.18) + "px)";
          });
          btn.addEventListener("mouseleave", function () {
            btn.style.transform = "translate(0,0)";
          });
        });

        document.querySelectorAll(".tilt").forEach(function (card) {
          card.addEventListener("mousemove", function (e) {
            var r = card.getBoundingClientRect();
            var px = (e.clientX - r.left) / r.width;
            var py = (e.clientY - r.top) / r.height;
            var rx = (py - 0.5) * -8;
            var ry = (px - 0.5) * 10;
            card.style.transform = "perspective(800px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
            card.style.setProperty("--mx", (px * 100) + "%");
            card.style.setProperty("--my", (py * 100) + "%");
          });
          card.addEventListener("mouseleave", function () {
            card.style.transform = "perspective(800px) rotateX(0) rotateY(0)";
          });
        });
      }

      /* Hero auto slideshow */
      (function () {
        var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
        var dotsWrap = document.getElementById("heroDots");
        if (slides.length < 2) return;
        var idx = 0;
        var timer = null;
        slides.forEach(function (_, i) {
          var b = document.createElement("button");
          b.type = "button";
          b.setAttribute("data-i18n-aria", "aria.slide");
          b.setAttribute("data-n", String(i + 1));
          var pack = I18N[document.documentElement.lang === "zh-CN" ? "zh" : "en"];
          b.setAttribute("aria-label", (pack["aria.slide"] || "Show photo %s").replace("%s", String(i + 1)));
          if (i === 0) b.classList.add("is-active");
          b.addEventListener("click", function () { go(i); restart(); });
          dotsWrap.appendChild(b);
        });
        var dots = Array.prototype.slice.call(dotsWrap.querySelectorAll("button"));
        function go(n) {
          idx = (n + slides.length) % slides.length;
          slides.forEach(function (s, i) { s.classList.toggle("is-active", i === idx); });
          dots.forEach(function (d, i) { d.classList.toggle("is-active", i === idx); });
        }
        function next() { go(idx + 1); }
        function restart() {
          if (timer) clearInterval(timer);
          if (!reduceMotion) timer = setInterval(next, 5200);
        }
        restart();
      })();

      /* Programme cards carousel */
      (function () {
        var track = document.getElementById("progTrack");
        var prev = document.getElementById("progPrev");
        var next = document.getElementById("progNext");
        if (!track || !prev || !next) return;
        function step() {
          var card = track.querySelector(".prog-card");
          if (!card) return 280;
          var styles = window.getComputedStyle(track);
          var gap = parseFloat(styles.columnGap || styles.gap) || 14;
          return card.getBoundingClientRect().width + gap;
        }
        function scrollByDir(dir) {
          track.scrollBy({ left: dir * step(), behavior: reduceMotion ? "auto" : "smooth" });
        }
        prev.addEventListener("click", function () { scrollByDir(-1); });
        next.addEventListener("click", function () { scrollByDir(1); });
      })();

      /* Video cards: each clip plays inside its own card, one at a time */
      (function () {
        var cards = document.querySelectorAll(".video-thumb");
        if (!cards.length) return;
        var videos = [];

        function ensureSrc(video) {
          var src = video.getAttribute("data-src");
          if (!src) return Promise.resolve();
          if (video.getAttribute("src") === src && video.error == null && video.readyState > 0) {
            return Promise.resolve();
          }
          return new Promise(function (resolve) {
            var done = function () {
              video.removeEventListener("loadeddata", done);
              video.removeEventListener("error", onErr);
              resolve();
            };
            var onErr = function () {
              /* one retry with a cache-busted URL if the first load fails */
              var retry = src + (src.indexOf("?") >= 0 ? "&" : "?") + "r=" + Date.now();
              video.removeEventListener("error", onErr);
              video.addEventListener("loadeddata", done, { once: true });
              video.addEventListener("error", done, { once: true });
              video.src = retry;
              video.load();
            };
            video.addEventListener("loadeddata", done, { once: true });
            video.addEventListener("error", onErr, { once: true });
            video.src = src;
            video.load();
          });
        }

        cards.forEach(function (card) {
          var video = card.querySelector("video");
          var play = card.querySelector(".video-play");
          if (!video || !play) return;
          videos.push(video);

          function reset() {
            video.controls = false;
            card.classList.remove("is-playing");
          }

          play.addEventListener("click", function () {
            ensureSrc(video).then(function () {
              if (video.error) {
                reset();
                return;
              }
              card.classList.add("is-playing");
              video.controls = true;
              var p = video.play();
              if (p && p.catch) p.catch(function () { reset(); });
            });
          });

          video.addEventListener("play", function () {
            videos.forEach(function (v) { if (v !== video) v.pause(); });
          });
          video.addEventListener("ended", function () {
            reset();
            try { video.currentTime = 0; } catch (e) {}
          });
        });

        /* Warm sources when the section is near the viewport (after hero has started) */
        var warm = function () {
          videos.forEach(function (v) { ensureSrc(v); });
        };
        if ("IntersectionObserver" in window) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                warm();
                io.disconnect();
              }
            });
          }, { rootMargin: "200px 0px" });
          var stage = document.getElementById("videoThumbs");
          if (stage) io.observe(stage);
        } else {
          window.addEventListener("load", warm);
        }
      })();

      /* Lightbox for marquee */
      (function () {
        var box = document.getElementById("lightbox");
        var img = document.getElementById("lightboxImg");
        var cap = document.getElementById("lightboxCaption");
        var closeBtn = document.getElementById("lightboxClose");
        function openLb(src, caption, alt) {
          img.src = src;
          img.alt = alt || caption || "";
          cap.textContent = caption || "";
          box.hidden = false;
          box.classList.add("open");
          document.body.style.overflow = "hidden";
          closeBtn.focus();
        }
        function closeLb() {
          box.classList.remove("open");
          box.hidden = true;
          img.src = "";
          document.body.style.overflow = "";
        }
        document.querySelectorAll(".marquee-item").forEach(function (btn) {
          btn.addEventListener("click", function () {
            openLb(btn.getAttribute("data-full") || btn.querySelector("img").src, btn.getAttribute("data-caption") || "", (btn.querySelector("img") || {}).alt);
          });
        });
        closeBtn.addEventListener("click", closeLb);
        box.addEventListener("click", function (e) { if (e.target === box) closeLb(); });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && box.classList.contains("open")) closeLb();
        });
      })();

      /* ===== AI Chatbot (OpenRouter) ===== */
      var chatFab = document.getElementById("chatFab");
      var chatPanel = document.getElementById("chatPanel");
      var chatClose = document.getElementById("chatClose");
      var chatMessages = document.getElementById("chatMessages");
      var chatForm = document.getElementById("chatForm");
      var chatInput = document.getElementById("chatInput");
      var chatHistory = [];
      var chatBusy = false;
      var chatSendBtn = chatForm.querySelector('button[type="submit"]');

      function setChatBusy(busy) {
        chatBusy = busy;
        chatInput.disabled = busy;
        if (chatSendBtn) chatSendBtn.disabled = busy;
        document.querySelectorAll("#chatQuick button").forEach(function (b) { b.disabled = busy; });
      }

      function extractReply(data) {
        var msg = data && data.choices && data.choices[0] && data.choices[0].message;
        if (!msg) return "";
        var content = msg.content;
        var text = "";
        if (typeof content === "string") text = content;
        else if (Array.isArray(content)) {
          text = content.map(function (part) {
            if (typeof part === "string") return part;
            return part && (part.text || part.content) || "";
          }).join("");
        }
        text = text.replace(/<think>[\s\S]*?<\/think>/gi, "");
        text = text.replace(/^(?:(?:1\.\s*)?Analyze the Request[\s\S]*?(?:(?:2\.\s*)?Drafting the Content(?:\s*\(.*?\))?:?|Final (?:Response|Answer):?)\s*)/i, "");
        return text.trim();
      }

      function friendlyApiError(status, raw) {
        var msg = "";
        try {
          var parsed = JSON.parse(raw);
          msg = (parsed.error && parsed.error.message) || parsed.message || "";
        } catch (e) {}
        if (status === 401) return "The assistant key was rejected. Please WhatsApp Chef Ang at 017-864 0709.";
        if (status === 402) return "The assistant is out of credits right now. Please WhatsApp Chef Ang at 017-864 0709.";
        if (status === 429) return "Too many questions at once. Please wait a moment, or WhatsApp Chef Ang at 017-864 0709.";
        if (msg && /model/i.test(msg)) return "The assistant model is unavailable. Please WhatsApp Chef Ang at 017-864 0709.";
        return "I could not reach the assistant just now. Please message Chef Ang on WhatsApp: 017-864 0709.";
      }

      function escapeHtml(s) {
        return String(s)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function safeHref(url) {
        if (!url) return "";
        url = String(url).trim();
        if (/^(?:wa\.me\/|www\.)/i.test(url)) {
          url = "https://" + url;
        }
        try {
          var u = new URL(url, "https://www.ppks.com.my");
          if (u.protocol === "https:" || u.protocol === "http:" || u.protocol === "mailto:" || u.protocol === "tel:") {
            return u.href;
          }
        } catch (e) {}
        return "";
      }

      function renderChatHtml(text) {
        var html = escapeHtml(text || "");
        var tokens = [];
        function addToken(htmlSnippet) {
          var id = "%%%CHAT_LINK_" + tokens.length + "%%%";
          tokens.push(htmlSnippet);
          return id;
        }

        // 1. Markdown links: [label](url)
        html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, url) {
          var href = safeHref(url);
          if (href) {
            return addToken('<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + label + "</a>");
          }
          return label;
        });

        // 2. Raw URLs (e.g. https://... or http://... or wa.me/...)
        html = html.replace(/(^|[^"'>=\w])(https?:\/\/[^\s<]+|wa\.me\/[^\s<]+)/g, function (_, pre, url) {
          var trail = url.match(/[),.;]+$/) ? url.match(/[),.;]+$/)[0] : "";
          var core = trail ? url.slice(0, -trail.length) : url;
          var href = safeHref(core);
          if (href) {
            return pre + addToken('<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + core + "</a>") + trail;
          }
          return pre + url;
        });

        // 3. Chef Ang phone numbers
        html = html.replace(/(^|[^\w/])(?:\+?60|0)?17[-\s]?864[-\s]?0?709(?!\w)/g, function (fullMatch, pre) {
          var numberStr = fullMatch.slice(pre.length);
          return pre + addToken('<a href="https://wa.me/60178640709" target="_blank" rel="noopener noreferrer">' + numberStr + "</a>");
        });

        // 4. Bold text
        html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

        // 5. Line breaks
        html = html.replace(/\n/g, "<br>");

        // 6. Restore tokens
        for (var i = 0; i < tokens.length; i++) {
          html = html.replace("%%%CHAT_LINK_" + i + "%%%", tokens[i]);
        }

        return html;
      }

      function appendBubble(role, text, isErr) {
        var div = document.createElement("div");
        div.className = "chat-bubble " + role + (isErr ? " err" : "");
        if (role === "bot") div.innerHTML = renderChatHtml(text);
        else div.textContent = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return div;
      }

      function t(k) {
        var lang = document.documentElement.lang === "zh-CN" ? "zh" : "en";
        return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
      }

      function appendWaSuggestion() {
        var wrap = document.createElement("div");
        wrap.className = "chat-bubble bot";
        wrap.innerHTML = '<div>' + t("chat.human") + '</div><a class="btn btn-wa btn-sm chat-wa-cta" href="' +
          waLink(WA_ANG, DEFAULT_MSG) + '" target="_blank" rel="noopener noreferrer">' + t("chat.wa") + "</a>";
        chatMessages.appendChild(wrap);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }

      function openChat() {
        chatPanel.classList.add("open");
        chatFab.setAttribute("aria-expanded", "true");
        if (!chatMessages.childElementCount) {
          appendBubble("bot", t("chat.hello"));
        }
        setTimeout(function () { chatInput.focus(); }, 50);
      }
      function closeChat() {
        chatPanel.classList.remove("open");
        chatFab.setAttribute("aria-expanded", "false");
      }

      chatFab.addEventListener("click", function () {
        if (chatPanel.classList.contains("open")) closeChat();
        else openChat();
      });
      chatClose.addEventListener("click", closeChat);

      document.getElementById("chatQuick").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-q]");
        if (!btn) return;
        chatInput.value = btn.getAttribute("data-q");
        chatForm.requestSubmit();
      });

      async function askOpenRouter(userText) {
        chatHistory.push({ role: "user", content: userText });
        setChatBusy(true);
        var typing = document.createElement("div");
        typing.className = "chat-typing";
        typing.textContent = t("chat.thinking");
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
          var res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: chatHistory })
          });
          var raw = await res.text();
          typing.remove();
          if (!res.ok) {
            throw new Error(friendlyApiError(res.status, raw));
          }
          var data = JSON.parse(raw);
          var reply = extractReply(data) || "I could not generate a reply. Please WhatsApp Chef Ang at 017-864 0709.";
          chatHistory.push({ role: "assistant", content: reply });
          appendBubble("bot", reply);
          if (/whatsapp|register|chef ang|contact/i.test(userText + " " + reply)) {
            appendWaSuggestion();
          }
        } catch (err) {
          if (typing.parentNode) typing.remove();
          var fallback = err && err.message && !/fetch|network|failed/i.test(err.message)
            ? err.message
            : t("chat.fail");
          appendBubble("bot", fallback, true);
          appendWaSuggestion();
          console.error(err);
        } finally {
          setChatBusy(false);
          chatInput.focus();
        }
      }

      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (chatBusy) return;
        var text = chatInput.value.trim();
        if (!text) return;
        appendBubble("user", text);
        chatInput.value = "";
        askOpenRouter(text);
      });
    })();
