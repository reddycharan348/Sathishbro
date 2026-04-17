import { ExternalLink, Sparkles, Code, Palette, FileText, Brain, Video, Music, Database, Search, BookOpen, Presentation, Calculator, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function AIToolsListSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const aiTools = [
    // Coding & Development - 12 tools
    {
      name: 'Lovable.ai',
      description: 'AI-powered full-stack web app builder that generates production-ready code',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://lovable.ai',
      features: ['Full-stack development', 'React & TypeScript', 'Real-time preview'],
      gradient: 'from-purple-600 to-pink-600',
      popular: true,
    },
    {
      name: 'Bolt.new',
      description: 'AI coding assistant that builds and deploys full-stack applications instantly',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://bolt.new',
      features: ['Instant deployment', 'Full-stack apps', 'Live editing'],
      gradient: 'from-blue-600 to-cyan-600',
      popular: true,
    },
    {
      name: 'GitHub Copilot',
      description: 'AI pair programmer that helps you write code faster with intelligent suggestions',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://github.com/features/copilot',
      features: ['Code completion', 'Multi-language support', 'Context-aware'],
      gradient: 'from-slate-600 to-gray-700',
      popular: true,
    },
    {
      name: 'Cursor',
      description: 'AI-first code editor built for pair programming with AI',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://cursor.sh',
      features: ['AI code generation', 'Refactoring', 'Bug fixing'],
      gradient: 'from-indigo-600 to-purple-600',
      popular: false,
    },
    {
      name: 'Replit AI',
      description: 'AI coding assistant integrated into online IDE for collaborative development',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://replit.com',
      features: ['Online IDE', 'Code explanation', 'Debugging help'],
      gradient: 'from-orange-600 to-red-600',
      popular: false,
    },
    {
      name: 'Codeium',
      description: 'Free AI code completion tool supporting 70+ programming languages',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://codeium.com',
      features: ['Free forever', '70+ languages', 'IDE integration'],
      gradient: 'from-green-600 to-emerald-600',
      popular: false,
    },
    {
      name: 'Tabnine',
      description: 'AI code assistant that predicts and suggests your next lines of code',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://tabnine.com',
      features: ['Local & cloud AI', 'Team learning', 'Privacy-focused'],
      gradient: 'from-blue-600 to-indigo-600',
      popular: false,
    },
    {
      name: 'Amazon CodeWhisperer',
      description: 'AI coding companion from AWS with security scanning built-in',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://aws.amazon.com/codewhisperer',
      features: ['Security scanning', 'AWS integration', 'Free for individuals'],
      gradient: 'from-amber-600 to-orange-600',
      popular: false,
    },
    {
      name: 'Pieces',
      description: 'AI-powered code snippet manager with intelligent search and organization',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://pieces.app',
      features: ['Code snippets', 'AI search', 'Context aware'],
      gradient: 'from-pink-600 to-rose-600',
      popular: false,
    },
    {
      name: 'Codex by OpenAI',
      description: 'AI system that translates natural language to code (powers GitHub Copilot)',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://openai.com/blog/openai-codex',
      features: ['Natural language to code', 'Multi-language', 'API access'],
      gradient: 'from-teal-600 to-cyan-600',
      popular: false,
    },
    {
      name: 'Fig',
      description: 'AI-powered terminal autocomplete for developers',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://fig.io',
      features: ['Terminal autocomplete', 'CLI tools', 'Team scripts'],
      gradient: 'from-violet-600 to-purple-600',
      popular: false,
    },
    {
      name: 'Sourcegraph Cody',
      description: 'AI coding assistant that understands your entire codebase',
      category: 'Coding & Development',
      icon: Code,
      url: 'https://sourcegraph.com/cody',
      features: ['Codebase understanding', 'Code search', 'Refactoring'],
      gradient: 'from-red-600 to-pink-600',
      popular: false,
    },

    // AI Chatbots & Writing - 10 tools
    {
      name: 'ChatGPT',
      description: 'Advanced conversational AI for writing, coding, learning, and brainstorming',
      category: 'AI Chatbots & Writing',
      icon: Brain,
      url: 'https://chat.openai.com',
      features: ['GPT-4 model', 'Multimodal', 'Custom GPTs'],
      gradient: 'from-emerald-600 to-teal-600',
      popular: true,
    },
    {
      name: 'Google Gemini',
      description: 'Google\'s most capable AI for research, writing, and productivity',
      category: 'AI Chatbots & Writing',
      icon: Brain,
      url: 'https://gemini.google.com',
      features: ['Multimodal AI', 'Google integration', 'Real-time info'],
      gradient: 'from-blue-600 to-cyan-600',
      popular: true,
    },
    {
      name: 'Claude AI',
      description: 'AI assistant by Anthropic focused on helpful, harmless, and honest conversations',
      category: 'AI Chatbots & Writing',
      icon: Brain,
      url: 'https://claude.ai',
      features: ['200K context window', 'Long documents', 'Safe & helpful'],
      gradient: 'from-orange-600 to-amber-600',
      popular: true,
    },
    {
      name: 'Microsoft Copilot',
      description: 'AI-powered assistant integrated into Microsoft 365 apps',
      category: 'AI Chatbots & Writing',
      icon: Brain,
      url: 'https://copilot.microsoft.com',
      features: ['Office integration', 'Web search', 'Image generation'],
      gradient: 'from-blue-600 to-indigo-600',
      popular: false,
    },
    {
      name: 'Perplexity AI',
      description: 'AI-powered search engine that provides cited answers with sources',
      category: 'AI Chatbots & Writing',
      icon: Search,
      url: 'https://perplexity.ai',
      features: ['Cited sources', 'Research mode', 'Real-time search'],
      gradient: 'from-cyan-600 to-blue-600',
      popular: true,
    },
    {
      name: 'Grammarly',
      description: 'AI writing assistant for grammar, spelling, and style improvements',
      category: 'AI Chatbots & Writing',
      icon: FileText,
      url: 'https://grammarly.com',
      features: ['Grammar check', 'Tone detection', 'Plagiarism checker'],
      gradient: 'from-green-600 to-teal-600',
      popular: false,
    },
    {
      name: 'Quillbot',
      description: 'AI paraphrasing and summarization tool for academic writing',
      category: 'AI Chatbots & Writing',
      icon: FileText,
      url: 'https://quillbot.com',
      features: ['Paraphrasing', 'Summarization', 'Citation generator'],
      gradient: 'from-purple-600 to-pink-600',
      popular: false,
    },
    {
      name: 'Jasper AI',
      description: 'AI content creation platform for marketing and business writing',
      category: 'AI Chatbots & Writing',
      icon: FileText,
      url: 'https://jasper.ai',
      features: ['Content templates', 'Brand voice', 'SEO optimization'],
      gradient: 'from-violet-600 to-purple-600',
      popular: false,
    },
    {
      name: 'Copy.ai',
      description: 'AI copywriting tool for marketing content and sales copy',
      category: 'AI Chatbots & Writing',
      icon: FileText,
      url: 'https://copy.ai',
      features: ['Marketing copy', 'Social media', 'Email templates'],
      gradient: 'from-indigo-600 to-blue-600',
      popular: false,
    },
    {
      name: 'Notion AI',
      description: 'AI assistant built into Notion for writing, brainstorming, and organizing',
      category: 'AI Chatbots & Writing',
      icon: FileText,
      url: 'https://notion.so/product/ai',
      features: ['Notion integration', 'Writing help', 'Summaries'],
      gradient: 'from-slate-600 to-gray-700',
      popular: false,
    },

    // Design & Creative - 8 tools
    {
      name: 'Canva AI',
      description: 'AI-powered design platform with Magic Design and text-to-image',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://canva.com',
      features: ['Magic Design', 'Background remover', 'Templates'],
      gradient: 'from-cyan-600 to-purple-600',
      popular: true,
    },
    {
      name: 'Midjourney',
      description: 'AI art generator creating stunning images from text descriptions',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://midjourney.com',
      features: ['High-quality images', 'Artistic styles', 'Discord-based'],
      gradient: 'from-pink-600 to-purple-600',
      popular: true,
    },
    {
      name: 'DALL-E 3',
      description: 'OpenAI\'s advanced image generation model with precise prompt following',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://openai.com/dall-e-3',
      features: ['High resolution', 'ChatGPT integration', 'Safe generation'],
      gradient: 'from-emerald-600 to-teal-600',
      popular: true,
    },
    {
      name: 'Leonardo.ai',
      description: 'AI art generator focused on game assets and creative designs',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://leonardo.ai',
      features: ['Game assets', 'Character design', 'Consistent style'],
      gradient: 'from-orange-600 to-red-600',
      popular: false,
    },
    {
      name: 'Stable Diffusion',
      description: 'Open-source AI image generation with full control and customization',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://stability.ai',
      features: ['Open source', 'Customizable', 'Local deployment'],
      gradient: 'from-blue-600 to-indigo-600',
      popular: false,
    },
    {
      name: 'Adobe Firefly',
      description: 'Adobe\'s AI for generating images, text effects, and design variations',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://firefly.adobe.com',
      features: ['Adobe integration', 'Commercial safe', 'Text effects'],
      gradient: 'from-red-600 to-orange-600',
      popular: false,
    },
    {
      name: 'Figma AI',
      description: 'AI features in Figma for design automation and smart layouts',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://figma.com',
      features: ['Auto-layout', 'Design systems', 'Prototyping'],
      gradient: 'from-violet-600 to-purple-600',
      popular: false,
    },
    {
      name: 'Remove.bg',
      description: 'AI-powered background removal tool for images',
      category: 'Design & Creative',
      icon: Palette,
      url: 'https://remove.bg',
      features: ['Instant removal', 'Bulk processing', 'API access'],
      gradient: 'from-green-600 to-emerald-600',
      popular: false,
    },

    // Video & Audio - 6 tools
    {
      name: 'Runway ML',
      description: 'AI video editing with text-to-video, image-to-video, and more',
      category: 'Video & Audio',
      icon: Video,
      url: 'https://runwayml.com',
      features: ['Text-to-video', 'Video editing', 'Motion tracking'],
      gradient: 'from-purple-600 to-pink-600',
      popular: true,
    },
    {
      name: 'ElevenLabs',
      description: 'AI voice generation with ultra-realistic text-to-speech',
      category: 'Video & Audio',
      icon: Music,
      url: 'https://elevenlabs.io',
      features: ['Voice cloning', 'Text-to-speech', 'Multiple languages'],
      gradient: 'from-orange-600 to-red-600',
      popular: true,
    },
    {
      name: 'Descript',
      description: 'AI video and podcast editing by editing text transcripts',
      category: 'Video & Audio',
      icon: Video,
      url: 'https://descript.com',
      features: ['Text-based editing', 'Voice cloning', 'Transcription'],
      gradient: 'from-indigo-600 to-purple-600',
      popular: false,
    },
    {
      name: 'Pictory',
      description: 'AI video creation from long-form content and scripts',
      category: 'Video & Audio',
      icon: Video,
      url: 'https://pictory.ai',
      features: ['Script-to-video', 'Auto-captions', 'Highlights'],
      gradient: 'from-blue-600 to-cyan-600',
      popular: false,
    },
    {
      name: 'Synthesia',
      description: 'AI video generation with virtual avatars and voiceovers',
      category: 'Video & Audio',
      icon: Video,
      url: 'https://synthesia.io',
      features: ['AI avatars', '120+ languages', 'Professional videos'],
      gradient: 'from-cyan-600 to-teal-600',
      popular: false,
    },
    {
      name: 'Murf AI',
      description: 'AI voice generator for podcasts, videos, and presentations',
      category: 'Video & Audio',
      icon: Music,
      url: 'https://murf.ai',
      features: ['Voice-over studio', '120+ voices', 'Voice changer'],
      gradient: 'from-green-600 to-emerald-600',
      popular: false,
    },

    // Research & Learning - 8 tools
    {
      name: 'Consensus',
      description: 'AI-powered search engine for scientific research papers',
      category: 'Research & Learning',
      icon: Search,
      url: 'https://consensus.app',
      features: ['Paper search', 'Cited answers', 'Research summaries'],
      gradient: 'from-blue-600 to-indigo-600',
      popular: true,
    },
    {
      name: 'Elicit',
      description: 'AI research assistant that helps analyze research papers',
      category: 'Research & Learning',
      icon: Search,
      url: 'https://elicit.org',
      features: ['Paper analysis', 'Literature review', 'Data extraction'],
      gradient: 'from-purple-600 to-pink-600',
      popular: false,
    },
    {
      name: 'Scite',
      description: 'AI tool showing how research papers have been cited',
      category: 'Research & Learning',
      icon: BookOpen,
      url: 'https://scite.ai',
      features: ['Citation context', 'Paper reliability', 'Research dashboard'],
      gradient: 'from-emerald-600 to-teal-600',
      popular: false,
    },
    {
      name: 'Explainpaper',
      description: 'AI that explains complex research papers in simple terms',
      category: 'Research & Learning',
      icon: BookOpen,
      url: 'https://explainpaper.com',
      features: ['Paper explanations', 'Highlight to explain', 'Academic support'],
      gradient: 'from-orange-600 to-amber-600',
      popular: false,
    },
    {
      name: 'Quizlet AI',
      description: 'AI-powered flashcards and study tools for exam preparation',
      category: 'Research & Learning',
      icon: BookOpen,
      url: 'https://quizlet.com',
      features: ['AI flashcards', 'Practice tests', 'Study modes'],
      gradient: 'from-blue-600 to-cyan-600',
      popular: false,
    },
    {
      name: 'Wolfram Alpha',
      description: 'Computational knowledge engine for math, science, and engineering',
      category: 'Research & Learning',
      icon: Calculator,
      url: 'https://wolframalpha.com',
      features: ['Math solver', 'Step-by-step', 'Data analysis'],
      gradient: 'from-red-600 to-orange-600',
      popular: true,
    },
    {
      name: 'Scholarcy',
      description: 'AI that summarizes research papers and extracts key information',
      category: 'Research & Learning',
      icon: BookOpen,
      url: 'https://scholarcy.com',
      features: ['Paper summaries', 'Key points', 'Flashcards'],
      gradient: 'from-indigo-600 to-purple-600',
      popular: false,
    },
    {
      name: 'Semantic Scholar',
      description: 'AI-powered academic search engine by Allen Institute',
      category: 'Research & Learning',
      icon: Search,
      url: 'https://semanticscholar.org',
      features: ['Research discovery', 'Paper insights', 'Citation analysis'],
      gradient: 'from-cyan-600 to-blue-600',
      popular: false,
    },

    // Presentation & Productivity - 6 tools
    {
      name: 'Gamma AI',
      description: 'AI presentation maker that creates beautiful decks from text',
      category: 'Presentation & Productivity',
      icon: Presentation,
      url: 'https://gamma.app',
      features: ['Auto-design', 'Interactive content', 'Instant formatting'],
      gradient: 'from-purple-600 to-pink-600',
      popular: true,
    },
    {
      name: 'Beautiful.ai',
      description: 'AI-powered presentation software with smart slide design',
      category: 'Presentation & Productivity',
      icon: Presentation,
      url: 'https://beautiful.ai',
      features: ['Smart templates', 'Auto-formatting', 'Team collaboration'],
      gradient: 'from-blue-600 to-indigo-600',
      popular: false,
    },
    {
      name: 'Slidesgo AI',
      description: 'AI presentation generator with professional templates',
      category: 'Presentation & Productivity',
      icon: Presentation,
      url: 'https://slidesgo.com',
      features: ['AI templates', 'Customizable', 'Free & premium'],
      gradient: 'from-orange-600 to-red-600',
      popular: false,
    },
    {
      name: 'Tome',
      description: 'AI-powered storytelling format for presentations and documents',
      category: 'Presentation & Productivity',
      icon: Presentation,
      url: 'https://tome.app',
      features: ['AI storytelling', 'Multimedia', 'Interactive'],
      gradient: 'from-emerald-600 to-teal-600',
      popular: false,
    },
    {
      name: 'Otter.ai',
      description: 'AI meeting assistant with real-time transcription and notes',
      category: 'Presentation & Productivity',
      icon: FileText,
      url: 'https://otter.ai',
      features: ['Live transcription', 'Meeting notes', 'Action items'],
      gradient: 'from-cyan-600 to-blue-600',
      popular: false,
    },
    {
      name: 'Todoist AI',
      description: 'AI-powered task manager with intelligent scheduling',
      category: 'Presentation & Productivity',
      icon: FileText,
      url: 'https://todoist.com',
      features: ['Smart scheduling', 'Task suggestions', 'Productivity insights'],
      gradient: 'from-red-600 to-pink-600',
      popular: false,
    },

    // Data & Analytics - 4 tools
    {
      name: 'Julius AI',
      description: 'AI data analyst that interprets and visualizes your data',
      category: 'Data & Analytics',
      icon: Database,
      url: 'https://julius.ai',
      features: ['Data analysis', 'Visualizations', 'Natural language queries'],
      gradient: 'from-indigo-600 to-purple-600',
      popular: true,
    },
    {
      name: 'Tableau AI',
      description: 'AI-powered analytics and business intelligence platform',
      category: 'Data & Analytics',
      icon: Database,
      url: 'https://tableau.com',
      features: ['Data visualization', 'AI insights', 'Dashboards'],
      gradient: 'from-blue-600 to-cyan-600',
      popular: false,
    },
    {
      name: 'DataRobot',
      description: 'AI platform for automated machine learning and predictive analytics',
      category: 'Data & Analytics',
      icon: Database,
      url: 'https://datarobot.com',
      features: ['AutoML', 'Model deployment', 'Predictions'],
      gradient: 'from-orange-600 to-amber-600',
      popular: false,
    },
    {
      name: 'MonkeyLearn',
      description: 'AI for text analysis and data extraction from documents',
      category: 'Data & Analytics',
      icon: Database,
      url: 'https://monkeylearn.com',
      features: ['Text analysis', 'Sentiment analysis', 'Data extraction'],
      gradient: 'from-green-600 to-emerald-600',
      popular: false,
    },

    // Language & Translation - 2 tools
    {
      name: 'DeepL',
      description: 'AI translator with superior quality for professional translations',
      category: 'Language & Translation',
      icon: Globe,
      url: 'https://deepl.com',
      features: ['High-quality translation', '31 languages', 'Document translation'],
      gradient: 'from-blue-600 to-indigo-600',
      popular: true,
    },
    {
      name: 'Duolingo Max',
      description: 'AI-powered language learning with GPT-4 integration',
      category: 'Language & Translation',
      icon: Globe,
      url: 'https://duolingo.com',
      features: ['AI tutor', 'Personalized learning', 'Practice conversations'],
      gradient: 'from-green-600 to-teal-600',
      popular: false,
    },
  ];

  const categories = [
    { id: 'All', name: 'All Tools', count: aiTools.length },
    { id: 'Coding & Development', name: 'Coding & Development', count: aiTools.filter(t => t.category === 'Coding & Development').length },
    { id: 'AI Chatbots & Writing', name: 'AI Chatbots & Writing', count: aiTools.filter(t => t.category === 'AI Chatbots & Writing').length },
    { id: 'Design & Creative', name: 'Design & Creative', count: aiTools.filter(t => t.category === 'Design & Creative').length },
    { id: 'Video & Audio', name: 'Video & Audio', count: aiTools.filter(t => t.category === 'Video & Audio').length },
    { id: 'Research & Learning', name: 'Research & Learning', count: aiTools.filter(t => t.category === 'Research & Learning').length },
    { id: 'Presentation & Productivity', name: 'Presentation & Productivity', count: aiTools.filter(t => t.category === 'Presentation & Productivity').length },
    { id: 'Data & Analytics', name: 'Data & Analytics', count: aiTools.filter(t => t.category === 'Data & Analytics').length },
    { id: 'Language & Translation', name: 'Language & Translation', count: aiTools.filter(t => t.category === 'Language & Translation').length },
  ];

  const filteredTools = selectedCategory === 'All' 
    ? aiTools 
    : aiTools.filter(tool => tool.category === selectedCategory);

  return (
    <div className="py-20 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-sm mb-4">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400">50+ AI Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl text-heading mb-4">
            Essential AI Tools for Students
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto">
            Boost your productivity and learning with these cutting-edge AI tools across coding, 
            writing, design, research, and more. All tested and recommended for students.
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-xl border transition-all text-sm ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/20'
                    : 'bg-surface border-surface-border text-text-secondary hover:border-purple-500/50 hover:bg-surface'
                }`}
              >
                {category.name}
                <span className="ml-2 opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-surface backdrop-blur-sm border border-surface-border rounded-xl p-4 text-center">
            <div className="text-2xl text-heading mb-1">{filteredTools.length}</div>
            <div className="text-xs text-text-muted">AI Tools Available</div>
          </div>
          <div className="bg-surface backdrop-blur-sm border border-surface-border rounded-xl p-4 text-center">
            <div className="text-2xl text-heading mb-1">{categories.length - 1}</div>
            <div className="text-xs text-text-muted">Categories</div>
          </div>
          <div className="bg-surface backdrop-blur-sm border border-surface-border rounded-xl p-4 text-center">
            <div className="text-2xl text-heading mb-1">{filteredTools.filter(t => t.popular).length}</div>
            <div className="text-xs text-text-muted">Popular Tools</div>
          </div>
          <div className="bg-surface backdrop-blur-sm border border-surface-border rounded-xl p-4 text-center">
            <div className="text-2xl text-heading mb-1">Free</div>
            <div className="text-xs text-text-muted">Most Have Free Tier</div>
          </div>
        </div>

        {/* Tools grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-surface backdrop-blur-sm border border-surface-border rounded-2xl p-6 hover:bg-surface hover:border-purple-500/50 transition-all group relative"
            >
              {/* Popular badge */}
              {tool.popular && (
                <div className="absolute top-4 right-4">
                  <div className="px-2 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs text-amber-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Popular
                  </div>
                </div>
              )}

              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${tool.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                <tool.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg text-heading mb-2 group-hover:text-purple-400 transition-colors">
                {tool.name}
              </h3>
              <p className="text-sm text-text-muted mb-4 line-clamp-2">
                {tool.description}
              </p>

              {/* Features */}
              <div className="space-y-2 mb-4">
                {tool.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-text-muted">
                    <div className="w-1 h-1 rounded-full bg-purple-400"></div>
                    {feature}
                  </div>
                ))}
              </div>

              {/* Category tag */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-slate-700/50 text-text-muted text-xs rounded-full">
                  {tool.category}
                </span>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Visit
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No results message */}
        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-muted">No tools found in this category.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600/10 to-cyan-600/10 border border-purple-500/20 rounded-2xl p-8">
            <h3 className="text-2xl text-heading mb-3">
              Want More AI Learning Resources?
            </h3>
            <p className="text-text-muted mb-6 max-w-2xl mx-auto">
              Join EduPulseX to get personalized AI tool recommendations, exclusive tutorials, 
              and learn how to integrate these tools into your study workflow.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-600 text-white rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105">
              Explore EduPulseX AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
