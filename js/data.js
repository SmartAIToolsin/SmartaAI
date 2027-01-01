// SmartAITools - AI tools list
const tools = [
    {
        "id": 1,
        "name": "ChatGPT",
        "category": "Chat AI",
        "pricing": "Free + Paid",
        "rating": 5,
        "description": "AI assistant for writing, coding and learning.",
        "image": "images/logos/chatgpt.png",
        "website": "https://chatgpt.com"
    },
    {
        "id": 2,
        "name": "Gemini",
        "category": "Chat AI",
        "pricing": "Free",
        "rating": 4.9,
        "description": "Google AI assistant for research and productivity.",
        "image": "images/logos/Gemini.png",
        "website": "https://gemini.google.com"
    },
    {
        "id": 3,
        "name": "Claude",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "Powerful AI assistant with long-context understanding.",
        "image": "images/logos/claude.png",
        "website": "https://claude.ai"
    },
    {
        "id": 4,
        "name": "Midjourney",
        "category": "Image AI",
        "pricing": "Paid",
        "rating": 5,
        "description": "Create amazing AI-generated artwork and images.",
        "image": "images/logos/midjourney.png",
        "website": "https://www.midjourney.com"
    },
    {
        "id": 5,
        "name": "Canva AI",
        "category": "Design AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI-powered graphic design and presentation platform.",
        "image": "images/logos/canva.png",
        "website": "https://www.canva.com"
    },
    {
        "id": 6,
        "name": "Cursor",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "AI code editor built for modern developers.",
        "image": "images/logos/cursor.png",
        "website": "https://cursor.com"
    },
    {
        "id": 7,
        "name": "GitHub Copilot",
        "category": "Coding AI",
        "pricing": "Paid",
        "rating": 4.8,
        "description": "AI coding assistant integrated with Visual Studio Code.",
        "image": "images/logos/GitHub Copilot.png",
        "website": "https://github.com/features/copilot"
    },
    {
        "id": 8,
        "name": "Leonardo AI",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Generate professional AI artwork and images.",
        "image": "images/logos/Leonardo AI.png",
        "website": "https://leonardo.ai"
    },
    {
        "id": 9,
        "name": "Runway",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI-powered video editing and generation platform.",
        "image": "images/logos/runway.png",
        "website": "https://runwayml.com"
    },
    {
        "id": 10,
        "name": "Jasper",
        "category": "Writing AI",
        "pricing": "Paid",
        "rating": 4.7,
        "description": "AI writing assistant for marketing and business.",
        "image": "images/logos/jasper.png",
        "website": "https://www.jasper.ai"
    },
    {
        "id": 11,
        "name": "Perplexity AI",
        "category": "Search AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "AI-powered answer engine for accurate research.",
        "image": "images/logos/perplexity ai.png",
        "website": "https://www.perplexity.ai"
    },
    {
        "id": 12,
        "name": "Notion AI",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI-powered workspace for notes, documents, project management and collaboration.",
        "image": "images/logos/notion.png",
        "website": "https://www.notion.so/product/ai"
    },
    {
        "id": 13,
        "name": "Synthesia",
        "category": "Video AI",
        "pricing": "Paid",
        "rating": 4.8,
        "description": "Create AI avatar videos in minutes.",
        "image": "images/logos/Synthesia.png",
        "website": "https://www.synthesia.io"
    },
    {
        "id": 14,
        "name": "ElevenLabs",
        "category": "Voice AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "Generate realistic AI voices and speech.",
        "image": "images/logos/elevenlabs.png",
        "website": "https://elevenlabs.io"
    },
    {
        "id": 15,
        "name": "Grammarly",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI writing assistant for grammar and style improvements.",
        "image": "images/logos/grammarly.png",
        "website": "https://www.grammarly.com"
    },
    {
        "id": 16,
        "name": "Copy ai",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI copywriting assistant for blogs, ads and emails.",
        "image": "images/logos/Copy ai .png",
        "website": "https://www.copy.ai"
    },
    {
        "id": 17,
        "name": "Writesonic",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Generate articles, ads and marketing content.",
        "image": "images/logos/writesonic.png",
        "website": "https://writesonic.com"
    },
    {
        "id": 18,
        "name": "DeepL",
        "category": "Translation AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "AI-powered language translation service.",
        "image": "images/logos/deepl.png",
        "website": "https://www.deepl.com"
    },
    {
        "id": 19,
        "name": "Otter.AI",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI meeting notes and transcription.",
        "image": "images/logos/otter.png",
        "website": "https://otter.ai"
    },
    {
        "id": 20,
        "name": "Fireflies AI",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Automatically record and summarize meetings.",
        "image": "images/logos/Fireflies AI.png",
        "website": "https://fireflies.ai"
    },
    {
        "id": 21,
        "name": "Pika",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI video generation from text prompts.",
        "image": "images/logos/pika.png",
        "website": "https://pika.art"
    },
    {
        "id": 22,
        "name": "Luma AI",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Create realistic 3D models and AI videos.",
        "image": "images/logos/Luma.png",
        "website": "https://lumalabs.ai"
    },
    {
        "id": 23,
        "name": "Adobe Firefly",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "Adobe's AI image generation platform.",
        "image": "images/logos/AdobeFirefly.png",
        "website": "https://firefly.adobe.com"
    },
    {
        "id": 24,
        "name": "Microsoft Copilot",
        "category": "Chat AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Microsoft AI assistant for work and productivity.",
        "image": "images/logos/microsoft-copilot.png",
        "website": "https://copilot.microsoft.com"
    },
    {
        "id": 25,
        "name": "Stable Diffusion",
        "category": "Image AI",
        "pricing": "Free",
        "rating": 4.8,
        "description": "Open-source AI image generation model.",
        "image": "images/logos/stable-diffusion.png",
        "website": "https://stability.ai"
    },
    {
        "id": 26,
        "name": "Zapier AI",
        "category": "Automation AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI automation for workflows and apps.",
        "image": "images/logos/zapier.png",
        "website": "https://zapier.com"
    },
    {
        "id": 27,
        "name": "Gamma",
        "category": "Presentation AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Create beautiful presentations with AI.",
        "image": "images/logos/Gamma.png",
        "website": "https://gamma.app"
    },
    {
        "id": 28,
        "name": "Presentations.AI",
        "category": "Presentation AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Create beautiful presentations using AI in minutes.",
        "image": "https://www.google.com/s2/favicons?domain=presentations.ai&sz=128",
        "website": "https://www.presentations.ai"
    },
    {
        "id": 29,
        "name": "HeyGen",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Create AI avatar videos quickly.",
        "image": "images/logos/heygen .png",
        "website": "https://www.heygen.com"
    },
    {
        "id": 30,
        "name": "Beautiful.ai",
        "category": "Presentation AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI-powered presentation design platform.",
        "image": "images/logos/Beautiful.ai.png",
        "website": "https://www.beautiful.ai"
    },
    {
        "id": 31,
        "name": "Adobe Express AI",
        "category": "Design AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Create graphics, posters and social media content with AI.",
        "image": "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
        "website": "https://www.adobe.com/express"
    },
    {
        "id": 32,
        "name": "Microsoft Designer",
        "category": "Design AI",
        "pricing": "Free",
        "rating": 4.8,
        "description": "Create professional designs instantly using AI.",
        "image": "https://www.google.com/s2/favicons?domain=designer.microsoft.com&sz=128",
        "website": "https://designer.microsoft.com"
    },
    {
        "id": 33,
        "name": "Figma AI",
        "category": "Design AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "AI-powered UI and UX design platform.",
        "image": "https://www.google.com/s2/favicons?domain=figma.com&sz=128",
        "website": "https://www.figma.com"
    },
    {
        "id": 34,
        "name": "Ideogram",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "Generate AI images with high-quality text rendering.",
        "image": "https://www.google.com/s2/favicons?domain=ideogram.ai&sz=128",
        "website": "https://ideogram.ai"
    },
    {
        "id": 35,
        "name": "Flux AI",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "Advanced AI image generation model for realistic artwork.",
        "image": "https://www.google.com/s2/favicons?domain=blackforestlabs.ai&sz=128",
        "website": "https://blackforestlabs.ai"
    },
    {
        "id": 36,
        "name": "DreamStudio",
        "category": "Image AI",
        "pricing": "Paid",
        "rating": 4.8,
        "description": "Official Stable Diffusion image generation platform.",
        "image": "https://www.google.com/s2/favicons?domain=dreamstudio.ai&sz=128",
        "website": "https://dreamstudio.ai"
    },
    {
        "id": 37,
        "name": "Pixlr AI",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI-powered online photo editor and image enhancer.",
        "image": "https://www.google.com/s2/favicons?domain=pixlr.com&sz=128",
        "website": "https://pixlr.com"
    },
    {
        "id": 38,
        "name": "Clipdrop",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Remove backgrounds, upscale and edit images with AI.",
        "image": "https://www.google.com/s2/favicons?domain=clipdrop.co&sz=128",
        "website": "https://clipdrop.co"
    },
    {
        "id": 39,
        "name": "Playground AI",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Create beautiful AI-generated images from text prompts.",
        "image": "https://www.google.com/s2/favicons?domain=playground.com&sz=128",
        "website": "https://playground.com"
    },
    {
        "id": 40,
        "name": "Phind",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "AI search engine built specifically for developers.",
        "image": "https://www.google.com/s2/favicons?domain=phind.com&sz=128",
        "website": "https://www.phind.com"
    },
    {
        "id": 41,
        "name": "Codeium",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI coding assistant with autocomplete and chat.",
        "image": "https://www.google.com/s2/favicons?domain=codeium.com&sz=128",
        "website": "https://codeium.com"
    },
    {
        "id": 42,
        "name": "Tabnine",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI code completion assistant for developers.",
        "image": "https://www.google.com/s2/favicons?domain=tabnine.com&sz=128",
        "website": "https://www.tabnine.com"
    },
    {
        "id": 43,
        "name": "Replit AI",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI coding assistant integrated with Replit IDE.",
        "image": "https://www.google.com/s2/favicons?domain=replit.com&sz=128",
        "website": "https://replit.com"
    },
    {
        "id": 44,
        "name": "Blackbox AI",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI assistant for coding, debugging and programming.",
        "image": "https://www.google.com/s2/favicons?domain=blackbox.ai&sz=128",
        "website": "https://www.blackbox.ai"
    },
    {
        "id": 45,
        "name": "AskCodi",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "Generate code, SQL queries and documentation using AI.",
        "image": "https://www.google.com/s2/favicons?domain=askcodi.com&sz=128",
        "website": "https://www.askcodi.com"
    },
    {
        "id": 46,
        "name": "Sourcegraph Cody",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI coding assistant for large codebases.",
        "image": "https://www.google.com/s2/favicons?domain=sourcegraph.com&sz=128",
        "website": "https://sourcegraph.com/cody"
    },
    {
        "id": 47,
        "name": "Amazon CodeWhisperer",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI code recommendations for AWS developers.",
        "image": "https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=128",
        "website": "https://aws.amazon.com/codewhisperer"
    },
    {
        "id": 48,
        "name": "Mintlify",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI-powered documentation platform for developers.",
        "image": "https://www.google.com/s2/favicons?domain=mintlify.com&sz=128",
        "website": "https://mintlify.com"
    },
    {
        "id": 49,
        "name": "Continue.dev",
        "category": "Coding AI",
        "pricing": "Free",
        "rating": 4.8,
        "description": "Open-source AI coding assistant for VS Code and JetBrains.",
        "image": "https://www.google.com/s2/favicons?domain=continue.dev&sz=128",
        "website": "https://www.continue.dev"
    },
    {
        "id": 50,
        "name": "Mutable AI",
        "category": "Coding AI",
        "pricing": "Paid",
        "rating": 4.6,
        "description": "AI that accelerates software development workflows.",
        "image": "https://www.google.com/s2/favicons?domain=mutable.ai&sz=128",
        "website": "https://mutable.ai"
    },
    {
        "id": 51,
        "name": "Codiga",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.5,
        "description": "AI code analysis and automated code reviews.",
        "image": "https://www.google.com/s2/favicons?domain=codiga.io&sz=128",
        "website": "https://www.codiga.io"
    },
    {
        "id": 52,
        "name": "Pieces for Developers",
        "category": "Coding AI",
        "pricing": "Free",
        "rating": 4.7,
        "description": "Save, organize and reuse code snippets with AI.",
        "image": "https://www.google.com/s2/favicons?domain=pieces.app&sz=128",
        "website": "https://pieces.app"
    },
    {
        "id": 53,
        "name": "Aider",
        "category": "Coding AI",
        "pricing": "Free",
        "rating": 4.8,
        "description": "Open-source AI pair programmer for terminal workflows.",
        "image": "https://www.google.com/s2/favicons?domain=aider.chat&sz=128",
        "website": "https://aider.chat"
    },
    {
        "id": 54,
        "name": "Builder.io AI",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI-powered visual development and code generation platform.",
        "image": "https://www.google.com/s2/favicons?domain=builder.io&sz=128",
        "website": "https://www.builder.io"
    },
    {
        "id": 55,
        "name": "Bolt.new",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "Build full-stack web applications instantly with AI.",
        "image": "https://www.google.com/s2/favicons?domain=bolt.new&sz=128",
        "website": "https://bolt.new"
    },
    {
        "id": 56,
        "name": "v0",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.9,
        "description": "Generate React and Next.js UI using AI prompts.",
        "image": "https://www.google.com/s2/favicons?domain=v0.dev&sz=128",
        "website": "https://v0.dev"
    },
    {
        "id": 57,
        "name": "Lovable",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "Create full-stack apps from natural language.",
        "image": "https://www.google.com/s2/favicons?domain=lovable.dev&sz=128",
        "website": "https://lovable.dev"
    },
    {
        "id": 58,
        "name": "Windsurf",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI-native IDE for fast software development.",
        "image": "https://www.google.com/s2/favicons?domain=windsurf.com&sz=128",
        "website": "https://windsurf.com"
    },
    {
        "id": 59,
        "name": "Devin AI",
        "category": "Coding AI",
        "pricing": "Paid",
        "rating": 4.9,
        "description": "Autonomous AI software engineer for development tasks.",
        "image": "https://www.google.com/s2/favicons?domain=devin.ai&sz=128",
        "website": "https://devin.ai"
    },
    {
        "id": 60,
        "name": "Qodo",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI code review, testing and documentation assistant.",
        "image": "https://www.google.com/s2/favicons?domain=qodo.ai&sz=128",
        "website": "https://www.qodo.ai"
    },
    {
        "id": 61,
        "name": "Surfer SEO",
        "category": "SEO AI",
        "pricing": "Paid",
        "rating": 4.8,
        "description": "AI-powered SEO optimization for content creators.",
        "image": "https://www.google.com/s2/favicons?domain=surferseo.com&sz=128",
        "website": "https://surferseo.com"
    },
    {
        "id": 62,
        "name": "Frase",
        "category": "SEO AI",
        "pricing": "Paid",
        "rating": 4.8,
        "description": "Research, write and optimize SEO content using AI.",
        "image": "https://www.google.com/s2/favicons?domain=frase.io&sz=128",
        "website": "https://www.frase.io"
    },
    {
        "id": 63,
        "name": "NeuronWriter",
        "category": "SEO AI",
        "pricing": "Paid",
        "rating": 4.7,
        "description": "Optimize articles with AI-powered SEO recommendations.",
        "image": "https://www.google.com/s2/favicons?domain=neuronwriter.com&sz=128",
        "website": "https://neuronwriter.com"
    },
    {
        "id": 64,
        "name": "Scalenut",
        "category": "SEO AI",
        "pricing": "Free + Paid",
        "rating": 4.7,
        "description": "AI platform for SEO content research and writing.",
        "image": "https://www.google.com/s2/favicons?domain=scalenut.com&sz=128",
        "website": "https://www.scalenut.com"
    },
    {
        "id": 65,
        "name": "MarketMuse",
        "category": "SEO AI",
        "pricing": "Free + Paid",
        "rating": 4.8,
        "description": "AI content planning and SEO optimization platform.",
        "image": "https://www.google.com/s2/favicons?domain=marketmuse.com&sz=128",
        "website": "https://www.marketmuse.com"
    },
    {
        "id": 66,
        "name": "Suno",
        "category": "Music AI",
        "pricing": "Free +Paid",
        "rating": 4.9,
        "description": "Generate complete songs using AI.",
        "image": "https://www.google.com/s2/favicons?domain=suno.com&sz=128",
        "website": "https://suno.com"
    },
    {
        "id": 67,
        "name": "Udio",
        "category": "Music AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "Create studio-quality AI music.",
        "image": "https://www.google.com/s2/favicons?domain=udio.com&sz=128",
        "website": "https://udio.com"
    },
    {
        "id": 68,
        "name": "Kling AI",
        "category": "Video AI",
        "pricing": "Free +Paid",
        "rating": 4.9,
        "description": "AI text-to-video generation platform.",
        "image": "https://www.google.com/s2/favicons?domain=klingai.com&sz=128",
        "website": "https://klingai.com"
    },
    {
        "id": 69,
        "name": "Hailuo AI",
        "category": "Video AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "Create cinematic AI videos in minutes.",
        "image": "https://www.google.com/s2/favicons?domain=hailuoai.com&sz=128",
        "website": "https://hailuoai.com"
    },
    {
        "id": 70,
        "name": "D-ID",
        "category": "Avatar AI",
        "pricing": "Free +Paid",
        "rating": 4.7,
        "description": "Bring photos to life using AI avatars.",
        "image": "https://www.google.com/s2/favicons?domain=d-id.com&sz=128",
        "website": "https://www.d-id.com"
    },
    {
        "id": 71,
        "name": "Descript",
        "category": "Audio AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "AI audio and video editing software.",
        "image": "https://www.google.com/s2/favicons?domain=descript.com&sz=128",
        "website": "https://www.descript.com"
    },
    {
        "id": 72,
        "name": "Opus Clip",
        "category": "Video AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "Turn long videos into viral shorts.",
        "image": "https://www.google.com/s2/favicons?domain=opus.pro&sz=128",
        "website": "https://www.opus.pro"
    },
    {
        "id": 73,
        "name": "Captions",
        "category": "Video AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "AI captions and talking video creator.",
        "image": "https://www.google.com/s2/favicons?domain=captions.ai&sz=128",
        "website": "https://www.captions.ai"
    },
    {
        "id": 74,
        "name": "Elicit",
        "category": "Research AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "AI assistant for academic research.",
        "image": "https://www.google.com/s2/favicons?domain=elicit.com&sz=128",
        "website": "https://elicit.com"
    },
    {
        "id": 75,
        "name": "SciSpace",
        "category": "Research AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "Understand and summarize research papers.",
        "image": "https://www.google.com/s2/favicons?domain=typeset.io&sz=128",
        "website": "https://typeset.io"
    },
    {
        "id": 76,
        "name": "Consensus",
        "category": "Research AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "Search scientific evidence using AI.",
        "image": "https://www.google.com/s2/favicons?domain=consensus.app&sz=128",
        "website": "https://consensus.app"
    },
    {
        "id": 77,
        "name": "Harvey AI",
        "category": "Legal AI",
        "pricing": "Paid",
        "rating": 4.8,
        "description": "AI assistant designed for legal professionals.",
        "image": "https://www.google.com/s2/favicons?domain=harvey.ai&sz=128",
        "website": "https://www.harvey.ai"
    },
    {
        "id": 78,
        "name": "Glean",
        "category": "Enterprise AI",
        "pricing": "Paid",
        "rating": 4.8,
        "description": "Enterprise AI workplace search assistant.",
        "image": "https://www.google.com/s2/favicons?domain=glean.com&sz=128",
        "website": "https://www.glean.com"
    },
    {
        "id": 79,
        "name": "Arc Search",
        "category": "Search AI",
        "pricing": "Free",
        "rating": 4.7,
        "description": "AI-powered mobile search browser.",
        "image": "https://www.google.com/s2/favicons?domain=arc.net&sz=128",
        "website": "https://arc.net"
    },
    {
        "id": 80,
        "name": "Recraft AI",
        "category": "Design AI",
        "pricing": "Free +Paid",
        "rating": 4.9,
        "description": "Professional AI vector and image generator.",
        "image": "https://www.google.com/s2/favicons?domain=recraft.ai&sz=128",
        "website": "https://www.recraft.ai"
    },
    {
        "id": 81,
        "name": "Napkin AI",
        "category": "Presentation AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "Turn text into beautiful visuals instantly.",
        "image": "https://www.google.com/s2/favicons?domain=napkin.ai&sz=128",
        "website": "https://napkin.ai"
    },
    {
        "id": 82,
        "name": "NotebookLM",
        "category": "Research AI",
        "pricing": "Free",
        "rating": 4.9,
        "description": "AI notebook for documents and research.",
        "image": "https://www.google.com/s2/favicons?domain=notebooklm.google.com&sz=128",
        "website": "https://notebooklm.google.com"
    },
    {
        "id": 83,
        "name": "Higgsfield AI",
        "category": "Video AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "Create realistic AI cinematic videos.",
        "image": "https://www.google.com/s2/favicons?domain=higgsfield.ai&sz=128",
        "website": "https://higgsfield.ai"
    },
    {
        "id": 84,
        "name": "LTX Studio",
        "category": "Video AI",
        "pricing": "Free +Paid",
        "rating": 4.8,
        "description": "AI storytelling and movie production platform.",
        "image": "https://www.google.com/s2/favicons?domain=ltx.studio&sz=128",
        "website": "https://ltx.studio"
    },
    {
        "name": "Mistral Le Chat",
        "category": "Chat AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI chat assistant from Mistral AI.",
        "image": "https://www.google.com/s2/favicons?domain=chat.mistral.ai&sz=128",
        "website": "https://chat.mistral.ai",
        "id": 85
    },
    {
        "name": "DeepSeek",
        "category": "Chat AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI chat and reasoning assistant.",
        "image": "https://www.google.com/s2/favicons?domain=deepseek.com&sz=128",
        "website": "https://www.deepseek.com",
        "id": 86
    },
    {
        "name": "Grok",
        "category": "Chat AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI chat assistant from xAI.",
        "image": "https://www.google.com/s2/favicons?domain=grok.com&sz=128",
        "website": "https://grok.com",
        "id": 87
    },
    {
        "name": "Meta AI",
        "category": "Chat AI",
        "pricing": "Free",
        "rating": 0,
        "description": "AI assistant from Meta available in its apps.",
        "image": "https://www.google.com/s2/favicons?domain=meta.ai&sz=128",
        "website": "https://www.meta.ai",
        "id": 88
    },
    {
        "name": "Poe",
        "category": "Chat AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Chat with many AI models in one app.",
        "image": "https://www.google.com/s2/favicons?domain=poe.com&sz=128",
        "website": "https://poe.com",
        "id": 89
    },
    {
        "name": "Character.AI",
        "category": "Chat AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Chat with AI characters for stories and roleplay.",
        "image": "https://www.google.com/s2/favicons?domain=character.ai&sz=128",
        "website": "https://character.ai",
        "id": 90
    },
    {
        "name": "Google AI Studio",
        "category": "Coding AI",
        "pricing": "Free",
        "rating": 0,
        "description": "Google tool for trying Gemini models and building prototypes.",
        "image": "https://www.google.com/s2/favicons?domain=aistudio.google.com&sz=128",
        "website": "https://aistudio.google.com",
        "id": 91
    },
    {
        "name": "Cline",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Open-source AI coding agent for VS Code.",
        "image": "https://www.google.com/s2/favicons?domain=cline.bot&sz=128",
        "website": "https://cline.bot",
        "id": 92
    },
    {
        "name": "Groq",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Fast AI model inference for developers.",
        "image": "https://www.google.com/s2/favicons?domain=groq.com&sz=128",
        "website": "https://groq.com",
        "id": 93
    },
    {
        "name": "Ollama",
        "category": "Coding AI",
        "pricing": "Free",
        "rating": 0,
        "description": "Run open AI models locally on your computer.",
        "image": "https://www.google.com/s2/favicons?domain=ollama.com&sz=128",
        "website": "https://ollama.com",
        "id": 94
    },
    {
        "name": "Hugging Face",
        "category": "Research AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Platform for sharing and using AI models and datasets.",
        "image": "https://www.google.com/s2/favicons?domain=huggingface.co&sz=128",
        "website": "https://huggingface.co",
        "id": 95
    },
    {
        "name": "Cohere",
        "category": "Enterprise AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI models for search, writing and business apps.",
        "image": "https://www.google.com/s2/favicons?domain=cohere.com&sz=128",
        "website": "https://cohere.com",
        "id": 96
    },
    {
        "name": "Semantic Scholar",
        "category": "Research AI",
        "pricing": "Free",
        "rating": 0,
        "description": "AI-powered search for research papers.",
        "image": "https://www.google.com/s2/favicons?domain=semanticscholar.org&sz=128",
        "website": "https://www.semanticscholar.org",
        "id": 97
    },
    {
        "name": "Scite",
        "category": "Research AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Finds how research papers cite each other.",
        "image": "https://www.google.com/s2/favicons?domain=scite.ai&sz=128",
        "website": "https://scite.ai",
        "id": 98
    },
    {
        "name": "ChatPDF",
        "category": "Research AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Ask questions about the content of a PDF.",
        "image": "https://www.google.com/s2/favicons?domain=chatpdf.com&sz=128",
        "website": "https://www.chatpdf.com",
        "id": 99
    },
    {
        "name": "Quillbot",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Paraphrasing, summarizing and grammar tools.",
        "image": "https://www.google.com/s2/favicons?domain=quillbot.com&sz=128",
        "website": "https://quillbot.com",
        "id": 100
    },
    {
        "name": "Wordtune",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI writing assistant that rewrites and improves text.",
        "image": "https://www.google.com/s2/favicons?domain=wordtune.com&sz=128",
        "website": "https://www.wordtune.com",
        "id": 101
    },
    {
        "name": "Rytr",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI writing assistant for short and long content.",
        "image": "https://www.google.com/s2/favicons?domain=rytr.me&sz=128",
        "website": "https://rytr.me",
        "id": 102
    },
    {
        "name": "Krea",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI image generation and enhancement.",
        "image": "https://www.google.com/s2/favicons?domain=krea.ai&sz=128",
        "website": "https://www.krea.ai",
        "id": 103
    },
    {
        "name": "Remove.bg",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Removes image backgrounds automatically.",
        "image": "https://www.google.com/s2/favicons?domain=remove.bg&sz=128",
        "website": "https://www.remove.bg",
        "id": 104
    },
    {
        "name": "Speechify",
        "category": "Voice AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Text-to-speech reader for documents and websites.",
        "image": "https://www.google.com/s2/favicons?domain=speechify.com&sz=128",
        "website": "https://speechify.com",
        "id": 105
    },
    {
        "name": "Murf AI",
        "category": "Voice AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI voiceovers for videos and presentations.",
        "image": "https://www.google.com/s2/favicons?domain=murf.ai&sz=128",
        "website": "https://murf.ai",
        "id": 106
    },
    {
        "name": "Lovo",
        "category": "Voice AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI voice generator with many voices.",
        "image": "https://www.google.com/s2/favicons?domain=lovo.ai&sz=128",
        "website": "https://lovo.ai",
        "id": 107
    },
    {
        "name": "Make",
        "category": "Automation AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Visual tool to automate apps and workflows.",
        "image": "https://www.google.com/s2/favicons?domain=make.com&sz=128",
        "website": "https://www.make.com",
        "id": 108
    },
    {
        "name": "n8n",
        "category": "Automation AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Workflow automation tool you can self-host.",
        "image": "https://www.google.com/s2/favicons?domain=n8n.io&sz=128",
        "website": "https://n8n.io",
        "id": 109
    },
    {
        "name": "Semrush",
        "category": "SEO AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "SEO research and content tools with AI features.",
        "image": "https://www.google.com/s2/favicons?domain=semrush.com&sz=128",
        "website": "https://www.semrush.com",
        "id": 110
    },
    {
        "name": "Tome",
        "category": "Presentation AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI tool for creating presentations and stories.",
        "image": "https://www.google.com/s2/favicons?domain=tome.app&sz=128",
        "website": "https://tome.app",
        "id": 111
    },
    {
        "name": "Mem",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI note-taking app that organizes your notes.",
        "image": "https://www.google.com/s2/favicons?domain=mem.ai&sz=128",
        "website": "https://mem.ai",
        "id": 112
    },
    {
        "name": "Reclaim",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI calendar assistant that schedules your tasks.",
        "image": "https://www.google.com/s2/favicons?domain=reclaim.ai&sz=128",
        "website": "https://reclaim.ai",
        "id": 113
    },
    {
        "name": "Krisp",
        "category": "Audio AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI noise cancellation for calls and meetings.",
        "image": "https://www.google.com/s2/favicons?domain=krisp.ai&sz=128",
        "website": "https://krisp.ai",
        "id": 114
    },
    {
        "name": "OpenAI Sora",
        "category": "Video AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "AI video generation from text and images.",
        "image": "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
        "website": "https://openai.com/sora",
        "id": 115
    },
    {
        "name": "HubSpot",
        "category": "Marketing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "CRM and marketing tools with AI for content and campaigns.",
        "image": "https://www.google.com/s2/favicons?domain=hubspot.com&sz=128",
        "website": "https://www.hubspot.com",
        "id": 116
    },
    {
        "name": "Mailchimp",
        "category": "Marketing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Email marketing and automation with AI-written content.",
        "image": "https://www.google.com/s2/favicons?domain=mailchimp.com&sz=128",
        "website": "https://mailchimp.com",
        "id": 117
    },
    {
        "name": "Brevo",
        "category": "Marketing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Email, SMS and marketing automation for growing businesses.",
        "image": "https://www.google.com/s2/favicons?domain=brevo.com&sz=128",
        "website": "https://www.brevo.com",
        "id": 118
    },
    {
        "name": "Hootsuite",
        "category": "Marketing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Schedule and manage social media posts across platforms.",
        "image": "https://www.google.com/s2/favicons?domain=hootsuite.com&sz=128",
        "website": "https://www.hootsuite.com",
        "id": 119
    },
    {
        "name": "Buffer",
        "category": "Marketing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Plan, publish and analyze social media content.",
        "image": "https://www.google.com/s2/favicons?domain=buffer.com&sz=128",
        "website": "https://buffer.com",
        "id": 120
    },
    {
        "name": "Sprout Social",
        "category": "Marketing AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Social media management and reporting for teams.",
        "image": "https://www.google.com/s2/favicons?domain=sproutsocial.com&sz=128",
        "website": "https://sproutsocial.com",
        "id": 121
    },
    {
        "name": "Salesforce Einstein",
        "category": "Sales AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "AI features built into the Salesforce CRM.",
        "image": "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
        "website": "https://www.salesforce.com",
        "id": 122
    },
    {
        "name": "Pipedrive",
        "category": "Sales AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Sales CRM that helps teams track and manage deals.",
        "image": "https://www.google.com/s2/favicons?domain=pipedrive.com&sz=128",
        "website": "https://www.pipedrive.com",
        "id": 123
    },
    {
        "name": "Apollo.io",
        "category": "Sales AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Find leads and contact details, with AI outreach tools.",
        "image": "https://www.google.com/s2/favicons?domain=apollo.io&sz=128",
        "website": "https://www.apollo.io",
        "id": 124
    },
    {
        "name": "Gong",
        "category": "Sales AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Records and analyzes sales calls to improve results.",
        "image": "https://www.google.com/s2/favicons?domain=gong.io&sz=128",
        "website": "https://www.gong.io",
        "id": 125
    },
    {
        "name": "Clay",
        "category": "Sales AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Build and enrich lead lists from many data sources.",
        "image": "https://www.google.com/s2/favicons?domain=clay.com&sz=128",
        "website": "https://www.clay.com",
        "id": 126
    },
    {
        "name": "Lavender",
        "category": "Sales AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI coach that improves sales emails.",
        "image": "https://www.google.com/s2/favicons?domain=lavender.ai&sz=128",
        "website": "https://www.lavender.ai",
        "id": 127
    },
    {
        "name": "Intercom",
        "category": "Customer Support AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Customer messaging and AI support agent for websites.",
        "image": "https://www.google.com/s2/favicons?domain=intercom.com&sz=128",
        "website": "https://www.intercom.com",
        "id": 128
    },
    {
        "name": "Zendesk",
        "category": "Customer Support AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Customer service software with AI-assisted replies.",
        "image": "https://www.google.com/s2/favicons?domain=zendesk.com&sz=128",
        "website": "https://www.zendesk.com",
        "id": 129
    },
    {
        "name": "Tidio",
        "category": "Customer Support AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Live chat and AI chatbots for small businesses.",
        "image": "https://www.google.com/s2/favicons?domain=tidio.com&sz=128",
        "website": "https://www.tidio.com",
        "id": 130
    },
    {
        "name": "Gusto",
        "category": "HR AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Payroll, benefits and HR software for small businesses.",
        "image": "https://www.google.com/s2/favicons?domain=gusto.com&sz=128",
        "website": "https://gusto.com",
        "id": 131
    },
    {
        "name": "Rippling",
        "category": "HR AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "HR, payroll and IT management in one platform.",
        "image": "https://www.google.com/s2/favicons?domain=rippling.com&sz=128",
        "website": "https://www.rippling.com",
        "id": 132
    },
    {
        "name": "Deel",
        "category": "HR AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Hire and pay international employees and contractors.",
        "image": "https://www.google.com/s2/favicons?domain=deel.com&sz=128",
        "website": "https://www.deel.com",
        "id": 133
    },
    {
        "name": "BambooHR",
        "category": "HR AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "HR software for employee records and onboarding.",
        "image": "https://www.google.com/s2/favicons?domain=bamboohr.com&sz=128",
        "website": "https://www.bamboohr.com",
        "id": 134
    },
    {
        "name": "QuickBooks",
        "category": "Finance AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Accounting software with AI for bookkeeping and invoices.",
        "image": "https://www.google.com/s2/favicons?domain=quickbooks.intuit.com&sz=128",
        "website": "https://quickbooks.intuit.com",
        "id": 135
    },
    {
        "name": "Xero",
        "category": "Finance AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Cloud accounting software for small businesses.",
        "image": "https://www.google.com/s2/favicons?domain=xero.com&sz=128",
        "website": "https://www.xero.com",
        "id": 136
    },
    {
        "name": "Ramp",
        "category": "Finance AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Corporate cards and expense management with automation.",
        "image": "https://www.google.com/s2/favicons?domain=ramp.com&sz=128",
        "website": "https://ramp.com",
        "id": 137
    },
    {
        "name": "Brex",
        "category": "Finance AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Business banking, cards and spend management.",
        "image": "https://www.google.com/s2/favicons?domain=brex.com&sz=128",
        "website": "https://www.brex.com",
        "id": 138
    },
    {
        "name": "Tableau",
        "category": "Analytics AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Data visualization and analytics with AI insights.",
        "image": "https://www.google.com/s2/favicons?domain=tableau.com&sz=128",
        "website": "https://www.tableau.com",
        "id": 139
    },
    {
        "name": "Power BI",
        "category": "Analytics AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Microsoft business intelligence tool for dashboards and reports.",
        "image": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
        "website": "https://www.microsoft.com/power-platform/products/power-bi",
        "id": 140
    },
    {
        "name": "Google Workspace",
        "category": "Enterprise AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Business email, docs and meetings with Gemini AI features.",
        "image": "https://www.google.com/s2/favicons?domain=workspace.google.com&sz=128",
        "website": "https://workspace.google.com",
        "id": 141
    },
    {
        "name": "Zoho",
        "category": "Enterprise AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Business apps for CRM, finance and operations.",
        "image": "https://www.google.com/s2/favicons?domain=zoho.com&sz=128",
        "website": "https://www.zoho.com",
        "id": 142
    },
    {
        "name": "Asana",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Project and task management for teams.",
        "image": "https://www.google.com/s2/favicons?domain=asana.com&sz=128",
        "website": "https://asana.com",
        "id": 143
    },
    {
        "name": "ClickUp",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "All-in-one project management with AI features.",
        "image": "https://www.google.com/s2/favicons?domain=clickup.com&sz=128",
        "website": "https://clickup.com",
        "id": 144
    },
    {
        "name": "monday.com",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Work management platform for planning and tracking.",
        "image": "https://www.google.com/s2/favicons?domain=monday.com&sz=128",
        "website": "https://monday.com",
        "id": 145
    },
    {
        "name": "Trello",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Visual boards for organizing projects and tasks.",
        "image": "https://www.google.com/s2/favicons?domain=trello.com&sz=128",
        "website": "https://trello.com",
        "id": 146
    },
    {
        "name": "Slack",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Team messaging and collaboration with AI summaries.",
        "image": "https://www.google.com/s2/favicons?domain=slack.com&sz=128",
        "website": "https://slack.com",
        "id": 147
    },
    {
        "name": "Zoom",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Video meetings with AI meeting summaries.",
        "image": "https://www.google.com/s2/favicons?domain=zoom.us&sz=128",
        "website": "https://zoom.us",
        "id": 148
    },
    {
        "name": "Calendly",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Automated scheduling for meetings and calls.",
        "image": "https://www.google.com/s2/favicons?domain=calendly.com&sz=128",
        "website": "https://calendly.com",
        "id": 149
    },
    {
        "name": "Airtable",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Flexible database and workflow tool for teams.",
        "image": "https://www.google.com/s2/favicons?domain=airtable.com&sz=128",
        "website": "https://www.airtable.com",
        "id": 150
    },
    {
        "name": "Fathom",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Records, transcribes and summarizes meetings.",
        "image": "https://www.google.com/s2/favicons?domain=fathom.video&sz=128",
        "website": "https://fathom.video",
        "id": 151
    },
    {
        "name": "DocuSign",
        "category": "Legal AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Electronic signatures and agreement management.",
        "image": "https://www.google.com/s2/favicons?domain=docusign.com&sz=128",
        "website": "https://www.docusign.com",
        "id": 152
    },
    {
        "name": "Ironclad",
        "category": "Legal AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Digital contract management for legal and business teams.",
        "image": "https://www.google.com/s2/favicons?domain=ironcladapp.com&sz=128",
        "website": "https://ironcladapp.com",
        "id": 153
    },
    {
        "name": "Khanmigo",
        "category": "Education AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "AI tutor from Khan Academy that guides students step by step.",
        "image": "https://www.google.com/s2/favicons?domain=khanacademy.org&sz=128",
        "website": "https://www.khanacademy.org/khanmigo",
        "id": 154
    },
    {
        "name": "Quizlet",
        "category": "Education AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Study tools with AI flashcards, quizzes and practice.",
        "image": "https://www.google.com/s2/favicons?domain=quizlet.com&sz=128",
        "website": "https://quizlet.com",
        "id": 155
    },
    {
        "name": "Duolingo",
        "category": "Education AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Language learning app with AI-powered lessons.",
        "image": "https://www.google.com/s2/favicons?domain=duolingo.com&sz=128",
        "website": "https://www.duolingo.com",
        "id": 156
    },
    {
        "name": "Photomath",
        "category": "Education AI",
        "pricing": "Free",
        "rating": 0,
        "description": "Camera-based math solver that shows step-by-step solutions.",
        "image": "https://www.google.com/s2/favicons?domain=photomath.com&sz=128",
        "website": "https://photomath.com",
        "id": 157
    },
    {
        "name": "Pictory",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Turns articles and scripts into short videos.",
        "image": "https://www.google.com/s2/favicons?domain=pictory.ai&sz=128",
        "website": "https://pictory.ai",
        "id": 158
    },
    {
        "name": "InVideo",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Online video editor with AI script-to-video tools.",
        "image": "https://www.google.com/s2/favicons?domain=invideo.io&sz=128",
        "website": "https://invideo.io",
        "id": 159
    },
    {
        "name": "CapCut",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Video editor with AI effects, captions and templates.",
        "image": "https://www.google.com/s2/favicons?domain=capcut.com&sz=128",
        "website": "https://www.capcut.com",
        "id": 160
    },
    {
        "name": "JetBrains AI",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI assistant built into JetBrains coding tools.",
        "image": "https://www.google.com/s2/favicons?domain=jetbrains.com&sz=128",
        "website": "https://www.jetbrains.com/ai",
        "id": 161
    },
    {
        "name": "Warp",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Terminal with AI command suggestions and help.",
        "image": "https://www.google.com/s2/favicons?domain=warp.dev&sz=128",
        "website": "https://www.warp.dev",
        "id": 162
    },
    {
        "name": "Supabase",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Open-source backend for building apps with a database and login.",
        "image": "https://www.google.com/s2/favicons?domain=supabase.com&sz=128",
        "website": "https://supabase.com",
        "id": 163
    },
    {
        "name": "Vercel",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Hosting platform for web apps, with AI tools for developers.",
        "image": "https://www.google.com/s2/favicons?domain=vercel.com&sz=128",
        "website": "https://vercel.com",
        "id": 164
    },
    {
        "name": "Framer",
        "category": "Design AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Website builder with AI for creating and publishing sites.",
        "image": "https://www.google.com/s2/favicons?domain=framer.com&sz=128",
        "website": "https://www.framer.com",
        "id": 165
    },
    {
        "name": "Looka",
        "category": "Design AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Creates logos and brand kits with AI.",
        "image": "https://www.google.com/s2/favicons?domain=looka.com&sz=128",
        "website": "https://looka.com",
        "id": 166
    },
    {
        "name": "You.com",
        "category": "Search AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI search engine with chat and research modes.",
        "image": "https://www.google.com/s2/favicons?domain=you.com&sz=128",
        "website": "https://you.com",
        "id": 167
    },
    {
        "name": "Kagi",
        "category": "Search AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Ad-free search engine with AI summaries.",
        "image": "https://www.google.com/s2/favicons?domain=kagi.com&sz=128",
        "website": "https://kagi.com",
        "id": 168
    },
    {
        "name": "Genspark",
        "category": "Search AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI search that builds pages with sources and summaries.",
        "image": "https://www.google.com/s2/favicons?domain=genspark.ai&sz=128",
        "website": "https://www.genspark.ai",
        "id": 169
    },
    {
        "name": "Coda",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Docs that combine text, tables and AI automations.",
        "image": "https://www.google.com/s2/favicons?domain=coda.io&sz=128",
        "website": "https://coda.io",
        "id": 170
    },
    {
        "name": "Evernote",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Note-taking app with AI search and summaries.",
        "image": "https://www.google.com/s2/favicons?domain=evernote.com&sz=128",
        "website": "https://evernote.com",
        "id": 171
    },
    {
        "name": "Todoist",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Task manager with AI-assisted task entry.",
        "image": "https://www.google.com/s2/favicons?domain=todoist.com&sz=128",
        "website": "https://todoist.com",
        "id": 172
    },
    {
        "name": "Dropbox",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Cloud file storage with AI search and summaries.",
        "image": "https://www.google.com/s2/favicons?domain=dropbox.com&sz=128",
        "website": "https://www.dropbox.com",
        "id": 173
    },
    {
        "name": "Miro",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Online whiteboard for brainstorming and planning.",
        "image": "https://www.google.com/s2/favicons?domain=miro.com&sz=128",
        "website": "https://miro.com",
        "id": 174
    },
    {
        "name": "Tactiq",
        "category": "Productivity AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Live meeting transcripts and summaries.",
        "image": "https://www.google.com/s2/favicons?domain=tactiq.io&sz=128",
        "website": "https://tactiq.io",
        "id": 175
    },
    {
        "name": "Box",
        "category": "Enterprise AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Secure cloud content management with AI search.",
        "image": "https://www.google.com/s2/favicons?domain=box.com&sz=128",
        "website": "https://www.box.com",
        "id": 176
    },
    {
        "name": "Writer",
        "category": "Enterprise AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Enterprise AI writing platform for brand-safe content.",
        "image": "https://www.google.com/s2/favicons?domain=writer.com&sz=128",
        "website": "https://writer.com",
        "id": 177
    },
    {
        "name": "Pinecone",
        "category": "Enterprise AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Vector database for building AI search and apps.",
        "image": "https://www.google.com/s2/favicons?domain=pinecone.io&sz=128",
        "website": "https://www.pinecone.io",
        "id": 178
    },
    {
        "name": "Prezi",
        "category": "Presentation AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Presentation software with zooming layouts and AI tools.",
        "image": "https://www.google.com/s2/favicons?domain=prezi.com&sz=128",
        "website": "https://prezi.com",
        "id": 179
    },
    {
        "name": "Pitch",
        "category": "Presentation AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Collaborative presentation tool with AI slide creation.",
        "image": "https://www.google.com/s2/favicons?domain=pitch.com&sz=128",
        "website": "https://pitch.com",
        "id": 180
    },
    {
        "name": "Simplified",
        "category": "Design AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "All-in-one design and social content tool with AI.",
        "image": "https://www.google.com/s2/favicons?domain=simplified.com&sz=128",
        "website": "https://simplified.com",
        "id": 181
    },
    {
        "name": "Visme",
        "category": "Design AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Visual content maker for infographics and reports.",
        "image": "https://www.google.com/s2/favicons?domain=visme.co&sz=128",
        "website": "https://visme.co",
        "id": 182
    },
    {
        "name": "Picsart",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Photo and video editor with AI image tools.",
        "image": "https://www.google.com/s2/favicons?domain=picsart.com&sz=128",
        "website": "https://picsart.com",
        "id": 183
    },
    {
        "name": "Fotor",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Photo editor with AI enhancement and background removal.",
        "image": "https://www.google.com/s2/favicons?domain=fotor.com&sz=128",
        "website": "https://www.fotor.com",
        "id": 184
    },
    {
        "name": "Artbreeder",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Blends and creates images with AI sliders.",
        "image": "https://www.google.com/s2/favicons?domain=artbreeder.com&sz=128",
        "website": "https://www.artbreeder.com",
        "id": 185
    },
    {
        "name": "Hotpot",
        "category": "Image AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "AI image generator and art tools.",
        "image": "https://www.google.com/s2/favicons?domain=hotpot.ai&sz=128",
        "website": "https://hotpot.ai",
        "id": 186
    },
    {
        "name": "Vyond",
        "category": "Video AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Animated video maker for training and marketing.",
        "image": "https://www.google.com/s2/favicons?domain=vyond.com&sz=128",
        "website": "https://www.vyond.com",
        "id": 187
    },
    {
        "name": "Animoto",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Simple video maker for social and business clips.",
        "image": "https://www.google.com/s2/favicons?domain=animoto.com&sz=128",
        "website": "https://animoto.com",
        "id": 188
    },
    {
        "name": "Kapwing",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Online video editor with AI subtitles and tools.",
        "image": "https://www.google.com/s2/favicons?domain=kapwing.com&sz=128",
        "website": "https://www.kapwing.com",
        "id": 189
    },
    {
        "name": "Loom",
        "category": "Video AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Screen and video recording with AI summaries.",
        "image": "https://www.google.com/s2/favicons?domain=loom.com&sz=128",
        "website": "https://www.loom.com",
        "id": 190
    },
    {
        "name": "Rev",
        "category": "Audio AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Transcription and captioning with AI and human options.",
        "image": "https://www.google.com/s2/favicons?domain=rev.com&sz=128",
        "website": "https://www.rev.com",
        "id": 191
    },
    {
        "name": "Adobe Podcast",
        "category": "Audio AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Audio enhancement and podcast editing with AI.",
        "image": "https://www.google.com/s2/favicons?domain=podcast.adobe.com&sz=128",
        "website": "https://podcast.adobe.com",
        "id": 192
    },
    {
        "name": "Riverside",
        "category": "Audio AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Records high-quality remote podcasts and interviews.",
        "image": "https://www.google.com/s2/favicons?domain=riverside.fm&sz=128",
        "website": "https://riverside.fm",
        "id": 193
    },
    {
        "name": "Notta",
        "category": "Audio AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Transcribes meetings and audio files with AI.",
        "image": "https://www.google.com/s2/favicons?domain=notta.ai&sz=128",
        "website": "https://www.notta.ai",
        "id": 194
    },
    {
        "name": "Sudowrite",
        "category": "Writing AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "AI writing tool for fiction and creative drafts.",
        "image": "https://www.google.com/s2/favicons?domain=sudowrite.com&sz=128",
        "website": "https://www.sudowrite.com",
        "id": 195
    },
    {
        "name": "ProWritingAid",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Writing editor for grammar, style and pacing.",
        "image": "https://www.google.com/s2/favicons?domain=prowritingaid.com&sz=128",
        "website": "https://prowritingaid.com",
        "id": 196
    },
    {
        "name": "Hemingway Editor",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Makes writing clearer and easier to read.",
        "image": "https://www.google.com/s2/favicons?domain=hemingwayapp.com&sz=128",
        "website": "https://hemingwayapp.com",
        "id": 197
    },
    {
        "name": "Anyword",
        "category": "Writing AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Marketing copy generator with performance predictions.",
        "image": "https://www.google.com/s2/favicons?domain=anyword.com&sz=128",
        "website": "https://anyword.com",
        "id": 198
    },
    {
        "name": "Bubble",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "No-code builder for web apps with AI features.",
        "image": "https://www.google.com/s2/favicons?domain=bubble.io&sz=128",
        "website": "https://bubble.io",
        "id": 199
    },
    {
        "name": "Retool",
        "category": "Coding AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Build internal tools quickly with AI help.",
        "image": "https://www.google.com/s2/favicons?domain=retool.com&sz=128",
        "website": "https://retool.com",
        "id": 200
    },
    {
        "name": "Freshdesk",
        "category": "Customer Support AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Help desk software with AI ticket routing and replies.",
        "image": "https://www.google.com/s2/favicons?domain=freshdesk.com&sz=128",
        "website": "https://www.freshdesk.com",
        "id": 201
    },
    {
        "name": "Help Scout",
        "category": "Customer Support AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Shared inbox and help desk for customer support teams.",
        "image": "https://www.google.com/s2/favicons?domain=helpscout.com&sz=128",
        "website": "https://www.helpscout.com",
        "id": 202
    },
    {
        "name": "Crisp",
        "category": "Customer Support AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Live chat and customer messaging with AI replies.",
        "image": "https://www.google.com/s2/favicons?domain=crisp.chat&sz=128",
        "website": "https://crisp.chat",
        "id": 203
    },
    {
        "name": "Close",
        "category": "Sales AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Sales CRM with calling, email and AI call summaries.",
        "image": "https://www.google.com/s2/favicons?domain=close.com&sz=128",
        "website": "https://close.com",
        "id": 204
    },
    {
        "name": "Outreach",
        "category": "Sales AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Sales engagement platform that automates outreach with AI.",
        "image": "https://www.google.com/s2/favicons?domain=outreach.io&sz=128",
        "website": "https://www.outreach.io",
        "id": 205
    },
    {
        "name": "Wave",
        "category": "Finance AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Free accounting and invoicing tools for small businesses.",
        "image": "https://www.google.com/s2/favicons?domain=waveapps.com&sz=128",
        "website": "https://www.waveapps.com",
        "id": 206
    },
    {
        "name": "Expensify",
        "category": "Finance AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Expense reports and receipt scanning with AI categorization.",
        "image": "https://www.google.com/s2/favicons?domain=expensify.com&sz=128",
        "website": "https://www.expensify.com",
        "id": 207
    },
    {
        "name": "Bill.com",
        "category": "Finance AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "Automates accounts payable and receivable for businesses.",
        "image": "https://www.google.com/s2/favicons?domain=bill.com&sz=128",
        "website": "https://www.bill.com",
        "id": 208
    },
    {
        "name": "PandaDoc",
        "category": "Legal AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Create, send and e-sign proposals and contracts with AI help.",
        "image": "https://www.google.com/s2/favicons?domain=pandadoc.com&sz=128",
        "website": "https://www.pandadoc.com",
        "id": 209
    },
    {
        "name": "Jotform",
        "category": "Enterprise AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Online forms and workflow automation with AI form building.",
        "image": "https://www.google.com/s2/favicons?domain=jotform.com&sz=128",
        "website": "https://www.jotform.com",
        "id": 210
    },
    {
        "name": "Typeform",
        "category": "Enterprise AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "Interactive forms and surveys for collecting business data.",
        "image": "https://www.google.com/s2/favicons?domain=typeform.com&sz=128",
        "website": "https://www.typeform.com",
        "id": 211
    },
    {
        "name": "Ahrefs",
        "category": "SEO AI",
        "pricing": "Paid",
        "rating": 0,
        "description": "SEO toolkit for keyword research, backlinks and site audits.",
        "image": "https://www.google.com/s2/favicons?domain=ahrefs.com&sz=128",
        "website": "https://ahrefs.com",
        "id": 212
    },
    {
        "name": "Moz",
        "category": "SEO AI",
        "pricing": "Free + Paid",
        "rating": 0,
        "description": "SEO software for keyword research and rank tracking.",
        "image": "https://www.google.com/s2/favicons?domain=moz.com&sz=128",
        "website": "https://moz.com",
        "id": 213
    }
];
