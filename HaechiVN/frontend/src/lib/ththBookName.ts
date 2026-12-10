/** Tên hiển thị của bộ từ theo số quyển: quyển 1–2 là Sơ cấp 1–2, quyển 3–4 là Trung cấp 1–2. */
export const ththBookName = (book: number) => (book <= 2 ? `Từ vựng Sơ cấp ${book}` : `Từ vựng Trung cấp ${book - 2}`);
