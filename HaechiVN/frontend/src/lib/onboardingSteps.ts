import type { FeatureKey } from "./featureFlags";

export type TourLayout = "desktop" | "mobile";

/** target: giá trị `data-tour` của phần tử cần tô sáng; null = thẻ giữa màn hình, không tô sáng gì. */
export interface TourStep {
  target: string | null;
  title: string;
  body: string;
}

interface NavInfo {
  target: string;
  feature?: FeatureKey;
  title: string;
  body: string;
}

// Thứ tự giống sidebar desktop. Chỉ gồm chức năng có trên bản deploy (không beta).
const NAV: NavInfo[] = [
  { target: "home", title: "Trang chủ", body: "Tổng quan việc học hôm nay và lối tắt vào phần đang học dở." },
  { target: "flashcards", feature: "flashcards", title: "Học tập", body: "Học từ mới và ôn thẻ đến hạn. Lịch ôn tự tính theo trí nhớ của bạn, mỗi ngày chỉ cần ôn phần đến hạn." },
  { target: "classes", feature: "classes", title: "Lớp học", body: "Vào lớp bằng mã giáo viên gửi, làm bài tập được giao và theo dõi tiến độ." },
  { target: "notifications", title: "Thông báo", body: "Nhắc ôn bài, bài tập mới và tin nhắn từ lớp." },
  { target: "explore", feature: "explore", title: "Khám phá", body: "Chọn bộ thẻ có sẵn rồi thêm vào kho để học." },
  { target: "topik", feature: "topik", title: "TOPIK", body: "Luyện đề TOPIK I và TOPIK II." },
  { target: "placementTest", feature: "placementTest", title: "Kiểm tra vốn từ", body: "Bài kiểm tra ngắn để biết trình độ và nhận gợi ý bộ thẻ phù hợp." },
  { target: "dictionary", feature: "dictionary", title: "Từ điển", body: "Tra từ Hàn, Việt, Anh trong từ điển NIKL." },
  { target: "blog", title: "Blog", body: "Bài viết về cách học tiếng Hàn và luyện thi." },
  { target: "leaderboard", feature: "leaderboard", title: "Bảng xếp hạng", body: "So điểm học tập với mọi người." },
];

// Thanh dưới trên điện thoại (BottomNav), đúng thứ tự hiển thị. Các mục còn lại nằm trong Menu.
const MOBILE_TABS = ["home", "explore", "flashcards", "notifications"];

const INTRO: TourStep = {
  target: null,
  title: "Chào mừng đến HaechiVN",
  body: "Mình dẫn bạn đi một vòng các chức năng chính, mất chưa tới một phút. Bấm Bỏ qua nếu bạn muốn tự khám phá.",
};

export function stepsFor(layout: TourLayout, isEnabled: (feature?: FeatureKey) => boolean): TourStep[] {
  const nav = NAV.filter((item) => isEnabled(item.feature));
  const toStep = ({ target, title, body }: NavInfo): TourStep => ({ target, title, body });
  if (layout === "desktop") {
    const steps = [INTRO, ...nav.map(toStep)];
    const last = steps[steps.length - 1];
    steps[steps.length - 1] = { ...last, body: `${last.body} Muốn xem lại hướng dẫn này thì bấm "Xem hướng dẫn" ở cuối thanh bên.` };
    return steps;
  }
  const tabs = MOBILE_TABS.flatMap((target) => nav.filter((item) => item.target === target)).map(toStep);
  const inMenu = nav.filter((item) => !MOBILE_TABS.includes(item.target)).map((item) => item.title);
  const menu: TourStep = {
    target: "menu",
    title: "Menu",
    body: `${inMenu.length ? `Các mục còn lại nằm ở đây: ${inMenu.join(", ")}. ` : ""}Muốn xem lại hướng dẫn này thì mở Menu và bấm "Xem hướng dẫn".`,
  };
  return [INTRO, ...tabs, menu];
}

export type TourId = "app" | "explore" | "flashcards";

// Hướng dẫn riêng từng trang, hiện lần đầu vào trang. Đích là `data-tour` trong nội dung trang, chung cho desktop và điện thoại.
const PAGE_TOURS: Record<Exclude<TourId, "app">, TourStep[]> = {
  explore: [
    { target: "explore-search", title: "Tìm bộ thẻ", body: "Đây là kho bộ thẻ có sẵn. Gõ tên bộ hoặc chủ đề để lọc nhanh." },
    { target: "explore-view", title: "Kiểu hiển thị", body: "Đổi giữa dạng ô và dạng danh sách. Dạng danh sách có nút + để thêm bộ ngay." },
    { target: "explore-deck", title: "Xem và thêm bộ", body: "Bấm vào một bộ để xem trước các thẻ rồi thêm vào kho. Bộ đã thêm sẽ nằm trong Học tập." },
  ],
  flashcards: [
    { target: "flash-actions", title: "Học mỗi ngày", body: "Ôn tập gom thẻ đến hạn và từ mới của hôm nay. Ô cuối đặt số từ mới mỗi ngày. Có bộ đang học dở thì nút Học tiếp mở lại bộ đó." },
    { target: "flash-decks", title: "Kho thẻ của bạn", body: "Mỗi dòng là một bộ, kèm số thẻ mới, số thẻ cần ôn và phần đã học. Bấm vào một bộ để học riêng bộ đó." },
    { target: "flash-search", title: "Tìm bộ", body: "Lọc nhanh khi kho có nhiều bộ. Nút Khám phá bên cạnh mở kho bộ thẻ có sẵn để thêm bộ mới." },
  ],
};

/** Trang có hướng dẫn riêng (chỉ đúng trang gốc, không tính trang con như /explore/<id>). */
export function pageTourFor(pathname: string): Exclude<TourId, "app"> | null {
  if (pathname === "/explore") return "explore";
  if (pathname === "/flashcards") return "flashcards";
  return null;
}

export function tourSteps(tour: TourId, layout: TourLayout, isEnabled: (feature?: FeatureKey) => boolean): TourStep[] {
  return tour === "app" ? stepsFor(layout, isEnabled) : PAGE_TOURS[tour];
}

/** Người đã học đều hơn 3 ngày thì coi là người dùng cũ, không tự mở tour. */
export const isSeasonedLearner = (user: { streak?: number; longest_streak?: number }) =>
  Math.max(user.streak ?? 0, user.longest_streak ?? 0) > 3;

// Tour chung giữ key cũ để người đã xem không bị hiện lại.
export const tourDoneKey = (userId: string, tour: TourId = "app") =>
  tour === "app" ? `haechivn_tour_done:${userId}` : `haechivn_tour_done:${tour}:${userId}`;
