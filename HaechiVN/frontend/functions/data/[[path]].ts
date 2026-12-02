import { errorResponse } from "../api/_utils";

// Chặn các file dữ liệu cũ từng nằm dưới public/data. Riêng bộ thẻ curated
// được AppProvider tải lúc chạy (để không nhét 8 MB JSON vào bundle).
const ALLOWED = new Set(["/data/curated-decks.json"]);

export const onRequest: PagesFunction = async (context) => {
  if (ALLOWED.has(new URL(context.request.url).pathname)) return context.next();
  return errorResponse("Không tìm thấy học liệu công khai.", 404);
};
