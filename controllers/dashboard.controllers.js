import dashboardService from "../services/dashboard.services.js";
import { sendSuccess } from "../utils/response.js";

export const getStats = async (req, res, next) => {
  try {
    const stats = await dashboardService.getDashboardStats();
    return sendSuccess(res, { message: "Dashboard statistics", data: stats });
  } catch (error) {
    next(error);
  }
};
