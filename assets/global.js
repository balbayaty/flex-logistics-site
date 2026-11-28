(function () {
'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const root = document.documentElement;
const english = new Map();
$$('[data-i18n]').forEach(el => english.set(el.dataset.i18n, el.textContent));
const ar = {
  "artOrigin": "المنشأ",
  "artDestination": "الوجهة",
  "artDocuments": "المستندات",
  "artFreight": "الشحن",
  "artCustoms": "الجمارك",
  "artDistribution": "التوزيع",
  "processLabel1": "01 / الفهم",
  "processLabel2": "02 / التحقق",
  "processLabel3": "03 / التنسيق",
  "processLabel4": "04 / الإكمال",
  "roadArtLabel": "فليكس / النقل البري",
  "connectArtLabel": "فليكس / لوجستيات متكاملة",
  "warehouseLabel": "فليكس / الصناعة والكيميائيات",
  "skip": "تجاوز إلى المحتوى",
  "preview": "معاينة التصميم / إصدار الدقة",
  "reviewLink": "التقييم والمقارنة",
  "navNetwork": "مسارات التجارة",
  "navSolutions": "الخدمات",
  "navWarehouse": "التخزين",
  "navApproach": "مخطط الشحنة",
  "planMove": "اطلب عرض سعر",
  "contact": "تواصل مع فليكس",
  "heroEyebrow": "فليكس / خدمات لوجستية متكاملة",
  "heroLine1": "لوجستيات سعودية.",
  "heroLine2": "تجارة عالمية.",
  "heroLine3": "عالمية.",
  "heroBody": "خدمات الشحن الدولي والتخزين وتنسيق النقل البري للواردات والصادرات السعودية والتوزيع الإقليمي.",
  "planShipment": "اطلب عرض سعر",
  "exploreWorld": "استكشف مسارات التجارة",
  "heroFoot": "بضائع صناعية. لوجستيات كيميائية. مسؤوليات واضحة.",
  "heroGlobeLabel": "منشأ واحد. وروابط حول العالم.",
  "globeOrigin": "المملكة العربية السعودية / العالم",
  "globeOrigin2": "خطة تنطلق من متطلبات بضائعك.",
  "heroTag1": "استيراد / تصدير",
  "heroTag2": "ترابط منذ البداية.",
  "lineWarehouse": "تخزين صناعي",
  "lineFreight": "شحن دولي",
  "lineRoad": "نقل بري",
  "lineCustoms": "تنسيق الإجراءات الجمركية",
  "solutionsEye": "01 / الخدمات اللوجستية",
  "solutionsTitle1": "من استلام البضاعة.",
  "solutionsTitle2": "إلى التسليم النهائي.",
  "solutionsBody": "التخزين والنقل البري والشحن الدولي، وفق طبيعة البضاعة ومتطلبات التشغيل والتزامات التسليم.",
  "store": "التخزين",
  "move": "النقل البري",
  "connect": "الشحن الدولي",
  "archiveRacking": "فليكس WH36 / الأرشيف",
  "storeEye": "التخزين والخدمات اللوجستية التعاقدية",
  "storeTitle": "التخزين وإدارة المخزون وتجهيز الطلبات.",
  "storeBody": "الاستلام والتخزين والمناولة والإرسال، وفق طبيعة منتجاتك وطلباتك ومتطلبات التشغيل.",
  "storeLi1": "متطلبات تخزين البضائع الصناعية والمواد الكيميائية",
  "storeLi2": "استلام البضائع وتسكينها وعمليات المخزون",
  "storeLi3": "تجهيز الطلبات ووضع الملصقات والإرسال",
  "exploreService": "استكشف هذا الحل",
  "moveArt": "النقل البري / من المنشأ إلى الوجهة",
  "moveEye": "نقل البضائع براً داخل المملكة وعبر الحدود",
  "moveTitle": "تنسيق وسيلة النقل والاستلام والتسليم.",
  "moveBody": "خطّط لمتطلبات الحمولات الكاملة والجزئية والنقل المخصص، مع اختيار الناقل وترتيبات التحميل وجدولة التسليم.",
  "moveLi1": "حمولة شاحنة كاملة (FTL) وحمولة جزئية (LTL)",
  "moveLi2": "التوزيع داخل المملكة والنقل الإقليمي عبر الحدود",
  "moveLi3": "مواعيد الاستلام والتحميل والتسليم",
  "illustration": "تصور توضيحي",
  "connectArt": "الشحن / المستندات / التسليم",
  "connectEye": "خدمات الشحن الدولي",
  "connectTitle": "تنسيق الشحن والمستندات والتسليم.",
  "connectBody": "نسّق متطلبات الشحن الدولي ومستندات البضاعة والتسليم إلى الوجهة. يُحدَّد المسار ووسيلة النقل وفق متطلبات الشحنة.",
  "connectLi1": "ترتيبات شحن الواردات والصادرات",
  "connectLi2": "مستندات الشحن وتنسيق الإجراءات الجمركية",
  "connectLi3": "تخطيط الاستلام من المنشأ والتسليم في الوجهة",
  "extra1": "خدمات القيمة المضافة",
  "extra1s": "إعادة التعبئة · وضع الملصقات · تجميع المجموعات",
  "extra2": "حلول التشغيل اللوجستي",
  "extra2s": "متطلبات المنشأة ونطاق التشغيل",
  "extra3": "تنسيق الإجراءات الجمركية",
  "extra3s": "المستندات والتنسيق مع المخلّص وتخطيط فسح البضاعة",
  "warehouseEye": "02 / تخزين البضائع الصناعية والمواد الكيميائية",
  "warehouseTitle1": "تخزين صناعي.",
  "warehouseTitle2": "وضوابط تناسب البضاعة.",
  "photoTab": "داخل فليكس / WH36",
  "archiveNote": "فليكس WH36 / الأرشيف",
  "warehouseBody": "تُراجع البضاعة قبل الاستلام: التصنيف والتعبئة وظروف التخزين والتوافق. ثم تُحدَّد متطلبات المناولة والمخزون والإرسال.",
  "w1": "مراجعة البضاعة",
  "w1s": "صحيفة بيانات السلامة والتصنيف والتعبئة والتوافق.",
  "w2": "قبول التخزين",
  "w2s": "نطاق ترخيص المنشأة والكميات والفصل وضوابط المناولة.",
  "w3": "تشغيل المستودع",
  "w3s": "الاستلام والمخزون وتجهيز الطلبات والإرسال.",
  "discussStorage": "ناقش احتياجات التخزين",
  "warehouseNote": "يتطلب قبول البضائع الخطرة موافقة مسبقة وفق تصنيفها وكمياتها وتعبئتها وتوافقها ونطاق ترخيص المنشأة.",
  "approachEye": "03 / إجراءات التشغيل",
  "approachTitle1": "وضوح عند",
  "approachTitle2": "كل نقطة تسليم.",
  "approachBody": "حدّد متطلبات البضاعة ونطاق الخدمة والمسؤوليات، ثم نسّق التنفيذ وسجلات التسليم.",
  "p1": "مراجعة البضاعة",
  "p1s": "نوع البضاعة وكميتها وتعبئتها ومتطلبات مناولتها.",
  "p2": "تأكيد نطاق الخدمة",
  "p2s": "المسار ووسيلة النقل والمستندات والمسؤوليات.",
  "p3": "تنسيق التنفيذ",
  "p3s": "التنسيق بين الناقل والمستودع والمخلّص المعيّن وفريق الاستلام.",
  "p4": "مراجعة سجلات التسليم",
  "p4s": "مراجعة إثباتات التسليم ومعالجة المسائل التشغيلية المتبقية.",
  "intelEye": "04 / تشغيل يستند إلى معلومات أوضح",
  "intelTitle1": "تحليل المستندات.",
  "intelTitle2": "في سياق التشغيل.",
  "intelBody": "استكشف كيف يمكن لـ Hazalyze وBlueDXP الربط بين مراجعة المستندات والقرارات البشرية وإجراءات التشغيل. حدد الاستخدام وفق احتياجات فريقك ومعلوماتك.",
  "intelCTA": "ناقش الإجراءات الرقمية",
  "intelNote": "إجراءات توضيحية. هذا الموقع غير متصل بأنظمة تشغيل حية.",
  "intelTop": "أدلة · فهم · إجراء",
  "concept": "تصور توضيحي",
  "intelNode1": "المستندات",
  "intelNode2": "السلامة والبضائع",
  "intelNode3": "مراجعة بشرية",
  "intelNode4": "إجراء مدروس",
  "intelBottom": "تفكير مترابط. ضبط عملي.",
  "industriesIntro": "وفق المتطلبات التشغيلية لقطاعك.",
  "industry1": "الكيميائيات والبتروكيماويات",
  "industry2": "الصناعة والتصنيع",
  "industry3": "السلع الاستهلاكية، بما فيها سريعة التداول",
  "precisionIndex": "فليكس / دقة في الحركة",
  "industry4": "المشاريع والشحنات المتخصصة",
  "contactEye": "حدد متطلباتك اللوجستية",
  "contactTitle1": "بضائعك.",
  "contactTitle2": "بداية حوارنا القادم.",
  "contactBody": "شارك نوع البضاعة والمنشأ والوجهة ومتطلبات التشغيل. جهّز استفساراً واضحاً لفريق فليكس.",
  "briefUs": "جهّز استفسارك",
  "footerBody": "خبرة سعودية. تنسيق دولي. تركيز صناعي.",
  "explore": "استكشف",
  "contactLabel": "تواصل",
  "officialSite": "موقع فليكس الحالي",
  "pauseMotion": "إيقاف الحركة",
  "resumeMotion": "استئناف الحركة",
  "reducedMotion": "الحركة مخفّضة",
  "footerNote": "معاينة تصميم. الروابط التجارية توضيحية؛ تؤكد المسارات وتوافر الخدمات وقبول البضائع لكل شحنة. تُجهّز الاستفسارات محلياً لنسخها أو فتحها في البريد.",
  "imageCredits": "مصادر الصور والخريطة",
  "imageCreditsBody": "صور المستودعات: أرشيف فليكس WH36، وتعرض ظروفاً تاريخية. صور النقل البري والميناء: تصورات مولدة بالذكاء الاصطناعي وليست صوراً لأصول مملوكة لفليكس. الجغرافيا: Natural Earth ضمن الملك العام. الروابط التجارية والحركة التشغيلية توضيحية.",
  "enquiryEye": "فليكس / استفسار تجاري",
  "enquiryTitle": "حدد متطلباتك.",
  "enquiryIntro": "جهّز متطلباتك، ثم انسخها أو افتح رسالة بريد إلى فليكس. هذه المعاينة لا ترسل الاستفسار تلقائياً.",
  "transportTab": "الشحن",
  "storageTab": "التخزين",
  "origin": "المنشأ / الموقع المطلوب *",
  "destination": "الوجهة *",
  "cargo": "المادة / البضاعة *",
  "volume": "الحجم / المدة",
  "notes": "اعتبارات تشغيلية",
  "formNote": "يؤكد فريق فليكس نطاق الخدمة وقبول البضاعة والشروط التجارية.",
  "prepareBrief": "جهّز الاستفسار",
  "copy": "انسخ الاستفسار",
  "email": "افتح البريد",
  "serviceEye": "فليكس / حلول مترابطة",
  "serviceNote": "يخضع نطاق الخدمة وقبول المواد للمراجعة والاتفاق المكتوب.",
  "discussSolution": "ناقش هذا الحل",
  "selectedMarket": "السوق المختار",
  "connectionType": "وسيلة النقل",
  "planningFocus": "متطلبات الشحنة",
  "enquire": "اطلب عرض سعر للشحنة",
  "chooseMarket": "اختر السوق",
  "note": "مسارات توضيحية. يُؤكَّد المسار النهائي وتوفر الخدمة وقبول البضاعة لكل شحنة.",
  "exportCopy": "خطّط لشحنة تصدير من المملكة إلى {market}، بما يشمل الاستلام من المنشأ وترتيبات الشحن ومتطلبات التسليم في الوجهة.",
  "importCopy": "خطّط لشحنة استيراد من {market} إلى المملكة، بما يشمل مستندات الشحن وتنسيق الإجراءات الجمركية والتسليم النهائي.",
  "roadFocus": "مستندات الحدود وملاءمة المركبة ومتطلبات التسليم",
  "seaFocus": "اختيار الميناء وقبول البضاعة ومستندات الشحن",
  "airFocus": "قبول البضاعة والمناولة بالمطار ومستندات الشحن",
  "lineContract": "خدمات لوجستية تعاقدية",
  "projectTab": "حلول أخرى",
  "newBrief": "ابدأ استفساراً جديداً",
  "heroExport": "التصدير",
  "heroImport": "الاستيراد",
  "visualRoad": "النقل البري",
  "visualPort": "الشحن الدولي",
  "roadOverlay": "من المنشأ إلى الوجهة.",
  "portOverlay": "عبر الحدود. وعبر وسائل النقل.",
  "logisticsManagement": "إدارة الخدمات اللوجستية / 4PL",
  "logisticsManagementSub": "تنسيق مزودي الخدمات والمسؤوليات التشغيلية",
  "galleryOpen": "اعرض صور المستودع",
  "galleryTitle": "داخل فليكس WH36",
  "galleryNote": "صور أرشيفية تعرض ظروف الموقع التاريخية.",
  "galleryPrev": "الصورة السابقة",
  "galleryNext": "الصورة التالية",
  "intelLabel": "من المستند إلى القرار",
  "intelDemo": "إجراءات توضيحية",
  "intelStage1": "استخراج",
  "intelStage2": "مراجعة",
  "intelStage3": "تطبيق",
  "intelDetail1": "تنظيم معلومات البضاعة والشحنة ذات الصلة.",
  "intelDetail2": "مراجعة الأدلة والافتراضات والاستثناءات.",
  "intelDetail3": "ربط المعلومات المراجعة بالقرارات التشغيلية.",
  "intelDocument": "المستند الأصلي",
  "intelField1": "معلومات المنتج",
  "intelField2": "متطلبات المناولة",
  "intelField3": "ملاحظات المراجعة",
  "incoterm": "قاعدة Incoterms® 2020 والمكان المسمّى، إن اتُّفق عليهما",
  "timeline": "تواريخ الاستلام والتسليم المطلوبة",
  "dangerousGoods": "تصنيف البضاعة / رقم UN، إن انطبق",
  "shipmentDetails": "تفاصيل إضافية للشحنة"
};
const state = {lang:'en',type:'transport',service:'warehousing',brief:'',paused:false};
const enquiryFields=["Origin","Destination","Cargo","Volume","Notes","Timeline","Incoterm","Classification"];
const emptyDraft=()=>Object.fromEntries(enquiryFields.map(key=>[key,'']));
const drafts={transport:emptyDraft(),storage:emptyDraft(),project:emptyDraft()};
const serviceData = {
  "warehousing": {
    "type": "storage",
    "en": [
      "Warehousing & contract logistics",
      "Receiving, storage, inventory operations, order preparation and dispatch under an agreed operating plan.",
      [
        "Product and packaging review, including SDS where applicable",
        "Storage conditions, quantities and compatibility",
        "Goods receiving, put-away and inventory operations",
        "Order preparation, labelling and dispatch"
      ]
    ],
    "ar": [
      "التخزين والخدمات اللوجستية التعاقدية",
      "الاستلام والتخزين وعمليات المخزون وتجهيز الطلبات والإرسال وفق خطة تشغيل متفق عليها.",
      [
        "مراجعة البضاعة والتعبئة وصحيفة بيانات السلامة عند انطباقها",
        "ظروف التخزين والكميات والتوافق",
        "استلام البضائع وتسكينها وعمليات المخزون",
        "تجهيز الطلبات ووضع الملصقات والإرسال"
      ]
    ]
  },
  "transport": {
    "type": "transport",
    "en": [
      "Domestic & cross-border road freight",
      "Coordinate the carrier, equipment, collection and delivery requirements for your shipment.",
      [
        "Full truckload (FTL), less-than-truckload (LTL) and dedicated requirements",
        "Saudi domestic distribution and regional cross-border transport",
        "Vehicle suitability, loading arrangements and documentation",
        "Collection and delivery appointments; delivery records"
      ]
    ],
    "ar": [
      "نقل البضائع براً داخل المملكة وعبر الحدود",
      "تنسيق الناقل ووسيلة النقل ومتطلبات استلام الشحنة وتسليمها.",
      [
        "حمولة كاملة (FTL) وجزئية (LTL) ومتطلبات النقل المخصص",
        "التوزيع داخل المملكة والنقل الإقليمي عبر الحدود",
        "ملاءمة المركبة وترتيبات التحميل والمستندات",
        "مواعيد الاستلام والتسليم وسجلات التسليم"
      ]
    ]
  },
  "customs": {
    "type": "transport",
    "en": [
      "Customs coordination",
      "Coordinate shipment documents and release planning with the appointed licensed customs broker.",
      [
        "Importer or exporter requirements and document readiness",
        "Commercial invoice, packing list and transport documents as applicable",
        "Coordination with the appointed licensed customs broker",
        "Release planning and onward transport responsibilities"
      ]
    ],
    "ar": [
      "تنسيق الإجراءات الجمركية",
      "تنسيق مستندات الشحنة وتخطيط الفسح مع المخلّص الجمركي المرخص المعيّن.",
      [
        "متطلبات المستورد أو المصدّر وجاهزية المستندات",
        "الفاتورة التجارية وقائمة التعبئة ومستندات النقل حسب الحالة",
        "التنسيق مع المخلّص الجمركي المرخص المعيّن",
        "تخطيط الفسح ومسؤوليات النقل اللاحق"
      ]
    ]
  },
  "orchestration": {
    "type": "transport",
    "en": [
      "International freight forwarding",
      "Coordinate international shipping arrangements, cargo documents and destination delivery requirements.",
      [
        "Import and export freight requirements",
        "Transport-mode and routing evaluation for the cargo",
        "Shipping documents and customs coordination",
        "Origin collection and destination delivery planning"
      ]
    ],
    "ar": [
      "خدمات الشحن الدولي",
      "تنسيق ترتيبات الشحن الدولي ومستندات البضاعة ومتطلبات التسليم في الوجهة.",
      [
        "متطلبات شحن الواردات والصادرات",
        "تقييم وسيلة النقل والمسار وفق طبيعة البضاعة",
        "مستندات الشحن وتنسيق الإجراءات الجمركية",
        "تخطيط الاستلام من المنشأ والتسليم في الوجهة"
      ]
    ]
  },
  "valueAdded": {
    "type": "storage",
    "en": [
      "Value-added services",
      "Prepare products and orders for the next stage of your supply chain.",
      [
        "Repacking, labelling and kitting",
        "Pallet and order preparation",
        "Inbound and outbound staging",
        "Commodity-specific work subject to cargo acceptance"
      ]
    ],
    "ar": [
      "خدمات القيمة المضافة",
      "تجهيز المنتجات والطلبات للمرحلة التالية في سلسلة الإمداد.",
      [
        "إعادة التعبئة ووضع الملصقات وتجميع المجموعات",
        "تجهيز المنصات والطلبات",
        "التجهيز للاستلام والإرسال",
        "أعمال تناسب المواد وتخضع لقبول البضاعة"
      ]
    ]
  },
  "industrial": {
    "type": "storage",
    "en": [
      "Logistics operating solutions",
      "Define the facility, handling and inventory requirements of your operation.",
      [
        "Warehouse and operating requirements",
        "Facility suitability and storage-condition review",
        "Handling, inventory and dispatch workflows",
        "Scope, responsibilities and service levels agreed before execution"
      ]
    ],
    "ar": [
      "حلول التشغيل اللوجستي",
      "تحديد متطلبات المنشأة والمناولة والمخزون لعملياتك.",
      [
        "متطلبات المستودع والتشغيل",
        "مراجعة ملاءمة المنشأة وظروف التخزين",
        "إجراءات المناولة والمخزون والإرسال",
        "الاتفاق على النطاق والمسؤوليات ومستويات الخدمة قبل التنفيذ"
      ]
    ]
  },
  "management": {
    "type": "project",
    "en": [
      "Logistics management / 4PL",
      "Define an agreed management scope across logistics providers and operating responsibilities.",
      [
        "Provider coordination and responsibility allocation",
        "Operating milestones and reporting requirements",
        "Exception management and escalation responsibilities",
        "Performance measures and governance agreed for the engagement"
      ]
    ],
    "ar": [
      "إدارة الخدمات اللوجستية / 4PL",
      "تحديد نطاق إدارة متفق عليه عبر مزودي الخدمات والمسؤوليات التشغيلية.",
      [
        "تنسيق مزودي الخدمات وتوزيع المسؤوليات",
        "المراحل التشغيلية ومتطلبات التقارير",
        "إدارة الاستثناءات ومسؤوليات التصعيد",
        "مقاييس الأداء والحوكمة المتفق عليها للتكليف"
      ]
    ]
  },
  "intelligence": {
    "type": "project",
    "en": [
      "Hazalyze × BlueDXP — digital workflows",
      "Discuss document intelligence, workflow coordination and operational reporting requirements.",
      [
        "Product and shipment document review",
        "Human review, evidence and exception handling",
        "Operating workflows and responsibility mapping",
        "Integration and reporting requirements scoped to the use case"
      ]
    ],
    "ar": [
      "Hazalyze × BlueDXP — إجراءات رقمية",
      "ناقش متطلبات تحليل المستندات وتنسيق إجراءات العمل والتقارير التشغيلية.",
      [
        "مراجعة مستندات البضاعة والشحنة",
        "المراجعة البشرية والأدلة ومعالجة الاستثناءات",
        "إجراءات التشغيل وتحديد المسؤوليات",
        "متطلبات الربط والتقارير وفق الاستخدام"
      ]
    ]
  }
};
function tr(key){return state.lang==='ar'?(ar[key]||english.get(key)||key):(english.get(key)||key);}
function invalidateBrief(message){state.brief='';$('#copyBrief').disabled=true;$('#emailBrief').disabled=true;$('#briefPreview').hidden=true;$('#briefPreview').textContent='';$('#enquiryStatus').textContent=message||'';}
function setLanguage(lang){state.lang=lang==='ar'?'ar':'en';root.lang=state.lang;root.dir=state.lang==='ar'?'rtl':'ltr';$$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;el.textContent=tr(key);});$('#langToggle').textContent=state.lang==='ar'?'English':'العربية';$('#langToggle').setAttribute('aria-label',state.lang==='ar'?'Switch to English':'Switch to Arabic');$('#menuToggle').setAttribute('aria-label',state.lang==='ar'?($('#mobileNav').hidden?'فتح القائمة':'إغلاق القائمة'):($('#mobileNav').hidden?'Open menu':'Close menu'));$$('[data-close-dialog]').forEach(el=>el.setAttribute('aria-label',state.lang==='ar'?'إغلاق':'Close'));const ph=state.lang==='ar'?['الدمام، السعودية','المدينة، الدولة','وصف البضاعة','مثلاً: 20 منصة / 3 أشهر','التوقيت والمناولة والمستندات أو متطلبات السلامة']:['Dammam, Saudi Arabia','City, country','Cargo description','e.g. 20 pallets / 3 months','Timing, handling, documents or SDS requirements'];['#enquiryOrigin','#enquiryDestination','#enquiryCargo','#enquiryVolume','#enquiryNotes'].forEach((id,i)=>$(id).placeholder=ph[i]);$$('[data-alt-ar]').forEach(el=>{if(!el.dataset.altEn)el.dataset.altEn=el.alt;el.alt=state.lang==='ar'?el.dataset.altAr:el.dataset.altEn;});$$('[data-aria-ar]').forEach(el=>{if(!el.dataset.ariaEn)el.dataset.ariaEn=el.getAttribute('aria-label');el.setAttribute('aria-label',state.lang==='ar'?el.dataset.ariaAr:el.dataset.ariaEn);});document.title=state.lang==='ar'?'فليكس — لوجستيات سعودية. تجارة عالمية.':'FLEX — Saudi logistics. Global trade.';if($('#serviceDialog').open)renderService();if(state.brief)invalidateBrief(state.lang==='ar'?'تغيرت اللغة. أعد تجهيز الملخص قبل مشاركته.':'Language changed. Prepare the brief again before sharing.');renderTypeLabels();updateMotionLabel();window.dispatchEvent(new CustomEvent('flex:language',{detail:{lang:state.lang}}));try{localStorage.setItem('flex-language',state.lang);}catch{}}
function fieldLabels(){
 const a=state.lang==='ar',p=state.type==='project',w=state.type==='storage';
 return {origin:p?(a?'العملية / الموقع، إن لزم':'Operation / site (optional)'):w?(a?'موقع التخزين المطلوب *':'Required storage location *'):(a?'المنشأ *':'Origin *'),cargo:p?(a?'وصف المتطلبات *':'Requirement description *'):(a?'المادة / البضاعة *':'Commodity / cargo *'),volume:p?(a?'النطاق / الحجم':'Scope / scale'):w?(a?'المنصات / المساحة / المدة':'Pallets / area / duration'):(a?'الكمية / الوزن / الأبعاد':'Quantity / weight / dimensions')};
}
function renderTypeLabels(){
 const a=state.lang==='ar',p=state.type==='project',w=state.type==='storage',labels=fieldLabels();
 $('#originField>span').textContent=labels.origin;$('#cargoField>span').textContent=labels.cargo;$('#volumeField>span').textContent=labels.volume;
 $('#enquiryOrigin').required=!p;$('#destinationField').hidden=state.type!=='transport';$('#enquiryDestination').disabled=state.type!=='transport';$('#enquiryDestination').required=state.type==='transport';
 $('.enquiry-detail').hidden=p;$('#enquiryIncoterm').closest('label').hidden=w;$('#enquiryIncoterm').disabled=p||w;$('#enquiryTimeline').disabled=p;$('#enquiryClassification').disabled=p;
 $('#enquiryOrigin').placeholder=p?(a?'الموقع أو الفريق، إن لزم':'Site or team, if relevant'):(a?'المدينة، الدولة':'City, country');
 $('#enquiryCargo').placeholder=p?(a?'صف سير العمل أو المتطلبات':'Describe the workflow or requirement'):(a?'وصف البضاعة':'Cargo description');
 $('#enquiryVolume').placeholder=p?(a?'المستخدمون أو المواقع أو نطاق العمل':'Users, sites or scope'):w?(a?'عدد المنصات أو المساحة والمدة':'Pallets or area, and duration'):(a?'الكمية والوزن والأبعاد':'Quantity, weight and dimensions');
 $('#enquiryTimeline').placeholder=a?'فترة الاستلام والتسليم المطلوبة':'Required collection / delivery window';$('#enquiryIncoterm').placeholder=a?'القاعدة والمكان المسمّى، إن اتُّفق عليهما':'Rule + named place, if agreed';$('#enquiryClassification').placeholder=a?'التصنيف ورقم UN ومتطلبات المناولة، إن انطبقت':'Classification, UN number and handling needs, if applicable';
}
function saveDraft(){for(const key of enquiryFields)drafts[state.type][key]=$('#enquiry'+key).value;}
function setType(type){
 saveDraft();state.type=['storage','project'].includes(type)?type:'transport';
 for(const key of enquiryFields)$('#enquiry'+key).value=drafts[state.type][key];
 $$('[data-form-type]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.formType===state.type)));
 renderTypeLabels();invalidateBrief();
}
function openEnquiry(type='transport',details={},fresh=false){
 setType(type);
 if(fresh){drafts[state.type]=emptyDraft();for(const key of enquiryFields)$('#enquiry'+key).value='';}
 for(const [key,value] of Object.entries(details)){const field=enquiryFields.find(f=>f.toLowerCase()===key.toLowerCase());if(field&&value!==undefined)$('#enquiry'+field).value=String(value);}
 if(!$('#enquiryDialog').open)$('#enquiryDialog').showModal();
}
function makeBrief(){
 const data=new FormData($('#enquiryForm')),get=k=>String(data.get(k)||'').trim(),a=state.lang==='ar',unknown=a?'للتأكيد':'To confirm';
 const type=tr(state.type==='storage'?'storageTab':state.type==='project'?'projectTab':'transportTab'),labels=fieldLabels();
 const lines=[a?'فليكس للخدمات اللوجستية | استفسار تجاري':'FLEX Logistics | Commercial enquiry',(a?'نوع الخدمة: ':'Service: ')+type];
 if(get('origin'))lines.push(labels.origin.replace(/ ?\*/,'')+': '+get('origin'));
 if(state.type==='transport')lines.push((a?'الوجهة: ':'Destination: ')+get('destination'));
 lines.push(labels.cargo.replace(/ ?\*/,'')+': '+get('cargo'),labels.volume+': '+(get('volume')||unknown));
 for(const [key,en,ar]of [['timeline','Required dates','التواريخ المطلوبة'],['incoterm','Incoterms® 2020 rule / named place','قاعدة Incoterms® 2020 / المكان المسمّى'],['classification','Cargo classification / UN number','تصنيف البضاعة / رقم UN']])if(get(key))lines.push((a?ar:en)+': '+get(key));
 lines.push((a?'اعتبارات تشغيلية: ':'Operational considerations: ')+(get('notes')||unknown),'',state.type==='project'?(a?'يرجى مراجعة نطاق المشروع والمسؤوليات ومتطلبات التكامل وافتراضات العرض.':'Please review project scope, responsibilities, integration requirements and proposal assumptions.'):(a?'يرجى مراجعة نطاق الخدمة وقبول البضاعة والمستندات وافتراضات عرض السعر.':'Please review service scope, cargo acceptance, documentation and quotation assumptions.'),a?'لم يتم إجراء حجز أو إرسال هذا الاستفسار تلقائياً.':'No booking has been placed. This enquiry has not been submitted automatically.');
 return lines.join('\n');
}
function renderService(){const item=serviceData[state.service]||serviceData.warehousing;const content=item[state.lang];$('#serviceTitle').textContent=content[0];$('#serviceDescription').textContent=content[1];$('#serviceList').replaceChildren(...content[2].map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));}
function openService(id){state.service=id;renderService();$('#serviceDialog').showModal();}
function setCapability(name,focus=false){$$('[data-capability]').forEach(el=>{const active=el.dataset.capability===name;el.setAttribute('aria-selected',String(active));el.tabIndex=active?0:-1;$('#'+el.getAttribute('aria-controls')).hidden=!active;if(active&&focus)el.focus();});window.dispatchEvent(new CustomEvent('flex:capability',{detail:{name}}));}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function updateMotionLabel(){const button=$('#motionToggle');if(!button)return;button.disabled=reduced.matches;button.setAttribute('aria-pressed',String(state.paused||reduced.matches));$('span',button).textContent=reduced.matches?(state.lang==='ar'?'الحركة مخفّضة':'Reduced motion'):(state.paused?(state.lang==='ar'?'استئناف الحركة':'Resume motion'):tr('pauseMotion'));}
function setPaused(paused){state.paused=!!paused;document.body.classList.toggle('motion-paused',state.paused||reduced.matches);updateMotionLabel();window.dispatchEvent(new CustomEvent('flex:motion',{detail:{paused:state.paused||reduced.matches}}));}
window.addEventListener('flex:motion',e=>{state.paused=!!e.detail?.paused;document.body.classList.toggle('motion-paused',state.paused||reduced.matches);updateMotionLabel();});
function closeMenu(){const btn=$('#menuToggle');$('#mobileNav').hidden=true;btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label',state.lang==='ar'?'فتح القائمة':'Open menu');}
function setup(){
 $('#langToggle').addEventListener('click',()=>setLanguage(state.lang==='en'?'ar':'en'));
 $('#menuToggle').addEventListener('click',()=>{const open=$('#mobileNav').hidden;$('#mobileNav').hidden=!open;$('#menuToggle').setAttribute('aria-expanded',String(open));$('#menuToggle').setAttribute('aria-label',state.lang==='ar'?(open?'إغلاق القائمة':'فتح القائمة'):(open?'Close menu':'Open menu'));});
 $$('#mobileNav a').forEach(el=>el.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#mobileNav').hidden){closeMenu();$('#menuToggle').focus();}});document.addEventListener('pointerdown',e=>{if(!e.target.closest('#siteHeader'))closeMenu();});
 $$('[data-enquiry]').forEach(el=>el.addEventListener('click',()=>openEnquiry(el.dataset.enquiry||'transport')));
 $$('[data-service]').forEach(el=>el.addEventListener('click',()=>openService(el.dataset.service)));
 $$('[data-close-dialog]').forEach(el=>el.addEventListener('click',()=>el.closest('dialog').close()));
 $$('dialog').forEach(el=>el.addEventListener('click',e=>{if(e.target===el){const rect=el.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)el.close();}}));
 $('#serviceEnquiry').addEventListener('click',()=>{const item=serviceData[state.service];$('#serviceDialog').close();openEnquiry(item.type,{notes:(state.lang==='ar'?'أرغب في مناقشة: ':'Please discuss: ')+item[state.lang][0]},true);});
 $$('[data-form-type]').forEach(el=>el.addEventListener('click',()=>setType(el.dataset.formType)));
 $('#resetEnquiry').addEventListener('click',()=>{drafts[state.type]=emptyDraft();for(const key of enquiryFields)$('#enquiry'+key).value='';invalidateBrief(state.lang==='ar'?'استفسار جديد. أكمل المتطلبات.':'New enquiry. Enter your requirements.');$('#enquiryCargo').focus();});
 $('#enquiryForm').addEventListener('input',()=>{const wasReady=!!state.brief;invalidateBrief(wasReady?(state.lang==='ar'?'تغيرت البيانات. أعد تجهيز الملخص.':'Details changed. Prepare your brief again.'):undefined);});
 $('#enquiryForm').addEventListener('submit',e=>{e.preventDefault();if(!$('#enquiryForm').reportValidity())return;const required=[$('#enquiryCargo'),...(state.type!=='project'?[$('#enquiryOrigin')]:[]),...(state.type==='transport'?[$('#enquiryDestination')]:[])];if(required.some(el=>!el.value.trim())){$('#enquiryStatus').textContent=state.lang==='ar'?'يرجى إكمال الحقول المطلوبة.':'Please complete the required fields.';return;}state.brief=makeBrief();$('#briefPreview').textContent=state.brief;$('#briefPreview').hidden=false;$('#copyBrief').disabled=false;$('#emailBrief').disabled=false;$('#enquiryStatus').textContent=state.lang==='ar'?'الملخص جاهز للمراجعة. لم يتم إرسال أي شيء.':'Your brief is ready to review. Nothing has been sent.';});
 $('#copyBrief').addEventListener('click',async()=>{if(!state.brief)return;try{await navigator.clipboard.writeText(state.brief);$('#enquiryStatus').textContent=state.lang==='ar'?'تم نسخ الملخص.':'Summary copied.';}catch{$('#briefPreview').focus();$('#enquiryStatus').textContent=state.lang==='ar'?'تعذر النسخ التلقائي. حدد نص الملخص أدناه وانسخه.':'Automatic copy is unavailable. Select and copy the visible summary below.';}});
 $('#emailBrief').addEventListener('click',()=>{if(!state.brief)return;location.href='mailto:info@scsflex.com?subject='+encodeURIComponent(state.lang==='ar'?'فليكس | استفسار تجاري':'FLEX | Commercial enquiry')+'&body='+encodeURIComponent(state.brief);});
 window.addEventListener('flex:enquiry',e=>{const d=e.detail||{};const context=[d.modeLabel||d.mode,d.marketLabel||d.market,d.directionLabel||d.direction].filter(Boolean).join(' · ');const notes=d.notes||context;openEnquiry(d.type||'transport',{origin:d.origin||'',destination:d.destination||'',notes,cargo:d.cargo},true);});
 $$('[data-capability]').forEach((el,i,list)=>{el.addEventListener('click',()=>setCapability(el.dataset.capability));el.addEventListener('keydown',e=>{let idx=i;if(e.key==='ArrowRight')idx=(i+(state.lang==='ar'?-1:1)+list.length)%list.length;else if(e.key==='ArrowLeft')idx=(i+(state.lang==='ar'?1:-1)+list.length)%list.length;else if(e.key==='Home')idx=0;else if(e.key==='End')idx=list.length-1;else return;e.preventDefault();setCapability(list[idx].dataset.capability,true);});});
 $('#motionToggle').addEventListener('click',()=>setPaused(!state.paused));reduced.addEventListener('change',()=>setPaused(state.paused));setPaused(false);
 if('IntersectionObserver' in window&&!reduced.matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.06,rootMargin:'0px 0px 80px 0px'});$$('.reveal').forEach(el=>observer.observe(el));root.classList.add('js');}
 let scheduled=false;const draw=()=>{const max=Math.max(1,root.scrollHeight-innerHeight);$('#scrollProgress').style.width=Math.min(100,scrollY/max*100)+'%';scheduled=false;};addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(draw);}},{passive:true});addEventListener('resize',draw,{passive:true});draw();
 let lang='en';try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('flex-language')||'en';}catch{}setLanguage(lang);
}
try{setup();}catch(error){root.classList.remove('js');console.error('FLEX interface initialization failed',error);}
})();
