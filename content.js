/* =====================================================================
   MILA & KANZ STORIES — THIS IS THE ONLY FILE YOU NEED TO EDIT
   هذا هو الملف الوحيد الذي تحتاجين إلى تعديله

   Rules / القواعد:
   1. Change only the words between "quotes".  غيّري فقط الكلام بين علامتي التنصيص
   2. Keep the commas and brackets.            حافظي على الفواصل والأقواس
   3. "en" = English, "ar" = العربية
   ===================================================================== */

window.SITE = {

  /* ---------- 1. SOCIAL MEDIA LINKS / روابط التواصل ---------- */
  social: {
    facebook:  "https://www.facebook.com/share/1FUv4vruns/",
    instagram: "https://www.instagram.com/norma_jaber2/"
  },

  /* ---------- 2. STORY BOOKS / القصص ----------
     To add a story: copy one block from { to }, paste it, then change it.
     Put the cover picture inside the "images" folder.

     price:
       pdf:   ""  -> shows "Ask us for the price"
       pdf:   "5 $"  -> shows 5 $
     printed:
       null  -> printed book not offered (hidden)
       ""    -> printed book offered, price on request
       "12 $" -> printed book with price
  ---------------------------------------------------- */
  books: [
    {
      cover: "images/cover-warmth-box.webp",
      coverLanguage: "ar",
      title: {
        en: "The Warmth Box: a story of Mila and Kanz",
        ar: "صندوق الدفء: حكاية ميلا وكنز"
      },
      description: {
        en: "On a snowy winter day, Mila and Kanz fill a box with warm things for a family in need, and Kanz gives her favorite wool hat.",
        ar: "في يوم شتوي ثلجي، تملأ ميلا وكنز صندوقاً بأشياء دافئة لعائلة محتاجة، وتتبرّع كنز بقبّعتها الصوفية المفضّلة."
      },
      values: {
        en: ["Kindness", "Generosity", "Caring for others"],
        ar: ["اللطف", "العطاء", "الاهتمام بالآخرين"]
      },
      price: { pdf: "", printed: null }
    },
    {
      cover: "images/cover-chocolate-custard.webp",
      coverLanguage: "ar",
      title: {
        en: "The Secret of Chocolate Custard at Grandma Norma's",
        ar: "سرّ الكاسترد بالشوكولاتة عند الجدة نورما"
      },
      description: {
        en: "Come into Grandma Norma's kitchen, where a whisk, a bowl of chocolate and two curious little helpers are waiting.",
        ar: "ادخلوا مطبخ الجدة نورما، حيث تنتظركم خفّاقة، ووعاء من الشوكولاتة، ومساعدتان صغيرتان يملؤهما الفضول."
      },
      values: { en: [], ar: [] },   /* add the lessons, e.g. en: ["Sharing"], ar: ["المشاركة"] */
      price: { pdf: "", printed: null }
    },
    {
      cover: "images/cover-green-world.webp",
      coverLanguage: "ar",
      title: {
        en: "Mila and Kareem: Little Hands Create a Green World",
        ar: "ميلا وكريم… أيدٍ صغيرة تصنع عالماً أخضر"
      },
      description: {
        en: "Mila and Kareem plant a little seedling and look after it, and discover that small hands can do something good for nature.",
        ar: "يزرع ميلا وكريم شتلة صغيرة ويعتنيان بها، ويكتشفان أنّ الأيدي الصغيرة قادرة على صنع الخير للطبيعة."
      },
      values: {
        en: ["Cooperation", "Patience", "Responsibility", "Love for nature"],
        ar: ["التعاون", "الصبر", "المسؤولية", "حبّ الطبيعة"]
      },
      price: { pdf: "", printed: null }
    },
    {
      cover: "images/cover-tall-tower.webp",
      coverLanguage: "en",
      title: {
        en: "Mila & Kanz and the Very Tall Tower",
        ar: "ميلا وكنز والبرج العالي جداً"
      },
      description: {
        en: "Kanz wants to build a very tall tower, but down it tumbles. Mila comes to help, and together they try again.",
        ar: "تريد كنز أن تبني برجاً عالياً جداً، لكنّه يقع. فتأتي ميلا لتساعدها، وتحاولان معاً من جديد."
      },
      values: {
        en: ["Friendship", "Cooperation", "Caring for others"],
        ar: ["الصداقة", "التعاون", "الاهتمام بالآخرين"]
      },
      price: { pdf: "", printed: null }
    },
    {
      cover: "images/cover-family-warmth.webp",
      coverLanguage: "ar",
      title: {
        en: "The Warmth of Family",
        ar: "دفء العائلة"
      },
      description: {
        en: "A winter evening by the fire, a big storybook, and the people we love sitting close.",
        ar: "أمسية شتوية قرب المدفأة، وكتاب حكايات كبير، وأحبّة يجلسون متقاربين."
      },
      values: { en: [], ar: [] },
      price: { pdf: "", printed: null }
    },
    {
      /* PLACEHOLDER: replace with your next book, or delete this whole block */
      placeholder: true,
      cover: "",
      title: { en: "Your next story goes here", ar: "مكان قصتكِ القادمة" },
      description: {
        en: "Placeholder for a new book. Add its cover and a short description.",
        ar: "مكان مؤقت لكتاب جديد. أضيفي غلافه ووصفاً قصيراً."
      },
      values: { en: [], ar: [] },
      price: { pdf: null, printed: null }
    }
  ],

  /* ---------- 3. READERS' COMMENTS / آراء القرّاء ----------
     Replace with REAL comments only (ask permission first),
     then change  sample: true  to  sample: false
  ---------------------------------------------------------- */
  testimonials: [
    {
      sample: true,
      text: { en: "A space for a parent to say what their child enjoyed in a story.",
              ar: "مكان ليكتب فيه أحد الوالدين ما أحبّه طفله في القصة." },
      name: { en: "Parent's name", ar: "اسم الأم أو الأب" }
    },
    {
      sample: true,
      text: { en: "A space for a grandparent to share a storytime moment.",
              ar: "مكان ليشارك فيه جدّ أو جدّة لحظة من وقت الحكاية." },
      name: { en: "Grandparent's name", ar: "اسم الجدّ أو الجدّة" }
    },
    {
      sample: true,
      text: { en: "A space for a teacher or reader to describe the value a child discovered.",
              ar: "مكان ليصف فيه معلّم أو قارئ القيمة التي اكتشفها طفل." },
      name: { en: "Reader's name", ar: "اسم القارئ" }
    }
  ],

  /* ---------- 4. ALL PAGE TEXT / نصوص الصفحة ---------- */
  text: {
    en: {
      pageTitle: "Mila & Kanz Stories | Illustrated stories for ages 3–6",
      pageDescription: "Gentle illustrated children's stories by Grandma Norma about kindness, sharing, friendship, nature and imagination. For ages 3–6.",
      skip: "Skip to content",
      brand: "Mila & Kanz Stories",
      tagline: "Every little story begins with a big love.",
      nav: { home: "Home", about: "About Me", aboutShort: "About", stories: "Our Stories", storiesShort: "Stories", values: "Our Values", reviews: "Reviews", orders: "Orders & Prices", ordersShort: "Orders", menu: "Menu", close: "Close" },

      heroText: "Welcome to Mila & Kanz Stories, a little world of imagination, friendship, kindness, and beautiful childhood memories.",
      heroStories: "Discover Our Stories",
      heroMeet: "Meet Grandma Norma",
      heroAlt: "Illustration of Grandma Norma in a pink headscarf hugging Mila, in a white dress, and Kanz, in a red dress, beside the sea and pink flowers",
      heroCaption: "Grandma Norma with Mila and Kanz",

      aboutTitle: "Behind every story, there is a grandmother's love.",
      about: [
        "Hello, I'm Norma.",
        "I am a grandmother, a storyteller, and a dreamer.",
        "My journey into children's storytelling began with two very special little girls: my granddaughters, Mila and Kanz.",
        "I started creating stories for them because I wanted to see their smiles, share special moments, and turn everyday experiences into little adventures.",
        "With every story, I hope to give children more than entertainment. I want to help them discover kindness, learn to share, care for others, appreciate friendship, and love the beautiful world around them.",
        "What began as a grandmother's gift to her two granddaughters has grown into a dream: sharing these little stories with children everywhere.",
        "Because I believe that small stories can teach big lessons, and that the happiest childhood memories are made with love."
      ],
      signature: "With love, Grandma Norma",

      girlsTitle: "Two little girls. A thousand little adventures.",
      girlsText: [
        "Mila and Kanz are where these stories begin. Their curiosity, their imagination and their joy turn an ordinary day into something to tell.",
        "A game in the garden, a new discovery, a moment between friends: each one can grow into a story about learning something together."
      ],
      mila: "Mila",
      kanz: "Kanz",

      storiesTitle: "Step into our little world of stories.",
      storiesIntro: "Picture stories for children aged 3–6, made to be read together.",
      ages: "Ages 3–6",
      lessons: "Children discover",
      lessonsMissing: "Placeholder: lessons to be added",
      discover: "Discover This Story",
      discoverAbout: "Discover this story: ",
      coverAlt: "Book cover: ",
      coverSoon: "Cover coming here",

      valuesTitle: "Little stories. Big lessons for little hearts.",
      valuesIntro: "Children meet these values naturally, by following characters through small adventures and everyday moments.",
      values: [
        { name: "Love & Kindness", text: "A gentle word or a hug shows a child how kindness feels." },
        { name: "Sharing & Generosity", text: "When characters share a toy or a treat, the joy grows for everyone." },
        { name: "Caring for Others", text: "Noticing that a friend is sad is the first step to helping." },
        { name: "Friendship & Cooperation", text: "What is hard to do alone becomes possible together." },
        { name: "Love for Nature", text: "Watering a seedling teaches patience and respect for living things." },
        { name: "Imagination & Creativity", text: "A few blocks or a kitchen bowl can open a whole new world." }
      ],

      reviewsTitle: "Kind words that make our stories even more special.",
      reviewsNote: "Real comments from our readers will appear here. The examples below are samples.",
      sampleLabel: "Sample, not a real review",

      ordersTitle: "Bring a little storytime magic home.",
      ordersIntro: "Our stories are available as digital PDF books. Choose a story, then send us a message on Facebook or Instagram to order it.",
      pdf: "Digital PDF book",
      printed: "Printed book",
      priceAsk: "Ask us for the price",
      orderFacebook: "Order on Facebook",
      orderInstagram: "or on Instagram",
      orderStory: "Story: ",

      connectTitle: "Let's share the magic of stories.",
      connectText: "Follow Mila & Kanz Stories for new adventures, illustrated stories, little lessons, and beautiful childhood moments.",
      followFacebook: "Follow on Facebook",
      followInstagram: "Follow on Instagram",

      footerText: "Illustrated stories for children aged 3–6, made with a grandmother's love.",
      copyright: "© Mila & Kanz Stories"
    },

    ar: {
      pageTitle: "حكايات ميلا وكنز | قصص مصوّرة للأطفال من ٣ إلى ٦ سنوات",
      pageDescription: "قصص أطفال مصوّرة لطيفة من الجدة نورما عن اللطف والمشاركة والصداقة والطبيعة والخيال، للأعمار من ٣ إلى ٦ سنوات.",
      skip: "انتقل إلى المحتوى",
      brand: "حكايات ميلا وكنز",
      tagline: "كلّ حكاية صغيرة تبدأ بحبّ كبير.",
      nav: { home: "الرئيسية", about: "من أنا", aboutShort: "من أنا", stories: "قصصنا", storiesShort: "القصص", values: "قيمنا", reviews: "آراء القرّاء", orders: "الطلب والأسعار", ordersShort: "الطلب", menu: "القائمة", close: "إغلاق" },

      heroText: "أهلاً بكم في حكايات ميلا وكنز، عالم صغير من الخيال والصداقة واللطف وذكريات الطفولة الجميلة.",
      heroStories: "اكتشفوا قصصنا",
      heroMeet: "تعرّفوا إلى الجدة نورما",
      heroAlt: "رسم للجدة نورما بحجاب وردي وهي تحتضن ميلا بفستان أبيض وكنز بفستان أحمر، قرب البحر والأزهار الوردية",
      heroCaption: "الجدة نورما مع ميلا وكنز",

      aboutTitle: "وراء كلّ حكاية حبُّ جدّة.",
      about: [
        "مرحباً، أنا نورما.",
        "أنا جدّة، وراوية حكايات، وصاحبة أحلام.",
        "بدأت رحلتي مع قصص الأطفال بفضل طفلتين غاليتين جداً: حفيدتيّ ميلا وكنز.",
        "بدأتُ أؤلّف لهما الحكايات لأنني أردتُ أن أرى ابتسامتيهما، وأن نتشارك لحظات مميّزة، وأن أحوّل تفاصيل يومنا إلى مغامرات صغيرة.",
        "ومع كلّ قصة، أتمنى أن أقدّم للأطفال ما هو أكثر من التسلية. أريد أن أساعدهم على اكتشاف اللطف، وتعلّم المشاركة، والاهتمام بالآخرين، وتقدير الصداقة، وحبّ العالم الجميل من حولهم.",
        "ما بدأ هديّةً من جدّة إلى حفيدتيها كبر حتى صار حلماً: أن تصل هذه الحكايات الصغيرة إلى الأطفال في كلّ مكان.",
        "فأنا أؤمن بأنّ الحكايات الصغيرة تعلّم دروساً كبيرة، وأنّ أسعد ذكريات الطفولة تُصنع بالحبّ."
      ],
      signature: "مع حبّي، الجدة نورما",

      girlsTitle: "طفلتان صغيرتان، وألف مغامرة صغيرة.",
      girlsText: [
        "من ميلا وكنز تبدأ هذه الحكايات. ففضولهما وخيالهما وفرحهما يجعل من اليوم العاديّ شيئاً يستحقّ أن يُروى.",
        "لعبة في الحديقة، أو اكتشاف جديد، أو لحظة بين الأصدقاء: كلّ واحدة منها قد تكبر لتصير قصة عن تعلّم شيء معاً."
      ],
      mila: "ميلا",
      kanz: "كنز",

      storiesTitle: "ادخلوا عالم حكاياتنا الصغير.",
      storiesIntro: "قصص مصوّرة للأطفال من ٣ إلى ٦ سنوات، لنقرأها معاً.",
      ages: "من ٣ إلى ٦ سنوات",
      lessons: "يكتشف الأطفال",
      lessonsMissing: "مكان مؤقت: ستُضاف القيم",
      discover: "اكتشفوا هذه القصة",
      discoverAbout: "اكتشفوا قصة: ",
      coverAlt: "غلاف قصة: ",
      coverSoon: "هنا يوضع الغلاف",

      valuesTitle: "حكايات صغيرة، ودروس كبيرة لقلوب صغيرة.",
      valuesIntro: "يتعرّف الأطفال إلى هذه القيم بعفويّة، وهم يرافقون الشخصيات في مغامرات صغيرة ومواقف من الحياة اليومية.",
      values: [
        { name: "الحبّ واللطف", text: "كلمة رقيقة أو عناق دافئ يعلّمان الطفل كيف يكون اللطف." },
        { name: "المشاركة والعطاء", text: "حين تتشارك الشخصيات لعبةً أو حلوى، يكبر الفرح عند الجميع." },
        { name: "الاهتمام بالآخرين", text: "أن نلاحظ حزن صديق هو أول خطوة لمساعدته." },
        { name: "الصداقة والتعاون", text: "ما يصعب علينا وحدنا يصبح ممكناً حين نعمل معاً." },
        { name: "حبّ الطبيعة", text: "سقاية شتلة صغيرة تعلّم الصبر واحترام الكائنات الحيّة." },
        { name: "الخيال والإبداع", text: "بضعة مكعّبات أو وعاء في المطبخ تفتح عالماً جديداً بأكمله." }
      ],

      reviewsTitle: "كلمات طيّبة تزيد حكاياتنا جمالاً.",
      reviewsNote: "ستظهر هنا آراء حقيقية من قرّائنا. ما يلي أمثلة توضيحية فقط.",
      sampleLabel: "مثال توضيحي، وليس رأياً حقيقياً",

      ordersTitle: "خذوا شيئاً من سحر وقت الحكاية إلى بيتكم.",
      ordersIntro: "قصصنا متوفّرة كتباً رقمية بصيغة PDF. اختاروا القصة، ثم راسلونا على فيسبوك أو إنستغرام لطلبها.",
      pdf: "كتاب رقمي PDF",
      printed: "كتاب مطبوع",
      priceAsk: "اسألونا عن السعر",
      orderFacebook: "اطلبوها عبر فيسبوك",
      orderInstagram: "أو عبر إنستغرام",
      orderStory: "القصة: ",

      connectTitle: "لنتشارك سحر الحكايات.",
      connectText: "تابعوا حكايات ميلا وكنز لتصلكم مغامرات جديدة، وقصص مصوّرة، ودروس صغيرة، ولحظات طفولة جميلة.",
      followFacebook: "تابعونا على فيسبوك",
      followInstagram: "تابعونا على إنستغرام",

      footerText: "قصص مصوّرة للأطفال من ٣ إلى ٦ سنوات، صُنعت بحبّ جدّة.",
      copyright: "© حكايات ميلا وكنز"
    }
  }
};
