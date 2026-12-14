/**
 * YouTube helpers: extract video ID from supported YouTube URL formats
 * and build the embed URL.
 *
 * Supported formats:
 *   https://www.youtube.com/watch?v=VIDEO_ID
 *   https://youtu.be/VIDEO_ID
 *   https://www.youtube.com/embed/VIDEO_ID
 *   https://www.youtube.com/v/VIDEO_ID
 *   https://www.youtube.com/watch?v=VIDEO_ID&t=...
 *   raw video ID
 */

const YOUTUBE_REGEX =
  /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

export const extractYouTubeVideoId = (input) => {
  if (!input) return null;
  const trimmed = input.trim();
  // Already a raw video ID (11 chars, alnum/_/-)
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(YOUTUBE_REGEX);
  return match ? match[1] : null;
};

export const getYouTubeEmbedUrl = (videoId) => {
  if (!videoId) return null;
  return `https://www.youtube.com/embed/${videoId}`;
};

export const getYouTubeThumbnailUrl = (videoId, quality = "mqdefault") => {
  if (!videoId) return null;
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
};
