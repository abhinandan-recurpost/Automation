const socialOptional = ['Marketing Agency', 'Digital Marketer', 'Solo Marketer', 'Enterprise / Corp'];
const socialRequired = ['Blogger', 'Coach', 'Solopreneur', 'Entrepreneur', 'Micro-Entrepreneur', 'Just exploring'];

const personas = [
  ...socialOptional.map(name => ({ name, canSkip: true })),
  ...socialRequired.map(name => ({ name, canSkip: false })),
];

const directSources = ['Searched on Google', 'Ad', 'Referral'];
const aiTools = ['ChatGPT', 'Gemini', 'Claude', 'Perplexity', 'Copilot', 'Grok', 'Other'];
const socialPlatforms = ['Facebook', 'Reddit', 'Instagram', 'LinkedIn', 'X (Twitter)', 'YouTube', 'TikTok', 'Pinterest', 'Other'];

const discoveryChoices = [
  ...directSources.map(source => ({ source })),
  { source: 'Other', text: 'QA webinar' },
  ...aiTools.map(detail => ({ source: 'AI chatbots', detail, text: detail === 'Other' ? 'QA AI tool' : undefined })),
  ...socialPlatforms.map(detail => ({ source: 'Social', detail, text: detail === 'Other' ? 'QA social platform' : undefined })),
];

const connectionProviders = [
  'Facebook', 'LinkedIn', 'X (Twitter)', 'Instagram', 'Google Business',
  'Pinterest', 'TikTok', 'YouTube', 'Threads', 'Bluesky',
];

module.exports = { aiTools, connectionProviders, directSources, discoveryChoices, personas, socialPlatforms };
