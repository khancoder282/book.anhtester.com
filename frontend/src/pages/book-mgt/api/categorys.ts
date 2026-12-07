import { axios } from 'src/api/axios';

const get = () => axios.get('/category-book').then((res) => res.data.list as Categories[]);

/** Số sách AVAILABLE của một category, đúng bộ lọc mà danh sách sách của khách dùng (stores/filter.ts) */
const countAvailable = (name: string) =>
  axios
    .get('/book', {
      params: {
        limit: 1,
        search: JSON.stringify({
          categories: { some: { name: { in: [name] } } },
          status: 'AVAILABLE',
        }),
      },
    })
    .then((res) => res.data.pagination.total as number);

const loadAvailable = async () => {
  const list = await get();
  const counts = await Promise.all(list.map((c) => (c.bookCount > 0 ? countAvailable(c.name) : 0)));
  return list.map((c, i) => ({ ...c, bookCount: counts[i] }));
};
let availableInFlight: Promise<Categories[]> | null = null;

export const Category = {
  get,
  /**
   * Như `get` nhưng `bookCount` chỉ đếm sách AVAILABLE. Khách chỉ thấy sách đang bán, còn
   * `bookCount` của server đếm mọi sách ⇒ pill "Công nghệ thông tin 7" bấm vào chỉ có 6 cuốn (2026-12-08).
   * Hàm cấp module, truyền thẳng vào useRequest được (không tạo callback mới mỗi lần render).
   */
  getAvailable: () => {
    // Trang Book gọi cùng lúc ở băng rôn và hàng pill: dùng chung một lượt đếm
    availableInFlight ??= loadAvailable().finally(() => {
      availableInFlight = null;
    });
    return availableInFlight;
  },
  create: (name: string) => axios.post('/category-book', { name }),
  update: (name: string, newName: string) => axios.put(`/category-book/`, { name, newName }),
  setStatus: (name: string, isActive: boolean) => axios.put(`/category-book/`, { name, isActive }),
  delete: (name: string) => axios.delete(`/category-book/${encodeURIComponent(name)}`),
};
