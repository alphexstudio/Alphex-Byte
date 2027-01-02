/* =====================================================================
   ADD YOUR DAILY ARTICLES HERE. Copy one block, edit it, save, upload.

   ORDER: add each NEW article at the BOTTOM of the list. The homepage sorts
   by date (newest first). For articles with the same date, the one lower in
   this list is shown first. 'trending' does NOT affect this order.

   slug      REQUIRED, unique. lowercase-words-with-dashes. It becomes the page
             address (article.html?slug=your-slug) AND the file name of the
             full article: articles/your-slug.html
   date      'YYYY-MM-DD' (keep exactly this format, with leading zeros)
   category  'AI', 'Gadgets', 'Tech' or 'Articles'
   title     headline
   summary   one or two lines shown on cards and at the top of the article
   image     cover / thumbnail, e.g. 'images/your-slug/cover.jpg' (16:9, 1600x900)
   featured  true puts it in the Featured section. Featured section shows 4
             cards: featured articles first (newest first), then the newest
             regular articles fill any remaining spots.
   hero      optional. true makes it the FIRST, large Featured card (with
             summary), even if it is older than other featured articles.
             Use it on one article at a time.
   launch    optional. true shows it in "Recent launches" (newest 4 are shown).
             Leave it off for general news.
   trending  1, 2, 3, 4 sets its place in the Trending box only
   author    optional (defaults to Alphex Byte)
   body      optional plain text for a quick text-only story (blank line = new
             paragraph). If you write articles/your-slug.html instead, leave
             this out.
   ===================================================================== */
const ARTICLES = [
  {
    slug: 'motorola-signature-27-india-launch',
    date: '2026-12-08',
    category: 'Tech',
    title: 'Motorola Signature 27 Is Coming to India: 200MP Camera, 7,000mAh Battery and More!',
    summary: 'Motorola Signature 27 arrives in India on December 9 with a 200MP periscope camera, 7,000mAh battery and Snapdragon flagship processor. Here are the key features.',
    image: 'images/motorola-signature-27-india-launch/cover.png',
    featured: false,
    launch: true,
    trending: 3
  },
  {
    slug: 'ai-agent-interoperability-openai-nvidia-microsoft',
    date: '2026-12-08',
    category: 'AI',
    title: 'OpenAI, Nvidia and Microsoft Want AI Agents to Work Together — Here’s What’s Changing',
    summary: 'OpenAI, Nvidia, Microsoft and Notion back Interoperable Context to make AI agent skills, instructions and documents easier to share across platforms.',
    image: 'images/ai-agent-interoperability-openai-nvidia-microsoft/cover.png',
    featured: false,
    trending: 5
  },
  {
    slug: 'nothing-ear-note-ai-earbuds-launch',
    date: '2026-12-08',
    category: 'Gadgets',
    title: 'Nothing Ear (note): AI Earbuds That Record and Summarise Conversations',
    summary: 'Nothing Ear (note) combines wireless earbuds with an AI recording case, cloud transcription and meeting summaries. Here’s how it works.',
    image: 'images/nothing-ear-note-ai-earbuds-launch/cover.png',
    featured: true,
    launch: true,
    trending: 7
  },
  {
    slug: 'best-ai-llm-models-2026',
    date: '2026-12-08',
    category: 'AI',
    title: '10 Best AI LLM Models in 2026: The Top Models Compared',
    summary: 'Explore 10 leading AI LLM models in 2026, including Claude, GPT, Gemini, Grok, DeepSeek, Kimi, Mistral, Qwen and GLM. Compare their capabilities and use cases.',
    image: 'images/best-ai-llm-models-2026/cover.png',
    featured: false,
    trending: 6
  },
  {
    slug: 'samsung-dram-price-hike-2026',
    date: '2026-12-08',
    category: 'Tech',
    title: 'Samsung Reportedly Raises DRAM Prices by 20%: Will Smartphones and Laptops Get More Expensive?',
    summary: 'Samsung has reportedly raised major DRAM contract prices by around 20% in Q4 2026. Here’s why AI demand is tightening memory supply and what it could mean for smartphone and laptop buyers in India.',
    image: 'images/samsung-dram-price-hike-2026/cover.png',
    featured: true,
    trending: 5
  },
  {
    slug: 'aws-sagemaker-hyperpod-studio-update',
    date: '2026-12-08',
    category: 'AI',
    title: 'Amazon Brings AI Training, Model Deployment and Monitoring to SageMaker Studio',
    summary: 'AWS is expanding SageMaker HyperPod capabilities in SageMaker Studio, bringing distributed AI training, model deployment and workload monitoring into a more unified developer experience.',
    image: 'images/aws-sagemaker-hyperpod-studio-update/cover.png',
    featured: false,
    trending: 7
  },
  {
    slug: 'huawei-december-10-global-product-launch',
    date: '2026-12-08',
    category: 'Gadgets',
    title: 'Huawei’s December 10 Launch: Pura X Max Foldable, WATCH Air and 6 More Products',
    summary: 'Huawei is preparing to introduce eight products globally, including the Pura X Max foldable, ultra-thin WATCH Air, FreeBuds 7, new FreeClip earbuds, a tablet and a Wi-Fi mesh router.',
    image: 'images/huawei-december-10-global-product-launch/cover.png',
    featured: true,
    launch: true
  },
  {
  slug: 'oneplus-pad-go-2r-india-launch',
  date: '2026-12-09',
  category: 'Tech',
  title: 'OnePlus Pad Go 2r Launched in India at ₹39,999: Specs, Offers and Sale Date',
  summary: 'OnePlus Pad Go 2r arrives in India with a 2.4K display, 11,000mAh battery and bundled Smart Stylus. Explore its price, offers, specifications and sale date.',
  image: 'images/oneplus-pad-go-2r-india-launch/cover.png',
  featured: false,
  launch: true
},
{
  slug: 'motorola-razr-flex-2027-leak',
  date: '2026-12-09',
  category: 'Tech',
  title: 'Motorola Razr Flex 2027 Leak Reveals Stylus Support, Fast Charging and New Design',
  summary: 'Fresh leaked renders of the Motorola Razr Flex 2027 reveal a book-style foldable design, possible Moto Pen Ultra support, fast charging hints and multiple colour options.',
  image: 'images/motorola-razr-flex-2027/cover.png',
  featured: true,
  trending: 3
},
{
  slug: 'realme-17-ultra-india-launch-confirmed',
  date: '2026-12-10',
  category: 'Tech',
  title: 'Realme 17 Ultra Confirmed for India: Own Your Game Signals a New Gaming Focus',
  summary: 'Realme has confirmed the Realme 17 Ultra for India and introduced its new Own Your Game slogan. Here is what is official, what leaks suggest and what remains unknown.',
  image: 'images/realme-17-ultra-india-launch-confirmed/cover.jpeg',
  featured: false
},
{
  slug: 'infinix-note-70-pro-design-leak',
  date: '2026-12-11',
  category: 'Tech',
  title: 'Infinix Note 70 Pro Leaked Images Show White Design and Bigger Camera Island',
  summary: 'Leaked renders reveal the Infinix Note 70 Pro in white with a larger camera island. Earlier listings suggest a 144Hz display, Snapdragon platform and 7,000mAh battery.',
  image: 'images/infinix-note-70-pro-design-leak/cover.png',
  featured: true,
  trending: 2
},
{
  slug: 'vivo-v80-fe-india-launch',
  date: '2026-12-11',
  category: 'Tech',
  title: 'vivo V80 FE India Launch on December 17: 50MP ZEISS Cameras, 7,000mAh Battery Confirmed',
  summary: 'vivo V80 FE will launch in India on December 17 with a 50MP ZEISS camera system, 7,000mAh battery, 90W charging and a 120Hz OLED display.',
  image: 'images/vivo-v80-fe-india-launch/cover.jpg',
  featured: true
},
{
  slug: 'xiaomi-18-launched-dual-200mp-cameras',
  date: '2026-12-11',
  category: 'Tech',
  title: 'Xiaomi 18 Launched With Dual 200MP Cameras, Snapdragon 8 Elite Gen 6 and 7,250mAh Battery',
  summary: 'Xiaomi 18 has launched in China with dual 200MP Leica cameras, Snapdragon 8 Elite Gen 6, a 7,250mAh battery and 100W fast charging.',
  image: 'images/xiaomi-18-launched-dual-200mp-cameras/cover.png',
  featured: true,
  launch: true
},
{
  slug: 'iqoo-16-16s-india-launch',
  date: '2026-12-11',
  category: 'Tech',
  title: 'iQOO 16 and iQOO 16s Set for India Launch on January 7: Specs, Cameras and What to Expect',
  summary: 'iQOO 16 and iQOO 16s are coming to India on January 7, 2027, with Snapdragon processors, upgraded cameras and long-term software support.',
  image: 'images/iqoo-16-series-india-launch/cover.png',
  featured: true,
  trending: 2
},
{
  slug: "vivo-x500-ultra-global-eec-certification",
  date: "2026-12-11",
  category: "Tech",
  title: "Vivo X500 Ultra Global Variant Spotted on EEC Database: V2660 Certification Details",
  summary: "Vivo's suspected X500 Ultra global variant has appeared in the EEC database under model number V2660. Here's what the certification reveals about its possible international launch.",
  image: "images/vivo-x500-ultra-global-eec-certification/cover.png",
  featured: true,
  trending: 4
},
{
  slug: 'oneplus-turbo-7-series',
  date: '2026-12-11',
  category: 'Tech',
  title: 'OnePlus Turbo 7 and Turbo 7 Pro: Colours, Design and Cooling Fan Revealed',
  summary: 'OnePlus has revealed the Turbo 7 Pro colours, design and Wind God Armour cooling case. Here is what is confirmed and what remains a rumour.',
  image: 'images/oneplus-turbo-7-series/cover.webp',
  featured: true,
  trending: 1
},
{
  slug: "dell-pro-essential-laptops-wildcat-lake",
  date: "2026-12-12",
  category: "Tech",
  title: "Dell Pro Essential 14 and 15 Laptops Arrive with Intel Wildcat Lake Processors",
  summary: "Dell's refreshed Pro Essential 14 and 15 laptops feature Intel Series 3 Core processors, configurable DDR5 memory, SSD storage and updated business-focused designs.",
  image: "images/dell-pro-essential-laptops-wildcat-lake/cover.webp",
  featured: false,
  trending: 2
},
{
  slug: "openai-gpt-6-3-astra-persistent-reasoning",
  date: "2026-12-12",
  category: "AI",
  title: "OpenAI's GPT-6.3 Astra Brings Smarter Coding and Enhanced Audio-Video Capabilities",
  summary: "OpenAI introduces GPT-6.3 Astra with persistent reasoning, native audio input, video understanding and improvements in coding and professional workflows.",
  image: "images/openai-gpt-6-3-astra-persistent-reasoning/cover.webp",
  featured: false,
  trending: 1
},
{
  slug: "india-sim-binding-whatsapp-messaging-apps-2027",
  date: "2026-12-14",
  category: "Tech",
  title: "India Makes SIM Binding Mandatory for New WhatsApp Accounts From January 2027",
  summary: "India's Department of Telecommunications will require messaging apps to verify SIM presence for new registrations from January 1, 2027. Existing accounts will also undergo automated checks, with phased restrictions possible for users who do not comply.",
  image: "images/india-sim-binding-whatsapp-messaging-apps-2027/cover.png",
  featured: false,
  trending: 5
},  
{
  slug: "qualcomm-firewheel-ai-chip-xiaomi-global-phone",
  date: "2026-12-14",
  category: "Tech",
  title: "Qualcomm’s Dedicated AI Chip Could Debut in a Xiaomi Phone Headed for Global Markets",
  summary: "Xiaomi is reportedly developing a global smartphone featuring Qualcomm’s dedicated Firewheel AI coprocessor alongside the Snapdragon 8 Elite Extreme Gen 6. The unconfirmed device could bring more powerful on-device AI, although thermal management remains a major challenge.",
  image: "images/qualcomm-firewheel-ai-chip-xiaomi-global-phone/cover.png",
  featured: false,
  trending: 0
},   
{
  slug: "realme-17-ultra-design-cooling-system-india",
  date: "2026-12-14",
  category: "Tech",
  title: "Realme 17 Ultra Design Revealed Ahead of India Launch; Gaming-Focused Cooling System Teased",
  summary: "Realme has revealed the Realme 17 Ultra in Ultra Red and Ultra Silver, showcasing its metal frame, rear lighting, airflow outlets and Power Pins ahead of its India launch. The chipset, battery, pricing and complete cooling details remain unconfirmed.",
  image: "images/realme-17-ultra-design-cooling-system-india/cover.webp",
  featured: true,
  trendingRank: 1
},
   {
  slug: "lenovo-yoga-tab-gen-2-india-launch",
  date: "2026-12-14",
  category: "Gadgets",
  title: "Lenovo Yoga Tab Gen 2 Launched in India at ₹69,999: 4K 144Hz Display, Dimensity 9500s and 11,000mAh Battery",
  summary: "Lenovo Yoga Tab Gen 2 arrives in India at ₹69,999 with an 11.1-inch 4K 144Hz display, Dimensity 9500s chipset, 11,000mAh battery and Android 17.",
  image: "images/lenovo-yoga-tab-gen-2-india-launch/cover.webp",
  featured: false,
  trending: 1,
  launch: true
},
{
  slug: "samsung-galaxy-s27-pro-camera-bump-leak",
  date: "2026-12-15",
  category: "Tech",
  title: "Samsung Galaxy S27 Pro Leak Reveals 4.26mm Camera Bump",
  summary: "A new CAD-based leak suggests the Samsung Galaxy S27 Pro could have a 4.26mm camera bump, taking its maximum thickness to 12.23mm. The raised lens rings may also leave some desk wobble.",
  image: "images/samsung-galaxy-s27-pro-camera-bump-leak/cover.webp",
  featured: true,
  trending: 1
},
  {
    slug: 'iqoo-15r-price-hike-india-december-2026',
    date: '2026-12-15',
    category: 'Tech',
    title: 'iQOO 15R Price Increased by Up to ₹10,000 in India: Check New Prices',
    summary: 'iQOO has raised the 15R price in India by up to ₹10,000. Check the revised prices, launch-to-current price history, specifications and what buyers should know.',
    image: 'images/iqoo-15r-price-hike-india-december-2026/cover.png',
    featured: true,
    trending: 1
  },
  {
    slug: 'xiaomi-18t-bis-india-december-2026',
    date: '2026-12-15',
    category: 'Tech',
    title: 'Xiaomi 18T India Launch Buzz Grows After BIS Listing: 200MP Leica Camera Tipped',
    summary: 'A Xiaomi model number, 27022PT99I, has appeared in India’s BIS database. See the listing evidence, Xiaomi 18T model-number confusion and leaked specifications.',
    image: 'images/xiaomi-18t-bis-india-december-2026/cover.png',
    featured: true,
    trending: 1
  },
  {
  slug: 'meta-muse-ai-agent-india-launch',
  date: '2026-12-16',
  category: 'AI',
  title: 'Meta Muse AI Agent Is Now Available in India: WhatsApp Integration, Features and More',
  summary: 'Meta brings its Muse personal AI agent to India on iOS and WhatsApp, with nearly 20 local service partners. Here is what it can do, how permissions work and what users should know.',
  image: 'images/meta-muse-ai-agent-india-launch/cover.png',
  featured: true,
  trending: 1
},
{
  slug: 'nvidia-ai-chip-shipments-china-suspension-december-2026',
  date: '2026-12-16',
  category: 'Tech',
  title: 'Nvidia Pauses AI Chip Shipments to China: L20, RTX Pro Models Affected',
  summary: 'Nvidia has reportedly suspended shipments of several AI chips to China, including the L20 and RTX Pro models, while cancelling planned RTX Pro 5500 deliveries and a 256-card system.',
  image: 'images/nvidia-ai-chip-shipments-china-suspension-december-2026/cover.png',
  featured: false,
  trending: 8
},
{
  slug: 'recycled-memory-smartphones-2027-50-million',
  date: '2026-12-16',
  category: 'Tech',
  title: '50 Million Smartphones Could Use Recycled Memory in 2027: What Buyers Need to Know',
  summary: 'Counterpoint Research forecasts over 50 million smartphones with refurbished memory in 2027 as AI demand and rising chip prices push phone makers towards cheaper components. Here is how recycled memory works and what buyers should watch.',
  image: 'images/recycled-memory-smartphones-2027-50-million/cover.png',
  featured: false,
  trending: 9
},
{
  slug: 'motorola-razr-flex-27-january-6-2027',
  date: '2026-12-16',
  category: 'Tech',
  title: 'Motorola Razr Flex 27: January 6 Reveal Confirmed, Leaked Specs and Price',
  summary: 'Motorola has confirmed a January 6, 2027 foldable reveal. Leaks point to the Razr Flex 27 with a wide design, 6.92-inch inner display, dual 50MP cameras and a €1,799 European price.',
  image: 'images/motorola-razr-flex-27-january-6-2027/cover.png',
  featured: true,
  trending: 1
},
{
  slug: 'deepseek-huawei-nvidia-ai-training-december-2026',
  date: '2026-12-16',
  category: 'AI',
  title: 'DeepSeek Confirms AI Model Training on Huawei and NVIDIA Chips',
  summary: 'DeepSeek says its upgraded V4.1-Flash-1214 model was jointly trained using NVIDIA GPUs and Huawei Ascend 950DT accelerators, while leaving the hardware split undisclosed.',
  image: 'images/deepseek-huawei-nvidia-ai-training-december-2026/cover.png',
  featured: false,
  trending: 10
},
{
  slug: 'google-gemini-notebook-immersive-audio-overviews',
  date: '2026-12-17',
  category: 'AI',
  title: 'Google Gemini Notebook Gets a Major Audio Upgrade: AI Summaries Now Sound More Like Podcasts',
  summary: 'Google is bringing Immersive Audio Overviews to Gemini Notebook, adding music, sound effects, multiple speakers and custom styles to AI-generated summaries of your sources.',
  image: 'images/google-gemini-notebook-immersive-audio-overviews/cover.png',
  featured: false,
  trending: 11
},

{
  slug: 'spacex-broadcom-custom-ai-chip-report-musk-denial-december-2026',
  date: '2026-12-17',
  category: 'AI',
  title: 'SpaceX’s AI Chip Plans Hit a Twist: Musk Disputes Report of Broadcom Partnership',
  summary: 'Reuters reports that SpaceX is working with Broadcom on a custom AI chip potentially manufactured by TSMC. Elon Musk has disputed the report, leaving the project unconfirmed.',
  image: 'images/spacex-broadcom-custom-ai-chip-report-musk-denial-december-2026/cover.png',
  featured: false,
  trending: 12
},
{
  slug: 'apple-micron-8-5-billion-lpddr5x-memory-deal-2026',
  date: '2026-12-17',
  category: 'Tech',
  title: 'Apple Locks In $8.5 Billion Micron Memory Deal for Its Future 5G Chips',
  summary: 'Apple and Micron have signed agreements worth around $8.5 billion for LPDDR5X memory made in Virginia for Apple’s in-house 5G modems, with production expected to begin in 2028.',
  image: 'images/apple-micron-8-5-billion-lpddr5x-memory-deal-2026/cover.png',
  featured: false,
  trending: 14
},
{ 
  slug: 'nikon-lithography-technology-bigger-ai-chips',
  date: '2026-12-17',
  category: 'Tech',
  title: 'Nikon’s New Lithography Technology Targets the Hidden Challenge Behind Bigger AI Chips',
  summary: 'Nikon’s DSP-110, a proposed Adaptive Patterning collaboration with Deca and a 0.5 µm development project show how the company is tackling the precision wiring needed for advanced AI-chip packaging.',
  image: 'images/nikon-lithography-technology-bigger-ai-chips/cover.png',
  featured: false,
  trending: 19
},
{
  slug: "vivo-v80-fe-launched-india-price-specifications",
  date: "2026-12-17",
  category: "Tech",
  title: "Vivo V80 FE Goes Official in India With 7,000mAh Battery and 50MP ZEISS Cameras",
  summary: "Vivo’s V80 FE starts at ₹52,999 in India, bringing three 50MP ZEISS cameras, a Dimensity 7400 Turbo chipset, a 120Hz OLED display and 7,000mAh battery. Here’s what buyers get — and what’s missing.",
  image: "images/vivo-v80-fe-launched-india-price-specifications/cover.png",
  featured: true,
  trending: 1,
  launch: true
},
{
  slug: "redmi-note-18-pro-display-durability-launch",
  date: "2026-12-17",
  category: "Tech",
  title: "Redmi Note 18 Pro Teased With 3,500-Nit Display and Extreme Durability Claims",
  summary: "Redmi has teased a 1.5K AMOLED display with 3,500 nits brightness and ambitious durability claims for the Note 18 Pro series ahead of its December 22 China launch. The Pro Max battery and standard model specifications remain unconfirmed leaks.",
  image: "images/redmi-note-18-pro-display-durability-launch/cover.png",
  featured: true,
  trending: 15
},
{
  slug: "oppo-reno-17-india-launch-specifications",
  date: "2026-12-17",
  category: "Tech",
  title: "OPPO Reno 17 India Launch Tipped for January 2027; Reno 17c Could Join the Lineup",
  summary: "OPPO is tipped to bring the Reno 17 and Reno 17c to India in January 2027, while the Reno 17 Pro may skip the market. Here's what leaks suggest about their specifications, expected pricing and possible India lineup.",
  image: "images/oppo-reno-17-india-launch-specifications/cover.png",
  featured: false,
  trending: 14
},
{
  slug: "galaxy-s27-ultra-snapdragon-5-1ghz-leak",
  date: "2026-12-17",
  category: "Tech",
  title: "Samsung’s Next Ultra Could Be a Speed Monster With a 5.1GHz Snapdragon Chip",
  summary: "A new leak claims Samsung’s Galaxy S27 Ultra could use a Galaxy-tuned Snapdragon 8 Elite Extreme Gen 6 processor clocked at up to 5.1GHz. Here’s what the reported speed could mean for performance, heat and battery life.",
  image: "images/galaxy-s27-ultra-snapdragon-5-1ghz-leak/cover.png",
  featured: false,
  trending: 1
},
{
  slug: "oneplus-16-oneplus-17-india-launch-rumour",
  date: "2026-12-18",
  category: "Tech",
  title: "OnePlus 16 and OnePlus 17 May Skip India: What the Latest Report Says",
  summary: "Tipster Yogesh Brar claims OnePlus may skip India launches for both the OnePlus 16 and OnePlus 17. Earlier reports suggested India software testing and launch discussions, while OnePlus has yet to confirm its plans. Here is what is known so far.",
  image: "images/oneplus-16-oneplus-17-india-launch-rumour/cover.png",
  featured: true,
  trending: 0
},
{
  slug: "galaxy-s27-series-may-miss-lpddr6-ufs-5-0-ice-universe",
  date: "2026-12-18",
  category: "Tech",
  title: "Samsung Galaxy S27 Ultra May Miss Two Major Hardware Upgrades, Leak Claims",
  summary: "Ice Universe claims Samsung's entire Galaxy S27 lineup, including the Ultra, could miss LPDDR6 RAM and UFS 5.0 storage. The claim contradicts earlier reports of selective upgrades for premium variants.",
  image: "images/galaxy-s27-series-may-miss-lpddr6-ufs-5-0-ice-universe/cover.png",
  featured: true,
  trending: 1
},
{
  slug: "moto-g-power-2027-design-specifications-leak",
  date: "2026-12-18",
  category: "Tech",
  title: "Moto G Power (2027) Leak Hints at Fabric-Like Back, Dimensity 7300e and 50MP Camera",
  summary: "Leaked renders point to a textured blue design, a redesigned camera island, Dimensity 7300e chipset and 50MP Sony Lytia main camera. Battery, price and launch details remain unknown.",
  image: "images/moto-g-power-2027-design-specifications-leak/cover.png",
  featured: false,
  trending: 9
},
{
  slug: "huawei-2-million-ai-chips-2027-hbm-shortage",
  date: "2026-12-19",
  category: "AI",
  title: "Huawei Targets 2 Million AI Chips in 2027, but HBM Shortages Could Derail the Plan",
  summary: "Huawei is reportedly targeting more than 2 million AI-chip shipments in 2027. But limited high-bandwidth memory supplies and advanced chipmaking constraints could make the goal difficult to reach.",
  image: "images/huawei-2-million-ai-chips-2027-hbm-shortage/cover.png",
  featured: false,
  trending: 4
},
{
  slug: "google-pixel-11a-specs-leak-tensor-g6-3300-nits",
  date: "2026-12-21",
  category: "Tech",
  title: "Google Pixel 11a Leak Reveals Tensor G6, 3300-Nit Display and More",
  summary: "A retail display photographed at JB Hi-Fi in Australia reportedly reveals the Google Pixel 11a with Tensor G6, 8GB RAM, a brighter 6.3-inch display, an autofocus selfie camera and 36+ hours of battery life.",
  image: "images/google-pixel-11a-specs-leak-tensor-g6-3300-nits/cover.png",
  featured: true,
  trending: 3
},
{
  slug: "qualcomm-next-snapdragon-sm8a75-64-bit-memory-bus",
  date: "2026-12-21",
  category: "Tech",
  title: "Qualcomm’s Next Snapdragon Could Keep a 64-Bit Memory Bus",
  summary: "Qualcomm’s upcoming SM8A75 flagship chip may retain a 64-bit LPDDR5X interface, limiting peak memory bandwidth to 84.8 GB/s despite a reported 32GB RAM capacity.",
  image: "images/qualcomm-next-snapdragon-sm8a75-64-bit-memory-bus/cover.png",
  featured: false,
  trending: 4
},
{
  slug: "nothing-cmf-seven-smartphones-2027-leak-model-numbers",
  date: "2026-12-21",
  category: "Tech",
  title: "Nothing and CMF Could Launch Seven Smartphones in 2027, Leak Suggests",
  summary: "A tipster has listed five Nothing and two CMF phone model numbers for 2027. A separate DevCheck listing also reveals possible entry-level specifications for the Nothing A036.",
  image: "images/nothing-cmf-seven-smartphones-2027-leak-model-numbers/cover.png",
  featured: true,
  trending: 1
},
{
  slug: "lava-shark-3-5g-india-launch",
  date: "2026-12-21",
  category: "Tech",
  title: "Lava Shark 3 5G launched in India With Vayu AI and 6,000mAh Battery",
  summary: "Lava's Shark 3 5G arrives at ₹13,999 with a 120Hz display, Unisoc T8200 chipset, Android 16-based Neo UI, Vayu AI and a 6,000mAh battery.",
  image: "images/lava-shark-3-5g-india-launch/cover.png",
  featured: false,
  trending: 3,
  launch: true
},
{
  slug: "infinix-inbook-air-i3-india-launch",
  date: "2026-12-21",
  category: "Tech",
  title: "Infinix INBOOK Air i3 Launched in India: Price, Specs and Sale Date",
  summary: "Infinix's new lightweight laptop brings a 13th Gen Intel Core i3 processor, 14-inch WUXGA display and 57Wh battery, with prices starting at Rs. 54,999.",
  image: "images/infinix-inbook-air-i3-india-launch/cover.png",
  featured: false,
  trending: 5,
  launch: true
},
{
  slug: "samsung-galaxy-s27-fe-development-price-leak",
  date: "2026-12-21",
  category: "Tech",
  title: "Samsung Galaxy S27 FE Development Begins Early, but Its Price Remains a Mystery",
  summary: "A Samsung device carrying model number SM-S751U has reportedly appeared in customs records, hinting at early Galaxy S27 FE development. Here's what we know about its possible specifications, launch timeline and pricing.",
  image: "images/samsung-galaxy-s27-fe-development-price-leak/cover.jpg",
  featured: false,
  trending: 1
},
{
  "slug": "samsung-exynos-2700-2nm-chip-galaxy-s27-specifications",
  "date": "2026-12-22",
  "category": "Tech",
  "title": "Samsung Exynos 2700 Goes Official: 2nm Chip, Xclipse 970 GPU and Galaxy S27 Details",
  "summary": "Samsung’s Exynos 2700 brings a second-generation 2nm process, a redesigned 10-core CPU, Xclipse 970 graphics and a new Side-by-Side package designed to improve thermal performance.",
  "image": "images/samsung-exynos-2700-2nm-chip-galaxy-s27-specifications/cover.webp",
  "featured": false,
  "trending": 2
},
{
  slug: "redmi-note-18-series-launched-china-10080mah-battery",
  date: "2026-12-22",
  category: "Tech",
  title: "Redmi Note 18 Series Goes Official in China With Three New Smartphones",
  summary: "Xiaomi has launched the Redmi Note 18 series in China, led by the 10,080mAh Redmi Note 18 Pro Max. Here's a look at prices, specifications, charging trade-offs and India availability.",
  image: "images/redmi-note-18-series-launched-china-10080mah-battery/cover.webp",
  featured: true,
  trending: 1,
  launch: true
},
{
  slug: "nothing-phone-4c-leak-india-launch",
  date: "2026-12-24",
  category: "Tech",
  title: "Nothing Phone (4c) Leak Reveals New Design Without Glyph Lights",
  summary: "A leaked image shows the rumoured Nothing Phone (4c) with a solid blue back and no Glyph lights. Here’s what we know about its expected specifications and India launch.",
  image: "images/nothing-phone-4c-leak-india-launch/cover.webp",
  featured: true,
  trending: 1
},
{
  slug: "redmi-watch-6-lite-india-launch-january-5-2027",
  date: "2026-12-26",
  category: "Gadgets",
  title: "Redmi Watch 6 Lite India Launch Set for January 5: Expected Specs and Price",
  summary: "Redmi Watch 6 Lite will launch in India on January 5, 2027. Here are its expected specifications, AMOLED display, GPS features, battery life and price details.",
  image: "images/redmi-watch-6-lite-india-launch-january-5-2027/cover.png",
  featured: true,
  trending: 2
},
{
  slug: "samsung-galaxy-fit-4-retail-listing-leak-specs-price",
  date: "2026-12-26",
  category: "Gadgets",
  title: "Samsung Galaxy Fit 4 Leak Reveals 1.7-inch AMOLED Display, 237mAh Battery and Price",
  summary: "Samsung Galaxy Fit 4 has appeared in a retailer listing with a 1.7-inch AMOLED display, 237mAh battery and 5ATM rating. Here's a look at its leaked specifications, features and expected India price.",
  image: "images/samsung-galaxy-fit-4-retail-listing-leak-specs-price/cover.png",
  featured: false,
  trending: 6
},
   
{
  slug: "nubia-pad-se-10-1-launched-malaysia-4g-lte-keyboard-case",
  date: "2026-12-26",
  category: "Gadgets",
  title: "nubia Pad SE 10.1 Launched With 4G LTE and Free Keyboard Case",
  summary: "The nubia Pad SE 10.1 is now available to pre-order in Malaysia for RM 699. It features a 10.1-inch HD+ display, Unisoc T310, Android 16, a 6,500mAh battery and a bundled Bluetooth keyboard case.",
  image: "images/nubia-pad-se-10-1-launched-malaysia-4g-lte-keyboard-case/cover.webp",
  featured: false,
  trending: 1,
  launch: true
},
{
  slug: "vivo-15000mah-battery-phone-2027",
  date: "2026-12-26",
  category: "Tech",
  title: "Vivo Reportedly Developing a 15,000mAh Battery Smartphone for 2027",
  summary: "Vivo is reportedly exploring a smartphone with a massive 15,000mAh battery for 2027. The rumoured device could push smartphone battery capacity to a new level, although its launch plans and specifications remain unconfirmed.",
  image: "images/vivo-15000mah-battery-phone-2027/cover.webp",
  featured: true,
  trending: 2
},
   {
  slug: "iphone-18-18e-air-2-design-leak",
  date: "2026-12-27",
  category: "Tech",
  title: "iPhone 18, 18e and Air 2 Dummy Images Reveal Major Camera Design Changes",
  summary: "Fresh dummy-unit images offer an early look at the iPhone 18, iPhone 18e and iPhone Air 2. The standard models may share a cleaner rear design, while the Air 2 could gain a second camera.",
  image: "images/iphone-18-18e-air-2-design-leak/cover.png",
  featured: true,
  trending: true
},
{
  slug: "iqoo-16r-china-launch-9100mah-battery-dimensity-9500m",
  date: "2026-12-27",
  category: "Tech",
  title: "iQOO 16R Spotted Ahead of Launch With Dimensity 9500M and 9,100mAh Battery",
  summary: "The iQOO 16R has appeared on a China Telecom listing with official-looking images, a Dimensity 9500M chipset, a 9,100mAh battery and 100W fast charging. The listing also points to a January 13 launch in China.",
  image: "images/iqoo-16r-china-launch-9100mah-battery-dimensity-9500m/cover.webp",
  featured: true,
  trending: false
},
{
  slug: 'nothing-phone-4c-launched-india',
  date: '2026-12-28',
  category: 'Tech',
  title: 'Nothing Phone (4c) Launched in India at ₹23,999: Price, Specs and Sale Date',
  summary: 'Nothing Phone (4c) brings a distinctive new design, Dimensity 6300 chipset, 120Hz display and 5,200mAh battery to India. Check its price, specifications, features and sale date.',
  image: 'images/nothing-phone-4c-launched-india/cover.png',
  featured: true,
  launch: true
},
{
  slug: 'meizu-ai-cube-january-6-launch',
  date: '2026-12-29',
  category: 'Gadgets',
  title: 'Meizu AI Cube: Tiny 99g AI Companion With 4-Inch Display Set for January 6 Launch',
  summary: 'Meizu’s pocket-sized AI Cube pairs a 4-inch square display with a 99g body and Flyme AIOS. Here is what we know about its AI features, 5G certification and January 6 launch.',
  image: 'images/meizu-ai-cube-january-6-launch/cover.png',
  featured: false,
  launch: false
},
{
  slug: 'vivo-t6-lite-5g-india-teaser',
  date: '2026-12-29',
  category: 'Tech',
  title: 'Vivo T6 Lite 5G Teased in India With 6,500mAh Battery; More Details on December 31',
  summary: 'Vivo has teased the T6 Lite 5G on Flipkart with a confirmed 6,500mAh battery. Here is what is known about its India availability, expected specifications and December 31 reveal.',
  image: 'images/vivo-t6-lite-5g-india-teaser/cover.png',
  featured: true,
  launch: false
},
{
  slug: 'samsung-isocell-hpu-200mp-camera-sensor',
  date: '2026-12-29',
  category: 'Tech',
  title: 'Samsung Unveils Near-1-Inch 200MP Camera Sensor With 4x In-Sensor Zoom',
  summary: 'Samsung’s ISOCELL HPU is a 200MP mobile image sensor with a 1/1.1-inch optical format, 0.7μm pixels, claimed 36% higher sensitivity than the ISOCELL HPC and continuous 4x in-sensor zoom. It has entered mass production.',
  image: 'images/samsung-isocell-hpu-200mp-camera-sensor/cover.png',
  featured: true,
  launch: false
},
{
  slug: 'sk-hynix-hbm4e-8-high-32gb-mass-production',
  date: '2026-12-29',
  category: 'AI & Semiconductors',
  title: 'SK hynix Starts HBM4E Mass Production With Over 16Gbps Per Pin for Next-Gen AI Systems',
  summary: 'SK hynix has completed HBM4E development and started mass production of its 8-High 32GB AI memory stack. The company claims data rates above 16Gbps per pin and over 20% better power efficiency than HBM4, with production-grade units entering customer qualification.',
  image: 'images/sk-hynix-hbm4e-8-high-32gb-mass-production/cover.png',
  featured: true,
  launch: false
},
{
  slug: 'iphone-20-samsung-m17-oled-upgrade',
  date: '2026-12-30',
  category: 'Tech',
  title: "Apple’s iPhone 20 Could Get Its Biggest OLED Upgrade Yet With Samsung’s New M17 Technology",
  summary: "Apple has reportedly given initial approval to Samsung Display's next-generation M17 OLED materials for its 20th-anniversary iPhone. The new green-emitting technology could deliver more precise colours, but final panel approval and iPhone specifications remain unconfirmed.",
  image: 'images/iphone-20-samsung-m17-oled-upgrade/cover.png',
  featured: true,
  launch: false
},
{
  slug: 'india-smartphone-market-2026-vivo-vs-samsung-market-share-explained',
  date: '2027-01-01',
  category: 'Tech',
  title: "Vivo Leads India’s Smartphone Usage Rankings, but Samsung Tops Q3 2026 Shipments",
  summary: "A viral graphic claims to show India's best-selling smartphone brands in 2026, but its figures mix up web usage and sales. Here's what Statcounter and Omdia's latest data actually show.",
  image: 'images/india-smartphone-market-2026-vivo-vs-samsung-market-share-explained/cover.png',
  featured: false,
  launch: false
},
{
  slug: 'oppo-find-x10-pro-max-phone-of-the-year-2026',
  date: '2027-01-01',
  category: 'Tech',
  title: 'Why the OPPO Find X10 Pro Max Is Our Phone of the Year 2026',
  summary: 'From its triple 200MP Hasselblad camera system and 8,000mAh battery to its powerful Dimensity 9600 Pro chipset, discover why we selected the OPPO Find X10 Pro Max as our Phone of the Year 2026.',
  image: 'images/oppo-find-x10-pro-max-phone-of-the-year-2026/photo-1.png',
  featured: true,
  launch: false
},  
{
  slug: 'vivo-x500-pro-max-vs-oppo-find-x10-pro-max-dxomark-camera-ranking',
  date: '2027-01-02',
  category: 'Tech',
  title: 'Vivo X500 Pro Max Edges Oppo Find X10 Pro Max in DxOMark Camera Rankings',
  summary: 'Vivo X500 Pro Max scores 170 points in DxOMark camera rankings, narrowly beating Oppo Find X10 Pro Max at 169. Explore their photography and video performance, camera scores and key differences.',
  image: 'images/vivo-x500-pro-max-vs-oppo-find-x10-pro-max-dxomark-camera-ranking/cover.png',
  featured: true,
  launch: false
},
{
  slug: "upcoming-smartphones-india-2027",
  date: "2027-01-02",
  category: "Smartphones",
  title: "Upcoming Smartphones in India 2027: Xiaomi 18 Pro, iQOO 16, OPPO Reno 17 and More",
  summary: "2027 is starting with a wave of smartphone launches in India. Check out upcoming phones from Xiaomi, iQOO, OPPO, Vivo, Redmi, Samsung and Apple, along with their expected launch dates and key specifications.",
  image: "images/upcoming-smartphones-india-2027/cover.png",
  featured: true,
  launch: false
},
{
  slug: "samsung-galaxy-s27-pro-leaks",
  date: "2027-01-02",
  category: "Smartphones",
  title: "Samsung Galaxy S27 Pro: Ultra-Level Features in a Smaller Phone?",
  summary: "Samsung could expand its Galaxy S27 lineup with a new Pro model featuring a 6.5-inch display, reported 200MP camera and 5,200mAh battery. Here's what the leaks suggest.",
  image: "images/samsung-galaxy-s27-pro-leaks/cover.png",
  featured: true,
  launch: false
},
];
