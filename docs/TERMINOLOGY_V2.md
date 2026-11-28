# FLEX website — terminology and bilingual copy review

Prepared 28 November 2026. Editorial intermediate for the redesign team; no website code or live content changed by this review.

## Editorial decision

Use recognisable service names and operational actions. Keep one short brand statement, then explain what a customer can ask FLEX to do. The current phrases “considered together”, “interfaces”, “next handover” and “better questions” consume prominent space without explaining a service or outcome.

Recommended service structure:

| Main service | Arabic label | Scope in the interface |
| --- | --- | --- |
| Warehousing | التخزين | Receiving, storage, inventory operations, order preparation and dispatch |
| Road Freight | النقل البري | Domestic and cross-border road transport requirements, FTL/LTL and carrier coordination |
| Freight Forwarding | الشحن الدولي | International shipping arrangements, documentation and destination delivery coordination |

Use **Warehousing & Contract Logistics / التخزين والخدمات اللوجستية التعاقدية** as the expanded first-panel title. Use **International Freight Forwarding / خدمات الشحن الدولي** as the expanded third-panel title. Keep “3PL” as a supporting term, not a replacement for a clear service description. Present **Customs coordination**, **Value-added services** and **Logistics management** as distinct supporting services.

## Exact recommended replacements

Each row provides implementation-ready text. Keys refer to the existing `data-i18n` keys in `index.html` / `assets/global.js`, where available. If the layout changes, preserve the terminology even when the keys change. English and Arabic should be edited together.

| Existing key / position | Proposed English | Proposed Arabic |
| --- | --- | --- |
| Hero headline | Saudi logistics. Global trade. | لوجستيات سعودية. تجارة عالمية. |
| `heroBody` | Freight forwarding, warehousing and road transport coordination for Saudi imports, exports and regional distribution. | خدمات الشحن الدولي والتخزين وتنسيق النقل البري للواردات والصادرات السعودية والتوزيع الإقليمي. |
| `heroFoot` | Industrial & chemical logistics | الخدمات اللوجستية للقطاع الصناعي والمواد الكيميائية |
| `navNetwork` | Trade routes | مسارات التجارة |
| `navSolutions` | Services | الخدمات |
| `navApproach` | How we operate | منهجية العمل |
| `planMove`, `planShipment` | Request a quote | اطلب عرض سعر |
| `exploreWorld` | Explore trade routes | استكشف مسارات التجارة |
| `solutionsEye` | 01 / LOGISTICS SERVICES | 01 / الخدمات اللوجستية |
| `solutionsTitle1` + `solutionsTitle2` | From cargo receipt to final delivery. | من استلام البضاعة إلى التسليم النهائي. |
| `solutionsBody` | Combine the services your operation needs: warehousing, road freight, international forwarding and customs coordination. Scope, responsibilities and delivery requirements are agreed before execution. | اجمع الخدمات التي تحتاجها عملياتك: التخزين والنقل البري والشحن الدولي وتنسيق الإجراءات الجمركية. يُتفق على نطاق الخدمة والمسؤوليات ومتطلبات التسليم قبل التنفيذ. |
| `store` | Warehousing | التخزين |
| `move` | Road Freight | النقل البري |
| `connect` | Freight Forwarding | الشحن الدولي |
| `storeEye` | WAREHOUSING & CONTRACT LOGISTICS | التخزين والخدمات اللوجستية التعاقدية |
| `storeTitle` | Storage, inventory and order preparation. | التخزين وإدارة المخزون وتجهيز الطلبات. |
| `storeBody` | Receiving, storage, handling and dispatch, scoped to your products, order profile and operating requirements. | الاستلام والتخزين والمناولة والإرسال، وفق طبيعة منتجاتك وطلباتك ومتطلبات التشغيل. |
| `storeLi1` | Industrial and chemical storage requirements | متطلبات تخزين البضائع الصناعية والمواد الكيميائية |
| `storeLi2` | Goods receiving, put-away and inventory operations | استلام البضائع وتسكينها وعمليات المخزون |
| `storeLi3` | Order preparation, labelling and dispatch | تجهيز الطلبات ووضع الملصقات والإرسال |
| `moveEye` | DOMESTIC & CROSS-BORDER ROAD FREIGHT | نقل البضائع براً داخل المملكة وعبر الحدود |
| `moveTitle` | Equipment, collection and delivery—coordinated. | تنسيق وسيلة النقل والاستلام والتسليم. |
| `moveBody` | Plan full truckload, less-than-truckload and dedicated transport requirements with carrier selection, loading arrangements and delivery scheduling. | خطّط لمتطلبات الحمولات الكاملة والجزئية والنقل المخصص، مع اختيار الناقل وترتيبات التحميل وجدولة التسليم. |
| `moveLi1` | Full truckload (FTL) and less-than-truckload (LTL) | حمولة شاحنة كاملة (FTL) وحمولة جزئية (LTL) |
| `moveLi2` | Saudi distribution and regional cross-border movements | التوزيع داخل المملكة والنقل الإقليمي عبر الحدود |
| `moveLi3` | Collection, loading and delivery appointments | مواعيد الاستلام والتحميل والتسليم |
| `moveArt` | ROAD FREIGHT / ORIGIN TO DESTINATION | النقل البري / من المنشأ إلى الوجهة |
| `connectEye` | INTERNATIONAL FREIGHT FORWARDING | خدمات الشحن الدولي |
| `connectTitle` | Freight, documentation and delivery—coordinated. | تنسيق الشحن والمستندات والتسليم. |
| `connectBody` | Coordinate your international shipping requirements, cargo documentation and onward delivery. Routing and transport mode are selected for the shipment. | نسّق متطلبات الشحن الدولي ومستندات البضاعة والتسليم إلى الوجهة. يُحدَّد المسار ووسيلة النقل وفق متطلبات الشحنة. |
| `connectLi1` | Import and export freight arrangements | ترتيبات شحن الواردات والصادرات |
| `connectLi2` | Shipping documents and customs coordination | مستندات الشحن وتنسيق الإجراءات الجمركية |
| `connectLi3` | Origin collection and destination delivery planning | تخطيط الاستلام من المنشأ والتسليم في الوجهة |
| `connectArt` | FREIGHT / DOCUMENTS / DELIVERY | الشحن / المستندات / التسليم |
| `extra1` | Value-added services | خدمات القيمة المضافة |
| `extra1s` | Repacking · labelling · kitting | إعادة التعبئة · وضع الملصقات · تجميع المجموعات |
| `extra2` | Logistics operating solutions | حلول التشغيل اللوجستي |
| `extra2s` | Facility requirements and operating scope | متطلبات المنشأة ونطاق التشغيل |
| `extra3` | Customs coordination | تنسيق الإجراءات الجمركية |
| `extra3s` | Documents, broker coordination and cargo release planning | المستندات والتنسيق مع المخلّص وتخطيط فسح البضاعة |
| `warehouseEye` | 02 / INDUSTRIAL & CHEMICAL WAREHOUSING | 02 / تخزين البضائع الصناعية والمواد الكيميائية |
| `warehouseTitle1` + `warehouseTitle2` | Defined storage conditions. Planned handling. | شروط تخزين محددة. ومناولة مخططة. |
| `warehouseBody` | Review the product before receipt: classification, packaging, storage conditions and compatibility. Then define handling, inventory and dispatch requirements. | تُراجع البضاعة قبل الاستلام: التصنيف والتعبئة وظروف التخزين والتوافق. ثم تُحدَّد متطلبات المناولة والمخزون والإرسال. |
| `w1` | Product review | مراجعة البضاعة |
| `w1s` | SDS, classification, packaging and compatibility. | صحيفة بيانات السلامة والتصنيف والتعبئة والتوافق. |
| `w2` | Storage acceptance | قبول التخزين |
| `w2s` | Facility scope, quantities, segregation and handling controls. | نطاق ترخيص المنشأة والكميات والفصل وضوابط المناولة. |
| `w3` | Warehouse execution | تشغيل المستودع |
| `w3s` | Receiving, inventory, order preparation and dispatch. | الاستلام والمخزون وتجهيز الطلبات والإرسال. |
| `warehouseNote` | Dangerous goods require prior acceptance, based on product classification, quantities, packaging, compatibility and the facility's authorised scope. | يتطلب قبول البضائع الخطرة موافقة مسبقة وفق تصنيفها وكمياتها وتعبئتها وتوافقها ونطاق ترخيص المنشأة. |
| `approachEye` | 03 / OPERATING PROCESS | 03 / إجراءات التشغيل |
| `approachTitle1` + `approachTitle2` | Defined scope. Coordinated execution. | نطاق واضح. وتنفيذ منسق. |
| `approachBody` | Agree the cargo requirements, service scope and responsibilities, then coordinate execution and delivery records. | حدّد متطلبات البضاعة ونطاق الخدمة والمسؤوليات، ثم نسّق التنفيذ وسجلات التسليم. |
| `p1` | Review the cargo | مراجعة البضاعة |
| `p1s` | Product, quantity, packaging and handling requirements. | نوع البضاعة وكميتها وتعبئتها ومتطلبات مناولتها. |
| `p2` | Confirm the service scope | تأكيد نطاق الخدمة |
| `p2s` | Route, transport mode, documentation and responsibilities. | المسار ووسيلة النقل والمستندات والمسؤوليات. |
| `p3` | Coordinate execution | تنسيق التنفيذ |
| `p3s` | Align the carrier, warehouse, appointed broker and receiving team. | التنسيق بين الناقل والمستودع والمخلّص المعيّن وفريق الاستلام. |
| `p4` | Review delivery records | مراجعة سجلات التسليم |
| `p4s` | Confirm delivery evidence and resolve outstanding operational items. | مراجعة إثباتات التسليم ومعالجة المسائل التشغيلية المتبقية. |
| `intelTitle1` + `intelTitle2` | Operational data. Informed decisions. | بيانات تشغيلية. وقرارات مدروسة. |
| `intelBody` | Hazalyze and BlueDXP are being developed to support document review, workflow coordination and operational reporting. | يجري تطوير Hazalyze وBlueDXP لدعم مراجعة المستندات وتنسيق إجراءات العمل والتقارير التشغيلية. |
| `intelCTA` | Explore digital capabilities | استكشف القدرات الرقمية |

For the intelligence text, the current application delivery status has not been reverified in this editorial task. If production capabilities are verified separately, replace “are being developed” with a precise list of those capabilities; do not leave mature functions labelled as aspirations, or promise live features merely because they are pictured.

## Map copy replacements

| Key / placement | Proposed English | Proposed Arabic |
| --- | --- | --- |
| Map eyebrow | SAUDI IMPORTS & EXPORTS | الواردات والصادرات السعودية |
| Heading, export state | From Saudi Arabia to global markets. | من المملكة إلى الأسواق العالمية. |
| Heading, import state | Global sourcing. Saudi delivery. | توريد عالمي. وتسليم داخل المملكة. |
| Intro | Select a market, trade direction and transport mode to define your shipment requirements. | اختر السوق واتجاه التجارة ووسيلة النقل لتحديد متطلبات شحنتك. |
| `selectedMarket` | SELECTED MARKET | السوق المختار |
| `connectionType` | TRANSPORT MODE | وسيلة النقل |
| `planningFocus` | SHIPMENT REQUIREMENTS | متطلبات الشحنة |
| `enquire` | Request a shipment quote | اطلب عرض سعر للشحنة |
| `chooseMarket` | SELECT A MARKET | اختر السوق |
| `note` | Illustrative routes. Final routing, service availability and cargo acceptance are confirmed per shipment. | مسارات توضيحية. يُؤكَّد المسار النهائي وتوفر الخدمة وقبول البضاعة لكل شحنة. |
| `exportCopy` | Plan an export shipment from Saudi Arabia to {market}, including origin collection, freight arrangements and destination delivery requirements. | خطّط لشحنة تصدير من المملكة إلى {market}، بما يشمل الاستلام من المنشأ وترتيبات الشحن ومتطلبات التسليم في الوجهة. |
| `importCopy` | Plan an import shipment from {market} into Saudi Arabia, including shipping documents, customs coordination and onward delivery. | خطّط لشحنة استيراد من {market} إلى المملكة، بما يشمل مستندات الشحن وتنسيق الإجراءات الجمركية والتسليم النهائي. |
| `roadFocus` | Border documentation, vehicle suitability and delivery requirements | مستندات الحدود وملاءمة المركبة ومتطلبات التسليم |
| `seaFocus` | Port selection, cargo acceptance and shipping documents | اختيار الميناء وقبول البضاعة ومستندات الشحن |
| `airFocus` | Cargo acceptance, airport handling and shipping documents | قبول البضاعة والمناولة بالمطار ومستندات الشحن |

Keep a fuller explanation in the review/about panel that the map is not a verified FLEX office or fixed scheduled-service network. The customer-facing map only needs the short operational qualification above. Avoid applying the phrase “direct route” to schematic arcs, and do not imply live AIS, aircraft or truck tracking through animated dots.

## Service distinctions and proposed detail copy

### Freight forwarding

FIATA describes a broad arrangement and coordination role, including carriage, consolidation, storage, handling and associated documentation. It is not synonymous with physically operating the ship, aircraft or truck. The Saudi TGA terminology also distinguishes arranging transport from the carrier role. Use **“arrange”, “coordinate”, “plan”** for third-party carriage and **“receive”, “store”, “handle”, “prepare”** for the warehouse operations actually offered. Do not suggest that an asset-light transport model is weaker; identify the service clearly without inventing owned equipment.

### Customs coordination versus customs clearance

Recommended detail panel:

**EN:** “Coordinate shipment documents, importer or exporter requirements and release planning with the appointed licensed customs broker. The responsible parties and scope are agreed for each shipment.”

**AR:** “تنسيق مستندات الشحنة ومتطلبات المستورد أو المصدّر وتخطيط الفسح مع المخلّص الجمركي المرخص المعيّن. تُحدَّد الأطراف المسؤولة ونطاق الخدمة لكل شحنة.”

Use **“Customs clearance / التخليص الجمركي”** as a directly supplied FLEX service only after verifying the actual legal entity, current licence, activities and operating arrangement. A website naming change cannot create that authority. ZATCA's rules expressly treat clearance as licensed activity. A TGA intermediary licence is not a substitute for a ZATCA clearance licence.

### Contract logistics / 3PL versus 4PL / LLP

**Contract logistics / 3PL:** practical outsourced warehouse and distribution execution under an agreed scope. Good detail copy: **“Receiving, storage, inventory operations, order preparation and dispatch under an agreed operating plan.”** / **“الاستلام والتخزين وعمليات المخزون وتجهيز الطلبات والإرسال وفق خطة تشغيل متفق عليها.”**

**4PL / LLP:** managing and coordinating multiple logistics providers and agreed performance/reporting responsibilities for the customer. It does not become 4PL merely because storage and transport appear in the same service list. If offered and evidenced, use a separate label: **“Logistics management / 4PL”** / **“إدارة الخدمات اللوجستية / 4PL”** with detail **“Provider coordination, service responsibilities, milestone reporting and exception management, within an agreed management scope.”** / **“تنسيق مزودي الخدمات والمسؤوليات والتقارير المرحلية وإدارة الاستثناءات، ضمن نطاق إدارة متفق عليه.”**

Do not add enterprise control-tower, real-time visibility, cost optimisation guarantees or provider performance results unless demonstrated. The established industry distinction is between execution and a broader management role, not small-company versus large-company status.

### Dangerous goods

Use the single short acceptance statement in the warehouse section and repeat detailed requirements only in the relevant enquiry. Industry practice supports classification-specific acceptance; it does not support blanket “all DG”, “fully compliant”, “approved for every class” or “DG-certified” without evidence. Chemical products and dangerous goods are not interchangeable categories.

### Incoterms® in the enquiry

Optional field: **“Incoterms® 2020 rule + named place (if agreed)”** / **“قاعدة Incoterms® 2020 والمكان المسمّى، إن كانا متفقاً عليهما”**. Default to **“Not yet agreed / لم يُتفق بعد”** rather than assuming DDP, FOB or another allocation. ICC uses these rules to allocate seller/buyer tasks, costs and risk; they do not by themselves describe every service FLEX supplies.

## Enquiry actions must describe actual behaviour

Use **Request a quote / اطلب عرض سعر** to open the form. Within the form, use **Prepare enquiry / جهّز الاستفسار**, **Copy enquiry / انسخ الاستفسار**, and **Open email / افتح البريد الإلكتروني**. A form that only opens an email composer must never show “Sent” or “Request received”. Recommended helper: **“Prepare your requirements, then copy them or open an email to FLEX.”** / **“جهّز متطلباتك، ثم انسخها أو افتح رسالة بريد إلى فليكس.”**

## Bilingual working glossary

| English | Preferred Arabic | Usage note |
| --- | --- | --- |
| Logistics services | الخدمات اللوجستية | Overall category |
| Freight forwarder | وسيط الشحن | Formal Saudi activity terminology; licence scope must be verified |
| Freight forwarding | خدمات الشحن الدولي | Clear marketing label; formal activity can be described as وساطة الشحن |
| Carrier | الناقل | The carrier role, not automatically the same as forwarder |
| Road freight | نقل البضائع براً | Short tab label: النقل البري |
| Sea freight | الشحن البحري | Mode; no direct service frequency implied |
| Air freight | الشحن الجوي | Mode; no owned-aircraft claim |
| Full truckload (FTL) | حمولة شاحنة كاملة (FTL) | Does not mean every space is physically filled |
| Less-than-truckload (LTL) | حمولة جزئية (LTL) | Keep acronym when useful |
| Full container load (FCL) | حمولة حاوية كاملة (FCL) | Use only where service scope is supported |
| Less-than-container load (LCL) | شحنات مجمعة بأقل من حمولة حاوية (LCL) | Do not confuse with road LTL |
| Contract logistics | الخدمات اللوجستية التعاقدية | Outsourced execution under contract |
| Third-party logistics (3PL) | الخدمات اللوجستية لطرف ثالث (3PL) | Explain actual functions rather than using acronym alone |
| Lead logistics partner (LLP) | الشريك اللوجستي الرئيسي (LLP) | Management role across providers |
| 4PL management | إدارة الخدمات اللوجستية عبر مزودي الخدمات (4PL) | Needs evidence of management scope |
| Warehousing | التخزين / خدمات المستودعات | Context dependent |
| Goods receiving | استلام البضائع | Inbound warehouse activity |
| Put-away | تسكين البضائع في مواقع التخزين | Customer-friendly alternative to transliteration |
| Handling | المناولة | Physical goods handling |
| Order preparation | تجهيز الطلبات | Prefer to vague تنفيذ الطلبات if picking/packing scope differs |
| Picking and packing | انتقاء الطلبات وتعبئتها | Only if part of the actual service |
| Dispatch | إرسال البضائع | Outbound warehouse handover |
| Value-added services | خدمات القيمة المضافة | Not “الخدمات الإضافية” when naming the industry service |
| Repacking | إعادة التعبئة | Commodity-dependent acceptance |
| Labelling | وضع الملصقات | More customer-readable than الوسم alone |
| Kitting | تجميع المجموعات | Clarify what is assembled when specific |
| Customs coordination | تنسيق الإجراءات الجمركية | Does not claim licence to lodge declarations |
| Customs clearance | التخليص الجمركي | Licensed activity |
| Licensed customs broker | مخلّص جمركي مرخص | Actual appointed responsible provider |
| Customs release | الفسح الجمركي | Use Saudi terminology |
| Dangerous goods (DG) | البضائع الخطرة (DG) | Transport classification; not every chemical is DG |
| Safety Data Sheet (SDS) | صحيفة بيانات السلامة (SDS) | Use consistently across the site |
| UN number | رقم الأمم المتحدة (UN) | Distinct from CAS or HS codes |
| Compatibility | التوافق | Material/storage compatibility |
| Segregation | الفصل وفق متطلبات التوافق | Describe physical safety controls accurately |
| Cargo acceptance | قبول البضاعة | Prior review, not automatic authorisation |
| Proof of delivery (POD) | إثبات التسليم (POD) | Do not promise a live proof dashboard unless implemented |
| Operational milestone | مرحلة تشغيلية | Avoid literal “معلم” |
| Exception management | إدارة الاستثناءات التشغيلية | Delays/discrepancies outside agreed plan |
| Service level agreement (SLA) | اتفاقية مستوى الخدمة (SLA) | Do not invent universal SLA promises |

Avoid “multimodal operator” as a casual synonym for displaying sea, air and road icons. Saudi freight-forwarding terminology defines multimodal transport with contractual and responsibility characteristics; if these have not been checked, say **“transport options / خيارات النقل”** or **“planning across transport modes / تخطيط النقل عبر أكثر من وسيلة”**.

## Primary source record and limits

1. **FIATA — About Freight Forwarding.** https://fiata.org/about-freight-forwarding/ . Directly opened. Supports the role distinction and service vocabulary. It does not establish FLEX membership, certification or actual service scope.
2. **ICC — Incoterms® 2020.** https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/ . Directly opened. Supports buyer/seller allocation of obligations, cost and risk. No ICC endorsement of FLEX is implied.
3. **TGA official publication.** https://www.tga.gov.sa/ar/WebSiteFile/e59577c7-7eb9-4544-9863-c35458f48af0 . Official search extract describes road carriage and freight-forwarding activities separately; direct open timed out. Do not treat this as a current licence register.
4. **Official Gazette — Freight-forwarding (logistics) regulation, published 13 October 2023.** https://www.uqn.gov.sa/details?p=23863 . Directly opened. Supports formal Arabic vocabulary for forwarding, carrier, shipping documents and multimodal transport. This editorial review does not opine that every provision remains unchanged.
5. **Official Gazette, issue 5104, 2025 — adoption of road-freight intermediation implementing regulation.** https://www.uqn.gov.sa/cdn/?url=wp-content%2Fuploads%2F2025%2F9%2F%D8%A7%D9%84%D8%B9%D8%AF%D8%AF+5104.pdf%D8%A7%D9%84%D8%B9%D8%AF%D8%AF+5104.pdf . Official indexed extract confirms a later regulatory distinction; direct retrieval timed out. Do not rely on the consultation draft as effective law. Final website licence claims require the entity's current documents.
6. **ZATCA — Rules for Practising Customs Clearance.** https://www.zatca.gov.sa/ar/RulesRegulations/Documents/Customs-Clearance.pdf . Directly opened, 21 pages; defines clearance, licences and the licensed clearance establishment. Supports keeping coordination separate from an unverified licence claim.
7. **DSV — Warehousing.** https://www.dsv.com/en/our-solutions/contract-logistics/warehousing . Directly opened. Provides benchmark vocabulary for receiving, storage, inventory, outbound operations and value-added services. DSV's actual systems/certifications/capacity are not attributed to FLEX.
8. **DHL — 3PL versus 4PL.** https://www.dhl.com/global-en/delivered/global-trade/3pl-vs-4pl-whats-the-difference-and-whats-right-for-you.html . Directly opened. Supports the operational execution versus broader provider-management distinction. Do not reproduce its broad company-size generalisations as fixed definitions.
9. **DHL Express — shipment acceptance and dangerous goods.** https://www.dhl.com/us-en/home/express/help-and-support/frequently-asked-questions/getting-started/what-can-i-ship.html . Official search extract supports product-/route-/approval-dependent acceptance as a comparator. It is not Saudi warehouse law and is not used to impose DHL's restrictions on FLEX.

## Review coverage

Reviewed the current repository's `index.html`, the service-dialog and translation content in `assets/global.js`, and `assets/global-map.js`. The new user screenshots were not supplied directly to this child agent; visual redesign choices belong to the parent. This task did not verify FLEX's current licences, capacities, certifications, destination agents, commercial commitments, backend integrations or operational KPIs. No such claims have been added to the proposed copy.
