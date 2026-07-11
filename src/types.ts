export type TriggerType = 'scheduler' | 'webhook' | 'manual' | 'trend_alert';

export type ActionType = 'gemini_ai' | 'line_notify' | 'facebook_post' | 'tiktok_post' | 'youtube_post' | 'webhook_out' | 'email_send' | 'notebook_research' | 'video_generation';

export interface BaseNode {
  id: string;
  name: string;
}

export interface TriggerNode extends BaseNode {
  type: TriggerType;
  config: {
    interval?: '1m' | '5m' | '1h' | '1d'; // For scheduler
    customHeaders?: string; // For webhook headers validation
    samplePayload?: string; // For webhook JSON formatting
    
    // Trend Alert Config
    trendCategory?: 'ai_tech' | 'digital_marketing' | 'passive_income' | 'general_tech';
    trendRegion?: 'TH' | 'US';
    minTrendScore?: number; // Minimum popularity score (0-100)
  };
}

export interface ActionNode extends BaseNode {
  type: ActionType;
  config: {
    // Notebook Research Config
    researchTopic?: string;
    researchInstruction?: string;

    // Video Generation Config
    videoScriptPrompt?: string;
    videoVoiceName?: 'Kore' | 'Charon' | 'Fenrir' | 'Zephyr' | 'Puck';
    videoAspectRatio?: '16:9' | '9:16';
    videoStyle?: string;
    enableSubtitles?: boolean;
    subtitleLanguage?: 'th' | 'en' | 'th_en';

    // Gemini Config
    prompt?: string;
    systemInstruction?: string;
    
    // Line Notify Config
    lineToken?: string;
    messageTemplate?: string;
    
    // Facebook Post Config
    pageId?: string;
    pageAccessToken?: string;
    postTemplate?: string;
    facebookAccountId?: string;
    
    // TikTok Post Config
    tiktokVideoTitle?: string;
    tiktokDescription?: string;
    tiktokAccountId?: string;
    
    // YouTube Video Post Config
    youtubeVideoTitle?: string;
    youtubeDescription?: string;
    youtubeChannelId?: string;
    youtubeVideoUrl?: string;
    youtubeAccountId?: string;
    
    // Webhook Out Config
    method?: 'GET' | 'POST';
    url?: string;
    headers?: string;
    bodyTemplate?: string;

    // Email Send Config
    emailServiceType?: 'smtp' | 'api_service';
    emailSmtpHost?: string;
    emailSmtpPort?: string;
    emailSmtpUser?: string;
    emailSmtpPass?: string;
    emailApiService?: 'sendgrid' | 'resend' | 'mailgun';
    emailApiKey?: string;
    emailFrom?: string;
    emailTo?: string;
    emailSubject?: string;
    emailBodyTemplate?: string;
  };
}

export interface ExecutionHistory {
  id: string;
  flowId: string;
  timestamp: string;
  status: 'success' | 'failed' | 'running';
  triggerType: TriggerType;
  triggerPayload: Record<string, any>;
  steps: {
    nodeId: string;
    nodeName: string;
    nodeType: ActionType;
    status: 'success' | 'failed';
    output: Record<string, any>;
    error?: string;
  }[];
  errorMessage?: string;
}

export interface Flow {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  trigger: TriggerNode;
  actions: ActionNode[];
  history: ExecutionHistory[];
  notifyOnCompleteLine?: boolean;
  notifyLineToken?: string;
}

export type AccountPlatform = 'facebook' | 'tiktok' | 'youtube';

export interface ConnectedAccount {
  id: string;
  platform: AccountPlatform;
  name: string;
  username?: string;
  avatarUrl?: string;
  connectedAt: string;
  credentials: {
    accessToken?: string;
    pageId?: string;
    refreshToken?: string;
    clientKey?: string;
    channelId?: string;
    customNote?: string;
    [key: string]: any;
  };
}
