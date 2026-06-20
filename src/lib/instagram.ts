export function getCleanInstagramUrl(url: string): string {
  return url.trim().split("?")[0].replace(/\/+$/, "");
}

export function getInstagramEmbedUrl(url: string): string {
  const cleaned = getCleanInstagramUrl(url);
  if (cleaned.includes("/embed")) return cleaned;
  return `${cleaned}/embed/captioned`;
}

export function isValidInstagramReelUrl(url: string): boolean {
  return /instagram\.com\/(reel|p|reels)\//i.test(url);
}

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

export function processInstagramEmbeds(): void {
  window.instgrm?.Embeds.process();
}

export function loadInstagramEmbedScript(onLoad?: () => void): void {
  if (document.getElementById("instagram-embed-script")) {
    onLoad?.();
    return;
  }

  const script = document.createElement("script");
  script.id = "instagram-embed-script";
  script.src = "https://www.instagram.com/embed.js";
  script.async = true;
  script.onload = () => onLoad?.();
  document.body.appendChild(script);
}
