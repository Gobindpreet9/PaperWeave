export type TtsFeature = "persona" | "multiSpeaker" | "streaming" | "customVoice";

export interface SynthesisRequest {
  userId: string;
  sourceId: string;
  text: string;
  format: "full" | "summary" | "podcast";
  voiceId?: string;
  personaPrompt?: string;
  speed?: number;
  metadata?: Record<string, unknown>;
}

export interface SynthesisResult {
  audioUrl?: string;
  audioBuffer?: ArrayBuffer | Buffer;
  contentType?: string;
  durationSeconds?: number;
  provider: string;
  providerCost?: number;
  metadata?: Record<string, unknown>;
}

export interface TtsEngine {
  readonly name: string;
  readonly supportedFeatures: Set<TtsFeature>;
  synthesize(request: SynthesisRequest): Promise<SynthesisResult>;
  estimateCost?(request: SynthesisRequest): Promise<number | undefined>;
}

export interface ProviderContext {
  tier: "standard" | "pro" | "custom";
  providerOverride?: string;
  credentials: Record<string, string>;
  userConfig?: Record<string, unknown>;
}

export interface GenerationRecord {
  id: string;
  title: string;
  description?: string;
  format: SynthesisRequest["format"];
  provider: string;
  voiceName?: string;
  durationSeconds?: number;
  createdAt: string;
  audioDataUrl: string;
  metadata?: Record<string, unknown>;
}
