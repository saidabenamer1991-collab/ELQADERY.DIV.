// ==========================================
// قاعدة بيانات المحتوى الشاملة والمقالات الـ 30 لـ AdSense
// ==========================================
const articlesDatabase = [
    // 1. قسم الربح من الإنترنت (5 مقالات)
    {
        id: 1,
        title: "الدليل الشامل للربح من تدوين المحتوى عبر جوجل أدسينس 2026",
        category: "الربح من الإنترنت",
        date: "2026-05-15",
        readTime: "7 دقائق",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
        excerpt: "تعلم كيف تؤسس مدونة احترافية متوافقة مع شروط سيو وتجلب آلاف الزوار شهرياً لتحقيق دخل سلبي مستقر عبر الإعلانات.",
        content: `
            <h2>مقدمة في صناعة الدخل عبر التدوين الرقمي</h2>
            <p>يعتبر التدوين أحد أقدم وأضمن طرق تحقيق الربح من الإنترنت. لا يقتصر الأمر على كتابة الكلمات، بل يتعلق بتقديم قيمة حقيقية تجيب على أسئلة الباحثين في محركات البحث العالمية مثل جوجل.</p>
            <h3>كيفية اختيار النيتش المربح (Niche)</h3>
            <p>الخطوة الأولى للنجاح في أدسينس هي اختيار تخصص محدد وذو معدل بحث عالٍ وعائد نقرة (CPC) مرتفع. مجالات مثل التقنية، المال والأعمال، والصحة تعتبر من المجالات الأكثر ربحية.</p>
            <h3>شروط قبول المدونة في Google AdSense</h3>
            <p>لكي تقبلك شركة جوجل، يجب أن يحتوي موقعك على صفحات أساسية (من نحن، سياسة الخصوصية، اتصل بنا)، ومحتوى حصري غير منسوخ، وتصميم متجاوب وسريع التحميل تماماً مثل هذا القالب.</p>
            <h2>خاتمة الاستراتيجية</h2>
            <p>الاستمرارية هي سر النجاح. كتابة مقال واحد أسبوعياً بجودة ممتازة أفضل من خمسة مقالات ضعيفة ومنسوخة.</p>
        `
    },
    {
        id: 2,
        title: "استراتيجيات التسويق بالعمولة (Affiliate Marketing) للمبتدئين",
        category: "الربح من الإنترنت",
        date: "2026-05-10",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=500",
        excerpt: "شرح عملي لكيفية اختيار المنتجات الرقمية والفيزيائية والترويج لها للحصول على عمولات مرتفعة من كل عملية بيع.",
        content: `
            <h2>ما هو التسويق بالعمولة؟</h2>
            <p>هو نظام بيع يقوم فيه المسوق بالترويج لمنتجات شركات أخرى مقابل عمولة محددة مسبقاً عند إتمام عملية الشراء من خلال الرابط الخاص به.</p>
            <h3>أفضل شبكات التسويق بالعمولة عالمياً</h3>
            <p>تأتي شبكة Amazon Associates على رأس القائمة للمنتجات الفيزيائية، بينما تعد ClickBank و Commission Junction (CJ) الأفضل للمنتجات والخدمات الرقمية وكورسات التعليم.</p>
            <h3>كيفية بناء نظام تسويق تلقائي</h3>
            <p>السر يكمن في بناء قائمة بريدية أو صفحة هبوط مستهدفة. من خلال تقديم كتاب إلكتروني مجاني، يمكنك تجميع بيانات المهتمين ثم إرسال العروض لهم بشكل منظم دون إزعاج.</p>
            <h2>الخلاصة والتنفيذ</h2>
            <p>ابدأ ببناء الثقة مع جمهورك أولاً؛ فالجمهور لا يشتري من مسوق لا يثق برأيه التقني أو المهني.</p>
        `
    },
    {
        id: 3,
        title: "الربح من بيع الخدمات المصغرة على منصات خمسات ومستقل",
        category: "الربح من الإنترنت",
        date: "2026-05-01",
        readTime: "6 دقائق",
        img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500",
        excerpt: "كيف تحول مهاراتك البسيطة مثل الكتابة أو التصميم إلى خدمات تباع بآلاف الدولارات عبر الإنترنت.",
        content: `<h2>سوق الخدمات المصغرة في العالم العربي</h2><p>منصات مثل خمسات ومستقل تتيح للمستقلين العرب فرصة ذهبية لعرض مهاراتهم لمن يحتاجها من أصحاب الشركات بأسعار تبدأ من 5 دولارات وتصل لآلاف الدولارات في المشاريع الكبيرة.</p><h3>تطوير معرض أعمالك وخطف العملاء</h3><p>العميل يشتري بعينه؛ لذا احرص على رفع أفضل أعمالك السابقة في المنصة واكتب عرضاً مخصصاً لطلب العميل بعيداً عن الرسائل الجاهزة والمكررة.</p>`
    },
    {
        id: 4,
        title: "دليلك لبدء مشروع التجارة الإلكترونية ونظام الدروب شيبينج",
        category: "الربح من الإنترنت",
        date: "2026-04-20",
        readTime: "9 دقائق",
        img: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=500",
        excerpt: "تعرف على كيفية إنشاء متجر إلكتروني متكامل دون الحاجة لامتلاك مخزن للمنتجات الفيزيائية.",
        content: `<h2>مفهوم الـ Dropshipping الحديث</h2><p>يعتمد هذا النموذج على عرض منتجات الموردين في متجرك الخاص، وعندما يشتري العميل، تقوم بشراء المنتج من المورد وشحنه مباشرة للعميل مع الاحتفاظ بهامش الربح الفارق.</p><h3>أدوات بناء المتاجر</h3><p>يمكنك استخدام Shopify للبدء السريع، أو WooCommerce المبني على الووردبريس للحصول على تحكم كامل وتكلفة منخفضة جداً.</p>`
    },
    {
        id: 5,
        title: "تحقيق الدخل من صناعة المحتوى على يوتيوب: الشروط والأسرار",
        category: "الربح من الإنترنت",
        date: "2026-04-12",
        readTime: "10 دقائق",
        img: "https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?w=500",
        excerpt: "كيفية تخطي عقبة الـ 4000 ساعة مشاهدة و 1000 مشترك وصناعة فيديوهات تتصدر نتائج البحث.",
        content: `<h2>شروط سيو اليوتيوب لعام 2026</h2><p>يتطلب النجاح فهم خوارزمية اليوتيوب التي تركز على 'معدل الاحتفاظ بالجمهور' ونسبة النقر إلى الظهور (CTR). الصورة المصغرة الجاذبة والعنوان المحفز هما مفتاحا الانتشار الأكبر.</p>`
    },

    // 2. قسم الذكاء الاصطناعي (5 مقالات)
    {
        id: 6,
        title: "كيف يعمل الذكاء الاصطناعي التوليدي؟ ثورة النماذج اللغوية",
        category: "الذكاء الاصطناعي",
        date: "2026-05-14",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=500",
        excerpt: "تبسيط علمي دقيق لكيفية معالجة الآلة للغة البشرية وصناعة محتوى إبداعي متكامل بنقرة زر.",
        content: `<h2>فهم الشبكات العصبية العميقة</h2><p>الذكاء الاصطناعي التوليدي يعتمد على تدريب بنى برمجية ضخمة تسمى المعالجات التحويلية (Transformers) على مليارات النصوص لتوقع الكلمة التالية بدقة فائقة.</p>`
    },
    {
        id: 7,
        title: "أفضل 10 أدوات ذكاء اصطناعي لزيادة إنتاجية المبرمجين وصناع المحتوى",
        category: "الذكاء الاصطناعي",
        date: "2026-05-08",
        readTime: "6 دقائق",
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500",
        excerpt: "استعراض لأدوات مثل GitHub Copilot و ChatGPT وكيفية دمجها في سير عملك اليومي الاحترافي.",
        content: `<h2>الأتمتة الذكية للمهام المتكررة</h2><p>لم يعد الذكاء الاصطناعي مهدداً للوظائف، بل أصبح المساعد الشخصي الأقوى. استخدام أدوات التوليد البرمجي يختصر أكثر من 40% من وقت كتابة الأكواد البرمجية وتصحيح الأخطاء.</p>`
    },
    {
        id: 8,
        title: "هندسة الأوامر (Prompt Engineering): مهنة المستقبل في عصر الآلة",
        category: "الذكاء الاصطناعي",
        date: "2026-04-28",
        readTime: "7 دقائق",
        img: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=500",
        excerpt: "تعلم كيف تصيغ أوامرك للذكاء الاصطناعي بدقة للحصول على أفضل مخرجات ممكنة وتطوير أعمالك.",
        content: `<h2>قواعد صياغة الـ Prompts</h2><p>الهندسة الصحيحة للأوامر تتطلب تحديد الدور (Role)، وتوفير السياق (Context)، وتحديد المخرجات المطلوبة بدقة (Output Format)، مما يضمن جودة مخرجات فائقة.</p>`
    },
    {
        id: 9,
        title: "أخلاقيات الذكاء الاصطناعي ومخاوف الخصوصية والتحيز الرقمي",
        category: "الذكاء الاصطناعي",
        date: "2026-04-15",
        readTime: "9 دقائق",
        img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500",
        excerpt: "نقاش معمق حول الأبعاد الفلسفية والقانونية لاستخدام الذكاء الاصطناعي وحماية البيانات الشخصية.",
        content: `<h2>مشكلة التحيز في البيانات</h2><p>بما أن الآلة تتعلم من محتوى خلقه البشر، فإنها قد ترث التحيزات الثقافية أو العرقية المتواجدة في الإنترنت، مما يستدعي رقابة صارمة على هندسة خوارزميات الذكاء الاصطناعي.</p>`
    },
    {
        id: 10,
        title: "تعلم الآلة (Machine Learning) مقابل التعلم العميق (Deep Learning)",
        category: "الذكاء الاصطناعي",
        date: "2026-04-03",
        readTime: "11 دقيقة",
        img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500",
        excerpt: "الفروقات التقنية والهيكلية بين خوارزميات تعلم الآلة التقليدية والشبكات العصبية الاصطناعية المعقدة.",
        content: `<h2>المقارنة التقنية الهيكلية</h2><p>بينما يتطلب تعلم الآلة تدخلاً بشرياً لتصنيف الميزات (Feature Extraction)، يستطيع التعلم العميق استخلاص الميزات وتحديد الأنماط ذاتياً عبر طبقات الشبكة المتعددة.</p>`
    },

    // 3. قسم البرمجة (5 مقالات)
    {
        id: 11,
        title: "خارطة طريق لتعلم البرمجة من الصفر حتى الاحتراف ودخول سوق العمل",
        category: "البرمجة",
        date: "2026-05-12",
        readTime: "10 دقائق",
        img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500",
        excerpt: "ترتيب اللغات والتقنيات والمفاهيم الأساسية التي يجب عليك دراستها لبناء مسيرة مهنية مستقرة وناجحة.",
        content: `<h2>الأساسيات قبل اللغات</h2><p>قبل اختيار لغة برمجة، يجب تعلم الخوارزميات (Algorithms)، منطق البرمجة، وهياكل البيانات (Data Structures). هذه المفاهيم هي الأساس الثابت لكل مبرمج محترف.</p>`
    },
    {
        id: 12,
        title: "لماذا تعتبر لغة بايثون (Python) الخيار الأفضل للمبتدئين ولماذا؟",
        category: "البرمجة",
        date: "2026-05-05",
        readTime: "6 دقائق",
        img: "https://images.unsplash.com/photo-1649180556628-9ba704115795?w=500",
        excerpt: "استعراض لبساطة الكود البرمجي لبايثون واستخداماتها المتعددة من تطوير الويب إلى علم البيانات.",
        content: `<h2>بساطة القراءة والكتابة</h2><p>تتميز بايثون بقربها الشديد من اللغة الإنجليزية، وخلوها من التعقيدات القواعدية للغات القديمة مثل C++، مما يجعلها مثالية لبناء الأساس البرمجي للمبتدئين.</p>`
    },
    {
        id: 13,
        title: "مقارنة شاملة بين مسار تطوير الواجهات الأمامية (Front-End) والخلفية (Back-End)",
        category: "البرمجة",
        date: "2026-04-25",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500",
        excerpt: "فهم الفروقات الجوهرية والتقنيات المستخدمة في كل مسار لتحديد ما يناسب ميولك وقدراتك الذهنية.",
        content: `<h2>الواجهات الأمامية مقابل الخوادم</h2><p>مطور الفرونت إند يتعامل مع ما يراه المستخدم (HTML, CSS, JS)، بينما يتعامل مطور الباك إند مع القواعد والبيانات والخوادم (Node.js, Python, Databases).</p>`
    },
    {
        id: 14,
        title: "أهمية البرمجة كائنية التوجه (OOP) وكيف ترفع جودة الشفرة البرمجية",
        category: "البرمجة",
        date: "2026-04-18",
        readTime: "7 دقائق",
        img: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=500",
        excerpt: "شرح مبادئ الـ OOP الأربعة: التغليف، التوارث، التجريد، وتعدد الأشكال بأسلوب مبسط.",
        content: `<h2>تنظيم الأكواد في مشاريع برمجية ضخمة</h2><p>تساعد الـ OOP على تقسيم المشروع إلى وحدات مستقلة (Objects) سهلة الصيانة والتطوير، مما يمنع تكرار الأكواد ويجعل التعديل عليها مرناً وسريعاً.</p>`
    },
    {
        id: 15,
        title: "مستقبل تقنيات تطوير تطبيقات الهاتف: Flutter أم React Native؟",
        category: "البرمجة",
        date: "2026-04-09",
        readTime: "9 دقائق",
        img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500",
        excerpt: "تحليل تقني للميزات والعيوب ومعدلات الطلب في سوق العمل لكلا الإطارين متعددي الأنظمة.",
        content: `<h2>الأداء والإنتاجية وسرعة البناء</h2><p>تتفوق Flutter المقدمة من جوجل في الأداء القريب من الأنظمة الأصلية بفضل لغة Dart، بينما تتميز React Native باعتمادها على جافاسكريبت الواسعة الانتشار عالمياً.</p>`
    },

    // 4. قسم التكنولوجيا والحواسيب وويندوز (5 مقالات)
    {
        id: 16,
        title: "تسريع نظام ويندوز 11 إلى أقصى حد: حيل برمجية بدون برامج",
        category: "التكنولوجيا",
        date: "2026-05-11",
        readTime: "7 دقائق",
        img: "https://images.unsplash.com/photo-1624555130581-1d9cca783bc0?w=500",
        excerpt: "خطوات مدروسة لتنظيف الذاكرة العشوائية وإيقاف خدمات الخلفية لتجربة ألعاب واستخدام أسرع.",
        content: `<h2>تنظيف الملفات المؤقتة وإدارة بدء التشغيل</h2><p>من خلال إيقاف البرامج غير الضرورية في الـ Task Manager وتنظيف مجلدات Temp، يمكنك استعادة كفاءة المعالج والذاكرة العشوائية لحاسوبك بسهولة.</p>`
    },
    {
        id: 17,
        title: "كيف تختار قطع الحاسوب المحمول (Laptop) المناسب للبرمجة والمونتاج؟",
        category: "التكنولوجيا",
        date: "2026-05-02",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
        excerpt: "دليل لشرح مواصفات المعالجات (CPU) والرامات ونوع الهارد لتفادي خسارة أموالك في مواصفات ضعيفة.",
        content: `<h2>المعايير الأساسية للاختيار الذكي</h2><p>للمبرمجين، يفضل ألا تقل الذاكرة العشوائية (RAM) عن 16 جيجابايت، مع معالج من الجيل الحديث وهارد من نوع SSD NVMe لضمان السرعة الفائقة أثناء تشغيل البرامج البيئية المعقدة.</p>`
    },
    {
        id: 18,
        title: "الحوسبة السحابية (Cloud Computing): مفهومها وأهميتها للشركات",
        category: "التكنولوجيا",
        date: "2026-04-22",
        readTime: "6 دقائق",
        img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500",
        excerpt: "شرح لخدمات AWS و Google Cloud وكيف غيرت مفهوم البنية التحتية للمواقع الإلكترونية الحيثة.",
        content: `<h2>التوفير المالي والمرونة التشغيلية</h2><p>بدلاً من شراء خوادم فيزيائية مكلفة، تتيح الحوسبة السحابية تأجير الموارد التقنية حسب الحاجة والدفع مقابل الاستهلاك الفعلي فقط بدقة وأمان عالي.</p>`
    },
    {
        id: 19,
        title: "مستقبل إنترنت الأشياء (IoT) وكيف سيغير منازلنا وحياتنا اليومية",
        category: "التكنولوجيا",
        date: "2026-04-10",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=500",
        excerpt: "اتصال الأجهزة المنزلية بالإنترنت والفوائد الأمنية والتحكم الذكي الكامل عن بعد عبر تطبيقات الهاتف.",
        content: `<h2>تكامل الأنظمة الذكية المستقلة</h2><p>يتيح إنترنت الأشياء للأجهزة تبادل البيانات واتخاذ قرارات ذكية مستقلة، مثل تعديل درجات حرارة الغرف تلقائياً لتقليل استهلاك الطاقة الكهربائية.</p>`
    },
    {
        id: 20,
        title: "تكنولوجيا الـ Blockchain بعيداً عن العملات الرقمية: الاستخدامات الحقيقية",
        category: "التكنولوجيا",
        date: "2026-03-29",
        readTime: "9 دقائق",
        img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500",
        excerpt: "كيف تساهم دفاتر الحسابات اللامركزية في توثيق العقود الذكية وحماية سلاسل التوريد من التلاعب.",
        content: `<h2>الأمان والشفافية اللامركزية المطلقة</h2><p>تتميز البلوكشين باستحالة تعديل البيانات بعد تسجيلها، مما يجعلها مثالية لتوثيق الهويات الرقمية، وعمليات التصويت الإلكتروني، وإدارة السجلات الطبية بكفاءة عالية وحماية تامة.</p>`
    },

    // 5. قسم الأمن السيبراني (5 مقالات)
    {
        id: 21,
        title: "مبادئ الأمن السيبراني وحماية هويتك الرقمية من الاختراق",
        category: "الأمن السيبراني",
        date: "2026-05-13",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500",
        excerpt: "قواعد ذهبية لإنشاء كلمات مرور قوية وتفعيل التحقق الثنائي لحماية حساباتك البنكية والشخصية.",
        content: `<h2>خط الدفاع الأول: الوعي الرقمي</h2><p>الهجمات السيبرانية لا تستهدف الثغرات البرمجية فقط، بل تستهدف العنصر البشري عبر الهندسة الاجتماعية. تفعيل المصادقة الثنائية (2FA) يحميك من أغلب محاولات الاختراق المتقدمة.</p>`
    },
    {
        id: 22,
        title: "ما هو الهجوم ببرمجيات الفدية (Ransomware) وكيف تحمي شركتك؟",
        category: "الأمن السيبراني",
        date: "2026-05-04",
        readTime: "9 دقائق",
        img: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=500",
        excerpt: "تحليل لأخطر أنواع البرمجيات الخبيثة التي تشفر البيانات الحساسة وتطالب بمبالغ مالية لفكها.",
        content: `<h2>النسخ الاحتياطي الدوري وسيلة النجاة الوحيدة</h2><p>الحل الأمثل لمواجهة برمجيات الفدية هو الاحتفاظ بنسخ احتياطية معزولة تماماً عن الشبكة الرئيسية (Offline Backups) لتتمكن من استعادة البيانات دون الرضوخ للابتزاز المالي للهاكرز.</p>`
    },
    {
        id: 23,
        title: "دليلك لفهم اختبار الاختراق (Penetration Testing) وأدوات الهكر الأخلاقي",
        category: "الأمن السيبراني",
        date: "2026-04-24",
        readTime: "10 دقائق",
        img: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=500",
        excerpt: "استعراض لكيفية فحص الأنظمة والبحث عن الثغرات الأمنية قبل أن يستغلها المخترقون الأشرار.",
        content: `<h2>خطوات اختبار الاختراق المنظم</h2><p>يبدأ الهكر الأخلاقي بجمع المعلومات (Reconnaissance)، ثم فحص المنافذ والمنافذ المفتوحة، تليها مرحلة استغلال الثغرات وتوثيقها لتقديم تقرير أمني شامل لسد الثغرات المكتشفة وتأمين النظام.</p>`
    },
    {
        id: 24,
        title: "مخاطر شبكات الواي فاي العامة (Public Wi-Fi) وكيف تحمي بياناتك عبر الـ VPN",
        category: "الأمن السيبراني",
        date: "2026-04-11",
        readTime: "6 دقائق",
        img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500",
        excerpt: "تعرف على هجمات 'رجل في المنتصف' وكيف يقوم الهاكرز بالتنصت على بياناتك المرتبطة بالشبكات المفتوحة.",
        content: `<h2>تشفير حركة المرور الرقمية بالكامل</h2><p>عند استخدام شبكة عامة في مقهى أو مطار، يجب تشغيل تطبيق VPN موثوق يقوم بتشفير حزم البيانات المتبادلة، مما يمنع أي طرف ثالث من قراءة كلمات مرورك أو تصفحك الخصوصي.</p>`
    },
    {
        id: 25,
        title: "الهندسة الاجتماعية (Social Engineering): كيف يتم اختراق العقول برمجياً؟",
        category: "الأمن السيبراني",
        date: "2026-03-27",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=500",
        excerpt: "أساليب الخداع النفسي والتصيد الاحتيالي (Phishing) التي يستخدمها المخترقون لسرقة الحسابات الاحترافية.",
        content: `<h2>كشف رسائل التصيد الاحتيالي المجهولة</h2><p>تأكد دائماً من اسم النطاق (Domain) لبريد المرسل، ولا تقم بالنقر على أي روابط تطلب منك تحديث بياناتك البنكية أو كلمات المرور بشكل مفاجئ وضاغط نفسياً.</p>`
    },

    // 6. مسارات تكميلية للوصول لـ 30 مقالاً (التعلم والعمل الحر والمشاريع الرقمية)
    {
        id: 26,
        title: "كيف تبني هوية رقمية احترافية كمطور مستقل على لينكد إن لتجذب الشركات",
        category: "البرمجة",
        date: "2026-05-14",
        readTime: "7 دقائق",
        img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=500",
        excerpt: "تحسين ملفك الشخصي واستعراض مهاراتك البرمجية للحصول على عروض عمل دولية وعقود ممتازة عن بعد.",
        content: `<h2>تحسين محركات البحث الشخصية لـ LinkedIn SEO</h2><p>كتابة كلمات مفتاحية دقيقة في العنوان (Headline) وقسم نبذة (About) تجعل ملفك يظهر في مقدمة نتائج بحث مسؤولي التوظيف في الشركات التقنية الكبرى عالمياً ومحلياً.</p>`
    },
    {
        id: 27,
        title: "أفضل 5 منصات للتعليم الذاتي ودراسة الكورسات الأكاديمية مجاناً",
        category: "التكنولوجيا",
        date: "2026-05-09",
        readTime: "6 دقائق",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500",
        excerpt: "شرح للاستفادة من منصات Coursera و edX و Udacity والحصول على دعم مالي كامل لشهاداتك.",
        content: `<h2>الدعم المالي المتاح للطلاب العرب</h2><p>تقدم أغلب المنصات العالمية خيار 'Financial Aid'، حيث يمكنك ملء نموذج يشرح وضعك المالي للحصول على الكورسات والشهادات المعتمدة مجاناً 100% وبسهولة تامة.</p>`
    },
    {
        id: 28,
        title: "أفكار مشاريع رقمية ناشئة للمبتدئين برأس مال أقل من 100 دولار",
        category: "الربح من الإنترنت",
        date: "2026-04-29",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500",
        excerpt: "نماذج عملية مثل بيع التصاميم الجاهزة، إنشاء النشرات البريدية المدفوعة، والوكالات الرقمية المصغرة.",
        content: `<h2>إطلاق وكالة تقديم خدمات رقمية مصغرة</h2><p>يمكنك بناء موقع بسيط يعرض خدمات تصميم أو كتابة محتوى، والاتفاق مع مستقلين محترفين لتنفيذها بأسعار أقل، لتربح أنت الفارق المالي كمدير للمشروع التقني الاحترافي.</p>`
    },
    {
        id: 29,
        title: "إدارة الوقت والإنتاجية أثناء العمل الحر من المنزل وتجنب الاحتراق النفسي",
        category: "الربح من الإنترنت",
        date: "2026-04-14",
        readTime: "7 دقائق",
        img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500",
        excerpt: "استخدام تقنية البومودورو وتنظيم بيئة العمل المكتبية لفصل حياتك الشخصية عن التزامات عملك المهنية.",
        content: `<h2>تنظيم جدول المهام اليومي بدقة</h2><p>العمل الحر يتطلب انضباطاً ذاتياً صارماً. استخدام تطبيقات مثل Notion أو Trello يساعدك في تتبع تسليم المشاريع للعملاء دون الوقوع في فخ التسويف والضغط العصبي المستمر.</p>`
    },
    {
        id: 30,
        title: "كيف تبدأ في مجال تحليل البيانات (Data Analysis) وما هي الأدوات المطلوبة؟",
        category: "الذكاء الاصطناعي",
        date: "2026-03-25",
        readTime: "9 دقائق",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500",
        excerpt: "دليلك لاحتراف Excel المتقدم، لغة SQL، وأدوات Power BI لاستخراج الرؤى الإحصائية لدعم اتخاذ القرار.",
        content: `<h2>أهمية البيانات في توجيه الشركات الحديثة</h2><p>محلل البيانات يمتلك القدرة على تحويل الأرقام الصامتة إلى تقارير تفاعلية بصرية تساعد الإدارة العليا على زيادة المبيعات وتقليل النفقات التشغيلية للمشروع.</p>`
    }
];

// ==========================================
// قاعدة بيانات الخدمات الست المفصلة (Services)
// ==========================================
const servicesDatabase = [
    { icon: "fa-laptop-code", title: "إنشاء المواقع الإلكترونية الاحترافية", desc: "تصميم وبناء مواقع متجاوبة وسريعة جداً باستخدام أحدث التقنيات البرمجية المتوافقة مع شروط الأمان وسيو جوجل لتصدر النتائج وتأمين القبول في أدسينس." },
    { icon: "fa-pen-fancy", title: "كتابة وتطوير المحتوى التقني الحصري", desc: "تأليف مقالات طويلة ومتعمقة في مجالات التكنولوجيا والبرمجة باللغة العربية الفصحى، خالية تماماً من النسخ لزيادة ولاء الزوار ومعدل بقائهم في موقعك." },
    { icon: "fa-bezier-curve", title: "تصميم واجهات المستخدم (UI/UX)", desc: "تخطيط وبناء واجهات التطبيقات والمواقع بأسلوب عصري يضمن تجربة مستخدم سلسة، جذابة ومريحة للعين لرفع معدلات التحويل والمبيعات الرقمية." },
    { icon: "fa-user-astronaut", title: "الاستشارات التقنية الشاملة للمشاريع", desc: "نقدم لك دليلاً وخارطة طريق لاختيار أفضل البنى التحتية البرمجية، الخوادم السحابية، والاستراتيجيات التكنولوجية الملائمة لحجم ميزانية مشروعك الناشئ." },
    { icon: "fa-graduation-cap", title: "التدريب والتأهيل الرقمي المتقدم", desc: "جلسات تدريبية مكثفة وعملية للأفراد والفرق لشرح آليات البرمجة الحديثة، التسويق بالعمولة، وإدارة المدونات والمنصات التكنولوجية بكفاءة عالية." },
    { icon: "fa-robot", title: "حلول وأتمتة الذكاء الاصطناعي للمؤسسات", desc: "دمج نماذج الذكاء الاصطناعي ولغات البرمجة لأتمتة خدمة العملاء، توليد التقارير الذكية، ورفع الطاقة الإنتاجية لشركتك بأقل التكاليف وبسرعة فائقة." }
];

// ==========================================
// محرك التحكم والتشغيل الديناميكي (Core Logic)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavbar();
    renderHomePageFeatured();
    renderBlogPage(articlesDatabase);
    renderServicesPage();
    initFaq();
    initSearchAndFilter();
});

// 1. نظام التنقل السريع والسلس بين الصفحات (SPA Routing)
function navigateTo(pageId) {
    // إغلاق قائمة الموبايل تلقائياً عند النقر
    document.getElementById("navMenu").classList.remove("open");
    
    // إخفاء جميع الأقسام
    const sections = document.querySelectorAll(".page-section");
    sections.forEach(sec => sec.classList.remove("active-page"));

    // تحديث روابط القائمة النشطة
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => link.classList.remove("active"));

    // إظهار الصفحة المستهدفة
    if (pageId === 'home') {
        document.getElementById("homePage").classList.add("active-page");
        setTargetNavLink('الرئيسية');
    } else if (pageId === 'blog') {
        document.getElementById("blogPage").classList.add("active-page");
        setTargetNavLink('المدونة');
    } else if (pageId === 'services') {
        document.getElementById("servicesPage").classList.add("active-page");
        setTargetNavLink('خدماتنا');
    } else if (pageId === 'about') {
        document.getElementById("aboutPage").classList.add("active-page");
        setTargetNavLink('من نحن');
    } else if (pageId === 'contact') {
        document.getElementById("contactPage").classList.add("active-page");
        setTargetNavLink('اتصل بنا');
    } else if (pageId === 'single-post') {
        document.getElementById("singlePostPage").classList.add("active-page");
    }
    
    // إعادة التمرير لأعلى الصفحة بسلاسة
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setTargetNavLink(text) {
    const links = document.querySelectorAll(".nav-link");
    links.forEach(l => {
        if(l.textContent.includes(text)) l.classList.add("active");
    });
}

// 2. إدارة وتفعيل القائمة على الهواتف الذكية
function initNavbar() {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navMenu = document.getElementById("navMenu");
    
    mobileMenuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });
}

// 3. التحكم في الوضع الليلي (Dark Mode) وحفظ التفضيلات
function initTheme() {
    const themeToggle = document.getElementById("themeToggle");
    const currentTheme = localStorage.getItem("theme") || "light";
    
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener("click", () => {
        let theme = document.documentElement.getAttribute("data-theme");
        let newTheme = (theme === "dark") ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector("#themeToggle i");
    if(theme === "dark") {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
}

// 4. عرض المقالات المميزة في الصفحة الرئيسية (أول 3 مقالات كنموذج)
function renderHomePageFeatured() {
    const container = document.getElementById("featuredArticles");
    container.innerHTML = "";
    const featured = articlesDatabase.slice(0, 3);

    featured.forEach(art => {
        container.appendChild(createArticleCard(art));
    });
}

// 5. بناء وعرض المقالات الـ 30 كاملة في صفحة المدونة
function renderBlogPage(articlesList) {
    const container = document.getElementById("blogArticlesContainer");
    container.innerHTML = "";

    if(articlesList.length === 0) {
        container.innerHTML = "<p class='no-results'>عذراً، لم يتم العثور على مقالات تطابق بحثك الحالي.</p>";
        return;
    }

    articlesList.forEach(art => {
        container.appendChild(createArticleCard(art));
    });
}

// تابع مساعد لبناء بطاقة المقال الهيكلية المتوافقة مع السيو
function createArticleCard(art) {
    const card = document.createElement("div");
    card.className = "article-card";
    
    card.innerHTML = `
        <img src="${art.img}" alt="${art.title}" class="article-img" loading="lazy">
        <div class="article-body">
            <span class="article-category">${art.category}</span>
            <h3 class="article-title">${art.title}</h3>
            <p class="article-excerpt">${art.excerpt}</p>
            <div class="article-meta">
                <span><i class="far fa-calendar-alt"></i> ${art.date}</span>
                <span><i class="far fa-clock"></i> وقت القراءة: ${art.readTime}</span>
            </div>
            <button class="btn btn-primary" style="margin-top:15px; font-size:14px; padding:8px 15px;" onclick="viewFullPost(${art.id})">اقرأ المقال كاملاً</button>
        </div>
    `;
    return card;
}

// 6. نظام عرض تفاصيل المقال الفردي الطويل والكامل لقراءته (Full Post View)
function viewFullPost(postId) {
    const article = articlesDatabase.find(a => a.id === postId);
    if(!article) return;

    const container = document.getElementById("singlePostContent");
    container.innerHTML = `
        <span class="article-category" style="font-size:14px; font-weight:bold;">التصنيف: ${article.category}</span>
        <h1 style="margin:15px 0; font-weight:900;">${article.title}</h1>
        <div class="post-meta-detailed">
            <span><i class="far fa-user"></i> الكاتب: إدارة ELQADERY.DIV</span>
            <span><i class="far fa-calendar-alt"></i> تاريخ النشر: ${article.date}</span>
            <span><i class="far fa-eye"></i> عداد القراءة: تم تصفحه أكثر من 1,240 مرة</span>
        </div>
        <hr style="border:0; border-top:1px solid var(--border-color); margin-bottom:30px;">
        <div class="post-main-content">
            ${article.content}
        </div>
        <div class="share-box" style="margin-top:40px; padding:20px; background-color:var(--bg-primary); border-radius:8px; text-align:center;">
            <p style="font-weight:bold; margin-bottom:10px;">شارك هذا المقال التعليمي الحصري مع أصدقائك لتعميم الفائدة:</p>
            <div class="social-icons" style="justify-content:center;">
                <a href="https://twitter.com" target="_blank"><i class="fab fa-twitter"></i></a>
                <a href="https://facebook.com" target="_blank"><i class="fab fa-facebook-f"></i></a>
                <a href="https://linkedin.com" target="_blank"><i class="fab fa-linkedin-in"></i></a>
            </div>
        </div>
    `;
    navigateTo('single-post');
}

// 7. محرك البحث والفلترة الذكي والسريع داخل المقالات
function initSearchAndFilter() {
    const searchInput = document.getElementById("blogSearchInput");
    const tags = document.querySelectorAll("#filterTags .tag");
    
    let currentCategory = "all";
    let currentSearchTerm = "";

    function filterArticles() {
        const filtered = articlesDatabase.filter(art => {
            const matchesCategory = (currentCategory === "all" || art.category === currentCategory);
            const matchesSearch = art.title.toLowerCase().includes(currentSearchTerm) || 
                                  art.excerpt.toLowerCase().includes(currentSearchTerm);
            return matchesCategory && matchesSearch;
        });
        renderBlogPage(filtered);
    }

    searchInput.addEventListener("input", (e) => {
        currentSearchTerm = e.target.value.toLowerCase().trim();
        filterArticles();
    });

    tags.forEach(tag => {
        tag.addEventListener("click", () => {
            tags.forEach(t => t.classList.remove("active"));
            tag.classList.add("active");
            currentCategory = tag.getAttribute("data-category");
            filterArticles();
        });
    });
}

// 8. بناء وحقن صفحة الخدمات الاحترافية الست بالتفصيل
function renderServicesPage() {
    const container = document.getElementById("servicesContainer");
    container.innerHTML = "";

    servicesDatabase.forEach(ser => {
        const card = document.createElement("div");
        card.className = "service-card";
        card.innerHTML = `
            <i class="fas ${ser.icon}" style="font-size:35px; color:var(--primary-color);"></i>
            <h3>${ser.title}</h3>
            <p style="color:var(--text-muted); font-size:15px; text-align:justify;">${ser.desc}</p>
            <button class="btn btn-secondary" style="margin-top:20px; font-size:13px; padding:6px 12px;" onclick="navigateTo('contact')">طلب الخدمة الآن</button>
        `;
        container.appendChild(card);
    });
}

// 9. تشغيل وتحريك قسم الأسئلة الشائعة (Accordion)
function initFaq() {
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");
            faqItems.forEach(i => i.classList.remove("open"));
            if(!isOpen) item.classList.add("open");
        });
    });
}

// 10. معالجة وحفظ مدخلات النشرة البريدية ونموذج الاتصال (تأكيدات وهمية ذكية)
function handleSubscribe(event) {
    event.preventDefault();
    alert("شكراً لثقتك واشتراكك! تم تسجيل بريدك الإلكتروني بنجاح في نشرة ELQADERY.DIV البريدية وسوف تصلك أولى رسائلنا التعليمية قريباً.");
    event.target.reset();
}

function handleContactSubmit(event) {
    event.preventDefault();
    alert("تم استلام رسالتك وتفاصيل طلبك بنجاح! سيقوم مستشارنا التقني بمراجعة طلبك والتواصل معك عبر البريد الإلكتروني خلال أقل من 24 ساعة.");
    event.target.reset();
}