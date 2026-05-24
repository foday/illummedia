export interface ActionPlanItem {
  priority: string;
  area: string;
  recommendation: string;
}

export interface ScanResult {
  citationScore: number;
  keywordMatchRating: string;
  brandContextAssociation: string;
  keyFindings: string[];
  actionPlan: ActionPlanItem[];
  llmSampleCitation: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface RemotionVideo {
  id: string;
  title: string;
  duration: string;
  description: string;
  slides: {
    title: string;
    text: string;
    visualCode: string; // Describes visual theme of that video slide
    highlight: string;
  }[];
}

export interface CollaborateStep {
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  highlight: string;
}
