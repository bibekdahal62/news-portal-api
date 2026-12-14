import Gallery from "../models/Gallery.js";
import fileUploader from "../utils/fileUploader.js";
import { generateSlug, makeUniqueSlug } from "../utils/slug.js";
import { paginate } from "../utils/pagination.js";
import AppError from "../utils/AppError.js";

const PUBLIC_FILTER = { status: "published", isActive: true };

export const createAlbum = async (data, coverFile) => {
  let slug = generateSlug(data.title);
  slug = await makeUniqueSlug(Gallery, slug);

  let coverImage = { url: null, publicId: null };
  if (coverFile) {
    const uploaded = await fileUploader.uploadFiles([coverFile]);
    coverImage = { url: uploaded[0].url, publicId: uploaded[0].publicId };
  }

  const album = await Gallery.create({
    ...data,
    slug,
    coverImage,
    images: [],
  });
  return album;
};

export const getAll = async (query, options = {}) => {
  const { public: isPublic = false } = options;
  const filter = isPublic ? { ...PUBLIC_FILTER } : {};
  if (!isPublic) {
    if (query.status) filter.status = query.status;
    filter.isActive = true;
  }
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

  const [albums, total] = await Promise.all([
    Gallery.find(filter)
      .sort(sortOrder)
      .skip(skip)
      .limit(limit)
      .select("-images"), // exclude images for list view
    Gallery.countDocuments(filter),
  ]);

  meta.total = total;
  meta.totalPages = Math.ceil(total / limit);
  meta.page = page;
  meta.limit = limit;

  return { data: albums, meta };
};

export const getAlbumBySlug = async (slug, options = {}) => {
  const { public: isPublic = false } = options;
  const filter = isPublic ? { ...PUBLIC_FILTER, slug } : { slug };
  const album = await Gallery.findOne(filter);
  if (!album) throw new AppError("Album not found.", 404);
  return album;
};

export const getAlbumById = async (id) => {
  const album = await Gallery.findById(id);
  if (!album) throw new AppError("Album not found.", 404);
  return album;
};

export const updateAlbum = async (id, data, coverFile) => {
  const album = await Gallery.findById(id);
  if (!album) throw new AppError("Album not found.", 404);

  if (coverFile) {
    if (album.coverImage && album.coverImage.publicId) {
      await fileUploader.deleteFile(album.coverImage.publicId);
    }
    const uploaded = await fileUploader.uploadFiles([coverFile]);
    album.coverImage = { url: uploaded[0].url, publicId: uploaded[0].publicId };
  }

  if (data.title && data.title !== album.title) {
    album.slug = await makeUniqueSlug(Gallery, generateSlug(data.title), {
      excludeId: album._id,
    });
  }

  Object.assign(album, data);
  if (data.publishDate) album.publishDate = new Date(data.publishDate);
  await album.save();
  return album;
};

export const uploadImages = async (id, files) => {
  const album = await Gallery.findById(id);
  if (!album) throw new AppError("Album not found.", 404);

  if (!files || files.length === 0) {
    throw new AppError("No images provided.", 400);
  }

  const uploaded = await fileUploader.uploadFiles(files);
  const newImages = uploaded.map((u, index) => ({
    url: u.url,
    publicId: u.publicId,
    caption: "",
    order: (album.images.length || 0) + index,
  }));

  album.images.push(...newImages);
  await album.save();
  return album;
};

export const updateImage = async (albumId, imageId, data) => {
  const album = await Gallery.findById(albumId);
  if (!album) throw new AppError("Album not found.", 404);

  const image = album.images.id(imageId);
  if (!image) throw new AppError("Image not found in album.", 404);

  if (data.caption !== undefined) image.caption = data.caption;
  if (data.order !== undefined) image.order = data.order;

  await album.save();
  return album;
};

export const removeImage = async (albumId, imageId) => {
  const album = await Gallery.findById(albumId);
  if (!album) throw new AppError("Album not found.", 404);

  const image = album.images.id(imageId);
  if (!image) throw new AppError("Image not found in album.", 404);

  if (image.publicId) {
    await fileUploader.deleteFile(image.publicId);
  }

  album.images.pull(imageId);
  await album.save();
  return album;
};

export const setCover = async (albumId, imageId) => {
  const album = await Gallery.findById(albumId);
  if (!album) throw new AppError("Album not found.", 404);

  const image = album.images.id(imageId);
  if (!image) throw new AppError("Image not found in album.", 404);

  album.coverImage = { url: image.url, publicId: image.publicId };
  await album.save();
  return album;
};

export const removeAlbum = async (id) => {
  const album = await Gallery.findById(id);
  if (!album) throw new AppError("Album not found.", 404);

  if (album.coverImage && album.coverImage.publicId) {
    await fileUploader.deleteFile(album.coverImage.publicId);
  }
  for (const image of album.images) {
    if (image.publicId) await fileUploader.deleteFile(image.publicId);
  }

  await Gallery.findByIdAndDelete(id);
  return { message: "Album deleted successfully." };
};

export const publish = async (id) => {
  const album = await Gallery.findById(id);
  if (!album) throw new AppError("Album not found.", 404);
  album.status = "published";
  album.publishDate = new Date();
  await album.save();
  return album;
};

export const unpublish = async (id) => {
  const album = await Gallery.findById(id);
  if (!album) throw new AppError("Album not found.", 404);
  album.status = "draft";
  album.publishDate = null;
  await album.save();
  return album;
};

export default {
  createAlbum,
  getAll,
  getAlbumBySlug,
  getAlbumById,
  updateAlbum,
  uploadImages,
  updateImage,
  removeImage,
  setCover,
  removeAlbum,
  publish,
  unpublish,
};
