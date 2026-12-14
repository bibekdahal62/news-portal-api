import News from "../models/News.js";
import Category from "../models/Category.js";
import Video from "../models/Video.js";
import Gallery from "../models/Gallery.js";
import Advertisement from "../models/Advertisement.js";
import ContactMessage from "../models/ContactMessage.js";

export const getDashboardStats = async () => {
  const [
    totalNews,
    newsByStatus,
    totalCategories,
    totalVideos,
    videosByStatus,
    totalGalleries,
    galleriesByStatus,
    totalAds,
    activeAds,
    totalContacts,
    unreadContacts,
    recentNews,
    recentVideos,
    recentGalleries,
    recentContacts,
  ] = await Promise.all([
    News.countDocuments({}),
    News.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Category.countDocuments({}),
    Video.countDocuments({}),
    Video.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Gallery.countDocuments({}),
    Gallery.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Advertisement.countDocuments({}),
    Advertisement.countDocuments({ isActive: true }),
    ContactMessage.countDocuments({}),
    ContactMessage.countDocuments({ isRead: false }),
    News.find({}).sort({ createdAt: -1 }).limit(5).populate("category", "name slug"),
    Video.find({}).sort({ createdAt: -1 }).limit(5),
    Gallery.find({}).sort({ createdAt: -1 }).limit(5),
    ContactMessage.find({}).sort({ createdAt: -1 }).limit(5),
  ]);

  const countBy = (arr) => {
    const map = {};
    for (const item of arr) map[item._id] = item.count;
    return map;
  };

  return {
    news: {
      total: totalNews,
      byStatus: countBy(newsByStatus),
    },
    categories: {
      total: totalCategories,
    },
    videos: {
      total: totalVideos,
      byStatus: countBy(videosByStatus),
    },
    galleries: {
      total: totalGalleries,
      byStatus: countBy(galleriesByStatus),
    },
    advertisements: {
      total: totalAds,
      active: activeAds,
    },
    contacts: {
      total: totalContacts,
      unread: unreadContacts,
    },
    recent: {
      news: recentNews,
      videos: recentVideos,
      galleries: recentGalleries,
      contacts: recentContacts,
    },
  };
};

export default {
  getDashboardStats,
};
