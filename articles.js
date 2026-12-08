/* =====================================================================
   ADD YOUR DAILY ARTICLES HERE. Copy one block, edit it, save, upload.
   The homepage sorts by date, so new articles move to the top by themselves.

   slug      REQUIRED, unique. lowercase-words-with-dashes. It becomes the page
             address (article.html?slug=your-slug) AND the file name of the
             full article: articles/your-slug.html
   date      'YYYY-MM-DD'
   category  'AI', 'Gadgets', 'Tech' or 'Articles'
   title     headline
   summary   one or two lines shown on cards and at the top of the article
   image     cover / thumbnail, e.g. 'images/your-slug/cover.jpg' (16:9, 1600x900)
   featured  true puts it in Featured (the newest 3 are shown)
   trending  1, 2, 3, 4 sets its place in Trending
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
    trending: 3
  },
  {
  slug: 'samsung-dram-price-hike-2026',
  date: '2026-12-08',
  category: 'Tech',
  title: 'Samsung Reportedly Raises DRAM Prices by 20%: Will Smartphones and Laptops Get More Expensive?',
  summary: 'Samsung has reportedly raised major DRAM contract prices by around 20% in Q4 2026. Here’s why AI demand is tightening memory supply and what it could mean for smartphone and laptop buyers in India.',
  image: 'images/samsung-dram-price-hike-2026/cover.png',
  featured: false,
  trending: 4
},
  {
    slug: 'ai-agent-interoperability-openai-nvidia-microsoft',
    date: '2026-12-08',
    category: 'AI',
    title: 'OpenAI, Nvidia and Microsoft Want AI Agents to Work Together — Here’s What’s Changing',
    summary: 'OpenAI, Nvidia, Microsoft and Notion back Interoperable Context to make AI agent skills, instructions and documents easier to share across platforms.',
    image: 'images/ai-agent-interoperability-openai-nvidia-microsoft/cover.png',
    featured: false,
    trending: 2
  },
  {
  slug: 'nothing-ear-note-ai-earbuds-launch',
  date: '2026-12-08',
  category: 'Gadgets',
  title: 'Nothing Ear (note): AI Earbuds That Record and Summarise Conversations',
  summary: 'Nothing Ear (note) combines wireless earbuds with an AI recording case, cloud transcription and meeting summaries. Here’s how it works.',
  image: 'images/nothing-ear-note-ai-earbuds-launch/cover.png',
  featured: true,
  trending: 1
},
{
  slug: 'best-ai-llm-models-2026',
  date: '2026-12-08',
  category: 'AI',
  title: '10 Best AI LLM Models in 2026: The Top Models Compared',
  summary: 'Explore 10 leading AI LLM models in 2026, including Claude, GPT, Gemini, Grok, DeepSeek, Kimi, Mistral, Qwen and GLM. Compare their capabilities and use cases.',
  image: 'images/best-ai-llm-models-2026/cover.png',
  featured: false,
  trending: 5
}
];
