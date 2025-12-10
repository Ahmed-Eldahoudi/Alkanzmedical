  var swiper = new Swiper(".mySwiper", {
    
      slidesPerView: 1,
      spaceBetween: 10,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
                    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },

        768: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
    });

let body = document.getElementById("body");
let hero = document.getElementById("hero");
let logo = document.getElementById("logo-changecolor");
let navText = document.getElementById("changecolor");
let navText2 = document.getElementById("changecolor2");
let navText3 = document.getElementById("changecolor3");
let navText4 = document.getElementById("changecolor4");
let navText5 = document.getElementById("changecolor5");
let navText6 = document.getElementById("changecolor6");
let mainText = document.getElementById("changecolor7");
let mainP = document.getElementById("changecolor8");
let serviceText = document.getElementById("changecolor9");
let serviceP = document.getElementById("changecolor10");
let serviceText2 = document.getElementById("changecolor11");
let serviceP2 = document.getElementById("changecolor12");
let serviceText3= document.getElementById("changecolor13");
let serviceP3 = document.getElementById("changecolor14");
let footer1 = document.getElementById("changecolor15");
let footer2 = document.getElementById("changecolor16");
let footer3 = document.getElementById("changecolor17");
let footer4 = document.getElementById("changecolor18");
let footer5 = document.getElementById("changecolor19");
let footer6 = document.getElementById("changecolor20");
let footer7 = document.getElementById("changecolor21");
let footer8 = document.getElementById("changecolor22");
let footer9 = document.getElementById("changecolor23");
let footer10 = document.getElementById("changecolor24");
let foote11 = document.getElementById("changecolor25");
let footer12 = document.getElementById("changecolor26");
let rights = document.getElementById("changecolor27");
let NavToggle = document.getElementById("nav-toggle");
let NavToggleClose = document.getElementById("nav-close");

window.onload = function(){

  let isDarkMode = this.localStorage.getItem('darkMode');

  if(isDarkMode === 'true'){

   document.body.classList.add('dark-mode')
    navText.style.color = "white";
    navText2.style.color = "white";
    navText3.style.color = "white";
    navText4.style.color = "white";
    navText5.style.color = "white";
    navText6.style.color = "white";
      mainText.style.color = "white";
    mainP.style.color = "white";
        serviceText.style.color = "white";
    serviceP.style.color = "white";
        serviceText2.style.color = "white";
    serviceP2.style.color = "white";
            serviceText3.style.color = "white";
    serviceP3.style.color = "white";
  NavToggle.style.color = "white";
  NavToggleClose.style.color = "white";





  } 
  else {
navText.style.color = "#333";
navText2.style.color = "#333";
navText3.style.color = "#333";
navText4.style.color = "#333";
navText5.style.color = "#333";
navText6.style.color = "#333";
    mainText.style.color = "#122853";
    mainP.style.color = "#333";
            serviceText.style.color = "#122853";
    serviceP.style.color = "#333";
            serviceText2.style.color = "#122853";
    serviceP2.style.color = "#333";
            serviceText3.style.color = "#122853";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "black";
    NavToggleClose.style.color = "black";

 

  }
}




    function ToggleDarkMode(){



body.classList.toggle('dark-mode');


if(body.classList.contains("dark-mode") || hero.classList.contains("dark-mode")){

localStorage.setItem('darkMode' , 'true');



    navText.style.color = "white";
    navText2.style.color = "white";
    navText3.style.color = "white";
    navText4.style.color = "white";
    navText5.style.color = "white";
    navText6.style.color = "white";
    mainText.style.color = "white";
    mainP.style.color = "white";
    serviceText.style.color = "white";
    serviceP.style.color = "white";
        serviceText2.style.color = "white";
    serviceP2.style.color = "white";
            serviceText3.style.color = "white";
    serviceP3.style.color = "white";
  NavToggle.style.color = "white";
  NavToggleClose.style.color = "white";

} else{
  localStorage.removeItem('darkMode')

navText.style.color = "#333";
navText2.style.color = "#333";
navText3.style.color = "#333";
navText4.style.color = "#333";
navText5.style.color = "#333";
navText6.style.color = "#333";
    mainText.style.color = "#122853";
    mainP.style.color = "#333";
        serviceText.style.color = "#122853";
    serviceP.style.color = "#333";
            serviceText2.style.color = "#122853";
    serviceP2.style.color = "#333";
                serviceText3.style.color = "#122853";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "black";
  NavToggleClose.style.color = "black";



}



    }


const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Menu show */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Menu hidden */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}





const translation = {

ar:{

logo_change : "الكنز الطبية",
nav_1 : "الرئيسية",
nav_2 : "تعريف عنا",
nav_3 : " منتجاتنا",
nav_4 : " خدماتانا",
nav_5 : " قسم الاستعلامات",
nav_6 : "  تواصل معنا",
darkmode_Btn : "الوضع الليلي",
changecolor7 : "شركة الكنز الطبية الاستيراد الادوية",
changecolor8 : "شركة متخصصة في استيراد وتوريد الأدوية والمستلزمات الطبية من الشركات والمصانع العالمية المعتمدة،",
who_us_Btn : "من نحن",
reservenow_Btn : "احجز الان",
search_text : "ابحث عن الادوية هنا",
search_bar : "ابحث عن الدواء",
changecolor9 : "خدمات لوجستية",
changecolor10 : "لدينا بنية تحتية حديثة ومتكاملة للتخزين توفر خدمة التشغيل اللوجستي، وتتوافق مع المعايير الصارمة لصناعة الأدوية.",
changecolor11 : "توزيع",
changecolor12 : "نحن نضمن لعملائنا خدمة عالية الجودة وسريعة وفعالة في توزيع الأدوية والمنتجات الصحية إلى أي مكان في العالم.",
changecolor13 : "الاستشارات",
changecolor14 : "لدينا فريق متعدد التخصصات ومؤهل، يقدم خدمة استشارية تجيب على الأسئلة التقنية والعلمية والتنظيمية والتجارية الأكثر أهمية.",
who_us : "من نحن ؟",
who_us_p : "نحن شركة متخصصة في استيراد وتوزيع الأدوية والمستلزمات الطبية، نسعى من خلالها إلى دعم القطاع الصحي من خلال توفير منتجات دوائية عالية الجودة من أبرز الشركات العالمية المعتمدة. نلتزم في عملنا بتطبيق أعلى المعايير الصحية والقوانين المنظمة لتداول الدواء، ونحرص على تقديم حلول دوائية موثوقة تلبي احتياجات المستشفيات، العيادات، الصيدليات، والمراكز الصحية. نعمل بروح مهنية وبشفافية عالية لضمان وصول الأدوية بأمان وفعالية إلى السوق المحلي، ونؤمن بأن رسالتنا تكمن في الإسهام بتعزيز مستوى الرعاية الصحية وتوفير خيارات علاجية آمنة وموثوقة لكل مريض",
box1 : "عملاء",
box2 : "منتج",
box3 : "خبراء اطباء",
box4 : "ماركة عالمية",
services : "خدماتنا",
services_p : "جودة خدمات عالية لك",
box1_services_title : "استيراد الادوية والمستحضرات الطبية",
box2_services_title : "توريد المستلزمات والمعدات الطبية",
box3_services_title : " تخزين و النقل الدوائي للامن",
box4_services_title : " الدعم الفني والاستشارات الدوائية",


box1_services_title_p : "نعمل على استيراد مجموعة واسعة من الأدوية عالية الجودة من أبرز الشركات العالمية المرخّصة. نحرص على التأكد من مطابقة كل شحنة لمعايير السلامة والفعالية، مع الالتزام بجميع اللوائح والقوانين المحلية لضمان توفير منتجات دوائية موثوقة تلبي احتياجات ذوي الاختصاص في القطاع الصحي.",
box2_services_title_p : "نوفّر حلول توريد شاملة للمستلزمات والمعدات الطبية بمختلف أنواعها، بدءًا من الأدوات الاستهلاكية وصولًا إلى الأجهزة الطبية المتقدمة. نركز على انتقاء منتجات معتمدة وموثوقة لضمان دعم المستشفيات، العيادات، والصيدليات بأفضل الخيارات المتاحة من حيث الجودة والاعتمادية",
box3_services_title_p : "ندير عمليات التخزين والنقل باستخدام نظم مراقبة دقيقة تضمن الحفاظ على درجات الحرارة والظروف المناسبة لكل صنف دوائي. تعتمد الشركة على أساليب لوجستية آمنة واحترافية تضمن وصول الدواء إلى العملاء بأعلى مستويات الجودة ودون أي تأثير على فعاليته.",
box4_services_title_p : "يقدّم فريقنا المتخصص خدمات استشارية مهنية للجهات الصحية حول اختيار المنتجات المناسبة وطرق الاستخدام الأمثل. كما نوفر دعماً فنياً مستمراً لضمان توفير حلول دوائية فعّالة تسهم في تحسين أداء المنشآت الصحية وتلبية احتياجات المرضى",
services_link : "اتصل بنا اذا اي مشكلة عبر ",

Products: "المنتجات الحصرية",

Product_title : "افضل الادوية لهذه السنة",

scroll_left: "انتقل الى اليسار",
med1 : "فيروترون",

med1_p : "   زيادة ملحوظة في استجابة الهيموجلوبين. مكمل غذائي آمن ولطيف وفعال وسهل التحمل. التركيبة الهيماتينية الوحيدة غير المسببة للإمساك.    ",

med1_p_info : "للبالغين الذين يعانون من نقص الحديد",

med1_call : "اتصل بنا",

med2 : "فيروترون فورتي",

med2_p : "الشكل الإضافي القوي من الحديد المخلب بالأحماض الأمينية زيادة كبيرة في استجابة الهيموجلوبين يدعم التكوين الطبيعي للهيموجلوبين يساهم في النمو الطبيعي للجنين وصحة الجهاز المناعي",

med2_p_info : "للبالغين الذين يعانون من نقص الحديد",
med2_call : "اتصل بنا",

med3 : "فيروترون اطفال",

med3_p : "تركيبة هيماتينية لا تسبب الإمساك، تُساهم في تعزيز القدرات الإدراكية الطبيعية، تُعزز نمو الجهاز المناعي، تُعزز النمو الطبيعي وتُزيد الشهية، شكل الكيس يسمح بقياسات دقيقة وجرعة مُناسبة. نكهة فراولة مُمتعة تُحبها الأطفال.",

med3_p_info : "للأطفال الذين يعانون من حالات نقص الحديد",

med3_call : "اتصل بنا",

med4 : "الكالسيترون",

med4_p : "العناصر الغذائية الحيوية في دعم صحة العظام لتقليل مخاطر الإصابة بهشاشة العظام في وقت لاحق من الحياة والوقاية من تقلصات العضلات ومكملات غذائية آمنة ولطيفة وجيدة التحمل وفعالة",

med4_p_info : "للبالغين الذين يعانون من نقص الكالسيوم",

med4_call : "اتصل بنا",

med5 : " كالسيترون للأطفال",

med5_p : "مجموعة واسعة من المعادن والفيتامينات المخلبية اللازمة لبناء عظام صحية. تزيد تقنية الاستخلاب من التوافر الحيوي للمعادن بنسبة تصل إلى 95%، مع تقليل الآثار الجانبية غير المريحة. يمنع الاستخلاب تفاعل المعادن في موقع الامتصاص المعوي. يسمح شكل الكيس بقياسات دقيقة وجرعات مريحة. نكهة فراولة لطيفة، مقبولة جدًا لدى الأطفال.",

med5_p_info : "للأطفال الذين يعانون من حالات نقص الحديد",

med5_call : "اتصل بنا",

med6 : "اوكتاترون",

med6_p : "أوكتاترون مزيج فريد من معادن مضادات الأكسدة الأساسية، بأعلى مستويات التوافر الحيوي، جاهز للامتصاص. يحمي أوكتاترون أغشية الخلايا، ويقلل من تكوّن الجذور الحرة. يحتوي أوكتاترون على فيتامينات بيتا كاروتين، وفيتامين ج، وفيتامين هـ، وهي فيتامينات مضادة للأكسدة.",

med6_p_info : "للبالغين الذين يبحثون عن أعضاء حيوية حماية من أضرار الجذور الحرة",
med6_call : "اتصل بنا",

med7 : "فيتاترون",
med7_p : "تركيبة فريدة من نوعها متعددة الأحماض الأمينية متعددة المعادن مع الفيتامينات المتعددة ",

med7_p_info : "للبالغين الذين يسعون إلى تحقيق أداءٍ عالٍ",

med7_call : "اتصل بنا",

med8 : "كروميترون",
med8_p : "يعزز عمل الأنسولين. يحسن مستوى الدهون في الدم ومستوى السكر في الدم. يحسن تكوين الجسم (فقدان الوزن).",
med8_p_info : "للبالغين الذين يعانون من متلازمة التمثيل الغذائي ومتلازمة تكيس المبايض",
med8_call : "اتصل بنا",
//-----------------------------


Products_btn : "المزيد من النتجات",

why_choose_title : "لماذا تختارنا ؟",

why_box1 : "التزام بالمعايير والجودة",

why_box1_p : "نستورد منتجات طبية معتمدة عالميًا ونضمن مطابقتها لمعايير السلامة والجودة.",

why_box2 : "موثوقية وسرعة في التوريد",

why_box2_p : "نوفّر توريدًا منتظمًا وسريعًا يضمن وصول المنتجات دون تأخير أو انقطاع.",

why_box3 : "خبرة ودعم متخصص",

why_box3_p : "فريق محترف يقدّم استشارات ودعمًا فنيًا لضمان أفضل الحلول للعملاء.",

contact_title : "تواصل معنا",

contact_p : "يسعدنا استقبال استفساراتكم وطلباتكم على مدار الساعة. فريق خدمة العملاء جاهز لتقديم الدعم وتزويدكم بكل المعلومات التي تحتاجونها حول الأدوية والمستلزمات والخدمات التي نوفرها.",

call_us :"اتصل بنا الان :",


email_us : "البريد الالكتروني :",

our_location :"موقعنا ومقرنا :",

reserve_Btn: "احجز موعد",
location_map : "ليبيا - طرابلس - طرابلس",

appointment_title : "احجز موعد الان",

send_btn : "ارسال",

footer_title :"شركة الكنز الطبية",

footer_p : "نحرص على الرد بسرعة وتوفير أفضل تجربة تواصل لعملائنا وشركائنا.",

navigation_title :"روابط",

changecolor15 :"الرئيسية",
changecolor16 :"تعريف عنا",
changecolor17 :"منتجاتنا",
changecolor18 :"خدماتنا",
changecolor19 :"قسم الاستعلامات",
changecolor20 :"تواصل معنا",

changecolor27 :"جميع الحقوق محفوظة عند شركة الكنز الطبية 2025@",





























},

en: {

logo_change : "Alkanz Medical",
nav_1 : "Home",
nav_2 : "About us",
nav_3 : " Products",
nav_4 : " services",
nav_5 : "information department",
nav_6 : "contact",
darkmode_Btn : "Dark Mode",
changecolor7 : "AlKanz Medical Company for Importing Medicines",
changecolor8 : "A company specializing in importing and supplying medicines and medical supplies from accredited international companies and factories.",
who_us_Btn : "About us",
reservenow_Btn : "reserve now",
search_text : "Search for medications here",
search_bar : "  Search for medications",
changecolor9 : "Logistics services",
changecolor10 : "We have a modern and integrated storage infrastructure that provides logistical operation services, and complies with the strict standards of the pharmaceutical industry.",
changecolor11 : "distribution",
changecolor12 : "We guarantee our customers a high-quality, fast and efficient service in distributing medicines and health products to anywhere in the world.",
changecolor13 : "Consulting",
changecolor14 : "We have a multidisciplinary and qualified team, providing consulting services that answer the most important technical, scientific, organizational and commercial questions.",
who_us : "Who are we ?",
who_us_p : "We are a company specializing in the import and distribution of pharmaceuticals and medical supplies. Our aim is to support the healthcare sector by providing high-quality pharmaceutical products from leading, accredited international companies. We are committed to adhering to the highest health standards and regulations governing the distribution of medicines, and we strive to offer reliable pharmaceutical solutions that meet the needs of hospitals, clinics, pharmacies, and health centers. We operate with professionalism and transparency to ensure the safe and effective delivery of medicines to the local market. We believe our mission is to contribute to enhancing the level of healthcare and providing safe and reliable treatment options for every patient.",
box1 : "Customers",
box2 : "Products",
box3 : "Expert doctors",
box4 : " Global brand",
services : "Our Services",
services_p : "High quality services for you",
box1_services_title : "Importing medicines and medical products",
box2_services_title : "Supply of medical supplies and equipment",
box3_services_title : " Safe pharmaceutical storage and transport",
box4_services_title : "Technical support and pharmaceutical consultations",


box1_services_title_p : "We import a wide range of high-quality medicines from leading licensed international companies. We ensure that every shipment meets safety and efficacy standards, while adhering to all local regulations and laws to guarantee the provision of reliable pharmaceutical products that meet the needs of healthcare professionals.",
box2_services_title_p : "We provide comprehensive supply solutions for all types of medical supplies and equipment, from consumables to advanced medical devices. We focus on selecting certified and reliable products to ensure that hospitals, clinics, and pharmacies are supported with the best available options in terms of quality and dependability.",
box3_services_title_p : "We manage storage and transportation using precise monitoring systems that ensure the maintenance of appropriate temperatures and conditions for each pharmaceutical product. The company relies on safe and professional logistics methods to guarantee that medications reach customers at the highest quality levels and without any impact on their efficacy.",
box4_services_title_p : "Our specialized team provides professional consulting services to healthcare providers on selecting appropriate products and optimal usage methods. We also offer ongoing technical support to ensure the availability of effective pharmaceutical solutions that contribute to improved performance in healthcare facilities and meet patient needs.",
services_link : "Contact us via if you have any problem",

Products: " Exclusive products",

Product_title : "The best medicines of this year",

scroll_left: "Move left",
med1 : "FERROTRON",
med1_p : "  Significant increase in hemoglobin response. A safe, gentle, effective, and well-tolerated dietary supplement. The only non-constipating hematin formula. ",

med1_p_info : "For Adults Who Suffer From Iron Deficiency Conditions",

med1_call : "call us",

med2 : "FERROTRON Forte",
med2_p : "The Extra Strength Form of AminoAcid Chelated IronSignificant increase in hemoglobin response  Supports normal formation of hemoglobin  Contributes to normal fetus development and immune  system health",

med2_p_info : " For Adults Who Suffer From Iron Deficiency Conditions",

med2_call : "call us",

med3 : "FERROTRON CHILDREN",

med3_p : "Non constipating hematinic formulaContributes to normal cognitive ability Enhances immune system development• Enhances normal growth development & increase appetite• Sachet form allows accurate measurements and convenient dosing. Pleasant strawberry flavor that is highly accepted by children",

med3_p_info : "For Children Who Suffer From Iron Deficiency Conditions ",
med3_call : "Call us",

med4 : "CALCITRON",

med4_p : " Vital nutrients in supporting bone health To minimize risks of osteoporosis later inlife Prevention of muscle crampsSafe, gentle, well tolerated and effectivesupplementation",

med4_p_info : "For Adults Who Suffer From Calcium Deficiency Conditions",
med4_call : "call us",

med5 : "CALCITRON CHILDREN",

med5_p : "  Wide range of chelated minerals and Vitamins needed to build healthy bones Chelation technology increases minerals bioavailability up to (95%), while Minimizing uncomfortable side effects. Chelation prevents mineral-mineral Interaction at the site of intestinal absorption  Sachet form allows accurate measurements and convenient dosing. Pleasant strawberry flavour, highly accepted by children ",

med5_p_info : "For Children Who Suffer From Iron Deficiency Conditions",
med5_call : "call us",

med6 : "OCTATRON",

med6_p : "OCTATRON is a unique combination ofessential antioxidant minerals in highest Bioavailable form ready for absorption. Octatron protects cell membranes and Reduces the generation of free radicals.  Octatron contains the antioxidant protective vitamins beta-carotene, vitamin C and vitamin E",

med6_p_info : "For Adults Who Are Looking For Vital Organs Protection Against Free Radical Damage",

med6_call : "call us",

med7 : "VITATRON",

med7_p : "Unique Multi-Amino Acid Chelated Multi-Mineral with Multi-Vitamin",


med7_p_info : "For Adults Aiming at Top Performance",

med7_call : "call us",


med8 : "CHROMITRON",

med8_p : "Potentiates the action of insulin. Improves lipid profile and blood glucose level. Improves body composition ( weight loss).",
med8_p_info : "For Adults Who suffer from Metabolic Syndrome & PCOS",

med8_call : "call us",


//--------------------


Products_btn : "more products",

why_choose_title : "Why Choose Us ?",
why_box1 : "Adherence to standards and quality",

why_box1_p : "We import internationally certified medical products and ensure they meet safety and quality standards.",

why_box2 : "Reliable and fast delivery",

why_box2_p : "We provide a regular and fast supply that ensures products arrive without delay or interruption.",

why_box3 :"Expertise and specialized support",

why_box3_p : "A professional team provides consultations and technical support to ensure the best solutions for clients.",

contact_title : "Contact Us",

contact_p : "We are happy to receive your inquiries and requests around the clock. Our customer service team is ready to provide support and all the information you need about the medications, supplies, and services we offer.",
call_us : "call us now :",

email_us : "Email :",

our_location : "Our location and headquarters :",

reserve_Btn : "Book an appointment",


location_map: "Libya - Tripoli - Tripoli",

appointment_title:"Book an appointment now",

send_btn : "send",

footer_title : "Alkanz Medical Company",

footer_p : "We are committed to responding quickly and providing the best communication experience for our customers and partners.",

navigation_title :"Navigation",

changecolor15 :"Home",
changecolor16 :"About us",
changecolor17 :"Products",
changecolor18 :"Services",
changecolor19 :"information department",
changecolor20 :"contact us",

changecolor27 :"All rights reserved to Al-Kanz Medical Company © 2025",
























}

}


const languageSelector = document.querySelector("select");

let logo_change =document.getElementById("logo_change");
let nav_1 =document.getElementById("nav_1");
let nav_2 =document.getElementById("nav_2");
let nav_3 =document.getElementById("nav_3");
let nav_4 =document.getElementById("nav_4");
let nav_5 =document.getElementById("nav_5");
let nav_6 =document.getElementById("nav_6");
let darkmode_Btn =document.getElementById("darkmode_Btn");
let who_us_Btn =document.getElementById("who_us_Btn");
let reservenow_Btn = document.getElementById("reservenow_Btn");
let search_text = document.getElementById("search_text");
let search_bar = document.getElementById("search_bar");
let who_us = document.getElementById("who_us");
let who_us_p = document.getElementById("who_us_p");
let box1 = document.getElementById("box1");
let box2 = document.getElementById("box2");
let box3 = document.getElementById("box3");
let box4 = document.getElementById("box4");
let services = document.getElementById("services");
let services_p = document.getElementById("services_p");
let box1_services_title = document.getElementById("box1_services_title");
let box2_services_title = document.getElementById("box2_services_title");
let box3_services_title = document.getElementById("box3_services_title");
let box4_services_title = document.getElementById("box4_services_title");
let box1_services_title_p = document.getElementById("box1_services_title_p");
let services_link = document.getElementById("services_link");
let whatsapp = document.getElementById("whatsapp");
let Products = document.getElementById("products");
let Product_title = document.getElementById("Product_title");
let scroll_left = document.getElementById("scroll_left");
let med1 = document.getElementById("med1");
let med1_p = document.getElementById("med1_p");
let med1_p_info = document.getElementById("med1_p_info");
let med1_call = document.getElementById("med1_call");

let med2 = document.getElementById("med2");
let med2_p = document.getElementById("med2_p");
let med2_p_info = document.getElementById("med2_p_info");
let med2_call = document.getElementById("med2_call");

let med3  = document.getElementById("med3");
let med3_p = document.getElementById("med3_p");
let med3_p_info = document.getElementById("med3_p_info");
let med3_call = document.getElementById("med3_call");
let med4 = document.getElementById("med4");
let med4_p = document.getElementById("med4_p");
let med4_p_info = document.getElementById("med4_p_info");
let med4_call = document.getElementById("med4_call");


let med5 = document.getElementById("med5");
let med5_p = document.getElementById("med5_p");
let med5_p_info =document.getElementById("med5_p_info");
let med5_call = document.getElementById("med5_call");

let med6 = document.getElementById("med6");
let med6_p = document.getElementById("med6_p");

let med6_p_info = document.getElementById("med6_p_info")
let med6_call = document.getElementById("med6_call");

let med7 = document.getElementById("med7");
let med7_p = document.getElementById("med7_p");
let med7_p_info = document.getElementById("med7_p_info");
let med7_call = document.getElementById("med7_call");


let med8 = document.getElementById("med8");

let med8_p = document.getElementById("med8_p");

let med8_p_info = document.getElementById("med8_p_info");
let med8_call  =document.getElementById("med8_call");

//-------------------------------------

let Products_btn = document.getElementById("Products_btn")

let why_choose_title = document.getElementById("why_choose_title");

let why_box1 = document.getElementById("why_box1");

let why_box1_p = document.getElementById("why_box1_p");

let why_box2 = document.getElementById("why_box2");

let why_box2_p = document.getElementById("why_box2_p");

let why_box3  = document.getElementById("why_box3");

let why_box3_p = document.getElementById("why_box3_p");

let contact_title = document.getElementById("contact_title");

let contact_p = document.getElementById("contact_p");

let call_us = document.getElementById("call_us");

let email_us = document.getElementById("email_us");

let our_location = document.getElementById("our_location");

let reserve_Btn = document.getElementById("reserve_Btn");

let location_map = document.getElementById("location_map");

let appointment_title = document.getElementById("appointment_title");

let send_btn = document.getElementById("send_btn");

let footer_title = document.getElementById("footer_title");

let footer_p = document.getElementById("footer_p");

let navigation_title = document.getElementById("navigation_title");

let changecolor15 = document.getElementById("changecolor15");
let changecolor16 = document.getElementById("changecolor16");
let changecolor17 = document.getElementById("changecolor17");
let changecolor18 = document.getElementById("changecolor18");
let changecolor19 = document.getElementById("changecolor19");
let changecolor20 = document.getElementById("changecolor20");

let changecolor27 = document.getElementById("changecolor27");





































let what_we_provide = document.getElementById("what_we_provide");
let our_story = document.getElementById("our_story");
let services_box_container = document.getElementById("services_box_container");
let services_box_container2 = document.getElementById("services_box_container2");
let why_choose_us = document.getElementById("why_choose_us")
let footer = document.querySelector("footer");


languageSelector.addEventListener("change", (event) => {

setLanguage(event.target.value)


})

const setLanguage = (language) => {

if(language == "ar"){

  logo_change.innerHTML = translation.ar.logo_change;
  nav_1.innerHTML = translation.ar.nav_1;
  nav_2.innerHTML = translation.ar.nav_2;
  nav_3.innerHTML = translation.ar.nav_3;
  nav_4.innerHTML = translation.ar.nav_4;
  nav_5.innerHTML = translation.ar.nav_5;
  nav_6.innerHTML = translation.ar.nav_6;
  darkmode_Btn.innerHTML = translation.ar.darkmode_Btn;
  changecolor7.innerHTML = translation.ar.changecolor7;
  changecolor8.innerHTML = translation.ar.changecolor8;
  who_us_Btn.innerHTML = translation.ar.who_us_Btn;
  reservenow_Btn.innerHTML = translation.ar.reservenow_Btn;
  search_text.innerHTML = translation.ar.search_text;
search_bar.ariaPlaceholder = translation.ar.search_bar;
changecolor9.innerHTML = translation.ar.changecolor9;
changecolor10.innerHTML = translation.ar.changecolor10;
changecolor11.innerHTML = translation.ar.changecolor11;
changecolor12.innerHTML = translation.ar.changecolor12;
changecolor13.innerHTML = translation.ar.changecolor13;
changecolor14.innerHTML = translation.ar.changecolor14;
who_us.innerHTML =  translation.ar.who_us;
who_us_p.innerHTML = translation.ar.who_us_p;
box1.innerHTML = translation.ar.box1;
box2.innerHTML = translation.ar.box2;
box3.innerHTML = translation.ar.box3;
box4.innerHTML = translation.ar.box4;
services.innerHTML = translation.ar.services;
services_p.innerHTML = translation.ar.services_p;
box1_services_title.innerHTML = translation.ar.box1_services_title;
box2_services_title.innerHTML = translation.ar.box2_services_title;
box3_services_title.innerHTML = translation.ar.box3_services_title;
box4_services_title.innerHTML = translation.ar.box4_services_title;

box1_services_title_p.innerHTML = translation.ar.box1_services_title_p;
box2_services_title_p.innerHTML = translation.ar.box2_services_title_p;
box3_services_title_p.innerHTML = translation.ar.box3_services_title_p;
box4_services_title_p.innerHTML = translation.ar.box4_services_title_p;
services_link.innerHTML = translation.ar.services_link;


Products.innerHTML = translation.ar.Products;

Product_title.innerHTML = translation.ar.Product_title;

scroll_left.innerHTML = translation.ar.scroll_left;
med1.innerHTML = translation.ar.med1;
med1_p.innerHTML = translation.ar.med1_p;
med1_p_info.innerHTML = translation.ar.med1_p_info;

med1_call.innerHTML = translation.ar.med1_call;
med2.innerHTML = translation.ar.med2;
med2_p.innerHTML = translation.ar.med2_p;
med2_p_info.innerHTML =translation.ar.med2_p_info;
med2_call.innerHTML = translation.ar.med2_call;

med3.innerHTML = translation.ar.med3;

med3_p.innerHTML = translation.ar.med3_p;

med3_p_info.innerHTML = translation.ar.med3_p_info;

med3_call.innerHTML = translation.ar.med3_call;

med4.innerHTML = translation.ar.med4;
med4_p.innerHTML = translation.ar.med4_p;
med4_p_info.innerHTML = translation.ar.med4_p_info;
med4_call.innerHTML =  translation.ar.med4_call;

med5.innerHTML = translation.ar.med5;

med5_p.innerHTML = translation.ar.med5_p;
med5_p_info.innerHTML = translation.ar.med5_p_info;
med5_call.innerHTML = translation.ar.med5_call;



med6.innerHTML = translation.ar.med6;

med6_p.innerHTML = translation.ar.med6_p;

med6_p_info.innerHTML = translation.ar.med6_p_info;

med6_call.innerHTML =  translation.ar.med1_call;

med7.innerHTML = translation.ar.med7;
med7_p.innerHTML = translation.ar.med7_p;
med7_p_info.innerHTML = translation.ar.med7_p_info;

med7_call.innerHTML = translation.ar.med7_call;

med8.innerHTML = translation.ar.med8;
med8_p.innerHTML  = translation.ar.med8_p;
med8_p_info.innerHTML = translation.ar.med8_p_info;

med8_call.innerHTML = translation.ar.med8_call;
//--------------------

Products_btn.innerHTML = translation.ar.Products_btn;


why_choose_title.innerHTML= translation.ar.why_choose_title;


why_box1.innerHTML = translation.ar.why_box1;
why_box1_p.innerHTML = translation.ar.why_box1_p;
why_box2.innerHTML = translation.ar.why_box2;
why_box2_p.innerHTML = translation.ar.why_box2_p;

why_box3.innerHTML = translation.ar.why_box3;
why_box3_p.innerHTML = translation.ar.why_box3_p;

contact_title.innerHTML = translation.ar.contact_title;

contact_p.innerHTML = translation.ar.contact_p;

call_us.innerHTML = translation.ar.call_us;

email_us.innerHTML = translation.ar.email_us;

our_location.innerHTML = translation.ar.our_location;

reserve_Btn.innerHTML = translation.ar.reserve_Btn;

location_map.innerHTML = translation.ar.location_map;

appointment_title.innerHTML = translation.ar.appointment_title;

send_btn.innerHTML = translation.ar.send_btn;

footer_title.innerHTML = translation.ar.footer_title;

footer_p.innerHTML = translation.ar.footer_p;

navigation_title.innerHTML = translation.ar.navigation_title;

changecolor15.innerHTML = translation.ar.changecolor15;
changecolor16.innerHTML = translation.ar.changecolor16;
changecolor17.innerHTML = translation.ar.changecolor17;
changecolor18.innerHTML = translation.ar.changecolor18;
changecolor19.innerHTML = translation.ar.changecolor19;
changecolor20.innerHTML = translation.ar.changecolor20;

changecolor27.innerHTML = translation.ar.changecolor27;



































why_choose_us.style.direction = "rtl"
  our_story.style.direction = "rtl";
what_we_provide.style.direction = "rtl";
hero.style.direction = "rtl";
footer.style.direction = "rtl";
  


} else if(language == "en"){

  logo_change.innerHTML = translation.en.logo_change;
  nav_1.innerHTML = translation.en.nav_1;
  nav_2.innerHTML = translation.en.nav_2;
  nav_3.innerHTML = translation.en.nav_3;
  nav_4.innerHTML = translation.en.nav_4;
  nav_5.innerHTML = translation.en.nav_5;
  nav_6.innerHTML = translation.en.nav_6;
  darkmode_Btn.innerHTML = translation.en.darkmode_Btn;
  changecolor7.innerHTML = translation.en.changecolor7;
  changecolor8.innerHTML = translation.en.changecolor8;
  who_us_Btn.innerHTML = translation.en.who_us_Btn;
  reservenow_Btn.innerHTML = translation.en.reservenow_Btn;
  search_text.innerHTML = translation.en.search_text;
search_bar.ariaPlaceholder = translation.en.search_bar;
changecolor9.innerHTML = translation.en.changecolor9;
changecolor10.innerHTML = translation.en.changecolor10;
changecolor11.innerHTML = translation.en.changecolor11;
changecolor12.innerHTML = translation.en.changecolor12;
changecolor13.innerHTML = translation.en.changecolor13;
changecolor14.innerHTML = translation.en.changecolor14;
who_us.innerHTML =  translation.en.who_us;
who_us_p.innerHTML = translation.en.who_us_p;
box1.innerHTML = translation.en.box1;
box2.innerHTML = translation.en.box2;
box3.innerHTML = translation.en.box3;
box4.innerHTML = translation.en.box4;
services.innerHTML = translation.en.services;
services_p.innerHTML = translation.en.services_p;
box1_services_title.innerHTML = translation.en.box1_services_title;
box1_services_title.innerHTML = translation.en.box1_services_title;
box2_services_title.innerHTML = translation.en.box2_services_title;
box3_services_title.innerHTML = translation.en.box3_services_title;
box4_services_title.innerHTML = translation.en.box4_services_title;

box1_services_title_p.innerHTML = translation.en.box1_services_title_p;
box2_services_title_p.innerHTML = translation.en.box2_services_title_p;
box3_services_title_p.innerHTML = translation.en.box3_services_title_p;
box4_services_title_p.innerHTML = translation.en.box4_services_title_p;
services_link.innerHTML = translation.en.services_link;
Products.innerHTML = translation.en.Products;
Product_title.innerHTML = translation.en.Product_title;
scroll_left.innerHTML = translation.en.scroll_left;
med1.innerHTML = translation.en.med1;
med1_p.innerHTML = translation.en.med1_p;
med1_p_info.innerHTML = translation.en.med1_p_info;

med1_call.innerHTML = translation.en.med1_call;

med2.innerHTML = translation.en.med2;
med2_p.innerHTML = translation.en.med2_p;
med2_p_info.innerHTML =translation.en.med2_p_info;

med2_call.innerHTML = translation.en.med2_call;

med3.innerHTML = translation.en.med3;

med3_p.innerHTML = translation.en.med3_p;

med3_p_info.innerHTML = translation.en.med3_p_info;

med3_call.innerHTML = translation.en.med3_call;

med4.innerHTML = translation.en.med4;
med4_p.innerHTML = translation.en.med4_p;

med4_p_info.innerHTML = translation.en.med4_p_info;
med4_call.innerHTML =  translation.en.med4_call;

med5.innerHTML = translation.en.med5;
med5_p.innerHTML = translation.en.med5_p;
med5_p_info.innerHTML = translation.en.med5_p_info;

med5_call.innerHTML = translation.en.med5_call;


med6.innerHTML = translation.en.med6;

med6_p.innerHTML = translation.en.med6_p;

med6_p_info.innerHTML = translation.en.med6_p_info;
med6_call.innerHTML =  translation.en.med1_call;


med7.innerHTML = translation.en.med7;

med7_p.innerHTML = translation.en.med7_p;

med7_p_info.innerHTML = translation.en.med7_p_info;
med7_call.innerHTML = translation.en.med7_call;


med8.innerHTML = translation.en.med8;

med8_p.innerHTML  = translation.en.med8_p;
med8_p_info.innerHTML = translation.en.med8_p_info;
med8_call.innerHTML = translation.en.med8_call;



//--------------------------
Products_btn.innerHTML = translation.en.Products_btn;
why_choose_title.innerHTML= translation.en.why_choose_title;

why_box1.innerHTML = translation.en.why_box1;

why_box1_p.innerHTML = translation.en.why_box1_p;

why_box2.innerHTML = translation.en.why_box2;

why_box2_p.innerHTML = translation.en.why_box2_p;
why_box3.innerHTML = translation.en.why_box3;
why_box3_p.innerHTML = translation.en.why_box3_p;

contact_title.innerHTML = translation.en.contact_title;
contact_p.innerHTML = translation.en.contact_p;
call_us.innerHTML = translation.en.call_us;

email_us.innerHTML = translation.en.email_us;

our_location.innerHTML = translation.en.our_location;

reserve_Btn.innerHTML = translation.en.reserve_Btn;
location_map.innerHTML = translation.en.location_map;

appointment_title.innerHTML = translation.en.appointment_title;

send_btn.innerHTML = translation.en.send_btn;
footer_title.innerHTML = translation.en.footer_title;
footer_p.innerHTML = translation.en.footer_p;
navigation_title.innerHTML = translation.en.navigation_title;
changecolor15.innerHTML = translation.en.changecolor15;

changecolor16.innerHTML = translation.en.changecolor16;
changecolor17.innerHTML = translation.en.changecolor17;
changecolor18.innerHTML = translation.en.changecolor18;
changecolor19.innerHTML = translation.en.changecolor19;
changecolor20.innerHTML = translation.en.changecolor20;

changecolor27.innerHTML = translation.en.changecolor27;

























our_story.style.direction = "ltr";
what_we_provide.style.direction = "ltr";
hero.style.direction = "ltr";
why_choose_us.style.direction = "ltr"
footer.style.direction = "ltr";







}

}



const translation2 = {

ar:{

nav_logo2 : "الكنز الطبية",
Page2_nav_1 : "الرئيسية",
Page2_nav_2 : "تعريف عنا",
Page2_nav_3 : "منتجاتنا",
Page2_nav_4 : "خدماتنا",
Page2_nav_5 : "قسم الاستعلامات",
Page2_nav_6 : "تواصل معنا",

darkmode_btn :"الوضع الليلي",

Main_title :"المزيد من المنتجات",

Main_title_p :"شركة متخصصة في استيراد وتوريد الأدوية والمستلزمات الطبية من الشركات والمصانع العالمية المعتمدة،",

Home_page_btn :"الرئيسية",
head_title :"المنتجات الحصرية",

head_p :"افضل الادوية لهذه السنة",

scroll_left2 :"انتقل الى اليسار",

medcine1 : "فيروترون",

medcine1_p :"زيادة ملحوظة في استجابة الهيموجلوبين. مكمل غذائي آمن ولطيف وفعال وجيد التحمل. التركيبة الوحيدة غير المسببة للإمساك لزيادة نسبة الهيموجلوبين.",

medcine1_p_info : "للبالغين الذين يعانون من نقص الحديد",

medcine1_call :"اتصل بنا",

medcine2 :"فيروترون فورتي",

medcine2_p:"تركيبة فائقة القوة من الحديد المخلّب بالأحماض الأمينية: زيادة ملحوظة في استجابة الهيموجلوبين، تدعم التكوين الطبيعي للهيموجلوبين، وتساهم في النمو الطبيعي للجنين وصحة الجهاز المناعي.",

medcine2_p_info :"للبالغين الذين يعانون من نقص الحديد",

medcine2_call :" اتصل بنا",

medcine3 :"فيروترون اطفال",

medcine3_p:"تركيبة مُقوّية للدم لا تُسبب الإمساك، تُساهم في القدرات الإدراكية الطبيعية، تُعزز نمو الجهاز المناعي، تُحسّن النمو الطبيعي وتزيد الشهية. يأتي المنتج في أكياس مُخصصة لقياسات دقيقة وجرعات سهلة. بنكهة الفراولة اللذيذة التي يُحبها الأطفال.",

medcine3_p_info :"للأطفال الذين يعانون من حالات نقص الحديد",

medcine3_call :"اتصل بنا",

medcine4 :"الكالسيترون",

medcine4_p :"العناصر الغذائية الحيوية في دعم صحة العظام لتقليل مخاطر الإصابة بهشاشة العظام في وقت لاحق من الحياة والوقاية من تقلصات العضلات ومكملات غذائية آمنة ولطيفة وجيدة التحمل وفعالة",

medcine4_p_info :"للبالغين الذين يعانون من نقص الكالسيوم",

medcine4_call :"اتصل بنا",

medcine5 :"كالسيترون للأطفال",

medcine5_p :"مجموعة واسعة من المعادن والفيتامينات المخلبية اللازمة لبناء عظام صحية. تزيد تقنية التخليب من التوافر الحيوي للمعادن بنسبة تصل إلى 95%، مع تقليل الآثار الجانبية المزعجة. يمنع التخليب التفاعل بين المعادن في موضع الامتصاص المعوي. يتيح شكل الكيس قياسات دقيقة وجرعات مريحة. ماصة لطيفة",

medcine5_p_info :"للأطفال الذين يعانون من حالات نقص الحديد",

medcine5_call :"اتصل بنا",

medcine6:"اوكتاترون",

medcine6_p :"أوكتاترون هو مزيج فريد من المعادن الأساسية المضادة للأكسدة في أعلى صورة متاحة بيولوجيًا وجاهزة للامتصاص. يحمي أوكتاترون أغشية الخلايا ويقلل من إنتاج الجذور الحرة. يحتوي أوكتاترون على فيتامينات مضادة للأكسدة واقية، مثل بيتا كاروتين وفيتامين ج وفيتامين هـ.",

medcine6_p_info :"للبالغين الذين يبحثون عن أعضاء حيوية حماية من أضرار الجذور الحرة",

medcine6_call :"اتصل بنا",

medcine7 :"فيتاترون",

medcine7_p :"تركيبة فريدة من نوعها متعددة الأحماض الأمينية متعددة المعادن مع الفيتامينات المتعددة ",

medcine7_p_info :"للبالغين الذين يسعون إلى تحقيق أداءٍ عالٍ",

medcine7_call :"اتصل بنا",

medcine8 :"كروميترون",

medcine8_p :"يعزز عمل الأنسولين. يحسن مستوى الدهون في الدم ومستوى السكر في الدم. يحسن تكوين الجسم (فقدان الوزن).",

medcine8_p_info :"للبالغين الذين يعانون من متلازمة التمثيل الغذائي ومتلازمة تكيس المبايض",

medcine8_call :"اتصل بنا",

book_appointment :"احجز موعد الان",

book_appointment_btn :"ارسال",

footer_title2 :"شركة الكنز الطبية",

footer_p_2 :"نحرص على الرد بسرعة وتوفير أفضل تجربة تواصل لعملائنا وشركائنا. ",

navigation_title_2 :"روابط",


footer_nav1 :"الرئيسية",
footer_nav2 :"تعريف عنا",
footer_nav3 :"منتجاتنا",
footer_nav4 :"خدماتنا",
footer_nav5 :"قسم الاستعلامات",
footer_nav6 :"تواصل معنا",

copyright:"جميع الحقوق محفوظة عند شركة الكنز الطبية 2025@",








},

en: {
nav_logo2 : "Alkanz Medical",


Page2_nav_1 : "Home",
Page2_nav_2 : "About us",
Page2_nav_3 : "products",
Page2_nav_4 : "services",
Page2_nav_5 : "information department",
Page2_nav_6 : "contact us",

darkmode_btn :"Dark Mode",

Main_title :"More Products",

Main_title_p :"A company specializing in importing and supplying medicines and medical supplies from accredited international companies and factories.",

Home_page_btn :"Home Page",
head_title :"Exclusive Products",

head_p :"The best medicines of this year",
scroll_left2 :"Move Left ",

medcine1 :"FERROTRON",

medcine1_p :"Significant increase in hemoglobin response Safe, gentle, well tolerated and effective supplementation The only non-constipating hematinic formula",

medcine1_p_info : "For Adults Who Suffer From Iron Deficiency Conditions",
medcine1_call :"call us",

medcine2 :" FERROTRON Forte",

medcine2_p :"The Extra Strength Form of AminoAcid Chelated Iron Significant increase in hemoglobin respons  Supports normal formation of hemoglobin Contributes to normal fetus development and immune system health ",

medcine2_p_info :"For Adults Who Suffer From Iron Deficiency Conditions",

medcine2_call :"call us",

medcine3 :"FERROTRON CHILDREN",

medcine3_p:"Non constipating hematinic formula Contributes to normal cognitive ability Enhances immune system development  Enhances normal growth development & increase appetite Sachet form allows accurate measurements and convenient dosing. Pleasant strawberry flavor that is highly accepted by children",

medcine3_p_info :"For Children Who Suffer From Iron Deficiency Conditions",

medcine3_call :"call us",

medcine4 :"CALCITRON",

medcine4_p :"Vital nutrients in supporting bone health To minimize risks of osteoporosis later in life Prevention of muscle cramps Safe, gentle, well tolerated and effective supplementation",

medcine4_p_info :"For Adults Who Suffer From Calcium Deficiency Conditions",

medcine4_call :"call us",

medcine5 :"CALCITRON CHILDREN",

medcine5_p:"Wide range of chelated minerals andvitamins needed to build healthy bone. Chelation technology increases minerals bioavailability up to (95%), while minimizing uncomfortable side effects. Chelation prevents mineral-mineral interaction at the site of intestinal absorption. Sachet form allows accurate measurements and convenient dosing. Pleasant straw",

medcine5_p_info :"For Children Who Suffer From Iron Deficiency Conditions",

medcine5_call :"call us",

medcine6 :"OCTATRON",

medcine6_p :"OCTATRON is a unique combination of essential antioxidant minerals in highest bioavailable form ready for absorption. Octatron protects cell membranes and reduces the generation of free radicals. Octatron contains the antioxidant protective vitamins beta-carotene, vitamin C and vitamin E ",

medcine6_p_info :"For Adults Who Are Looking For Vital Organs Protection Against Free Radical Damage",

medcine6_call : "call us",

medcine7 :"VITATRON",

medcine7_p :"Unique Multi-Amino Acid Chelated Multi-Mineral with Multi-Vitamin",

medcine7_p_info :"For Adults Aiming at Top Performance",

medcine7_call :"call us",

medcine8 : "CHROMITRON",

medcine8_p :"Potentiates the action of insulin. Improves lipid profile and blood glucose level. Improves body composition ( weight loss).",

medcine8_p_info :"For Adults Who suffer from Metabolic Syndrome & PCOS",

medcine8_call :"call us",

book_appointment :"Book an Appointment Now",

book_appointment_btn :"send",

footer_title2 :"Alkanz Medical company",

footer_p_2 :"We are committed to responding quickly and improving the experience of positive communication with our partners.",

navigation_title_2 :"Navigations",

footer_nav1 :"Home",
footer_nav2 :" About us",
footer_nav3 :"products",
footer_nav4 :"services",
footer_nav5 :"information department",
footer_nav6 :"contact us",


copyright:"All rights reserved to Al-Kanz Medical Company © 2025",




}

}


const languageSelector2 = document.getElementById("language-selector2");


let Page2_nav_1 = document.getElementById("Page2_nav_1");
let Page2_nav_2 = document.getElementById("Page2_nav_2");
let Page2_nav_3 = document.getElementById("Page2_nav_3");
let Page2_nav_4 = document.getElementById("Page2_nav_4");
let Page2_nav_5 = document.getElementById("Page2_nav_5");
let Page2_nav_6 = document.getElementById("Page2_nav_6");

let nav_logo2 =document.getElementById("nav_logo2");

let darkmode_btn = document.getElementById("darkmode_btn");

let header2 = document.getElementById("header2");

let Main_title = document.getElementById("changecolor7");

let Main_title_p = document.getElementById("changecolor8");

let Home_page_btn = document.getElementById("Home_page_btn")

let head_title = document.getElementById("head_title");

let head_p = document.getElementById("head_p");

let scroll_left2 = document.getElementById("scroll_left2");

let medcine1 = document.getElementById("medcine1");

let medcine1_p = document.getElementById("medcine1_p");

let medcine1_p_info = document.getElementById("medcine1_p_info");

let medcine1_call = document.getElementById("medcine1_call");

let medcine2 = document.getElementById("medcine2");

let medcine2_p = document.getElementById("medcine2_p");

let medcine2_p_info = document.getElementById("medcine2_p_info");

let medcine2_call = document.getElementById("medcine2_call");

let medcine3 = document.getElementById("medcine3");

let medcine3_p = document.getElementById("medcine3_p");

let medcine3_p_info = document.getElementById("medcine3_p_info")

let medcine3_call = document.getElementById("medcine3_call");

let medcine4 = document.getElementById("medcine4");

let medcine4_p = document.getElementById("medcine4_p");

let medcine4_p_info =document.getElementById("medcine4_p_info");

let medcine4_call = document.getElementById("medcine4_call");

let medcine5 = document.getElementById("medcine5")

let medcine5_p = document.getElementById("medcine5_p");

let medcine5_p_info = document.getElementById("medcine5_p_info");

let medcine5_call = document.getElementById("medcine5_call");

let medcine6 = document.getElementById("medcine6");

let medcine6_p = document.getElementById("medcine6_p");

let medcine6_p_info = document.getElementById("medcine6_p_info");

let medcine6_call = document.getElementById("medcine6_call");

let medcine7  =document.getElementById("medcine7");

let medcine7_p = document.getElementById("medcine7_p");

let medcine7_p_info = document.getElementById("medcine7_p_info");

let medcine7_call = document.getElementById("medcine7_call");

let medcine8 = document.getElementById("medcine8");

let medcine8_p = document.getElementById("medcine8_p");

let medcine8_p_info = document.getElementById("medcine8_p_info");

let medcine8_call = document.getElementById("medcine8_call");

let book_appointment = document.getElementById("book_appointment");

let book_appointment_btn = document.getElementById("book_appointment_btn");

let footer_title2 = document.getElementById("footer_title2");

let footer_p_2 = document.getElementById("footer_p_2");

let navigation_title_2 = document.getElementById("navigation_title_2");

let footer_nav1 = document.getElementById("footer_nav1");
let footer_nav2 = document.getElementById("footer_nav2");
let footer_nav3 = document.getElementById("footer_nav3");
let footer_nav4 = document.getElementById("footer_nav4");
let footer_nav5 = document.getElementById("footer_nav5");
let footer_nav6 = document.getElementById("footer_nav6");


let copyright = document.getElementById("copyright"); 

let footer_container = document.querySelector("footer");






languageSelector2.addEventListener("change", (event) => {

setLanguage2(event.target.value)


})

const setLanguage2 = (language) => {

if(language == "ar"){

Page2_nav_1.innerHTML = translation2.ar.Page2_nav_1;
Page2_nav_2.innerHTML = translation2.ar.Page2_nav_2;
Page2_nav_3.innerHTML = translation2.ar.Page2_nav_3;
Page2_nav_4.innerHTML = translation2.ar.Page2_nav_4;
Page2_nav_5.innerHTML = translation2.ar.Page2_nav_5;
Page2_nav_6.innerHTML = translation2.ar.Page2_nav_6;
nav_logo2.innerHTML = translation2.ar.nav_logo2;

darkmode_btn.innerHTML = translation2.ar.darkmode_btn;

Main_title.innerHTML = translation2.ar.Main_title;

Main_title_p.innerHTML = translation2.ar.Main_title_p;

Home_page_btn.innerHTML = translation2.ar.Home_page_btn;

head_title.innerHTML = translation2.ar.head_title;

scroll_left2.innerHTML = translation2.ar.scroll_left2;

medcine1.innerHTML = translation2.ar.medcine1;
medcine1_p.innerHTML = translation2.ar.medcine1_p;


hero.style.direction = "rtl";

header2.style.direction = "rtl";

head_p.innerHTML = translation2.ar.head_p;

medcine1_p_info.innerHTML = translation2.ar.medcine1_p_info;

medcine1_call.innerHTML = translation2.ar.medcine1_call;

medcine2.innerHTML = translation2.ar.medcine2;

medcine2_p.innerHTML = translation2.ar.medcine2_p;

medcine2_p_info.innerHTML = translation2.ar.medcine2_p_info;

medcine2_call.innerHTML = translation2.ar.medcine2_call;

medcine3.innerHTML = translation2.ar.medcine3;

medcine3_p.innerHTML = translation2.ar.medcine3_p;

medcine3_p_info.innerHTML = translation2.ar.medcine3_p_info;

medcine3_call.innerHTML = translation2.ar.medcine3_call;

medcine4.innerHTML = translation2.ar.medcine4;

medcine4_p.innerHTML = translation2.ar.medcine4_p;

medcine4_p_info.innerHTML = translation2.ar.medcine4_p_info;

medcine4_call.innerHTML = translation2.ar.medcine4_call;

medcine5.innerHTML = translation2.ar.medcine5;

medcine5_p.innerHTML = translation2.ar.medcine5_p;

medcine5_p_info.innerHTML = translation2.ar.medcine5_p_info;

medcine5_call.innerHTML = translation2.ar.medcine5_call;

medcine6.innerHTML = translation2.ar.medcine6;

medcine6_p.innerHTML = translation2.ar.medcine6_p;

medcine6_p_info.innerHTML = translation2.ar.medcine6_p_info;

medcine6_call.innerHTML = translation2.ar.medcine6_call;

medcine7.innerHTML = translation2.ar.medcine7;

medcine7_p.innerHTML = translation2.ar.medcine7_p;

medcine7_p_info.innerHTML = translation2.ar.medcine7_p_info;

medcine7_call.innerHTML = translation2.ar.medcine7_call;

medcine8.innerHTML = translation2.ar.medcine8;

medcine8_p.innerHTML = translation2.ar.medcine8_p;

medcine8_p_info.innerHTML = translation2.ar.medcine8_p_info;

medcine8_call.innerHTML = translation2.ar.medcine8_call;

book_appointment.innerHTML =  translation2.ar.book_appointment;

book_appointment_btn.innerHTML = translation2.ar.book_appointment_btn;

footer_title2.innerHTML = translation2.ar.footer_title2;

footer_p_2.innerHTML = translation2.ar.footer_p_2;

navigation_title_2.innerHTML = translation2.ar.navigation_title_2;

footer_nav1.innerHTML = translation2.ar.footer_nav1;
footer_nav2.innerHTML = translation2.ar.footer_nav2;
footer_nav3.innerHTML = translation2.ar.footer_nav3;
footer_nav4.innerHTML = translation2.ar.footer_nav4;
footer_nav5.innerHTML = translation2.ar.footer_nav5;
footer_nav6.innerHTML = translation2.ar.footer_nav6;

copyright.innerHTML = translation2.ar.copyright;

footer_container.style.direction = "rtl";








} else if(language == "en"){

 Page2_nav_1.innerHTML = translation2.en.Page2_nav_1;
Page2_nav_2.innerHTML = translation2.en.Page2_nav_2;
Page2_nav_3.innerHTML = translation2.en.Page2_nav_3;
Page2_nav_4.innerHTML = translation2.en.Page2_nav_4;
Page2_nav_5.innerHTML = translation2.en.Page2_nav_5;
Page2_nav_6.innerHTML = translation2.en.Page2_nav_6;
nav_logo2.innerHTML = translation2.en.nav_logo2;

darkmode_btn.innerHTML = translation2.en.darkmode_btn;

header2.style.direction = "ltr";

Main_title.innerHTML = translation2.en.Main_title;
Main_title_p.innerHTML = translation2.en.Main_title_p;

Home_page_btn.innerHTML = translation2.en.Home_page_btn;
head_title.innerHTML = translation2.en.head_title;

head_p.innerHTML = translation2.en.head_p;

scroll_left2.innerHTML = translation2.en.scroll_left2;
medcine1.innerHTML = translation2.en.medcine1;

medcine1_p.innerHTML = translation2.en.medcine1_p;


medcine1_p_info.innerHTML = translation2.en.medcine1_p_info;
medcine1_call.innerHTML = translation2.en.medcine1_call;

medcine2.innerHTML = translation2.en.medcine2;

medcine2_p.innerHTML = translation2.en.medcine2_p;

medcine2_p_info.innerHTML = translation2.en.medcine2_p_info;

medcine2_call.innerHTML = translation2.en.medcine2_call;

medcine3.innerHTML = translation2.en.medcine3;

medcine3_p.innerHTML = translation2.en.medcine3_p;

medcine3_p_info.innerHTML = translation2.en.medcine3_p_info;

medcine3_call.innerHTML = translation2.en.medcine3_call;

medcine4.innerHTML = translation2.en.medcine4;

medcine4_p.innerHTML = translation2.en.medcine4_p;

medcine4_p_info.innerHTML = translation2.en.medcine4_p_info;

medcine4_call.innerHTML = translation2.en.medcine4_call;

medcine5.innerHTML = translation2.en.medcine5;

medcine5_p.innerHTML = translation2.en.medcine5_p;

medcine5_p_info.innerHTML = translation2.en.medcine5_p_info;

medcine5_call.innerHTML = translation2.en.medcine5_call;

medcine6.innerHTML = translation2.en.medcine6;

medcine6_p.innerHTML = translation2.en.medcine6_p;

medcine6_p_info.innerHTML = translation2.en.medcine6_p_info;

medcine6_call.innerHTML = translation2.en.medcine6_call;

medcine7.innerHTML = translation2.en.medcine7;

medcine7_p.innerHTML = translation2.en.medcine7_p;

medcine7_p_info.innerHTML = translation2.en.medcine7_p_info;

medcine7_call.innerHTML = translation2.en.medcine7_call;

medcine8.innerHTML = translation2.en.medcine8;

medcine8_p.innerHTML = translation2.en.medcine8_p;

medcine8_p_info.innerHTML = translation2.en.medcine8_p_info;

medcine8_call.innerHTML = translation2.en.medcine8_call;

book_appointment.innerHTML =  translation2.en.book_appointment;

book_appointment_btn.innerHTML = translation2.en.book_appointment_btn;

footer_title2.innerHTML = translation2.en.footer_title2;

footer_p_2.innerHTML = translation2.en.footer_p_2;

navigation_title_2.innerHTML = translation2.en.navigation_title_2;


footer_nav1.innerHTML = translation2.en.footer_nav1;
footer_nav2.innerHTML = translation2.en.footer_nav2;
footer_nav3.innerHTML = translation2.en.footer_nav3;
footer_nav4.innerHTML = translation2.en.footer_nav4;
footer_nav5.innerHTML = translation2.en.footer_nav5;
footer_nav6.innerHTML = translation2.en.footer_nav6;


copyright.innerHTML = translation2.en.copyright;


hero.style.direction = "ltr";
footer_container.style.direction = "ltr";


}

}




























