import ContactMessage from "../models/ContactMessage.js";
import { paginate } from "../utils/pagination.js";
import AppError from "../utils/AppError.js";

export const createContact = async (data) => {
  const contact = await ContactMessage.create(data);
  return contact;
};

export const getAll = async (query) => {
  const filter = {};
  if (query.isRead !== undefined) filter.isRead = query.isRead;
  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { email: { $regex: query.search, $options: "i" } },
      { subject: { $regex: query.search, $options: "i" } },
    ];
  }

  const { page, limit, skip, meta } = paginate({
    page: query.page,
    limit: query.limit,
    total: 0,
  });

  const [messages, total] = await Promise.all([
    ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    ContactMessage.countDocuments(filter),
  ]);

  meta.total = total;
  meta.totalPages = Math.ceil(total / limit);
  meta.page = page;
  meta.limit = limit;

  return { data: messages, meta };
};

export const getById = async (id) => {
  const message = await ContactMessage.findById(id);
  if (!message) throw new AppError("Message not found.", 404);
  return message;
};

export const markRead = async (id, isRead) => {
  const message = await ContactMessage.findById(id);
  if (!message) throw new AppError("Message not found.", 404);
  message.isRead = isRead;
  await message.save();
  return message;
};

export const remove = async (id) => {
  const message = await ContactMessage.findById(id);
  if (!message) throw new AppError("Message not found.", 404);
  await ContactMessage.findByIdAndDelete(id);
  return { message: "Message deleted successfully." };
};

export default {
  createContact,
  getAll,
  getById,
  markRead,
  remove,
};
