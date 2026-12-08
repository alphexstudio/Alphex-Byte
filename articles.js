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
  {date:'2026-12-08', category:'AI', title:'Your lead AI story headline goes here',
   slug:'your-lead-ai-story',
   summary:'A one or two line summary that tells readers why this story matters today.', image:'', featured:true, trending:1},
  {date:'2026-12-08', category:'Gadgets', title:'Featured smartphone launch headline',
   slug:'featured-smartphone-launch',
   summary:'Summary of the new phone, its price and availability.', image:'', featured:true},
  {date:'2026-12-08', category:'Tech', title:'Featured industry news headline',
   slug:'featured-industry-news',
   summary:'Summary of the biggest company or policy story.', image:'', featured:true},
  {date:'2026-12-08', category:'Gadgets', title:'Placeholder: new laptop announcement',
   slug:'new-laptop-announcement',
   summary:'Key specs and who the laptop is for.', image:'', trending:3},
  {date:'2026-12-07', category:'AI', title:'Placeholder: a new AI model release',
   slug:'new-ai-model-release',
   summary:'What the model does and how to try it.', image:''},
  {date:'2026-12-07', category:'Tech', title:'Placeholder: software update rolling out',
   slug:'software-update-rolling-out',
   summary:'What changes for users in this update.', image:''},
  {date:'2026-12-07', category:'Gadgets', title:'Placeholder: smartwatch first look',
   slug:'smartwatch-first-look',
   summary:'Design, battery life and health features.', image:''},
  {date:'2026-12-06', category:'Gadgets', title:'Placeholder: wireless earbuds launch',
   slug:'wireless-earbuds-launch',
   summary:'Sound, noise cancelling and price.', image:''},
  {date:'2026-12-06', category:'AI', title:'Placeholder: AI agents at work',
   slug:'ai-agents-at-work',
   summary:'How teams are using agents in daily tasks.', image:'', trending:4},
  {date:'2026-12-05', category:'Tech', title:'Placeholder: chipmaker roadmap news',
   slug:'chipmaker-roadmap-news',
   summary:'What the next generation of processors brings.', image:''},
  {date:'2026-12-05', category:'Articles', title:'Placeholder: explainer on how language models are tested',
   slug:'how-language-models-are-tested',
   summary:'A plain-language guide to AI evaluation.', image:'', trending:2},
  {date:'2026-12-04', category:'Gadgets', title:'Placeholder: tablet price announcement',
   slug:'tablet-price-announcement',
   summary:'Variants, pricing and sale date.', image:''},
  {date:'2026-12-04', category:'Tech', title:'Placeholder: cybersecurity alert',
   slug:'cybersecurity-alert',
   summary:'What happened and what readers should do.', image:''},
  {date:'2026-12-03', category:'AI', title:'Placeholder: AI policy update',
   slug:'ai-policy-update',
   summary:'New rules and who they affect.', image:''},
  {date:'2026-12-02', category:'Articles', title:'Placeholder: buying guide for students',
   slug:'laptop-buying-guide-for-students',
   summary:'How to pick a laptop on a budget.', image:''},
  {date:'2026-12-01', category:'Tech', title:'Placeholder: Indian startup funding news',
   slug:'indian-startup-funding-news',
   summary:'Who raised money and what they are building.', image:''}
];
