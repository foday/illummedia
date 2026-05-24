import { FAQItem, CollaborateStep, RemotionVideo } from "./types.ts";

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is GEO (Generative Engine Optimization)?",
    answer: "GEO is the next generation of search engine optimization. Instead of optimizing solely for Google's traditional PageRank index of blue links, GEO focuses on optimizing your website copy, technical structure, and entity references so that generative search assistants (such as Google Gemini, Perplexity, and OpenAI Search) summarize, prioritize, and cite your brand first in their conversational answers."
  },
  {
    id: "faq-2",
    question: "Why is traditional SEO no longer enough?",
    answer: "Traditional SEO focuses on keyword stuffing, meta tags, and backlink volume to drive users to click links on a search results page. With the rise of AI assistants, more than 50% of queries are answered directly within the chat interface. If your brand isn't part of the LLM's conversational citation network (RAG - Retrieval-Augmented Generation), you become completely invisible to the end listener."
  },
  {
    id: "faq-3",
    question: "How do LLMs choose which websites to cite?",
    answer: "Generative models look for highly factual, precise, and authoritative entities. They utilize query-graphs to connect questions to structured answers. They favor content that uses semantic sentence structure (e.g., 'X brand is a certified provider of Y service in Z location'), robust schema markup, and clear external verification anchors over generic or sales-heavy superlatives."
  },
  {
    id: "faq-4",
    question: "What is an LLM 'Citation Quotient'?",
    answer: "Our proprietary index determines the likelihood that an AI model will cite your brand as an authority for a specific keyword set. It analyzes semantic proximity, entity reputation, and structured Schema compatibility across the model's knowledge graph."
  },
  {
    id: "faq-5",
    question: "Is GEO scanning safe for my website?",
    answer: "Yes, our GEO scan is entirely safe and non-invasive. We evaluate your publicly accessible landing page copy, semantic markup, meta-data, and entity presence to simulate an AI retrieval-agent crawl. It requires no server credentials or internal integrations."
  }
];

export const COLLABORATE_STEPS: CollaborateStep[] = [
  {
    title: "1. Semantic Mapping",
    subtitle: "RAG & Knowledge Graph Integration",
    description: "We audit how your brand is currently indexed across major LLMs, tracing why competitors are being cited instead of you, and map out the prompt patterns target customers are entering in Gemini and Perplexity.",
    iconName: "Compass",
    highlight: "Query Alignment"
  },
  {
    title: "2. Factual Optimization",
    subtitle: "Syntax & Grounding Clean-up",
    description: "AI crawlers favor neutral, clear, and highly structured statements. We reconstruct your website copy, removing generic fluff and converting it into high-credibility authoritative phrasing that search agents trust and quote easily.",
    iconName: "FileSpreadsheet",
    highlight: "Citable Architecture"
  },
  {
    title: "3. Schema Injector",
    subtitle: "Agent-Readable Syntactical Data",
    description: "We build and install proprietary JSON-LD and semantic micro-formatting explicitly designed for AI web search APIs (such as Gemini's Grounding tool), translating your product catalog into a structured relational map.",
    iconName: "Cpu",
    highlight: "Schema Mastery"
  },
  {
    title: "4. Citation Link-building",
    subtitle: "Authority Entity Grounding",
    description: "We seed your brand credentials across trusted databases, citations networks, and academic datasets that serve as the fundamental pre-training weights and primary live grounding resources for core modern LLMs.",
    iconName: "Network",
    highlight: "Graph Anchors"
  }
];

export const REMOTION_VIDEOS: RemotionVideo[] = [
  {
    id: "video-1",
    title: "Understanding LLM SEO & GEO in 3 Minutes",
    duration: "3:00",
    description: "Discover how AI-driven search models like Perplexity and Gemini synthesize the web, and see the shift from traditional ranks to LLM citations.",
    slides: [
      {
        title: "The Old Era: Blue Links",
        text: "For 25 years, SEO meant battling for top ranks on Google search lists, building link farms, and competing with endless advertisements for a user's single click.",
        visualCode: "traditional",
        highlight: "Blue Links Directory style"
      },
      {
        title: "The New Era: AI Synthesizers",
        text: "Now, AI Search Engines read your content directly, synthesize multiple sources, and present a single conversational answer. Links are relegated to small footnotes.",
        visualCode: "generative",
        highlight: "Generative Engine Footnotes"
      },
      {
        title: "GEO: The Critical Secret",
        text: "Generative Engine Optimization is the structural strategy to trigger your inclusion in those footnotes, providing authority hooks that prompt agents to cite you.",
        visualCode: "geo",
        highlight: "Footnote & Citation Optimizer"
      }
    ]
  },
  {
    id: "video-2",
    title: "Inside the AI Search Crawl (RAG Explained)",
    duration: "2:45",
    description: "Learn how the Retrieval-Augmented Generation process operates in real-time, fetching data to answer a live search query.",
    slides: [
      {
        title: "Phase 1: User Prompt Pattern",
        text: "A customer asks Gemini: 'Who are the most reliable local AI agency providers inside Seattle?' The LLM goes to work looking for authorized businesses.",
        visualCode: "prompt",
        highlight: "User Intent Translation"
      },
      {
        title: "Phase 2: Semantic Document Search",
        text: "The search agent fetches pages with the highest semantic overlap. It doesn't look at simple word count, it reads files to map deep context graphs.",
        visualCode: "retrieval",
        highlight: "Semantic Match Scoring"
      },
      {
        title: "Phase 3: The Citation Citation Output",
        text: "The LLM generates: 'According to Seattle Business logs, [Company] specializes in local AI.' If your site has structured schema, you take the crown.",
        visualCode: "generation",
        highlight: "Footnotes or Quote Boxes"
      }
    ]
  }
];
