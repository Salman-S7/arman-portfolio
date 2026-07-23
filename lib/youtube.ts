const YOUTUBE_THUMBNAIL_ORIGIN = "https://i.ytimg.com";
const YOUTUBE_EMBED_ORIGIN = "https://www.youtube-nocookie.com";
const YOUTUBE_HQ_ONLY_IDS = new Set([
  "zsoERsQpmlc",
  "EGFMMMTbtE8",
  "HehREnVoj5U",
  "-3WO4o6iwZo",
]);

export function getYouTubeThumbnailUrl(youtubeId: string) {
  if (YOUTUBE_HQ_ONLY_IDS.has(youtubeId)) {
    return getYouTubeThumbnailFallbackUrl(youtubeId);
  }

  return `${YOUTUBE_THUMBNAIL_ORIGIN}/vi/${youtubeId}/maxresdefault.jpg`;
}

export function getYouTubeThumbnailFallbackUrl(youtubeId: string) {
  return `${YOUTUBE_THUMBNAIL_ORIGIN}/vi/${youtubeId}/hqdefault.jpg`;
}

export function getYouTubeEmbedUrl(youtubeId: string, autoplay = false) {
  return `${YOUTUBE_EMBED_ORIGIN}/embed/${youtubeId}${autoplay ? "?autoplay=1" : ""}`;
}

export function getYouTubeWatchUrl(youtubeId: string) {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}
