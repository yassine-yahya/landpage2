import restaurantImg from "./assets/restaurant.png";
import dashboardImg from "./assets/dashboard.png";
import managementImg from "./assets/negoc.png";
import { useState, useEffect, useRef, Fragment } from "react";

// ── Aurora dark palette ───────────────────────────────────────────────────────
const LIGHT = {
  bg:     "#07090f",
  bg2:    "rgba(255,255,255,0.03)",
  bg3:    "rgba(255,255,255,0.06)",
  border: "rgba(255,255,255,0.09)",
  text:   "#e8f0f8",
  muted:  "#64748b",
  orange: "#a855f7",   // primary accent = purple
  green:  "#34d399",
};
const C = { ...LIGHT };

const PORTFOLIO_URL = "https://yassine-yahya.github.io/landpage/";
const LANG_LABELS = { es:"ES — Español", en:"EN — English", fr:"FR — Français", ar:"AR — العربية" };

// ── How it works ──────────────────────────────────────────────────────────────
const STEPS = {
  es:{ lbl:"// CÓMO FUNCIONA", ttl:"De idea a web en 3 pasos", sub:"Sin reuniones interminables. Sin tecnicismos. Solo resultados.",
    items:[{n:"01",t:"Me cuentas tu negocio",d:"Una llamada rápida o mensaje. Me explicas qué tienes, qué quieres y cuándo. Sin compromisos."},{n:"02",t:"Te presento el diseño",d:"En pocos días te envío una propuesta visual completa. La revisamos juntos y ajustamos lo que necesites."},{n:"03",t:"Tu web, en marcha",d:"Una vez aprobado, lo publico y te enseño a gestionarlo. Tú decides, yo ejecuto."}]},
  en:{ lbl:"// HOW IT WORKS", ttl:"From idea to live website in 3 steps", sub:"No endless meetings. No jargon. Just results.",
    items:[{n:"01",t:"Tell me about your business",d:"A quick call or message. You explain what you have, what you want, and when. No commitment."},{n:"02",t:"I show you the design",d:"Within a few days I send you a complete visual proposal. We review it together and adjust what you need."},{n:"03",t:"Your website goes live",d:"Once approved, I publish it and teach you how to manage it. You decide, I execute."}]},
  fr:{ lbl:"// COMMENT ÇA MARCHE", ttl:"De l'idée au site en 3 étapes", sub:"Sans réunions interminables. Sans jargon. Que des résultats.",
    items:[{n:"01",t:"Parlez-moi de votre commerce",d:"Un appel rapide ou un message. Vous m'expliquez ce que vous avez, ce que vous voulez. Sans engagement."},{n:"02",t:"Je vous présente le design",d:"En quelques jours je vous envoie une proposition visuelle complète. On la révise ensemble."},{n:"03",t:"Votre site est en ligne",d:"Une fois approuvé, je le publie et vous apprends à le gérer. Vous décidez, j'exécute."}]},
  ar:{ lbl:"// كيف يعمل", ttl:"من الفكرة إلى الموقع في 3 خطوات", sub:"بدون اجتماعات لا نهاية لها. بدون مصطلحات. فقط نتائج.",
    items:[{n:"01",t:"أخبرني عن نشاطك",d:"مكالمة سريعة أو رسالة. تشرح لي ما لديك وما تريده ومتى. بدون التزام."},{n:"02",t:"أعرض عليك التصميم",d:"في غضون أيام أرسل لك اقتراحاً بصرياً كاملاً. نراجعه معاً ونعدّل ما تحتاجه."},{n:"03",t:"موقعك ينطلق",d:"بمجرد الموافقة أنشره وأعلمك كيف تديره. أنت تقرر وأنا أنفذ."}]},
};

// ── FAQ ───────────────────────────────────────────────────────────────────────
const FAQ = {
  es:{ lbl:"08. FAQ", ttl:"Preguntas frecuentes", sub:"Lo que más me preguntan los dueños de negocios.",
    items:[
      {q:"¿Cuánto tarda en estar mi web lista?",a:"Las landing pages sencillas en 7 días. Los sitios web completos entre 14 y 21 días. Siempre te doy una fecha exacta antes de empezar."},
      {q:"¿Necesito saber de tecnología?",a:"Para nada. Te enseño a hacer los cambios básicos tú mismo, y siempre puedes escribirme si necesitas ayuda. Sin tecnicismos."},
      {q:"¿Qué pasa si quiero cambiar algo después?",a:"Los primeros 30 días de soporte están incluidos en todos los planes. Después, puedo ofrecerte mantenimiento mensual a precio fijo."},
      {q:"¿Puedo tener la web en varios idiomas?",a:"Sí. Hablo español, inglés, francés y árabe. Puedo crear tu web en cualquiera de estos idiomas o en varios a la vez."},
      {q:"¿Cómo empezamos?",a:"Escríbeme por WhatsApp o email. En menos de 24h te respondo y acordamos una llamada de 15 minutos para conocer tu proyecto."},
    ]},
  en:{ lbl:"08. FAQ", ttl:"Frequently asked questions", sub:"What business owners ask me most.",
    items:[
      {q:"How long does it take to have my website ready?",a:"Simple landing pages in 7 days. Full websites between 14 and 21 days. I always give you an exact date before we start."},
      {q:"Do I need to know about technology?",a:"Not at all. I'll teach you how to make basic changes yourself, and you can always message me for help. No jargon."},
      {q:"What if I want to change something afterwards?",a:"The first 30 days of support are included in all plans. After that, I can offer monthly maintenance at a fixed price."},
      {q:"Can I have my website in multiple languages?",a:"Yes. I speak Spanish, English, French, and Arabic. I can build your website in any of these or several at once."},
      {q:"How do we get started?",a:"Message me on WhatsApp or email. I'll reply within 24 hours and we'll arrange a 15-minute call to discuss your project."},
    ]},
  fr:{ lbl:"08. FAQ", ttl:"Questions fréquentes", sub:"Ce que me demandent le plus les propriétaires de commerces.",
    items:[
      {q:"Combien de temps faut-il pour avoir mon site prêt ?",a:"Les pages d'accueil simples en 7 jours. Les sites complets entre 14 et 21 jours. Je vous donne toujours une date exacte."},
      {q:"Ai-je besoin de connaissances en technologie ?",a:"Pas du tout. Je vous apprends à faire les modifications de base vous-même, et vous pouvez toujours me contacter."},
      {q:"Que se passe-t-il si je veux changer quelque chose ensuite ?",a:"Les 30 premiers jours de support sont inclus dans tous les plans. Ensuite, je peux proposer une maintenance mensuelle à prix fixe."},
      {q:"Puis-je avoir mon site en plusieurs langues ?",a:"Oui. Je parle espagnol, anglais, français et arabe. Je peux créer votre site dans l'une de ces langues ou plusieurs à la fois."},
      {q:"Comment commençons-nous ?",a:"Écrivez-moi sur WhatsApp ou par email. Je réponds en moins de 24h et on fixe un appel de 15 minutes pour votre projet."},
    ]},
  ar:{ lbl:"الأسئلة الشائعة .08", ttl:"الأسئلة المتكررة", sub:"ما يسألني أصحاب المشاريع أكثر.",
    items:[
      {q:"كم من الوقت يستغرق إعداد موقعي؟",a:"صفحات الهبوط البسيطة في 7 أيام. المواقع الكاملة بين 14 و21 يوماً. أعطيك دائماً تاريخاً محدداً قبل البدء."},
      {q:"هل أحتاج معرفة تقنية؟",a:"لا على الإطلاق. أعلمك كيف تجري التعديلات الأساسية بنفسك، ويمكنك دائماً التواصل معي. بدون مصطلحات تقنية."},
      {q:"ماذا لو أردت تغيير شيء بعد ذلك؟",a:"أول 30 يوماً من الدعم مضمّنة في جميع الخطط. بعد ذلك يمكنني تقديم صيانة شهرية بسعر ثابت."},
      {q:"هل يمكن أن يكون موقعي بعدة لغات؟",a:"نعم. أتحدث العربية والإسبانية والفرنسية والإنجليزية. يمكنني بناء موقعك بأي من هذه اللغات أو بعدة لغات."},
      {q:"كيف نبدأ؟",a:"راسلني على واتساب أو البريد الإلكتروني. سأرد في أقل من 24 ساعة ونرتب مكالمة 15 دقيقة لمشروعك."},
    ]},
};

// ── Footer labels ─────────────────────────────────────────────────────────────
const FT = {
  es:{ tagline:"Diseñador web para negocios locales en Barcelona.", nav:"Navegación", contact:"Contacto", available:"Disponible para proyectos", made:"Hecho con ♥ en Barcelona" },
  en:{ tagline:"Web designer for local businesses in Barcelona.", nav:"Navigation", contact:"Contact", available:"Available for projects", made:"Made with ♥ in Barcelona" },
  fr:{ tagline:"Concepteur web pour commerces locaux à Barcelone.", nav:"Navigation", contact:"Contact", available:"Disponible pour projets", made:"Fait avec ♥ à Barcelone" },
  ar:{ tagline:"مصمم مواقع للمشاريع المحلية في برشلونة.", nav:"التنقل", contact:"تواصل", available:"متاح للمشاريع", made:"صُنع بـ ♥ في برشلونة" },
};

// ── Translations (identical content to v7) ───────────────────────────────────
const T = {
  es:{
    nav:{ biz:"Para tu negocio", srv:"Servicios", prc:"Precios", abt:"Sobre mí", cnt:"Contacto" },
    badge:"DISPONIBLE PARA PROYECTOS Y COLABORACIÓN",
    h1_pre:"Sitios web y soluciones digitales ",
    h1_acc:"para hacer crecer tu negocio.",
    sub:"Webs · Aplicaciones · Análisis de datos\nAutomatización · Colaboración",
    cta1:"Contactar", cta2:"¿Tienes un negocio?",
    stats:[{v:"14+",l:"Años en negocios"},{v:"3+",l:"Años en desarrollo web"},{v:"4",l:"Idiomas hablados"},{v:"<24h",l:"Tiempo de respuesta"}],
    biz_lbl:"01. PARA TU NEGOCIO",
    biz_h2_pre:"¿Tienes una barbería, restaurante o tienda?",
    biz_h2_acc:"Yo me encargo de tu presencia digital.",
    biz_sub:"Si tienes un negocio local y quieres que más clientes te encuentren online — te creo una web profesional de principio a fin. Sin complicaciones, sin tecnicismos.",
    pills:["Barbería","Restaurante","Tienda","Clínica","Gimnasio","Peluquería","Cafetería","Hotel","Taller","Inmobiliaria","Estudio","Farmacia"],
    biz_cards:[
      {v:"+60%",t:"Más clientes",d:"Los negocios con presencia online reciben hasta un 60% más de consultas y nuevos clientes cada mes."},
      {v:"24/7",t:"Siempre visible",d:"Tu web trabaja mientras tú duermes. Los clientes te encuentran a cualquier hora, cualquier día."},
      {v:"3x",t:"Más confianza",d:"Una web profesional genera credibilidad. Los clientes confían mucho más en negocios con presencia digital."},
      {v:"#1",t:"Destácate",d:"La mayoría de pequeños negocios locales aún no tienen web. Sé el primero en tu zona y gana ventaja."},
    ],
    biz_cta:"Quiero mi web ahora",
    srv_lbl:"02. SERVICIOS", srv_ttl:"¿Qué puedo crear para ti?", srv_sub:"Desde una web sencilla hasta un análisis de datos completo — aquí está lo que ofrezco.",
    services:[
      {n:"01",t:"Aplicaciones Web",d:"Apps modernas y fáciles de usar, adaptadas a móvil. Funcionales y listas para lanzar.",tags:["Móvil y escritorio","Fácil de usar","Rápido"]},
      {n:"02",t:"Sitios Web",d:"Una presencia online profesional que representa bien tu negocio y convierte visitas en clientes.",tags:["Diseño profesional","SEO","Responsive"]},
      {n:"03",t:"Análisis de Datos",d:"Tus datos convertidos en informes claros y gráficos para tomar mejores decisiones.",tags:["Informes claros","Gráficos","Decisiones"]},
      {n:"04",t:"Automatización",d:"Si lo haces cada día, podemos automatizarlo. Ahorra tiempo y elimina errores repetitivos.",tags:["Ahorra tiempo","Sin errores","Eficiencia"]},
      {n:"05",t:"Colaboración Tech",d:"Me uno a tu equipo como colaborador técnico. 14 años de criterio en negocios más habilidades digitales.",tags:["En remoto","Flexible","Multiidioma"]},
      {n:"06",t:"Seguridad Digital",d:"Revisamos tu web o app para detectar problemas de seguridad y darte recomendaciones prácticas.",tags:["Protección","Revisión","Recomendaciones"]},
    ],
    shw_lbl:"03. EJEMPLOS", shw_ttl:"Proyectos de ejemplo", shw_sub:"Ejemplos del tipo de soluciones que puedo crear para ti.",
    showcases:[
      {badge:"Diseño web",t:"Sitio Web — Restaurante",d:"Landing page con diseño moderno, galería, menú y reservas online."},
      {badge:"Análisis de datos",t:"Dashboard de Ventas",d:"Panel con gráficos de evolución, resumen ejecutivo y filtros por periodo."},
      {badge:"Aplicación web",t:"Herramienta de Gestión",d:"App con tabla de registros, filtros, búsqueda y estados por color."},
    ],
    tst_lbl:"04. TESTIMONIOS", tst_ttl:"Lo que dicen los clientes", tst_sub:"Negocios reales que ya tienen su presencia digital.",
    testimonials:[
      {quote:"Mi barbería ahora aparece en Google y tengo reservas online. El proceso fue rápido, sin complicaciones y muy profesional. Totalmente recomendable.",name:"Carlos M.",biz:"Barbería El Rincón · Madrid",initials:"CM",color:"#f59e0b"},
      {quote:"Antes no tenía web y perdía clientes cada semana. Ahora tengo una página profesional y mis pedidos han crecido un 40% en dos meses.",name:"Fátima A.",biz:"Restaurante Al-Andalus · Barcelona",initials:"FA",color:"#34d399"},
      {quote:"Entendió exactamente lo que necesitaba mi clínica desde el primer momento, sin tecnicismos y con resultados reales. Lo recomiendo sin dudarlo.",name:"Dr. Serrano",biz:"Clínica Dental Serrano · Valencia",initials:"DS",color:"#fb923c"},
    ],
    prc_lbl:"05. PRECIOS", prc_ttl:"Inversión clara, sin sorpresas.", prc_sub:"Precios fijos y transparentes para cada tipo de proyecto. Sin costes ocultos.",
    prc_popular:"Más popular", prc_request:"A consultar", prc_period:"/ proyecto", prc_inc:"Incluye:",
    plans:[
      {name:"Starter",price:"299",symbol:"€",desc:"Para empezar con una presencia online limpia y profesional.",highlight:false,badge:null,
        features:["Landing page (1 página)","Diseño responsive (móvil y desktop)","SEO básico configurado","Formulario de contacto","Entrega estimada en 7 días","1 revisión incluida"],cta:"Empezar ahora"},
      {name:"Pro",price:"499",symbol:"€",desc:"Para negocios que quieren destacar y conseguir más clientes.",highlight:true,badge:"Más popular",
        features:["Sitio web completo (hasta 5 páginas)","Diseño a medida y personalizado","SEO avanzado","Blog o catálogo de productos","Google Analytics conectado","3 revisiones incluidas","Soporte técnico 30 días"],cta:"Empezar ahora"},
      {name:"Personalizado",price:null,symbol:"€",desc:"Para proyectos complejos o con funcionalidades específicas.",highlight:false,badge:null,
        features:["Todo lo del plan Pro incluido","Aplicación web a medida","Integración de pagos online","Panel de administración","Automatización de procesos","Soporte prioritario","Mantenimiento mensual"],cta:"Hablamos"},
    ],
    abt_lbl:"06. SOBRE MÍ", abt_pre:"Dos mundos, ", abt_acc:"una solución.",
    abt_text:["Llevo 14 años en el mundo de los negocios — banca, gestión, resolución de problemas reales. Esa experiencia me enseñó a entender lo que realmente necesita una empresa antes de pensar en tecnología.","Hace 3 años añadí el desarrollo web a ese bagaje. No soy solo un programador — entiendo tu negocio porque lo he vivido desde dentro.","Trabajo en español, inglés, francés y árabe. Donde estés, podemos comunicarnos."],
    abt_btn:"Conoce más sobre mí", why_lbl:"// ¿por qué trabajar conmigo?",
    why:["Comunicación clara, sin tecnicismos","14 años de experiencia real en negocios","Disponible en 4 idiomas","Respondo en menos de 24 horas","Entiendo el negocio, no solo el código"],
    cnt_lbl:"07. CONTACTO", cnt_ttl:"¿Empezamos?", cnt_sub:"Tienes un proyecto o una pregunta. Escríbeme — suelo responder en menos de un día.",
    cnt_email:"Enviar email", cnt_wa:"WhatsApp",
    ft_copy:"© 2026 Yassine Yahya · Barcelona", ft_link:"→ Ver portfolio completo",
  },
  en:{
    nav:{ biz:"For your business", srv:"Services", prc:"Pricing", abt:"About", cnt:"Contact" },
    badge:"AVAILABLE FOR PROJECTS & COLLABORATION",
    h1_pre:"Websites & Digital Solutions ",
    h1_acc:"that grow your business.",
    sub:"Webs · Apps · Data analysis\nAutomation · Collaboration",
    cta1:"Get in touch", cta2:"Do you have a business?",
    stats:[{v:"14+",l:"Years in business"},{v:"3+",l:"Years in web dev"},{v:"4",l:"Languages spoken"},{v:"<24h",l:"Response time"}],
    biz_lbl:"01. FOR YOUR BUSINESS",
    biz_h2_pre:"Do you have a barbershop, restaurant or store?",
    biz_h2_acc:"I'll handle your digital presence.",
    biz_sub:"If you have a local business and want more customers to find you online — I build you a professional website from start to finish. No complications, no jargon.",
    pills:["Barbershop","Restaurant","Store","Clinic","Gym","Hair salon","Café","Hotel","Workshop","Real estate","Studio","Pharmacy"],
    biz_cards:[
      {v:"+60%",t:"More clients",d:"Businesses with an online presence receive up to 60% more enquiries and new clients every month."},
      {v:"24/7",t:"Always visible",d:"Your website works while you sleep. Customers find you at any hour, any day of the week."},
      {v:"3x",t:"More trust",d:"A professional website builds credibility. Customers trust businesses with a digital presence far more."},
      {v:"#1",t:"Stand out",d:"Most local small businesses still don't have a website. Be the first in your area and gain the advantage."},
    ],
    biz_cta:"I want my website now",
    srv_lbl:"02. SERVICES", srv_ttl:"What can I build for you?", srv_sub:"From a simple website to a full data analysis — here's what I offer.",
    services:[
      {n:"01",t:"Web Applications",d:"Modern, mobile-friendly apps, easy to use and ready to launch from day one.",tags:["Mobile & desktop","Easy to use","Fast"]},
      {n:"02",t:"Business Websites",d:"A professional online presence that represents your business and turns visitors into clients.",tags:["Professional design","SEO","Responsive"]},
      {n:"03",t:"Data Analysis",d:"Your data turned into clear reports and charts that help you make better decisions.",tags:["Clear reports","Charts","Decisions"]},
      {n:"04",t:"Automation",d:"If you do it every day, we can automate it. Save time and eliminate repetitive errors.",tags:["Saves time","Error-free","Efficiency"]},
      {n:"05",t:"Tech Collaboration",d:"I join your team as a contributor — 14 years of business experience plus digital skills.",tags:["Remote","Flexible","Multilingual"]},
      {n:"06",t:"Digital Security",d:"We review your website or app to identify security issues and give practical recommendations.",tags:["Protection","Review","Recommendations"]},
    ],
    shw_lbl:"03. EXAMPLES", shw_ttl:"Example projects", shw_sub:"Examples of the type of solutions I can build for you.",
    showcases:[
      {badge:"Web design",t:"Restaurant Website",d:"Landing page with modern design, gallery, menu and online bookings."},
      {badge:"Data analysis",t:"Sales Dashboard",d:"Control panel with trend charts, executive summary, and period filters."},
      {badge:"Web app",t:"Management Tool",d:"App with a records table, filters, search, and colour-coded statuses."},
    ],
    tst_lbl:"04. TESTIMONIALS", tst_ttl:"What clients say", tst_sub:"Real businesses that already have their digital presence.",
    testimonials:[
      {quote:"My barbershop now shows up on Google and I get online bookings. The whole process was fast, no complications, very professional. Highly recommended.",name:"Carlos M.",biz:"El Rincón Barbershop · Madrid",initials:"CM",color:"#f59e0b"},
      {quote:"I had no website and was losing clients every week. Now I have a professional page and orders are up 40% in just two months.",name:"Fatima A.",biz:"Al-Andalus Restaurant · Barcelona",initials:"FA",color:"#34d399"},
      {quote:"He understood exactly what my clinic needed from day one — no jargon, just real results. I would recommend him without hesitation.",name:"Dr. Serrano",biz:"Serrano Dental Clinic · Valencia",initials:"DS",color:"#fb923c"},
    ],
    prc_lbl:"05. PRICING", prc_ttl:"Clear pricing, no surprises.", prc_sub:"Fixed, transparent pricing for every type of project. No hidden costs.",
    prc_popular:"Most popular", prc_request:"On request", prc_period:"/ project", prc_inc:"Includes:",
    plans:[
      {name:"Starter",price:"299",symbol:"€",desc:"To get started with a clean and professional online presence.",highlight:false,badge:null,
        features:["Landing page (1 page)","Responsive design (mobile & desktop)","Basic SEO configured","Contact form","Estimated delivery in 7 days","1 revision included"],cta:"Get started"},
      {name:"Pro",price:"499",symbol:"€",desc:"For businesses that want to stand out and attract more clients.",highlight:true,badge:"Most popular",
        features:["Full website (up to 5 pages)","Custom design","Advanced SEO","Blog or product catalogue","Google Analytics connected","3 revisions included","30-day technical support"],cta:"Get started"},
      {name:"Custom",price:null,symbol:"€",desc:"For complex projects or specific functionality requirements.",highlight:false,badge:null,
        features:["Everything in Pro included","Custom web application","Payment integration","Admin dashboard","Process automation","Priority support","Monthly maintenance"],cta:"Let's talk"},
    ],
    abt_lbl:"06. ABOUT", abt_pre:"Two worlds, ", abt_acc:"one solution.",
    abt_text:["I spent 14 years in the business world — banking, management, solving real problems. That experience taught me to understand what a company truly needs before thinking about technology.","3 years ago I added web development to that background. I'm not just a developer — I understand your business because I've lived it from the inside.","I work in Spanish, English, French, and Arabic. Wherever you are, we can communicate."],
    abt_btn:"Know more about me", why_lbl:"// why work with me?",
    why:["Clear communication, no jargon","14 years of real business experience","Available in 4 languages","I reply within 24 hours","I understand business, not just code"],
    cnt_lbl:"07. CONTACT", cnt_ttl:"Ready to start?", cnt_sub:"Have a project or a question? Reach out — I usually reply within a day.",
    cnt_email:"Send email", cnt_wa:"WhatsApp",
    ft_copy:"© 2026 Yassine Yahya · Barcelona", ft_link:"→ View full portfolio",
  },
  fr:{
    nav:{ biz:"Pour votre commerce", srv:"Services", prc:"Tarifs", abt:"À propos", cnt:"Contact" },
    badge:"DISPONIBLE POUR VOS PROJETS ET COLLABORATIONS",
    h1_pre:"Sites web et solutions digitales ",
    h1_acc:"pour développer votre business.",
    sub:"Sites web · Applications · Analyse de données\nAutomatisation · Collaboration",
    cta1:"Me contacter", cta2:"Vous avez un commerce ?",
    stats:[{v:"14+",l:"Ans en affaires"},{v:"3+",l:"Ans en développement web"},{v:"4",l:"Langues parlées"},{v:"<24h",l:"Délai de réponse"}],
    biz_lbl:"01. POUR VOTRE COMMERCE",
    biz_h2_pre:"Vous avez un barbier, restaurant ou boutique ?",
    biz_h2_acc:"Je m'occupe de votre présence digitale.",
    biz_sub:"Si vous avez un commerce local et souhaitez que plus de clients vous trouvent en ligne — je vous crée un site professionnel de A à Z. Sans complications.",
    pills:["Barbier","Restaurant","Boutique","Clinique","Salle de sport","Coiffeur","Café","Hôtel","Atelier","Immobilier","Studio","Pharmacie"],
    biz_cards:[
      {v:"+60%",t:"Plus de clients",d:"Les commerces avec une présence en ligne reçoivent jusqu'à 60% de demandes en plus chaque mois."},
      {v:"24h/24",t:"Toujours visible",d:"Votre site travaille pendant que vous dormez. Les clients vous trouvent à toute heure, chaque jour."},
      {v:"3x",t:"Plus de confiance",d:"Un site professionnel crée de la crédibilité. Les clients font bien plus confiance aux commerces avec présence digitale."},
      {v:"#1",t:"Démarquez-vous",d:"La plupart des petits commerces locaux n'ont pas encore de site. Soyez le premier dans votre zone."},
    ],
    biz_cta:"Je veux mon site maintenant",
    srv_lbl:"02. SERVICES", srv_ttl:"Que puis-je créer pour vous ?", srv_sub:"D'un site web à une analyse de données complète — voici ce que je propose.",
    services:[
      {n:"01",t:"Applications Web",d:"Des apps modernes, adaptées aux mobiles, intuitives et prêtes à lancer.",tags:["Mobile & bureau","Facile à utiliser","Rapide"]},
      {n:"02",t:"Sites Web",d:"Une présence en ligne professionnelle qui représente votre activité et convertit les visiteurs en clients.",tags:["Design pro","SEO","Responsive"]},
      {n:"03",t:"Analyse de Données",d:"Vos données transformées en rapports clairs et graphiques pour de meilleures décisions.",tags:["Rapports clairs","Graphiques","Décisions"]},
      {n:"04",t:"Automatisation",d:"Si vous le faites chaque jour, on peut l'automatiser. Gagnez du temps, éliminez les erreurs.",tags:["Gain de temps","Sans erreurs","Efficacité"]},
      {n:"05",t:"Collaboration Tech",d:"Je rejoins votre équipe — 14 ans d'expérience en affaires et compétences digitales.",tags:["À distance","Flexible","Multilingue"]},
      {n:"06",t:"Sécurité Numérique",d:"On analyse votre site ou app pour détecter les problèmes de sécurité et donner des recommandations.",tags:["Protection","Audit","Recommandations"]},
    ],
    shw_lbl:"03. EXEMPLES", shw_ttl:"Projets d'exemple", shw_sub:"Exemples du type de solutions que je peux créer pour vous.",
    showcases:[
      {badge:"Design web",t:"Site Web — Restaurant",d:"Page d'accueil avec design moderne, galerie, menu et réservations en ligne."},
      {badge:"Analyse de données",t:"Tableau de Bord",d:"Panneau avec graphiques d'évolution, résumé exécutif et filtres par période."},
      {badge:"Application web",t:"Outil de Gestion",d:"Application avec table de registres, filtres, recherche et statuts colorés."},
    ],
    tst_lbl:"04. TÉMOIGNAGES", tst_ttl:"Ce que disent les clients", tst_sub:"De vrais commerces qui ont déjà leur présence digitale.",
    testimonials:[
      {quote:"Mon salon de coiffure apparaît maintenant sur Google et je reçois des réservations en ligne. Rapide, sans complications et très professionnel. Je recommande vivement.",name:"Carlos M.",biz:"Barbier El Rincón · Madrid",initials:"CM",color:"#f59e0b"},
      {quote:"Je n'avais pas de site et perdais des clients chaque semaine. Maintenant j'ai une page professionnelle et mes commandes ont augmenté de 40% en deux mois.",name:"Fatima A.",biz:"Restaurant Al-Andalus · Barcelone",initials:"FA",color:"#34d399"},
      {quote:"Il a compris exactement ce dont ma clinique avait besoin dès le premier jour — sans jargon, avec de vrais résultats. Je le recommande sans hésiter.",name:"Dr. Serrano",biz:"Clinique Dentaire Serrano · Valence",initials:"DS",color:"#fb923c"},
    ],
    prc_lbl:"05. TARIFS", prc_ttl:"Des tarifs clairs, sans surprises.", prc_sub:"Des prix fixes et transparents pour chaque type de projet. Sans coûts cachés.",
    prc_popular:"Le plus populaire", prc_request:"Sur devis", prc_period:"/ projet", prc_inc:"Comprend :",
    plans:[
      {name:"Starter",price:"299",symbol:"€",desc:"Pour démarrer avec une présence en ligne propre et professionnelle.",highlight:false,badge:null,
        features:["Page d'accueil (1 page)","Design responsive (mobile & bureau)","SEO de base configuré","Formulaire de contact","Livraison estimée en 7 jours","1 révision incluse"],cta:"Commencer"},
      {name:"Pro",price:"499",symbol:"€",desc:"Pour les commerces qui veulent se démarquer et attirer plus de clients.",highlight:true,badge:"Le plus populaire",
        features:["Site complet (jusqu'à 5 pages)","Design sur mesure","SEO avancé","Blog ou catalogue produits","Google Analytics connecté","3 révisions incluses","Support technique 30 jours"],cta:"Commencer"},
      {name:"Personnalisé",price:null,symbol:"€",desc:"Pour les projets complexes ou aux fonctionnalités spécifiques.",highlight:false,badge:null,
        features:["Tout du plan Pro inclus","Application web sur mesure","Intégration de paiements","Panneau d'administration","Automatisation de processus","Support prioritaire","Maintenance mensuelle"],cta:"Parlons-en"},
    ],
    abt_lbl:"06. À PROPOS", abt_pre:"Deux mondes, ", abt_acc:"une solution.",
    abt_text:["J'ai passé 14 ans dans le monde des affaires — banque, gestion, résolution de vrais problèmes. Cette expérience m'a appris à comprendre ce dont une entreprise a vraiment besoin avant de penser à la technologie.","Il y a 3 ans, j'ai ajouté le développement web à ce bagage. Je ne suis pas seulement un développeur — je comprends votre commerce car je l'ai vécu de l'intérieur.","Je travaille en espagnol, anglais, français et arabe. Où que vous soyez, nous pouvons communiquer."],
    abt_btn:"En savoir plus sur moi", why_lbl:"// pourquoi travailler avec moi ?",
    why:["Communication claire, sans jargon","14 ans d'expérience réelle en affaires","Disponible en 4 langues","Je réponds en moins de 24 heures","Je comprends le business, pas seulement le code"],
    cnt_lbl:"07. CONTACT", cnt_ttl:"Prêt à commencer ?", cnt_sub:"Vous avez un projet ou une question ? Écrivez-moi — je réponds en moins d'un jour.",
    cnt_email:"Envoyer un email", cnt_wa:"WhatsApp",
    ft_copy:"© 2026 Yassine Yahya · Barcelone", ft_link:"→ Voir le portfolio complet",
  },
  ar:{
    nav:{ biz:"لعملك", srv:"الخدمات", prc:"الأسعار", abt:"عني", cnt:"تواصل" },
    badge:"متاح للمشاريع والتعاون",
    h1_pre:"مواقع وحلول رقمية ",
    h1_acc:"لتنمية أعمالك.",
    sub:"مواقع · تطبيقات · تحليل بيانات\nأتمتة · تعاون",
    cta1:"تواصل معي", cta2:"هل لديك عمل تجاري؟",
    stats:[{v:"14+",l:"سنوات في الأعمال"},{v:"3+",l:"سنوات في التطوير"},{v:"4",l:"لغات"},{v:"<24h",l:"وقت الاستجابة"}],
    biz_lbl:"لعملك .01",
    biz_h2_pre:"هل لديك حلاقة أو مطعم أو متجر؟",
    biz_h2_acc:"أنا أتكفل بحضورك الرقمي.",
    biz_sub:"إذا كان لديك عمل تجاري محلي وتريد أن يجدك المزيد من العملاء عبر الإنترنت — أنشئ لك موقعاً احترافياً من البداية للنهاية. بدون تعقيد.",
    pills:["حلاقة","مطعم","متجر","عيادة","صالة رياضية","صالون","مقهى","فندق","ورشة","عقارات","استوديو","صيدلية"],
    biz_cards:[
      {v:"+60%",t:"عملاء أكثر",d:"المشاريع ذات الحضور الرقمي تحصل على ما يصل إلى 60% عملاء ومبيعات أكثر كل شهر."},
      {v:"24/7",t:"دائماً مرئي",d:"موقعك يعمل وأنت نائم. العملاء يجدونك في أي وقت، أي يوم من الأسبوع."},
      {v:"3x",t:"ثقة أكبر",d:"موقع احترافي يبني مصداقية. العملاء يثقون أكثر بكثير في المشاريع ذات الحضور الرقمي."},
      {v:"#1",t:"تميّز",d:"معظم المشاريع المحلية الصغيرة ليس لها موقع بعد. كن الأول في منطقتك واكتسب الأفضلية."},
    ],
    biz_cta:"أريد موقعي الآن",
    srv_lbl:"الخدمات .02", srv_ttl:"ماذا أستطيع أن أبني لك؟", srv_sub:"من موقع بسيط إلى تحليل بيانات شامل — إليك ما أقدمه.",
    services:[
      {n:"01",t:"تطبيقات الويب",d:"تطبيقات حديثة وسهلة الاستخدام، متوافقة مع الجوال وجاهزة للإطلاق.",tags:["جوال وكمبيوتر","سهل الاستخدام","سريع"]},
      {n:"02",t:"مواقع الأعمال",d:"حضور رقمي احترافي يمثل عملك بشكل ممتاز ويحول الزوار إلى عملاء.",tags:["تصميم احترافي","SEO","متجاوب"]},
      {n:"03",t:"تحليل البيانات",d:"بياناتك تتحول إلى تقارير واضحة ورسوم بيانية لاتخاذ قرارات أفضل.",tags:["تقارير واضحة","رسوم بيانية","قرارات"]},
      {n:"04",t:"الأتمتة",d:"إذا كنت تفعلها كل يوم، يمكننا أتمتتها. وفّر وقتك وتخلص من الأخطاء.",tags:["يوفر الوقت","بدون أخطاء","كفاءة"]},
      {n:"05",t:"التعاون التقني",d:"أنضم إلى فريقك — 14 عاماً من خبرة الأعمال ومهارات رقمية.",tags:["عن بُعد","مرن","متعدد اللغات"]},
      {n:"06",t:"الأمن الرقمي",d:"نراجع موقعك أو تطبيقك للكشف عن مشاكل الأمان وتقديم توصيات عملية.",tags:["حماية","مراجعة","توصيات"]},
    ],
    shw_lbl:"أمثلة .03", shw_ttl:"مشاريع تجريبية", shw_sub:"أمثلة على نوع الحلول التي أستطيع بناؤها لك.",
    showcases:[
      {badge:"تصميم مواقع",t:"موقع مطعم",d:"صفحة هبوط بتصميم عصري، معرض صور، قائمة الأطعمة والحجز أونلاين."},
      {badge:"تحليل بيانات",t:"لوحة مبيعات",d:"لوحة تحكم مع رسوم بيانية وملخص تنفيذي وفلاتر بالفترة."},
      {badge:"تطبيق ويب",t:"أداة إدارة",d:"تطبيق مع جدول سجلات وفلاتر وبحث وحالات بالألوان."},
    ],
    tst_lbl:"الشهادات .04", tst_ttl:"ما يقوله العملاء", tst_sub:"أعمال تجارية حقيقية لها بالفعل حضور رقمي.",
    testimonials:[
      {quote:"محل الحلاقة الخاص بي يظهر الآن على جوجل وأتلقى حجوزات عبر الإنترنت. سريع، بدون تعقيد، ومحترف جداً. أنصح به بشدة.",name:"كارلوس م.",biz:"حلاقة El Rincón · مدريد",initials:"ك",color:"#f59e0b"},
      {quote:"لم يكن لدي موقع وكنت أفقد عملاء كل أسبوع. الآن لدي صفحة احترافية وزادت الطلبات بنسبة 40% في شهرين فقط.",name:"فاطمة أ.",biz:"مطعم الأندلس · برشلونة",initials:"ف",color:"#34d399"},
      {quote:"فهم بالضبط ما تحتاجه عيادتي منذ اليوم الأول — بدون مصطلحات تقنية، بنتائج حقيقية. أنصح به دون تردد.",name:"د. سيراني",biz:"عيادة سيراني لطب الأسنان · فالنسيا",initials:"د",color:"#fb923c"},
    ],
    prc_lbl:"الأسعار .05", prc_ttl:"أسعار واضحة، بدون مفاجآت.", prc_sub:"أسعار ثابتة وشفافة لكل نوع من المشاريع. بدون تكاليف خفية.",
    prc_popular:"الأكثر شعبية", prc_request:"عند الطلب", prc_period:"/ مشروع", prc_inc:"يشمل:",
    plans:[
      {name:"Starter",price:"299",symbol:"€",desc:"للبداية بحضور أونلاين نظيف واحترافي.",highlight:false,badge:null,
        features:["صفحة هبوط (صفحة واحدة)","تصميم متجاوب (جوال وكمبيوتر)","SEO أساسي مُهيَّأ","نموذج اتصال","تسليم في 7 أيام تقريباً","مراجعة واحدة مضمّنة"],cta:"ابدأ الآن"},
      {name:"Pro",price:"499",symbol:"€",desc:"للمشاريع التي تريد التميّز وجذب المزيد من العملاء.",highlight:true,badge:"الأكثر شعبية",
        features:["موقع كامل (حتى 5 صفحات)","تصميم مخصص وشخصي","SEO متقدم","مدونة أو كتالوج منتجات","Google Analytics متصل","3 مراجعات مضمّنة","دعم تقني 30 يوماً"],cta:"ابدأ الآن"},
      {name:"مخصص",price:null,symbol:"€",desc:"للمشاريع الأكثر تعقيداً أو ذات المتطلبات الخاصة.",highlight:false,badge:null,
        features:["كل ما في خطة Pro مضمّن","تطبيق ويب مخصص","تكامل المدفوعات الإلكترونية","لوحة إدارة","أتمتة العمليات","دعم ذو أولوية","صيانة شهرية"],cta:"لنتحدث"},
    ],
    abt_lbl:"عني .06", abt_pre:"عالمان، ", abt_acc:"حل واحد.",
    abt_text:["قضيت 14 عاماً في عالم الأعمال — البنوك والإدارة وحل المشاكل الحقيقية. تلك التجربة علّمتني كيف أفهم ما تحتاجه المؤسسة فعلاً قبل التفكير في التكنولوجيا.","قبل 3 سنوات أضفت تطوير الويب إلى هذه الخلفية. لست مجرد مبرمج — أفهم عملك لأنني عشته من الداخل.","أعمل بالعربية والإسبانية والفرنسية والإنجليزية. أينما كنت، يمكننا التواصل."],
    abt_btn:"اعرف المزيد عني", why_lbl:"// لماذا تعمل معي؟",
    why:["تواصل واضح بدون مصطلحات تقنية","14 عاماً من الخبرة الحقيقية في الأعمال","متاح بـ 4 لغات","أرد في أقل من 24 ساعة","أفهم الأعمال وليس فقط البرمجة"],
    cnt_lbl:"تواصل .07", cnt_ttl:"هل أنت مستعد؟", cnt_sub:"لديك مشروع أو سؤال؟ تواصل معي — عادةً ما أرد في أقل من يوم.",
    cnt_email:"إرسال بريد", cnt_wa:"واتساب",
    ft_copy:"© 2026 ياسين يحيى · برشلونة", ft_link:"عرض الملف الكامل ←",
  },
};

// ── Icons ─────────────────────────────────────────────────────────────────────
const IconEmail = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
const IconWA = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>;
const IconArrow = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>;
const IconRight = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>;
const IconCheck = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconStar = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#a855f7"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>;
const IconMenu = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
const IconClose = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;

// ── Aurora pill ───────────────────────────────────────────────────────────────
const pill = (txt, i) => (
  <span key={i} style={{background:"rgba(168,85,247,0.08)",border:"1px solid rgba(168,85,247,0.25)",color:"#c084fc",fontSize:"13px",padding:"7px 16px",borderRadius:"20px",fontWeight:500,cursor:"default",transition:"all .2s"}}
    onMouseEnter={e=>{e.target.style.background="rgba(168,85,247,.16)";e.target.style.borderColor="rgba(168,85,247,.55)";e.target.style.color="#a855f7"}}
    onMouseLeave={e=>{e.target.style.background="rgba(168,85,247,0.08)";e.target.style.borderColor="rgba(168,85,247,0.25)";e.target.style.color="#c084fc"}}>
    {txt}
  </span>
);

// ─────────────────────────────────────────────────────────────────────────────
// ── FAQ accordion item ────────────────────────────────────────────────────────
function FaqItem({ item, last }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{borderBottom:last?"none":"1px solid rgba(255,255,255,.07)"}}>
      <button onClick={()=>setOpen(o=>!o)}
        style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",gap:"16px",background:"none",border:"none",cursor:"pointer",padding:"20px 0",textAlign:"left",color:"#e8f0f8",fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:600,transition:"color .2s"}}
        onMouseEnter={e=>e.currentTarget.style.color="#a855f7"}
        onMouseLeave={e=>e.currentTarget.style.color="#e8f0f8"}>
        <span style={{flex:1}}>{item.q}</span>
        <span style={{flexShrink:0,width:"24px",height:"24px",borderRadius:"50%",background:"rgba(168,85,247,.12)",border:"1px solid rgba(168,85,247,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"16px",color:"#a855f7",transform:open?"rotate(45deg)":"rotate(0)",transition:"transform .22s",lineHeight:1}}>+</span>
      </button>
      {open&&<div style={{paddingBottom:"20px",color:"#64748b",fontSize:"15px",lineHeight:1.8}}>{item.a}</div>}
    </div>
  );
}

export default function LandingPage() {
  const [lang, setLangState] = useState("es");
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [mobileDdOpen, setMobileDdOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ddRef = useRef(null);
  const mobileDdRef = useRef(null);
  const t = T[lang];
  const isRTL = lang === "ar";
  const showcaseImgs = [restaurantImg, dashboardImg, managementImg];

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      html,body{background:#07090f;color:#e8f0f8;font-family:'Outfit',sans-serif;overflow-x:hidden;scroll-behavior:smooth}
      a{color:inherit;text-decoration:none}

      /* ── Gradient text ── */
      .gtxt{
        background:linear-gradient(135deg,#a855f7 0%,#22d3ee 100%);
        -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        background-clip:text;
      }
      .gtxt-green{
        background:linear-gradient(135deg,#34d399 0%,#22d3ee 100%);
        -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        background-clip:text;
      }

      /* ── Glass cards ── */
      .sc,.shwc,.bzc,.tsc,.pcc{
        background:rgba(255,255,255,0.035)!important;
        border:1px solid rgba(255,255,255,0.09)!important;
        backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
        transition:transform .25s,border-color .25s,box-shadow .25s;
      }
      .sc:hover,.shwc:hover,.bzc:hover,.tsc:hover,.pcc:hover{
        transform:translateY(-7px)!important;
        border-color:rgba(168,85,247,.55)!important;
        box-shadow:0 0 40px rgba(168,85,247,.18),0 24px 64px rgba(0,0,0,.5)!important;
      }
      /* Pricing highlight */
      .pch{
        background:linear-gradient(160deg,rgba(168,85,247,.14) 0%,rgba(34,211,238,.06) 100%)!important;
        border:1px solid rgba(168,85,247,.45)!important;
        box-shadow:0 0 50px rgba(168,85,247,.15)!important;
        backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
      }
      .pch:hover{transform:translateY(-7px)!important;box-shadow:0 0 60px rgba(168,85,247,.25)!important;}

      /* ── Buttons ── */
      .ctap{
        background:linear-gradient(135deg,#7c3aed,#a855f7)!important;
        box-shadow:0 8px 32px rgba(124,58,237,.4)!important;
        transition:all .25s!important;
      }
      .ctap:hover{background:linear-gradient(135deg,#6d28d9,#9333ea)!important;transform:translateY(-3px)!important;box-shadow:0 12px 40px rgba(124,58,237,.55)!important;}

      .ctag{transition:all .2s!important;}
      .ctag:hover{border-color:#a855f7!important;color:#a855f7!important;background:rgba(168,85,247,.06)!important;transform:translateY(-2px)!important;}

      .eb{background:linear-gradient(135deg,#059669,#34d399)!important;box-shadow:0 8px 24px rgba(52,211,153,.3)!important;transition:all .2s!important;}
      .eb:hover{transform:translateY(-3px)!important;box-shadow:0 12px 32px rgba(52,211,153,.45)!important;}

      .wb:hover{transform:translateY(-3px)!important;box-shadow:0 8px 24px rgba(37,211,102,.4)!important;}

      .bzb{background:linear-gradient(135deg,#7c3aed,#a855f7)!important;box-shadow:0 8px 24px rgba(124,58,237,.35)!important;transition:all .2s!important;}
      .bzb:hover{background:linear-gradient(135deg,#6d28d9,#9333ea)!important;transform:translateY(-2px)!important;box-shadow:0 12px 32px rgba(124,58,237,.5)!important;}

      .pb{transition:all .2s!important;}
      .pb:hover{border-color:#a855f7!important;color:#a855f7!important;background:rgba(168,85,247,.06)!important;transform:translateY(-2px)!important;}

      /* ── Nav ── */
      .nl{transition:color .18s!important;}
      .nl:hover{color:#a855f7!important;}
      .ddo:hover{background:rgba(255,255,255,0.07)!important;color:#e8f0f8!important;}

      /* ── Pulse ── */
      @keyframes pd{0%,100%{opacity:1}50%{opacity:.25}}.pd{animation:pd 2s ease-in-out infinite}

      /* ── Shimmer on hero glow ── */
      @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}.float{animation:float 8s ease-in-out infinite}
      @keyframes float2{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}.float2{animation:float2 11s ease-in-out infinite}

      /* ── Mobile menu ── */
      @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}.mob-menu{animation:slideDown .2s ease forwards;}

      /* ── Responsive ── */
      .nav-links{display:flex;align-items:center;gap:14px;flex-wrap:nowrap}
      .nav-hamburger{display:none!important}
      @media(max-width:768px){.nav-links{display:none!important}.nav-hamburger{display:flex!important}}
      @media(max-width:900px){.ag{grid-template-columns:1fr!important}.ft-grid{grid-template-columns:1fr!important}}
      @media(max-width:768px){
        .g3,.bzg,.prcg{grid-template-columns:1fr!important}
        .sg{grid-template-columns:repeat(2,1fr)!important}
        .hero-ctas{flex-direction:column;align-items:stretch!important}
        .hero-ctas button,.hero-ctas a{text-align:center;justify-content:center}
      }
      @media(max-width:480px){.ft-inner{flex-direction:column;align-items:center!important;text-align:center;gap:8px!important}}

      /* ── Purple gradient for titles on light backgrounds ── */
      .gtxt-purple {
        background: linear-gradient(135deg, #6d28d9 0%, #a855f7 100%);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      /* ── Light section cards ── */
      .sc-light,.tsc-light,.bzc-light {
        background:#ffffff!important;
        border:1px solid rgba(0,0,0,0.08)!important;
        backdrop-filter:none!important;
        box-shadow:0 2px 16px rgba(0,0,0,.05)!important;
        transition:transform .25s,border-color .25s,box-shadow .25s;
      }
      .sc-light:hover,.tsc-light:hover,.bzc-light:hover {
        transform:translateY(-7px)!important;
        border-color:rgba(124,58,237,.4)!important;
        box-shadow:0 16px 48px rgba(124,58,237,.1),0 4px 16px rgba(0,0,0,.06)!important;
      }

      /* ── Bigger body text everywhere ── */
      .nl { font-size:14px!important; }
    `;
    document.head.appendChild(style);

    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    const onClickOut = e => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false);
      if (mobileDdRef.current && !mobileDdRef.current.contains(e.target)) setMobileDdOpen(false);
    };
    document.addEventListener("click", onClickOut);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("click", onClickOut); };
  }, []);

  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMenuOpen(false); };
  const chooseLang = code => { setLangState(code); setDdOpen(false); setMobileDdOpen(false); setMenuOpen(false); };

  // Section header helper — supports light and dark backgrounds
  const sec = (lbl, ttl, sub, light = false) => (
    <div style={{marginBottom:"44px"}}>
      <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:light?"#7c3aed":"#22d3ee",letterSpacing:"3px"}}>{lbl}</span>
      <h2 className={light?"gtxt-purple":"gtxt"} style={{fontSize:"clamp(32px,5.5vw,52px)",fontWeight:800,marginTop:"12px",letterSpacing:"-1.5px",lineHeight:1.08}}>{ttl}</h2>
      <p style={{color:light?"#4b5568":C.muted,marginTop:"14px",fontSize:"16px",maxWidth:"420px",lineHeight:1.65}}>{sub}</p>
    </div>
  );

  const navLinks = [
    ["business",t.nav.biz],["services",t.nav.srv],
    ["pricing",t.nav.prc],["about",t.nav.abt],["contact",t.nav.cnt]
  ];

  return (
    <div dir={isRTL?"rtl":"ltr"} style={{fontFamily:"'Outfit',sans-serif",background:"#07090f",color:C.text,minHeight:"100vh",position:"relative",overflowX:"hidden"}}>

      {/* ── AURORA BACKGROUND BLOBS ── */}
      <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"}}>
        <div className="float" style={{position:"absolute",top:"-20%",left:"-15%",width:"70vw",height:"70vw",maxWidth:"900px",maxHeight:"900px",borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,.22) 0%,transparent 65%)",filter:"blur(90px)"}}/>
        <div className="float2" style={{position:"absolute",top:"25%",right:"-18%",width:"60vw",height:"60vw",maxWidth:"800px",maxHeight:"800px",borderRadius:"50%",background:"radial-gradient(circle,rgba(6,182,212,.18) 0%,transparent 65%)",filter:"blur(90px)"}}/>
        <div className="float" style={{position:"absolute",bottom:"-15%",left:"20%",width:"55vw",height:"55vw",maxWidth:"700px",maxHeight:"700px",borderRadius:"50%",background:"radial-gradient(circle,rgba(251,146,60,.12) 0%,transparent 65%)",filter:"blur(90px)",animationDelay:"4s"}}/>
        <div className="float2" style={{position:"absolute",top:"60%",left:"-8%",width:"40vw",height:"40vw",maxWidth:"550px",maxHeight:"550px",borderRadius:"50%",background:"radial-gradient(circle,rgba(52,211,153,.1) 0%,transparent 65%)",filter:"blur(90px)",animationDelay:"2s"}}/>
        {/* Subtle dot grid */}
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,.04) 1px,transparent 1px)",backgroundSize:"36px 36px"}}/>
      </div>

      {/* All content above blobs */}
      <div style={{position:"relative",zIndex:1}}>

        {/* ── NAV ── */}
        <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:scrolled?"rgba(7,9,15,.88)":"rgba(7,9,15,.6)",borderBottom:scrolled?"1px solid rgba(255,255,255,.08)":"1px solid transparent",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",boxShadow:scrolled?"0 8px 32px rgba(0,0,0,.3)":"none",transition:"all .3s",padding:"0 28px",display:"flex",alignItems:"center",justifyContent:"space-between",height:"58px",gap:"12px"}}>
          <span style={{fontFamily:"'Space Mono',monospace",fontSize:"14px",fontWeight:700,background:"linear-gradient(135deg,#a855f7,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",flexShrink:0}}>yassine.dev</span>

          <div className="nav-links">
            {navLinks.map(([id,lbl])=>(
              <button key={id} className="nl" onClick={()=>scrollTo(id)} style={{background:"none",border:"none",cursor:"pointer",color:C.muted,fontFamily:"'Outfit',sans-serif",fontSize:"13px",fontWeight:500,whiteSpace:"nowrap",transition:"color .2s"}}>{lbl}</button>
            ))}
            <div ref={ddRef} style={{position:"relative"}}>
              <button onClick={()=>setDdOpen(o=>!o)} style={{display:"flex",alignItems:"center",gap:"6px",background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",color:C.text,fontSize:"12px",fontWeight:700,fontFamily:"'Space Mono',monospace",padding:"6px 12px",borderRadius:"6px",cursor:"pointer",whiteSpace:"nowrap",backdropFilter:"blur(8px)"}}>
                <span>{LANG_LABELS[lang]}</span>
                <span style={{fontSize:"9px",color:C.muted,transform:ddOpen?"rotate(180deg)":"none",transition:"transform .2s",display:"inline-block"}}>▾</span>
              </button>
              {ddOpen&&(
                <div style={{position:"absolute",top:"calc(100% + 6px)",right:isRTL?"auto":0,left:isRTL?0:"auto",background:"rgba(15,18,30,.95)",border:"1px solid rgba(255,255,255,.1)",borderRadius:"8px",padding:"4px",minWidth:"138px",zIndex:200,boxShadow:"0 12px 40px rgba(0,0,0,.5)",backdropFilter:"blur(20px)"}}>
                  {[["es","ES","Español"],["en","EN","English"],["fr","FR","Français"],["ar","AR","العربية"]].map(([code,c,name])=>(
                    <button key={code} className="ddo" onClick={()=>chooseLang(code)} style={{display:"flex",alignItems:"center",gap:"10px",width:"100%",background:"none",border:"none",color:lang===code?"#a855f7":C.muted,fontSize:"13px",fontWeight:lang===code?700:500,padding:"8px 10px",borderRadius:"5px",cursor:"pointer",textAlign:"left",transition:"background .15s,color .15s"}}>
                      <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",fontWeight:700,minWidth:"22px"}}>{c}</span>{name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="nav-hamburger" style={{display:"none",alignItems:"center",gap:"8px"}}>
            <div ref={mobileDdRef} style={{position:"relative"}}>
              <button onClick={e=>{e.stopPropagation();setMobileDdOpen(o=>!o);setDdOpen(false);}} style={{background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)",color:"#a855f7",fontSize:"11px",fontWeight:700,fontFamily:"'Space Mono',monospace",padding:"5px 10px",borderRadius:"6px",cursor:"pointer"}}>
                {lang.toUpperCase()} <span style={{fontSize:"9px",color:C.muted,display:"inline-block",transform:mobileDdOpen?"rotate(180deg)":"none",transition:"transform .2s",marginLeft:"3px"}}>▾</span>
              </button>
              {mobileDdOpen&&(
                <div style={{position:"absolute",top:"calc(100% + 6px)",right:0,background:"rgba(15,18,30,.97)",border:"1px solid rgba(255,255,255,.1)",borderRadius:"8px",padding:"4px",minWidth:"148px",zIndex:300,boxShadow:"0 12px 40px rgba(0,0,0,.5)",backdropFilter:"blur(20px)"}}>
                  {[["es","ES","Español"],["en","EN","English"],["fr","FR","Français"],["ar","AR","العربية"]].map(([code,c,name])=>(
                    <button key={code} className="ddo" onClick={()=>chooseLang(code)} style={{display:"flex",alignItems:"center",gap:"10px",width:"100%",background:"none",border:"none",color:lang===code?"#a855f7":C.muted,fontSize:"13px",fontWeight:lang===code?700:500,padding:"8px 10px",borderRadius:"5px",cursor:"pointer",textAlign:"left",transition:"background .15s,color .15s"}}>
                      <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",fontWeight:700,minWidth:"22px"}}>{c}</span>{name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={()=>{setMenuOpen(o=>!o);setDdOpen(false);setMobileDdOpen(false);}} style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",color:C.text,borderRadius:"6px",padding:"5px 8px",cursor:"pointer",display:"flex",alignItems:"center"}}>
              {menuOpen?<IconClose/>:<IconMenu/>}
            </button>
          </div>
        </nav>

        {/* ── MOBILE MENU ── */}
        {menuOpen&&(
          <div className="mob-menu" style={{position:"fixed",top:"58px",left:0,right:0,zIndex:99,background:"rgba(7,9,15,.97)",borderBottom:"1px solid rgba(255,255,255,.08)",backdropFilter:"blur(24px)",padding:"20px 28px 24px",display:"flex",flexDirection:"column",gap:"4px"}}>
            {navLinks.map(([id,lbl])=>(
              <button key={id} onClick={()=>scrollTo(id)} style={{background:"none",border:"none",cursor:"pointer",color:C.muted,fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:500,padding:"12px 0",textAlign:isRTL?"right":"left",borderBottom:"1px solid rgba(255,255,255,.06)",transition:"color .2s",width:"100%"}}
                onMouseEnter={e=>e.target.style.color="#a855f7"} onMouseLeave={e=>e.target.style.color=C.muted}>
                {lbl}
              </button>
            ))}
            <button onClick={()=>scrollTo("contact")} className="ctap" style={{marginTop:"12px",background:"linear-gradient(135deg,#7c3aed,#a855f7)",color:"#fff",border:"none",borderRadius:"8px",padding:"13px 0",fontWeight:700,fontSize:"15px",cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
              {t.cta1}
            </button>
          </div>
        )}

        {/* ── HERO ── */}
        <section style={{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",padding:"130px 24px 80px",position:"relative"}}>
          {/* Central glow */}
          <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-60%)",width:"600px",height:"600px",borderRadius:"50%",background:"radial-gradient(circle,rgba(168,85,247,.12) 0%,transparent 65%)",pointerEvents:"none",filter:"blur(40px)"}}/>

          <div style={{marginBottom:"20px"}}>
            <span style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(168,85,247,.1)",border:"1px solid rgba(168,85,247,.3)",padding:"5px 14px",borderRadius:"20px",fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#c084fc",letterSpacing:"1.5px"}}>
              <span className="pd" style={{width:"6px",height:"6px",borderRadius:"50%",background:"#a855f7",display:"inline-block"}}/>{t.badge}
            </span>
          </div>

          <h1 style={{fontSize:"clamp(34px,6vw,64px)",fontWeight:800,lineHeight:1.1,letterSpacing:"-1.5px",marginBottom:"22px",maxWidth:"800px"}}>
            {t.h1_pre}<span className="gtxt">{t.h1_acc}</span>
          </h1>

          <p style={{fontSize:"19px",color:C.muted,maxWidth:"440px",lineHeight:1.75,marginBottom:"40px",whiteSpace:"pre-line"}}>{t.sub}</p>

          <div className="hero-ctas" style={{display:"flex",gap:"14px",justifyContent:"center",flexWrap:"wrap",marginBottom:"68px"}}>
            <button className="ctap" onClick={()=>scrollTo("contact")} style={{background:"linear-gradient(135deg,#7c3aed,#a855f7)",color:"#fff",border:"none",padding:"14px 30px",borderRadius:"9px",fontWeight:700,fontSize:"15px",cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
              {t.cta1}
            </button>
            <button className="ctag" onClick={()=>scrollTo("business")} style={{background:"transparent",color:C.text,border:"1px solid rgba(255,255,255,.15)",padding:"14px 30px",borderRadius:"9px",fontWeight:600,fontSize:"15px",cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
              {t.cta2}
            </button>
          </div>

          {/* Stats — big number + label inline, all 4 in one row */}
          <div style={{marginTop:"64px",paddingTop:"40px",borderTop:"1px solid rgba(255,255,255,.07)",width:"100%",maxWidth:"900px"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",rowGap:"20px"}}>
              {t.stats.map((s,i)=>(
                <Fragment key={i}>
                  <div style={{display:"flex",alignItems:"center",gap:"12px",padding:"8px clamp(16px,3vw,36px)"}}>
                    <span style={{fontFamily:"'Outfit',sans-serif",fontSize:"clamp(2.4rem,5vw,3.6rem)",fontWeight:200,lineHeight:1,letterSpacing:"-0.05em",flexShrink:0,color:"#ffffff"}}>{s.v}</span>
                    <span style={{fontSize:"13px",color:"#64748b",fontWeight:500,lineHeight:1.35,maxWidth:"88px"}}>{s.l}</span>
                  </div>
                  {i < t.stats.length-1 && (
                    <div style={{width:"1px",height:"44px",background:"linear-gradient(180deg,transparent,rgba(168,85,247,.45),transparent)",flexShrink:0}}/>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── §01 BUSINESS — white ── */}
        <section id="business" style={{padding:"88px 24px",background:"#ffffff",borderTop:"4px solid #f0ebff"}}>
          <div style={{maxWidth:"920px",margin:"0 auto",textAlign:"center"}}>
            <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#7c3aed",letterSpacing:"3px"}}>{t.biz_lbl}</span>
            <h2 style={{fontSize:"clamp(32px,5.5vw,52px)",fontWeight:800,marginTop:"14px",letterSpacing:"-1.5px",lineHeight:1.08,maxWidth:"720px",margin:"14px auto 0",color:"#1a1a2e"}}>
              {t.biz_h2_pre}<br/><span className="gtxt-purple">{t.biz_h2_acc}</span>
            </h2>
            <p style={{color:"#4b5568",fontSize:"16px",lineHeight:1.7,marginTop:"14px",maxWidth:"540px",margin:"14px auto 28px"}}>{t.biz_sub}</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:"8px",justifyContent:"center",marginBottom:"52px"}}>
              {t.pills.map((p,i)=>pill(p,i))}
            </div>
            <div className="bzg" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"16px",textAlign:"left",maxWidth:"820px",margin:"0 auto"}}>
              {t.biz_cards.map((card,i)=>(
                <div key={i} className="bzc-light" style={{background:"#ffffff",border:"1px solid rgba(0,0,0,.08)",borderRadius:"12px",padding:"28px 26px",boxShadow:"0 2px 16px rgba(0,0,0,.05)"}}>
                  <div className="gtxt-green" style={{fontFamily:"'Space Mono',monospace",fontSize:"32px",fontWeight:700,marginBottom:"10px"}}>{card.v}</div>
                  <div style={{fontSize:"17px",fontWeight:700,marginBottom:"8px",color:"#1a1a2e"}}>{card.t}</div>
                  <p style={{color:"#4b5568",fontSize:"15px",lineHeight:1.7}}>{card.d}</p>
                </div>
              ))}
            </div>
            <button className="bzb" onClick={()=>scrollTo("contact")}
              style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"linear-gradient(135deg,#7c3aed,#a855f7)",color:"#fff",border:"none",padding:"14px 28px",borderRadius:"9px",fontWeight:700,fontSize:"15px",marginTop:"44px",cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
              {t.biz_cta} <IconRight/>
            </button>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section style={{padding:"90px 24px",borderTop:"1px solid rgba(255,255,255,.07)"}}>
          <div style={{maxWidth:"960px",margin:"0 auto",textAlign:"center"}}>
            <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#22d3ee",letterSpacing:"3px"}}>{STEPS[lang].lbl}</span>
            <h2 style={{fontSize:"28px",fontWeight:700,marginTop:"12px",letterSpacing:"-.5px",marginBottom:"10px"}}>{STEPS[lang].ttl}</h2>
            <p style={{color:C.muted,fontSize:"16px",maxWidth:"420px",margin:"0 auto 52px",lineHeight:1.65}}>{STEPS[lang].sub}</p>
            <div className="g3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px"}}>
              {STEPS[lang].items.map((s,i)=>(
                <div key={i} style={{background:"rgba(255,255,255,.035)",border:"1px solid rgba(255,255,255,.09)",borderRadius:"16px",padding:"32px 24px",backdropFilter:"blur(16px)",position:"relative"}}>
                  <div style={{width:"56px",height:"56px",borderRadius:"50%",background:"linear-gradient(135deg,rgba(124,58,237,.2),rgba(168,85,247,.1))",border:"1px solid rgba(168,85,247,.35)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
                    <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700,fontSize:"18px",background:"linear-gradient(135deg,#a855f7,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>{s.n}</span>
                  </div>
                  <h3 style={{fontSize:"17px",fontWeight:700,marginBottom:"12px"}}>{s.t}</h3>
                  <p style={{color:C.muted,fontSize:"15px",lineHeight:1.7}}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── §02 SERVICES — light ── */}
        <section id="services" style={{padding:"90px 24px",background:"#f7f5ff",borderTop:"4px solid #ede9fe"}}>
          <div style={{maxWidth:"1120px",margin:"0 auto"}}>
            {sec(t.srv_lbl, t.srv_ttl, t.srv_sub, true)}
            <div className="g3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px"}}>
              {t.services.map((s,i)=>(
                <div key={i} className="sc-light" style={{background:"#ffffff",border:"1px solid rgba(0,0,0,.08)",borderRadius:"12px",padding:"26px 22px"}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:"10px",color:"#7c3aed",marginBottom:"12px",fontWeight:700}}>{s.n}</div>
                  <h3 style={{fontSize:"16px",fontWeight:700,marginBottom:"10px",color:"#1a1a2e"}}>{s.t}</h3>
                  <p style={{color:"#4b5568",fontSize:"15px",lineHeight:1.7,marginBottom:"18px"}}>{s.d}</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:"5px"}}>
                    {s.tags.map((tag,j)=><span key={j} style={{background:"rgba(124,58,237,.07)",border:"1px solid rgba(124,58,237,.2)",color:"#7c3aed",fontSize:"10px",fontFamily:"'Space Mono',monospace",padding:"3px 8px",borderRadius:"4px"}}>{tag}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── §03 SHOWCASE ── */}
        <section id="showcase" style={{padding:"90px 24px",borderTop:"1px solid rgba(255,255,255,.07)"}}>
          <div style={{maxWidth:"1120px",margin:"0 auto"}}>
            {sec(t.shw_lbl, t.shw_ttl, t.shw_sub)}
            <div className="g3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px"}}>
              {t.showcases.map((s,i)=>(
                <div key={i} className="shwc" style={{background:"rgba(255,255,255,.035)",border:"1px solid rgba(255,255,255,.09)",borderRadius:"12px",overflow:"hidden"}}>
                  <img src={showcaseImgs[i]} alt={s.t} style={{width:"100%",height:"220px",objectFit:"cover",display:"block"}}/>
                  <div style={{padding:"18px 18px 20px"}}>
                    <span style={{display:"inline-block",background:"rgba(168,85,247,.08)",border:"1px solid rgba(168,85,247,.25)",color:"#c084fc",fontSize:"10px",fontFamily:"'Space Mono',monospace",padding:"3px 8px",borderRadius:"4px",marginBottom:"10px"}}>{s.badge}</span>
                    <div style={{fontSize:"16px",fontWeight:700,marginBottom:"8px"}}>{s.t}</div>
                    <p style={{color:C.muted,fontSize:"15px",lineHeight:1.7}}>{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── §04 TESTIMONIALS — white ── */}
        <section id="testimonials" style={{padding:"90px 24px",background:"#ffffff",borderTop:"4px solid #f0ebff"}}>
          <div style={{maxWidth:"1120px",margin:"0 auto"}}>
            {sec(t.tst_lbl, t.tst_ttl, t.tst_sub, true)}
            <div className="g3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px"}}>
              {t.testimonials.map((item,i)=>(
                <div key={i} className="tsc-light" style={{background:"#ffffff",border:"1px solid rgba(0,0,0,.08)",borderRadius:"14px",padding:"30px 26px",display:"flex",flexDirection:"column"}}>
                  <div style={{display:"flex",gap:"3px",marginBottom:"18px"}}>
                    {[...Array(5)].map((_,j)=><IconStar key={j}/>)}
                  </div>
                  <p style={{color:"#374151",fontSize:"15px",lineHeight:1.8,fontStyle:"italic",flex:1,marginBottom:"24px"}}>
                    <span style={{color:item.color,fontFamily:"'Space Mono',monospace",fontSize:"22px",lineHeight:0,verticalAlign:"-6px",marginRight:"4px"}}>"</span>
                    {item.quote}
                    <span style={{color:item.color,fontFamily:"'Space Mono',monospace",fontSize:"22px",lineHeight:0,verticalAlign:"-6px",marginLeft:"4px"}}>"</span>
                  </p>
                  <div style={{borderTop:"1px solid rgba(0,0,0,.08)",marginBottom:"16px"}}/>
                  <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
                    <div style={{width:"40px",height:"40px",borderRadius:"50%",background:`${item.color}18`,border:`2px solid ${item.color}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <span style={{fontFamily:"'Space Mono',monospace",fontSize:"13px",fontWeight:700,color:item.color}}>{item.initials}</span>
                    </div>
                    <div>
                      <div style={{fontSize:"14px",fontWeight:700,color:"#1a1a2e"}}>{item.name}</div>
                      <div style={{fontSize:"12px",color:"#64748b",marginTop:"2px"}}>{item.biz}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section style={{padding:"90px 24px",borderTop:"1px solid rgba(255,255,255,.07)"}}>
          <div style={{maxWidth:"760px",margin:"0 auto"}}>
            <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#22d3ee",letterSpacing:"3px"}}>{FAQ[lang].lbl}</span>
            <h2 style={{fontSize:"28px",fontWeight:700,marginTop:"12px",letterSpacing:"-.5px",marginBottom:"10px"}}>{FAQ[lang].ttl}</h2>
            <p style={{color:C.muted,fontSize:"14px",maxWidth:"420px",lineHeight:1.65,marginBottom:"40px"}}>{FAQ[lang].sub}</p>
            {FAQ[lang].items.map((item,i)=>(
              <FaqItem key={i} item={item} last={i===FAQ[lang].items.length-1}/>
            ))}
          </div>
        </section>

        {/* ── §06 ABOUT — light ── */}
        <section id="about" style={{padding:"90px 24px",background:"#f7f5ff",borderTop:"4px solid #ede9fe"}}>
          <div className="ag" style={{maxWidth:"1120px",margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"52px",alignItems:"start"}}>
            <div>
              <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#7c3aed",letterSpacing:"3px"}}>{t.abt_lbl}</span>
              <h2 style={{fontSize:"clamp(30px,5vw,48px)",fontWeight:800,marginTop:"14px",marginBottom:"20px",letterSpacing:"-1.5px",lineHeight:1.08,color:"#1a1a2e"}}>
                {t.abt_pre}<span className="gtxt-purple">{t.abt_acc}</span>
              </h2>
              {t.abt_text.map((p,i)=><p key={i} style={{color:"#4b5568",fontSize:"16px",lineHeight:1.85,marginBottom:"16px"}}>{p}</p>)}
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="pb"
                style={{display:"inline-flex",alignItems:"center",gap:"8px",border:"1px solid rgba(124,58,237,.3)",color:"#7c3aed",padding:"12px 20px",borderRadius:"8px",fontWeight:600,fontSize:"14px",marginTop:"8px",transition:"all .2s"}}>
                {t.abt_btn} <IconArrow/>
              </a>
            </div>
            <div style={{background:"#ffffff",border:"1px solid rgba(124,58,237,.15)",borderRadius:"12px",padding:"28px",boxShadow:"0 4px 24px rgba(124,58,237,.08)"}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#7c3aed",marginBottom:"20px",letterSpacing:"1px"}}>{t.why_lbl}</div>
              {t.why.map((item,i)=>(
                <div key={i} style={{display:"flex",alignItems:"flex-start",gap:"12px",marginBottom:i<t.why.length-1?"16px":0}}>
                  <span style={{color:"#7c3aed",fontSize:"14px",fontWeight:700,marginTop:"2px",flexShrink:0}}>✓</span>
                  <span style={{fontSize:"15px",color:"#374151",lineHeight:1.6}}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING — last section before contact ── */}
        <section id="pricing" style={{padding:"90px 24px",borderTop:"1px solid rgba(255,255,255,.07)"}}>
          <div style={{maxWidth:"1020px",margin:"0 auto"}}>
            {sec(t.prc_lbl, t.prc_ttl, t.prc_sub)}
            <div className="prcg" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px",alignItems:"start"}}>
              {t.plans.map((plan,i)=>(
                <div key={i} className={plan.highlight?"pch":"pcc"} style={{background:"rgba(255,255,255,.035)",border:"1px solid rgba(255,255,255,.09)",borderRadius:"14px",padding:"30px 24px",display:"flex",flexDirection:"column",position:"relative"}}>
                  {plan.badge&&(
                    <div style={{position:"absolute",top:"-13px",left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,#7c3aed,#a855f7)",color:"#fff",fontSize:"11px",fontFamily:"'Space Mono',monospace",fontWeight:700,padding:"4px 14px",borderRadius:"20px",whiteSpace:"nowrap",boxShadow:"0 4px 16px rgba(124,58,237,.4)"}}>
                      {plan.badge}
                    </div>
                  )}
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:"13px",fontWeight:700,color:plan.highlight?"#a855f7":C.muted,marginBottom:"10px",letterSpacing:"1px"}}>{plan.name}</div>
                  <div style={{marginBottom:"10px"}}>
                    {plan.price?(
                      <div style={{display:"flex",alignItems:"baseline",gap:"4px"}}>
                        <span style={{fontFamily:"'Space Mono',monospace",fontSize:"40px",fontWeight:700,color:C.text,lineHeight:1}}>{plan.price}</span>
                        <span className="gtxt" style={{fontFamily:"'Space Mono',monospace",fontSize:"18px",fontWeight:700}}>{plan.symbol}</span>
                        <span style={{fontSize:"13px",color:C.muted,marginLeft:"2px"}}>{t.prc_period}</span>
                      </div>
                    ):(
                      <div className="gtxt" style={{fontFamily:"'Space Mono',monospace",fontSize:"26px",fontWeight:700,lineHeight:1.2}}>{t.prc_request}</div>
                    )}
                  </div>
                  <p style={{fontSize:"15px",color:C.muted,lineHeight:1.7,marginBottom:"22px"}}>{plan.desc}</p>
                  <button onClick={()=>scrollTo("contact")}
                    style={{width:"100%",background:plan.highlight?"linear-gradient(135deg,#7c3aed,#a855f7)":"rgba(255,255,255,.06)",color:"#fff",border:plan.highlight?"none":"1px solid rgba(255,255,255,.15)",padding:"12px 0",borderRadius:"8px",fontWeight:700,fontSize:"14px",cursor:"pointer",fontFamily:"'Outfit',sans-serif",marginBottom:"24px",transition:"all .2s",boxShadow:plan.highlight?"0 8px 24px rgba(124,58,237,.35)":"none"}}
                    onMouseEnter={e=>{if(!plan.highlight){e.target.style.borderColor="rgba(168,85,247,.5)";e.target.style.background="rgba(168,85,247,.1)"}else{e.target.style.opacity=".85"}}}
                    onMouseLeave={e=>{if(!plan.highlight){e.target.style.borderColor="rgba(255,255,255,.15)";e.target.style.background="rgba(255,255,255,.06)"}else{e.target.style.opacity="1"}}}>
                    {plan.cta}
                  </button>
                  <div style={{borderTop:"1px solid rgba(255,255,255,.08)",marginBottom:"18px"}}/>
                  <div style={{fontSize:"11px",fontFamily:"'Space Mono',monospace",color:"#22d3ee",marginBottom:"12px",letterSpacing:"1px"}}>{t.prc_inc}</div>
                  <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                    {plan.features.map((feat,j)=>(
                      <div key={j} style={{display:"flex",alignItems:"flex-start",gap:"9px"}}>
                        <span style={{color:plan.highlight?"#a855f7":"#34d399",flexShrink:0,marginTop:"1px"}}><IconCheck/></span>
                        <span style={{fontSize:"14px",color:C.text,lineHeight:1.55,opacity:.9}}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p style={{textAlign:"center",color:C.muted,fontSize:"13px",marginTop:"28px",fontFamily:"'Space Mono',monospace",opacity:.55}}>
              * {lang==="es"?"Precios orientativos. Cada proyecto se evalúa individualmente.":lang==="en"?"Indicative pricing. Each project is evaluated individually.":lang==="fr"?"Tarifs indicatifs. Chaque projet est évalué individuellement.":"الأسعار استرشادية. يتم تقييم كل مشروع بشكل فردي."}
            </p>
          </div>
        </section>

        {/* ── §07 CONTACT ── */}
        <section id="contact" style={{padding:"90px 24px 110px",textAlign:"center",position:"relative"}}>
          <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"500px",height:"500px",borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,.1) 0%,transparent 65%)",pointerEvents:"none",filter:"blur(40px)"}}/>
          <div style={{maxWidth:"520px",margin:"0 auto",position:"relative"}}>
            <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#22d3ee",letterSpacing:"3px"}}>{t.cnt_lbl}</span>
            <h2 style={{fontSize:"clamp(32px,5vw,48px)",fontWeight:800,marginTop:"16px",marginBottom:"14px",letterSpacing:"-1.5px",lineHeight:1.1}}>{t.cnt_ttl}</h2>
            <p style={{color:C.muted,fontSize:"16px",lineHeight:1.75,marginBottom:"46px"}}>{t.cnt_sub}</p>
            <div style={{display:"flex",gap:"16px",justifyContent:"center",flexWrap:"wrap"}}>
              <a href="mailto:yassineyahya50@gmail.com" className="ctap" style={{display:"inline-flex",alignItems:"center",gap:"10px",background:"linear-gradient(135deg,#7c3aed,#a855f7)",color:"#fff",padding:"15px 28px",borderRadius:"10px",fontWeight:700,fontSize:"15px",boxShadow:"0 8px 32px rgba(124,58,237,.4)",textDecoration:"none"}}>
                <IconEmail/>{t.cnt_email}
              </a>
              <a href="https://wa.me/34602317364" target="_blank" rel="noopener noreferrer" className="ctap" style={{display:"inline-flex",alignItems:"center",gap:"10px",background:"linear-gradient(135deg,#a855f7,#22d3ee)",color:"#fff",padding:"15px 28px",borderRadius:"10px",fontWeight:700,fontSize:"15px",boxShadow:"0 8px 32px rgba(168,85,247,.35)",textDecoration:"none"}}>
                <IconWA/>{t.cnt_wa}
              </a>
            </div>
          </div>
        </section>

        {/* ── FLOATING WhatsApp ── */}
        <a href="https://wa.me/34602317364" target="_blank" rel="noopener noreferrer"
          style={{position:"fixed",bottom:"28px",right:isRTL?"auto":"28px",left:isRTL?"28px":"auto",zIndex:200,width:"56px",height:"56px",borderRadius:"50%",background:"linear-gradient(135deg,#7c3aed,#a855f7)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 32px rgba(168,85,247,.5)",transition:"transform .2s,box-shadow .2s",textDecoration:"none"}}
          onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.12)";e.currentTarget.style.boxShadow="0 12px 44px rgba(168,85,247,.65)"}}
          onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 8px 32px rgba(168,85,247,.5)"}}>
          <IconWA/>
        </a>

        {/* ── FOOTER ── */}
        <footer style={{borderTop:"1px solid rgba(255,255,255,.07)",padding:"72px 36px 36px",position:"relative",overflow:"hidden"}}>
          {/* Footer glow */}
          <div style={{position:"absolute",bottom:"-40%",left:"50%",transform:"translateX(-50%)",width:"700px",height:"350px",borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,.07) 0%,transparent 65%)",pointerEvents:"none",filter:"blur(50px)"}}/>

          <div style={{maxWidth:"1120px",margin:"0 auto",position:"relative"}}>
            {/* Top grid */}
            <div className="ft-grid" style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr",gap:"52px",marginBottom:"52px"}}>

              {/* Col 1: Brand */}
              <div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:"20px",fontWeight:700,background:"linear-gradient(135deg,#a855f7,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",marginBottom:"14px"}}>
                  yassine.dev
                </div>
                <p style={{color:C.muted,fontSize:"14px",lineHeight:1.75,maxWidth:"280px",marginBottom:"22px"}}>{FT[lang].tagline}</p>
                <div style={{display:"inline-flex",alignItems:"center",gap:"7px",background:"rgba(168,85,247,.1)",border:"1px solid rgba(168,85,247,.28)",padding:"5px 12px",borderRadius:"20px",marginBottom:"18px"}}>
                  <span className="pd" style={{width:"6px",height:"6px",borderRadius:"50%",background:"#a855f7",display:"inline-block"}}/>
                  <span style={{fontFamily:"'Space Mono',monospace",fontSize:"10px",color:"#c084fc",letterSpacing:"1px"}}>{FT[lang].available}</span>
                </div>
                <div style={{display:"flex",gap:"7px",flexWrap:"wrap",marginTop:"4px"}}>
                  {["ES","EN","FR","AR"].map(l=>(
                    <span key={l} style={{fontFamily:"'Space Mono',monospace",fontSize:"10px",fontWeight:700,color:lang===l?"#a855f7":"#64748b",background:lang===l?"rgba(168,85,247,.1)":"rgba(255,255,255,.04)",border:"1px solid",borderColor:lang===l?"rgba(168,85,247,.3)":"rgba(255,255,255,.08)",padding:"3px 10px",borderRadius:"4px"}}>
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              {/* Col 2: Navigation */}
              <div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#22d3ee",letterSpacing:"2px",marginBottom:"22px",textTransform:"uppercase"}}>{FT[lang].nav}</div>
                <div style={{display:"flex",flexDirection:"column",gap:"13px"}}>
                  {navLinks.map(([id,lbl])=>(
                    <button key={id} onClick={()=>scrollTo(id)}
                      style={{background:"none",border:"none",cursor:"pointer",color:C.muted,fontFamily:"'Outfit',sans-serif",fontSize:"14px",fontWeight:500,textAlign:isRTL?"right":"left",padding:0,transition:"color .2s"}}
                      onMouseEnter={e=>e.target.style.color="#a855f7"}
                      onMouseLeave={e=>e.target.style.color=C.muted}>
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Col 3: Contact */}
              <div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:"#22d3ee",letterSpacing:"2px",marginBottom:"22px",textTransform:"uppercase"}}>{FT[lang].contact}</div>
                <div style={{display:"flex",flexDirection:"column",gap:"13px"}}>
                  <a href="mailto:yassineyahya50@gmail.com"
                    style={{color:C.muted,fontSize:"14px",fontWeight:500,display:"flex",alignItems:"center",gap:"9px",transition:"color .2s",textDecoration:"none"}}
                    onMouseEnter={e=>e.currentTarget.style.color="#a855f7"}
                    onMouseLeave={e=>e.currentTarget.style.color=C.muted}>
                    <IconEmail/> yassineyahya50@gmail.com
                  </a>
                  <a href="https://wa.me/34602317364" target="_blank" rel="noopener noreferrer"
                    style={{color:C.muted,fontSize:"14px",fontWeight:500,display:"flex",alignItems:"center",gap:"9px",transition:"color .2s",textDecoration:"none"}}
                    onMouseEnter={e=>e.currentTarget.style.color="#a855f7"}
                    onMouseLeave={e=>e.currentTarget.style.color=C.muted}>
                    <IconWA/> +34 602 317 364
                  </a>
                  <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer"
                    style={{color:C.muted,fontSize:"14px",fontWeight:500,display:"flex",alignItems:"center",gap:"9px",transition:"color .2s",textDecoration:"none"}}
                    onMouseEnter={e=>e.currentTarget.style.color="#a855f7"}
                    onMouseLeave={e=>e.currentTarget.style.color=C.muted}>
                    <IconArrow/> {t.ft_link}
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div style={{borderTop:"1px solid rgba(255,255,255,.07)",paddingTop:"28px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px"}}>
              <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:C.muted,opacity:.65}}>{t.ft_copy}</span>
              <span style={{fontFamily:"'Space Mono',monospace",fontSize:"11px",color:C.muted,opacity:.4}}>{FT[lang].made}</span>
            </div>
          </div>
        </footer>

      </div>{/* end relative wrapper */}
    </div>
  );
}
