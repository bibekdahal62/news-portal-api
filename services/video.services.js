import Video from "../models/Video.js";
import Category from "../models/Category.js";
import { extractYouTubeVideoId, getYouTubeThumbnailUrl, getYouTubeEmbedUrl } from "../utils/youtube.js";
import { generateSlug, makeUniqueSlug } from "../utils/slug.js";
import { paginate } from "../utils/pagination.js";
import fileUploader from "../utils/fileUploader.js";
import AppError from "../utils/AppError.js";

const PUBLIC_FILTER = { status: "published", isActive: true };

export const createVideo = async (data, file) => {
  const videoId = extractYouTubeVideoId(data.youtubeUrl);
  if (!videoId) {
    throw new AppError("Invalid YouTube URL. Supported: youtube.com/watch, youtu.be, youtube.com/embed", 400);
  }

  const existing = await Video.findOne({ videoId });
  if (existing) {
    throw new AppError("Video already exists.", 409);
  }

  let thumbnail = { url: getYouTubeThumbnailUrl(videoId), publicId: null };
  if (file) {
    const uploaded = await fileUploader.uploadFiles([file]);
    thumbnail = { url: uploaded[0].url, publicId: uploaded[0].publicId };
  }

  let slug = generateSlug(data.title);
  slug = await makeUniqueSlug(Video, slug);

  const video = await Video.create({
    youtubeUrl: data.youtubeUrl,
    videoId,
    title: data.title,
    slug,
    description: data.description || "",
    thumbnail,
    category: data.category || null,
    publishDate: data.publishDate ? new Date(data.publishDate) : new Date(),
    status: data.status || "draft",
  });
  return video;
};

export const getAll = async (query, options = {}) => {
  const { public: isPublic = false } = options;
  const filter = isPublic ? { ...PUBLIC_FILTER } : {};
  if (!isPublic) {
    if (query.status) filter.status = query.status;
    filter.isActive = true;
  }
  if (query.category) filter.category = query.category;
  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: "i" } },
      { description: { $regex: query.search, $options: "i" } },
    ];
  }

  const { page, limit, skip, meta } = paginate({
    page: query.page,
    limit: query.limit,
    total: 0,
  });

  const sortOrder = {
    [query.sort || "publishDate"]: query.order === "asc" ? 1 : -1,
  };

  const [videos, total] = await Promise.all([
    Video.find(filter)
      .populate("category", "name slug")
      .sort(sortOrder)
      .skip(skip)
      .limit(limit),
    Video.countDocuments(filter),
  ]);

  meta.total = total;
  meta.totalPages = Math.ceil(total / limit);
  meta.page = page;
  meta.limit = limit;

  return { data: videos, meta };
};

export const getBySlug = async (slug, options = {}) => {
  const { public: isPublic = false } = options;
  const filter = isPublic ? { ...PUBLIC_FILTER, slug } : { slug };
  const video = await Video.findOne(filter).populate("category", "name slug");
  if (!video) throw new AppError("Video not found.", 404);
  return video;
};

export const getById = async (id) => {
  const video = await Video.findById(id).populate("category", "name slug");
  if (!video) throw new AppError("Video not found.", 404);
  return video;
};

export const update = async (id, data, file) => {
  const video = await Video.findById(id);
  if (!video) throw new AppError("Video not found.", 404);

  if (data.youtubeUrl && data.youtubeUrl !== video.youtubeUrl) {
    const videoId = extractYouTubeVideoId(data.youtubeUrl);
    if (!videoId) {
      throw new AppError("Invalid YouTube URL.", 400);
    }
    const existing = await Video.findOne({ videoId, _id: { $ne: id } });
    if (existing) throw new AppError("Video already exists.", 409);
    video.youtubeUrl = data.youtubeUrl;
    video.videoId = videoId;
    video.thumbnail = { url: getYouTubeThumbnailUrl(videoId), publicId: null };
  }

  if (file) {
    if (video.thumbnail && video.thumbnail.publicId) {
      await fileUploader.deleteFile(video.thumbnail.publicId);
    }
    const uploaded = await fileUploader.uploadFiles([file]);
    video.thumbnail = { url: uploaded[0].url, publicId: uploaded[0].publicId };
  }

  if (data.title && data.title !== video.title) {
    video.slug = await makeUniqueSlug(Video, generateSlug(data.title), {
      excludeId: video._id,
    });
  }

  Object.assign(video, data);
  if (data.publishDate) video.publishDate = new Date(data.publishDate);
  await video.save();
  return video;
};

export const remove = async (id) => {
  const video = await Video.findById(id);
  if (!video) throw new AppError("Video not found.", 404);

  if (video.thumbnail && video.thumbnail.publicId) {
    await fileUploader.deleteFile(video.thumbnail.publicId);
  }

  await Video.findByIdAndDelete(id);
  return { message: "Video deleted successfully." };
};

export const publish = async (id) => {
  const video = await Video.findById(id);
  if (!video) throw new AppError("Video not found.", 404);
  video.status = "published";
  video.publishDate = new Date();
  await video.save();
  return video;
};

export const unpublish = async (id) => {
  const video = await Video.findById(id);
  if (!video) throw new AppError("Video not found.", 404);
  video.status = "draft";
  video.publishDate = null;
  await video.save();
  return video;
};

export const getEmbedUrl = (videoId) => getYouTubeEmbedUrl(videoId);

export default {
  createVideo,
  getAll,
  getBySlug,
  getById,
  update,
  remove,
  publish,
  unpublish,
  getEmbedUrl,
};
