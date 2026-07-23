const YOUTUBE_THUMBNAIL_ORIGIN = "https://i.ytimg.com";
const YOUTUBE_EMBED_ORIGIN = "https://www.youtube-nocookie.com";

export function getYouTubeThumbnailUrl(youtubeId: string) {
  return `${YOUTUBE_THUMBNAIL_ORIGIN}/vi/${youtubeId}/maxresdefault.jpg`;
}

export function getYouTubeThumbnailFallbackUrl(youtubeId: string) {
  return `${YOUTUBE_THUMBNAIL_ORIGIN}/vi/${youtubeId}/hqdefault.jpg`;
}

export function getYouTubeEmbedUrl(youtubeId: string) {
  return `${YOUTUBE_EMBED_ORIGIN}/embed/${youtubeId}`;
}
