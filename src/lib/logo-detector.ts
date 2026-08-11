const BRAND_LOGOS: Record<string, string> = {
  netflix: "https://assets.stickpng.com/images/580b57fcd9996e24bc43c529.png",
  spotify: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
  aws: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  github: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
  figma: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
  chatgpt: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
  openai: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
  notion: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Notion-logo.svg",
  vercel: "https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png",
  adobe: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_2017.svg",
  creativecloud: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_2017.svg",
  slack: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg",
  zoom: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Zoom_Communications_Logo.svg",
  google: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
  youtube: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg",
  midjourney: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.png",
  framer: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Framer_Logo.svg",
  jetbrains: "https://upload.wikimedia.org/wikipedia/commons/1/1a/JetBrains_Logo_2016.svg",
  linear: "https://linear.app/favicon.ico",
  supabase: "https://supabase.com/favicon/favicon-32x32.png",
  canva: "https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg",
  apple: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  applemusic: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  disney: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg",
  hulu: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Hulu_Logo.svg",
  dropbox: "https://upload.wikimedia.org/wikipedia/commons/7/78/Dropbox_Icon.svg",
  cursor: "https://www.cursor.com/favicon.ico",
  anthropic: "https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg",
  claude: "https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg",
};

export function getAutoLogoUrl(name: string, customWebsiteUrl?: string): string {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  for (const [key, logoUrl] of Object.entries(BRAND_LOGOS)) {
    if (cleanName.includes(key)) {
      return logoUrl;
    }
  }

  if (customWebsiteUrl && customWebsiteUrl.includes('.')) {
    const domain = customWebsiteUrl.replace(/https?:\/\//, '').split('/')[0];
    return `https://logo.clearbit.com/${domain}`;
  }

  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=8EA9DC&color=ffffff&bold=true`;
}
