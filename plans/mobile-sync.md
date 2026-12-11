# Thay đổi cần đồng bộ sang app mobile

Repo mobile: `../mobile-book.anhtester.com`. Đây là app Capacitor dùng **gần như cùng mã nguồn React** với `frontend/` (cùng cấu trúc `src/pages`, `src/layouts`, `src/routes`), nên phần lớn thay đổi UI có thể chép file sang rồi chỉnh layout cho màn hình nhỏ.

> ⚠️ App mobile gọi API **production** `https://book.anhtester.com`, không gọi backend local. Thay đổi backend (API mới, API đổi) chỉ tới được app mobile **sau khi deploy backend lên production**. Cột *Cần deploy backend* cho biết mục nào phụ thuộc việc này.

## Tóm tắt

| Mã | Ngày | Thay đổi | Đổi API? | Cần deploy backend | Mobile |
|---|---|---|---|---|---|
| [2026-11-20-01](#2026-11-20-01) | 2026-11-20 | Màn Category riêng | Không (dùng API có sẵn), sửa cách gọi DELETE | Không | ⏳ Chưa làm |
| [2026-11-20-02](#2026-11-20-02) | 2026-11-20 | Màn Database xem cấu trúc bảng | **Có**: thêm `GET /api/db/schema` | **Có** | ⏳ Tuỳ chọn (mobile chưa có màn Database) |
| [2026-11-20-03](#2026-11-20-03) | 2026-11-20 | Ảnh bìa mặc định cho sách | Không | Không | ⏳ Chưa làm |
| [2026-11-20-04](#2026-11-20-04) | 2026-11-20 | Dữ liệu Address theo đơn vị hành chính hiện hành | Không đổi hình dạng; dữ liệu + thứ tự trả về đổi | **Có** (+ nạp dữ liệu trên VPS) | Không cần sửa code |
| [2026-11-20-05](#2026-11-20-05) | 2026-11-20 | Khuyến mãi: giá trị có đơn vị, trạng thái theo ngày | Không | Không | ⏳ Chưa làm |
| [2026-11-20-06](#2026-11-20-06) | 2026-11-20 | Đa ngôn ngữ vi / en + nút chuyển | Không | Không | ⏳ Chưa làm (việc lớn nhất) |
| [2026-11-20-07](#2026-11-20-07) | 2026-11-20 | Tiêu đề tab đổi ngay khi chuyển trang | Không | Không | ⏳ Chưa làm |
| [2026-11-20-08](#2026-11-20-08) | 2026-11-20 | Ẩn màn File và Database | Không | Không | ⏳ Chưa làm (ẩn màn File bên mobile) |
| [2026-11-20-09](#2026-11-20-09) | 2026-11-20 | Trang Cần trợ giúp (`/help`) | Không | Không | ⏳ Chưa làm |
| [2026-11-20-10](#2026-11-20-10) | 2026-11-20 | Sửa bug Auth + User (token, phiên, chỉ sửa chính mình) | **Có**, nhiều chỗ | **Có** | ⏳ Chưa làm — **ảnh hưởng đăng nhập của app** |
| [2026-11-20-11](#2026-11-20-11) | 2026-11-20 | Sửa bug Book + Promotion (PATCH một phần, giá bán, validate) | **Có** | **Có** | ⏳ Chưa làm |
| [2026-11-20-12](#2026-11-20-12) | 2026-11-20 | Sửa bug File + System + Category (đường dẫn, loại file, token) | **Có** | **Có** | ⏳ Chưa làm |
| [2026-11-20-13](#2026-11-20-13) | 2026-11-20 | Category: Status bật/tắt, bấm số sách mở trang Book đã lọc | **Có**: thêm `isActive` (GET/POST/PUT) | **Có** (+ `prisma db push` thêm cột) | ⏳ Chưa làm |
| [2026-11-20-14](#2026-11-20-14) | 2026-11-20 | Swagger: server mặc định theo môi trường | Không (chỉ đổi danh sách `servers` của tài liệu) | Không bắt buộc | Không cần làm |
| [2026-11-20-15](#2026-11-20-15) | 2026-11-20 | Dashboard: sửa bố cục thẻ số liệu, gắn link tên + icon thẻ, khối kiểm thử thông báo | Không | Không | ⏳ Chưa làm |
| [2026-11-20-16](#2026-11-20-16) | 2026-11-20 | Form sách: bảng giá theo khuyến mãi, cảnh báo KM chưa áp dụng, hộp chi tiết KM | Không | Không | ⏳ Chưa làm |
| [2026-11-20-17](#2026-11-20-17) | 2026-11-20 | Sách: 6 trường không bắt buộc (tác giả, NXB, năm, số trang, ISBN, ngôn ngữ) | **Có**: thêm trường ở POST/PATCH/GET `/api/book` | **Có** (+ `prisma db push` thêm 6 cột) | ⏳ Chưa làm |
| [2026-11-20-18](#2026-11-20-18) | 2026-11-20 | Swagger ẩn File + Database; bật CORS `/api/*` | Không đổi endpoint; thêm header CORS | Có (để Swagger production có thay đổi) | Không cần làm |
| [2026-11-21-01](#2026-11-21-01) | 2026-11-21 | Đơn hàng (backend): báo giá giỏ, đặt đơn, xem / huỷ đơn | **Có**: thêm nhóm `/api/order` (5 endpoint) | **Có** (+ `prisma db push` thêm 2 bảng, 2 enum) | ⏳ Chưa làm (UI web xong, xem 2026-11-21-04) |
| [2026-11-21-02](#2026-11-21-02) | 2026-11-21 | Giao diện theo AT UI kit, chữ to hơn, sidebar thu gọn, scrollbar / con trỏ, tiêu đề trang | Không | Không | ⏳ Chưa làm |
| [2026-11-21-03](#2026-11-21-03) | 2026-11-21 | Màn Book kiểu nhà sách, trang chi tiết (zoom ảnh, đọc thử, cùng thể loại) | **Có**: thêm `previewTitle`, `previewContent` (POST/PATCH/GET chi tiết), `hasPreview` + `previewTitle` (GET danh sách) | **Có** (+ `prisma db push` thêm 2 cột) | ⏳ Chưa làm |
| [2026-11-21-04](#2026-11-21-04) | 2026-11-21 | Giỏ hàng, thanh toán 4 bước, Đơn hàng của tôi (UI) | Không (dùng `/api/order` của 2026-11-21-01) | **Có** (đi cùng 2026-11-21-01) | ⏳ Chưa làm |
| [2026-11-21-05](#2026-11-21-05) | 2026-11-21 | Upload ≤ 4MB / lần + giới hạn 20 lần / phút, chặn tên lạ; ảnh sách tự xoá; trang Book 20 cuốn / trang + phân trang; bảng không nhảy khi chuyển trang; chip sách đã chọn không tràn | **Có**: `POST /api/file` (422 tổng > 4MB, 429, tên), `pictures` của sách (422) | **Có** | ⏳ Chưa làm |
| [2026-11-21-06](#2026-11-21-06) | 2026-11-21 | Form khuyến mãi: bảng chọn sách hiện đúng ảnh bìa, bìa dọc 2:3 | Không | Không | ⏳ Chưa làm |
| [2026-11-21-07](#2026-11-21-07) | 2026-11-21 | DB: `OrderItem.picture` thành `TEXT`; hướng dẫn deploy cho devops | Không đổi hình dạng API | **Có** (+ `prisma db push`) | Không cần sửa code |
| [2026-11-21-08](#2026-11-21-08) | 2026-11-21 | Web: mục Liên hệ ở đáy sidebar, trang `/contact` | Không | Không | Không cần (mobile đã có tab Liên hệ) |
| [2026-11-21-09](#2026-11-21-09) | 2026-11-21 | Giỏ hàng trên server (`/api/cart`), web đồng bộ giỏ theo tài khoản | **Có**: thêm nhóm `/api/cart` (6 endpoint); `POST /api/order` bỏ sách đã đặt khỏi giỏ | **Có** (+ `prisma db push` thêm bảng `CartItem`) | ⏳ Chưa làm |
| [2026-11-21-10](#2026-11-21-10) | 2026-11-21 | Swagger: tên API ở menu trái, endpoint dưới tên | Không đổi hành vi (chỉ tài liệu) | Có (để Swagger production có thay đổi) | Không cần làm |
| [2026-11-21-12](#2026-11-21-12) | 2026-11-21 | Swagger favicon; `data-testid` cho mọi màn, `id` cho Login / Register | Không | Có (để Swagger production có favicon) | ⏳ Tuỳ chọn (locator giống web) |
| [2026-11-22-01](#2026-11-22-01) | 2026-11-22 | Login: chỉ chuyển trang khi `/me` thành công, hết giật khi bấm avatar | Không | Không (nhưng production đang 500 ở route có guard, xem mục) | ⏳ Kiểm tra bên mobile |
| [2026-11-23-01](#2026-11-23-01) | 2026-11-23 | Sửa header CORS bị lặp cho app Android (`Origin: https://localhost`) | Không đổi endpoint; bỏ header CORS của backend cho origin nginx đã lo | **Có** | Không cần sửa code (APK 1.0.0 chạy được sau deploy) |
| [2026-12-11-01](#2026-12-11-01) | 2026-12-11 | App desktop Windows / macOS (Electron) trong repo mobile, tỉ lệ giao diện kiểu Telegram | Không | Không | ✅ Làm ở repo mobile (chưa commit) |
| [2026-12-11-02](#2026-12-11-02) | 2026-12-11 | Web: chữ đếm tiếng Anh đúng số ít (`1 item`, `View 1 book`…) | Không | Không | Không cần (mobile đã sửa ở `3a54676`, còn `book(s)`) |

---

<a id="2026-11-20-01"></a>
## 2026-11-20-01 · Màn Category riêng

**Web đã làm**

- Route mới `/category-management`, mục menu **Category** (icon `ic-blog`) nằm giữa Book và Promotion.
- Màn gồm: ô tìm (lọc phía client), bảng 2 cột *Name*, *Books* (số sách), sắp xếp theo cả hai cột, dòng tóm tắt `N categories · M book links`, nút *New category*, mỗi dòng có nút đổi tên và xoá.
- Validation phía client (tạo và đổi tên): bắt buộc, không toàn khoảng trắng, tối đa **24 ký tự** (khớp ô Category trong form sách), không chứa `/`, không trùng tên đã có (**không phân biệt hoa thường**), tên mới phải khác tên cũ.
- Xoá category có sách: hộp xác nhận báo số sách sẽ mất category này (sách không bị xoá).
- Sửa `Category.delete` trong `src/pages/book-mgt/api/categorys.ts`: tên category được `encodeURIComponent` trước khi ghép vào URL (tên có dấu cách, ký tự đặc biệt).

**API dùng** (không đổi): `GET/POST/PUT /api/category-book`, `DELETE /api/category-book/{name}`. Xem `memory/features/category.md`.

**Locator cho test** (id / aria-label): `#btn-new-category`, `#search-category`, `#category-summary`, `#table-category`, dòng `tr[data-category="<tên>"]`, nút `[aria-label="Rename <tên>"]`, `[aria-label="Delete <tên>"]`, ô nhập `#category-name` (tạo) và `#category-new-name` (đổi tên), nút trong dialog `#dialog-form-action`, `#dialog-delete-action`.

**File bên web → file tương ứng bên mobile**

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `pages/category-mgt/page.tsx` | `pages/category-mgt/page.tsx` | Chép sang. Trên màn hẹp có thể cần đổi bảng thành danh sách |
| `routes/sections.tsx` | `routes/sections.tsx` | Thêm route `category-management` |
| `layouts/nav-config-dashboard.tsx` | `layouts/nav-config-dashboard.tsx` | Thêm mục Category |
| `pages/book-mgt/api/categorys.ts` | `pages/book-mgt/api/categorys.ts` | Thêm `encodeURIComponent` cho `delete` |

---

<a id="2026-11-20-02"></a>
## 2026-11-20-02 · Màn Database xem cấu trúc bảng

**Web đã làm**

- Màn `/db-management` trước đây chỉ là `iframe` không có `src` (trang trắng). Nay gồm: danh sách bảng (tên, số cột, số dòng) bên trái, bảng chi tiết cột bên phải (*Column, Type, Nullable, Key, Default, References*). Bấm khoá ngoại để nhảy sang bảng được tham chiếu. Bảng đang chọn nằm trên URL `?table=<tên>` nên mở thẳng link được. Có nút *Reload*.
- **Chỉ hiện cấu trúc, không hiện dữ liệu từng dòng**, để không lộ hash mật khẩu, refresh token.

**API mới**: `GET /api/db/schema` (cần token, có trong Swagger nhóm *Database*). Trả mảng:

```json
[
  {
    "name": "book",
    "rows": 20,
    "columns": [
      { "name": "authId", "type": "varchar(191)", "nullable": true, "key": "MUL",
        "default": null, "extra": "", "references": "user.id" }
    ]
  }
]
```

`key` là `PRI` / `UNI` / `MUL` / rỗng. `references` dạng `bảng.cột` hoặc `null`. `GET /api/db/table` (danh sách tên bảng, không cần token) giữ nguyên.

**Locator cho test**: `#db-summary`, `#btn-reload-schema`, `#db-table-list`, mục bảng `[data-table="<tên>"]`, `#db-table-title`, `#db-column-table`, dòng cột `tr[data-column="<tên>"]`.

**Mobile**: chưa có màn Database. Chỉ làm nếu muốn thêm màn này. Phải deploy backend lên production trước vì app gọi API production.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/db-mgt/page.tsx` | `src/pages/db-mgt/page.tsx` (chưa có) | Chép sang, bố cục 2 cột nên đổi thành chọn bảng ở trên, danh sách cột ở dưới |
| `backend/src/routers/database-controller.ts` | — | Deploy backend |

---

<a id="2026-11-20-03"></a>
## 2026-11-20-03 · Ảnh bìa mặc định cho sách

**Web đã làm**

- Component mới `pages/book-mgt/components/book-cover.tsx` (`BookCover`): có ảnh thì hiện ảnh, **không có ảnh hoặc ảnh tải lỗi** thì hiện bìa mặc định gồm nền gradient (màu chọn theo tên sách, mỗi sách luôn ra cùng một màu), icon sách và tên sách tối đa 2 dòng. Bìa mặc định có `role="img"`, `aria-label="<tên> (no cover image)"`, `data-cover="placeholder"`.
- Trước đây thẻ sách lấy `/$image-404.svg` trong thư mục upload. File này nằm trong `backend/upload` (đã gitignore), máy mới clone về không có, nên ảnh bị trống.
- Dùng `BookCover` ở: thẻ sách (`card-book-view.tsx`), thẻ sách lớn có carousel (`card-book-view-smoll.tsx`, khi không có ảnh thì không dựng carousel rỗng), trang chi tiết (`detail.tsx`).
- `detail.tsx`: lọc bỏ phần tử ảnh có `path` rỗng (API chi tiết trả về một "ảnh" rỗng khi sách không có ảnh, xem bug `BOOK EXP07`), xoá `console.log(data.picture)`.
- Link bao quanh ảnh đặt `textDecoration: 'none'` để tên sách trên bìa mặc định không bị gạch chân.

**API**: không đổi. Bug `BOOK EXP07` vẫn còn ở API, UI chỉ bỏ qua phần tử rỗng.

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `pages/book-mgt/components/book-cover.tsx` | cùng đường dẫn | Chép sang |
| `pages/book-mgt/components/card-book-view.tsx` | cùng đường dẫn | Thay `CardMedia` + `/$image-404.svg` bằng `BookCover` |
| `pages/book-mgt/components/card-book-view-smoll.tsx` | cùng đường dẫn | Dùng `BookCover`, không dựng carousel khi không có ảnh |
| `pages/book-mgt/detail.tsx` | cùng đường dẫn | Lọc ảnh rỗng, hiện `BookCover`, xoá `console.log` |

---

<a id="2026-11-20-04"></a>
## 2026-11-20-04 · Dữ liệu Address theo đơn vị hành chính hiện hành

**Web đã làm**

- Bảng `Address` nạp đủ **34 tỉnh/thành phố, 3.321 phường/xã/đặc khu** theo hệ thống hành chính 2 cấp từ 01/07/2025 (trước đây seed chỉ có 6 thành phố, 31 phường). Dữ liệu ở `backend/prisma/seed/vn-address.json`.
- Script mới `bun run seed:address --yes` chỉ thay bảng Address. `bun run seed` dùng chung dữ liệu này.
- UI không đổi: ô *Division* / *Ward* trong form user (`components/fields/address-field.tsx`) tự có danh sách mới.

**API**: hình dạng không đổi (`string[]`). Thay đổi:
- `GET /api/address`: trả 34 tỉnh theo **thứ tự mã hành chính** (Thành phố Hà Nội → Tỉnh Cà Mau) thay vì thứ tự ngẫu nhiên của `groupBy`.
- `GET /api/address/{divname}`: thứ tự theo mã hành chính. Tên tỉnh cũ (VD `Tỉnh Hà Giang`, `Tỉnh Bình Dương`) giờ trả `[]`.
- Swagger: thêm `summary` và mô tả chi tiết cho 2 endpoint.

**Locator cho test**: không đổi (`#address-division`, `#address-ward`, `#address`).

**Mobile cần làm**

- Không cần sửa code: `address-field.tsx` bên mobile gọi cùng API.
- App gọi API production nên phải: deploy backend (`address-controller.ts`) **và** chạy `cd backend && bun run seed:address --yes --allow-remote` trên VPS. Chưa chạy thì app vẫn thấy dữ liệu cũ trên production.
- Test mobile nào hard-code tên tỉnh/phường cũ (cấp huyện, tỉnh đã sáp nhập) thì đổi sang tên mới.

| Web | Mobile | Việc |
|---|---|---|
| `backend/prisma/seed/vn-address.json`, `address.ts` | — | Nạp dữ liệu trên VPS |
| `backend/src/routers/address-controller.ts` | — | Deploy backend |

---

<a id="2026-11-20-05"></a>
## 2026-11-20-05 · Khuyến mãi: giá trị có đơn vị, trạng thái theo ngày

**Web đã làm**

- File mới `pages/promotions-mgt/utils.ts`:
  - `formatPromotionValue(p)`: `PERCENTAGE` → `20%`, `FIXED_AMOUNT` → `50.000 ₫`, `FREE_SHIPPING` → `Free shipping` / `Miễn phí ship`.
  - `getPromotionStatus(p)`: `isActive = false` → **Disabled / Đã tắt**; chưa tới `startDate` → **Scheduled / Sắp chạy**; quá `endDate` → **Expired / Hết hạn**; còn lại → **Running / Đang chạy**. Màu nhãn ở `PROMOTION_STATUS_COLOR`.
- Bảng khuyến mãi (`hooks/columns-main.tsx`): cột *Active* đổi thành cột **Status** (vẫn sắp xếp theo `isActive`), cột *Value* có đơn vị, cột *Type* hiện tên dễ đọc thay vì `PERCENTAGE`.
- Bảng khuyến mãi trong form sách (`book-mgt/columns-promotion.tsx`): cột Value và Type giống trên.
- Sửa lỗi hiển thị: cột *Created* trước đây hiện `endDate`, nay hiện `createdAt`.

**Locator cho test**: nhãn trạng thái `[data-status="disabled|scheduled|running|expired"]`, nhãn giá trị `[data-promotion-value="<số gốc>"]` (giữ giá trị số để assert không phụ thuộc định dạng).

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `pages/promotions-mgt/utils.ts` | cùng đường dẫn | Chép sang |
| `pages/promotions-mgt/hooks/columns-main.tsx` | cùng đường dẫn | Cột Status, Value, Type, Created |
| `pages/book-mgt/columns-promotion.tsx` | cùng đường dẫn | Cột Value, Type |

---

<a id="2026-11-20-06"></a>
## 2026-11-20-06 · Đa ngôn ngữ vi / en + nút chuyển

**Web đã làm**

- Hạ tầng `src/locales/` (không thêm thư viện): store `useLangStore`, hook `useTranslate()` → `{ t, lang, setLang }`, hàm `translate()` cho code ngoài component. Từ điển 11 namespace, mỗi namespace một cặp `en/<ns>.ts` + `vi/<ns>.ts`, khoảng 420 khoá. Khoá có kiểu chặt: sai khoá, hoặc bản `vi` thiếu/thừa khoá so với `en`, là lỗi TypeScript. Chi tiết: `memory/features/i18n.md`.
- Ngôn ngữ chọn theo thứ tự `?lang=vi|en` → `localStorage['lang']` → mặc định **`en`**. Đổi ngôn ngữ không cần tải lại trang; đổi luôn locale của dayjs (`19 Nov 2026` / `19 Thg 11 2026`), MUI date picker và `<html lang>`.
- Nút chuyển `layouts/components/language-popover.tsx` ở header dashboard (cạnh avatar) và header trang sign-in / sign-up.
- Đã dịch: menu, menu tài khoản, Dashboard, 404, Sign in, Sign up, User (danh sách, form, profile, setting), Book (danh sách, lọc, sắp xếp, form, chi tiết), Category, Promotion (danh sách, form), File, Database, component dùng chung (bảng, phân trang, bộ lọc, dialog xác nhận, upload, date picker, toast mặc định).
- **Chữ tiếng Anh giữ nguyên văn** như trước (kể cả lỗi chính tả có sẵn), để test cũ bám theo chữ không bị gãy.
- **Không dịch**: message trả về từ backend (toast sau khi gọi API vẫn tiếng Anh ở cả hai chế độ), dữ liệu người dùng, giá trị gửi API (giá trị `?sort=` trên URL vẫn là `Newest`, `Feature`…), mã HTTP trên Dashboard, ảnh banner.
- Ô địa chỉ `components/fields/address-field.tsx` (khung *Address*, ô *Division*, *Ward*, *Address*): dịch bổ sung sau (vi: *Địa chỉ*, *Tỉnh / Thành phố*, *Phường / Xã*, *Số nhà, tên đường*). Chữ mặc định của mọi MUI `Autocomplete` (*No options*, *Loading…*, nút Open / Close / Clear) đặt một lần trong theme ở `app.tsx` (`components.MuiAutocomplete.defaultProps`), khoá `components.autocomplete.*`.
- Hạn chế đã biết: thông báo validation đang hiện, hoặc dialog đang mở, giữ ngôn ngữ cũ cho tới lần validate / mở lại tiếp theo.
- Sửa kèm: Dashboard date picker trước đây luôn hiện thứ tiếng Việt (T2…CN) kể cả ở tiếng Anh; nay theo ngôn ngữ. Đổi tên vài biến theme `t` → `theme` để không trùng `t` của i18n (ESLint `no-shadow`).

**Locator cho test**: `#btn-language`, menu `#menu-language`, mục `[data-lang="en"]`, `[data-lang="vi"]`. Test muốn chạy tiếng Việt thì mở URL kèm `?lang=vi`. Locator theo `id`, `name`, `data-*` không đổi; locator theo chữ hoặc `aria-label` chỉ đúng ở ngôn ngữ đã viết. Màn Category thêm `data-action="rename|delete"` để không phụ thuộc `aria-label`.

**Mobile cần làm**

- Chép nguyên thư mục `src/locales/` và `layouts/components/language-popover.tsx`, đặt nút vào header của `layouts/mobile-layout` (hoặc menu tài khoản nếu header chật).
- `app.tsx`: bỏ `dayjs.locale('vi')` cứng, `adapterLocale={lang}` (xem bản web).
- Với từng màn đã có bên mobile (book, user, promotion, file, home, sign-in), so diff bản web và chép phần thay chuỗi; cấu trúc file giống nhau nên phần lớn chép được nguyên file, chỉ giữ lại chỗ mobile đã chỉnh layout riêng.
- Chuỗi chỉ có ở mobile (`mobile-layout/footer.tsx`…) thì thêm khoá vào namespace `nav` hoặc `components`.

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `locales/**` | `locales/**` | Chép sang |
| `layouts/components/language-popover.tsx` | cùng đường dẫn | Chép sang, gắn vào header mobile |
| `app.tsx`, `components/title/index.tsx` | cùng đường dẫn | Locale động, chữ mặc định Autocomplete trong theme, tiêu đề tab (mục 07) |
| `layouts/nav-config-*.tsx`, `layouts/dashboard/nav.tsx`, `layouts/components/account-popover.tsx`, `layouts/auth/layout.tsx` | cùng đường dẫn | Menu dùng khoá dịch |
| `components/{buttons,dialog-confirm,fields,grid-view,toast}/**` | cùng đường dẫn | Chép phần thay chuỗi |
| `pages/{home,sign-in,user-mgt,book-mgt,promotions-mgt,file-mgt,not-found-view}/**` | cùng đường dẫn | Chép phần thay chuỗi |
| `routes/hooks/use-auth-check.ts` | cùng đường dẫn | Toast "Please login first" |

---

<a id="2026-11-20-07"></a>
## 2026-11-20-07 · Tiêu đề tab đổi ngay khi chuyển trang

**Web đã làm**

- `app.tsx` → `useRouteTitle()`: khi đổi route, đặt ngay tiêu đề theo mục menu khớp đường dẫn (vd `Book - Book UI for …`, tiếng Việt `Sách - …`), bằng `useLayoutEffect`, trước khi trang lazy tải xong. `/sign-in`, `/sign-up` có tiêu đề riêng.
- `components/title/index.tsx`: `<Title>` của trang phụ thuộc thêm `pathname`, và vì là `useEffect` nên luôn chạy sau, ghi đè bằng tiêu đề chi tiết của trang.
- `index.html` vẫn giữ `<title>` SEO, chỉ thấy trong tích tắc lúc tải trang lần đầu.

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `app.tsx` | cùng đường dẫn | Thêm `useRouteTitle` |
| `components/title/index.tsx` | cùng đường dẫn | Chép sang |

---

<a id="2026-11-20-08"></a>
## 2026-11-20-08 · Ẩn màn File và Database

**Web đã làm**

- `config-global.ts`: thêm `CONFIG.hiddenPaths = [/file-management, /db-management]` và hàm `isHiddenPath()`.
- `layouts/nav-config-dashboard.tsx`: menu bỏ các mục trong `hiddenPaths`. `routes/sections.tsx`: bỏ route tương ứng, mở thẳng URL ra trang 404.
- Code của hai màn và API backend (`/api/file*`, `/api/db/*`) **giữ nguyên**. Bật lại: xoá đường dẫn khỏi `hiddenPaths`.
- Dashboard: câu giới thiệu không còn nhắc quản lý file.

**Mobile cần làm**: mobile có màn File (chưa có màn Database) → ẩn tương tự: chép `config-global.ts` (phần `hiddenPaths`, `isHiddenPath`), lọc `navData` và route. Ảnh avatar / ảnh bìa vẫn tải qua API file như cũ.

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `config-global.ts` | cùng đường dẫn | Thêm `hiddenPaths`, `isHiddenPath` |
| `layouts/nav-config-dashboard.tsx`, `routes/sections.tsx` | cùng đường dẫn | Lọc menu và route |
| `locales/{en,vi}/home.ts` | cùng đường dẫn | Câu giới thiệu Dashboard |

---

<a id="2026-11-20-09"></a>
## 2026-11-20-09 · Trang Cần trợ giúp (`/help`)

**Web đã làm**

- Route công khai mới `/help` (không cần đăng nhập), dùng `AuthLayout`. Link "Need help?" / "Cần trợ giúp?" ở header trang sign-in / sign-up trước đây là `href="#"`, nay mở `/help`.
- Nội dung: thông tin liên hệ Anh Tester theo https://anhtester.com/contact — điện thoại, email, Zalo, website; nút Facebook, YouTube, Telegram, LinkedIn, GitHub, Discord; 8 nhóm cộng đồng (Zalo, Facebook, Telegram); nút *Quay lại đăng nhập*.
- Namespace i18n mới `help`, tiêu đề tab `Need help? - …` / `Cần trợ giúp? - …`.
- Thêm icon offline vào `components/iconify/icon-sets.ts` (phone, letter, global, mạng xã hội, Zalo).

**Locator mới**: `[data-testid="need-help-link"]`, `help-contact-{phone,email,zalo,website}`, `help-social-{facebook,youtube,telegram,linkedin,github,discord}`, `help-community-<nền-tảng>-<nhóm>`, `help-back-to-sign-in`. Chi tiết: `memory/features/help.md`.

**Mobile cần làm**: chép trang + locale + icon, thêm route, trỏ link ở header auth tới `/help`. Trên app Capacitor, link `tel:`, `mailto:`, `https://zalo.me/…` cần mở bằng app ngoài (kiểm tra `target="_blank"` có bật trình duyệt hệ thống hay không; nếu không thì dùng `@capacitor/browser` / `App.openUrl`). Không cần deploy backend.

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `pages/help/page.tsx` | cùng đường dẫn | Chép sang, kiểm layout màn nhỏ (danh sách nhóm đã về 1 cột dưới `sm`) |
| `locales/{en,vi}/help.ts`, `locales/index.ts` | cùng đường dẫn | Chép sang, đăng ký namespace `help` |
| `components/iconify/icon-sets.ts` | cùng đường dẫn | Thêm các icon mới |
| `routes/sections.tsx` | cùng đường dẫn | Thêm route `help` |
| `layouts/auth/layout.tsx` | cùng đường dẫn | Link `href="/help"` + `data-testid="need-help-link"` |
| `app.tsx` | cùng đường dẫn | Thêm `/help` vào `EXTRA_TITLES` |

---

<a id="2026-11-20-10"></a>
## 2026-11-20-10 · Sửa bug Auth + User

Sửa 12 bug `AUTH EXP01–06`, `USER EXP01–06` (xem `docs/bugs/{auth,user}/`), thêm: `DELETE /api/user/{id}` chỉ xoá chính mình, giới hạn tên/email 191 ký tự trên form.

**Thay đổi API — app mobile phải xử lý**

- ⚠️ **Access token đổi payload thành `{ id, sid }`** (`sid` = phiên đăng nhập). Token phát trước khi deploy bị **401**, nên mọi người dùng app phải đăng nhập lại một lần. App phải xử lý 401 bằng cách về màn đăng nhập (không lặp refresh vô hạn).
- Mọi endpoint cần token trả **401** `Token has been revoked. Please login again.` sau khi logout, đổi mật khẩu hoặc email (kể cả đổi trên thiết bị khác).
- `POST /api/login`: sai email hoặc sai mật khẩu → **401** `Invalid email or password.` (trước: 404 / 400 với nội dung khác nhau). Tài khoản khoá → 403, chỉ khi mật khẩu đúng. Cookie `refetchToken` là chuỗi ngẫu nhiên, sống 7 ngày.
- `POST /api/refetch-token`: refresh token đã thu hồi / hết hạn → 404 `Invalid token.` (giữ mã cũ); tài khoản khoá → 403. Refresh cookie cũ không dùng được nữa.
- `DELETE /api/logout`: thu hồi phiên theo `sid` của token, không cần cookie.
- `POST /api/register`, `POST /api/user`: tên rỗng / toàn khoảng trắng / dài hơn 191 ký tự, mật khẩu ngắn hơn 6 ký tự, thiếu email → **422** `{ msg, fields }`. Tên được trim.
- `PATCH /api/profile`: chỉ cập nhật trường được gửi (`password: ""` là giữ mật khẩu cũ). Email trùng → **422** `fields.email`. Thiếu / sai `password_old` → 400. Response 200 thêm `requireLogin: boolean`: `true` khi đổi email hoặc mật khẩu, app phải đăng nhập lại.
- `PATCH /api/user/{id}`, `DELETE /api/user/{id}`: **chỉ với id của chính mình**; id người khác → **403**; không tồn tại → 404. Tự khoá mình (`isActive: false`) → 400. PATCH 200 thêm `requireLogin`.
- `GET /api/user?search=<JSON>`: lọc theo `password`, `refreshTokens`… → 400 với thông báo an toàn.

**Web đã đổi theo**: `api/axios.ts` không thử refresh token khi `/login`, `/register`, `/refetch-token` trả 401; `store/auth.ts` có cờ `checked`, chỉ đẩy về Sign in sau khi `/me` trả lời (mở thẳng URL Setting / Profile không còn bị đá ra); sign-in gọi `/me` (hết `/api/api/me`); danh sách user chỉ bật Sửa / Xoá ở dòng của mình; toast lỗi không văng khi mất mạng.

| Web | Mobile | Việc |
|---|---|---|
| `backend/src/routers/{auth,user}-controller.ts`, `plugins/{auth,filterTable}.ts` | — | Deploy backend |
| `frontend/src/api/{axios,logout}.ts`, `store/auth.ts`, `routes/**` | cùng đường dẫn | Bắt 401 / `requireLogin` → đăng nhập lại; chờ `/me` trước khi chặn route |
| `frontend/src/pages/{sign-in,user-mgt}/**` | cùng đường dẫn | `/me`, chỉ sửa / xoá chính mình, `maxLength` 191, toast mất mạng |

---

<a id="2026-11-20-11"></a>
## 2026-11-20-11 · Sửa bug Book + Promotion

Sửa 10 bug `BOOK EXP01–08`, `PROMOTION EXP01–02` và các bug giao diện phát hiện thêm (form sửa KM xoá nhầm sách, chế độ sửa vẫn tạo mới, menu Edit không chạy, chữ sai, lọc giá, chip mã KM…).

**Quy tắc giá mới**: `currentPrice` = `price` trừ tổng mức giảm của các KM **đang hiệu lực** (đang bật và hôm nay trong khoảng ngày), làm tròn, luôn trong `[0, price]`. Tính lại khi tạo / sửa sách, tạo / sửa / bật / tắt / xoá KM. KM tới hạn hoặc hết hạn thì giá cập nhật ở lần `GET /api/book` kế tiếp (giữ nguyên `updatedAt`). Code: `backend/src/utils/pricing.ts`.

**Thay đổi API**

- `POST /api/book`: trả **201** (trước 200). Chỉ bắt buộc `name`, `categories`. `price` số nguyên 0 – 1.000.000.000. Tên rỗng → 422. Trùng tên → 422 `fields.name`, trùng slug → 422 `fields.slug` (trước 400). Category mới không hợp lệ (rỗng, dài hơn 24 ký tự, có `/`) → 422 `fields.categories`. Slug chuẩn hoá (đ → d). Id KM không tồn tại → 404.
- `PATCH /api/book/{id}`: **chỉ cập nhật trường được gửi** (trước: đặt lại giá, trạng thái, xoá mô tả và ảnh). `categories`, `promotions`, `pictures` gửi lên thì **thay cả danh sách**. Không tồn tại → 404.
- `GET /api/book/{id}`: thêm trường `slug`; sách không ảnh trả `picture: []`.
- `GET /api/book`, `GET /api/promotion-book`: lỗi bộ lọc vẫn 400 `{ msg, error }`, `error` là câu an toàn. Tìm chữ thường trong KM không còn 400. `pagination.lengthData` của KM là số dòng thực trả về (trước là `limit`).
- `POST /api/promotion-book`: chỉ bắt buộc `code`, `name`; mặc định PERCENTAGE, bắt đầu ngay, kết thúc sau 7 ngày, đang bật, không gắn sách. Validate: PERCENTAGE lớn hơn 0 và không quá 100, FIXED_AMOUNT lớn hơn 0, FREE_SHIPPING lưu 0, ngày bắt đầu trước ngày kết thúc → sai là 422 `{ msg, fields }`.
- `PATCH /api/promotion-book/{id}`: chỉ cập nhật trường được gửi; `books` gửi lên thì thay cả danh sách; không tồn tại → 404 `Promotion not found.`; trùng mã → 422.
- Không có endpoint mới, không đổi tên trường.

| Web (`frontend/src/`) | Mobile (`src/`) | Việc |
|---|---|---|
| `backend/src/routers/{book,promotion}-controller.ts`, `utils/pricing.ts` | — | Deploy backend |
| `pages/book-mgt/**` | cùng đường dẫn | Form sửa sách chỉ gửi trường đổi (và chỉ gửi `promotions` khi có đổi); lọc giá; chip mã KM; toast xoá |
| `pages/promotions-mgt/**` (mới: `api/update-promotion.ts`, `api/get-promotion-detail.ts`) | cùng đường dẫn | Sửa KM bằng PATCH, Xoá gọi `deletePromotion`, Edit mở trang sửa |
| `components/fields/from-to-field.tsx`, `components/grid-view/components/table-row-view.tsx` | cùng đường dẫn | Ô giá trống gửi `null`; bỏ tick dòng theo `keyName` |

---

<a id="2026-11-20-12"></a>
## 2026-11-20-12 · Sửa bug File + System + Category

Sửa 8 bug `SYSTEM EXP01`, `FILE EXP01–04`, `CATEGORY EXP01–03`, lỗi `GET /api/file/info` trên Windows và các mục bảo mật còn lại (`/api/db/table`, `/api/status`).

**Thay đổi API**

- `GET /api/file`: `path` là **thư mục** (hoặc có `search`) → **cần Bearer** (thiếu thì 401, khoá thì 403). `path` là **một file** → vẫn công khai, nhưng chỉ trong thư mục upload; ra ngoài → 400 `Invalid path.`. Ảnh bìa và avatar tải qua `<img>` không bị ảnh hưởng.
- File trả về (`/view-file/*`, `GET /api/file?path=<file>`) có thêm `X-Content-Type-Options: nosniff`, CSP `sandbox`. Chỉ jpg, png, gif, webp, bmp là `inline`; loại khác `attachment`; HTML và loại lạ trả `application/octet-stream`.
- `POST /api/file`: chỉ nhận jpg, jpeg, png, gif, webp, bmp, pdf, zip, rar, 7z, gz, tgz, bz2, tar, **kiểm theo nội dung file**; **không nhận SVG nữa**. Sai loại → 422 `fields.files`; path sai → 400; tên sai → 400 `Invalid file name.`; trùng tên → 400. `paths` trả về luôn dùng `/`.
- `PUT /api/file/rename|move|copy`: đổi sang đuôi ngoài danh sách (loại upload được + txt, csv, md, svg) → 400 `File extension not allowed.`; rename mục có tên bắt đầu bằng `$` → 403.
- `DELETE /api/file`: xoá đủ mọi path gửi lên; không xoá được thư mục gốc.
- `GET /api/file/info`: chạy được trên Windows (không còn gọi lệnh `du`).
- Category: tên trim, bắt buộc, tối đa 24 ký tự, cấm `/` → 422 (`fields.name` / `fields.newName`). Trùng → **409** (trước 400). PUT không tìm thấy → 404. DELETE tên có ký tự đặc biệt: app phải `encodeURIComponent`.
- `POST /api/status`: `code` 200–599, `time` 0–30 giây, `msg` tối đa 500 ký tự → sai là 422.
- `GET /api/db/table`: **cần token**.
- Lỗi chung: route không có → 404 `{ msg: "Not found." }`; body hỏng → 400; lỗi chưa bắt → 500 `{ msg: "Internal server error." }` (không còn lộ đường dẫn server).

| Web | Mobile | Việc |
|---|---|---|
| `backend/src/index.ts`, `routers/{file,category,database}-controller.ts`, `utils/upload-security.ts`, `plugins/auth.ts` (`verifyAccessToken`) | — | Deploy backend |
| `frontend/src/components/fields/{upload-field,avatar-field}.tsx` | cùng đường dẫn | Bỏ `.svg` khỏi loại được chọn; ảnh avatar lỗi thì ẩn (không dùng `/$image-404.svg`) |
| `frontend/src/pages/file-mgt/**`, `pages/home/page.tsx` | cùng đường dẫn | Màn File gửi token khi liệt kê; Dashboard bắt buộc chọn Status Code |
| `frontend/src/pages/book-mgt/api/categorys.ts` | cùng đường dẫn | `encodeURIComponent` khi xoá category (mục 01) |

---

<a id="2026-11-20-13"></a>
## 2026-11-20-13 · Category: Status bật/tắt, bấm số sách mở trang Book

**Thay đổi API** (tương thích ngược, app cũ vẫn chạy)

- Model `Category` thêm cột `isActive` (mặc định `true`). Trên VPS cần `bunx prisma db push` (chỉ thêm cột, không mất dữ liệu) rồi `bunx prisma generate`.
- `GET /api/category-book`: mỗi dòng thêm `isActive`.
- `POST /api/category-book`: nhận thêm `isActive` (tuỳ chọn, mặc định `true`).
- `PUT /api/category-book`: `newName` thành **tuỳ chọn**, thêm `isActive` (tuỳ chọn). Gửi `{ name, isActive }` để bật/tắt; không gửi `newName` lẫn `isActive` → 422 `fields.newName`; `isActive` sai kiểu → 422 `fields.isActive`.

**Web đã làm**

- Màn Category: cột **Status** giữa Name và Books. Đã đăng nhập: công tắc (đổi ngay, toast `Category "<tên>" is now On/Off.`, lỗi thì tải lại); khách: nhãn On/Off. Sắp xếp được theo Status. Tên category tắt hiện màu nhạt.
- Số ở cột **Books** là link sang `/book-management?category=<tên>` (trang Book vốn đã đọc query này). Hover có viền xanh và tooltip `View <n> book(s) in "<tên>"`.
- Trang Book: tab lọc ẩn category đang tắt (trừ category đang chọn trên URL); tự cuộn tab đang chọn vào tầm nhìn; hết cảnh báo MUI `Tabs value invalid` lúc chưa tải.
- Form sách: ô Categories không gợi ý category đang tắt.
- Chữ mới qua i18n: `category.columns.status`, `category.status.{active,inactive}`, `category.viewBooks`, `category.statusToggle`, `category.statusHint`, `category.statusChanged` (en + vi).

**Locator cho test**: công tắc `#status-<tên>` (role `switch`, aria-label `Turn status of "<tên>" on/off`), link số sách `a[data-action="view-books"]` (aria-label `View <n> book(s) in "<tên>"`), dòng `tr[data-category="<tên>"][data-active="true|false"]`.

| Web | Mobile | Việc |
|---|---|---|
| `backend/prisma/schema.prisma`, `backend/src/routers/category-controller.ts` | — | Deploy backend + `prisma db push` |
| `frontend/src/pages/category-mgt/page.tsx` | cùng đường dẫn | Cột Status (Switch), link số sách |
| `frontend/src/pages/book-mgt/api/categorys.ts`, `stores/type.d.ts` | cùng đường dẫn | `Category.setStatus`, kiểu `Categories.isActive` |
| `frontend/src/pages/book-mgt/components/filter-book.tsx` | cùng đường dẫn | Ẩn tab category tắt, cuộn tab đang chọn, `Tabs value` an toàn |
| `frontend/src/pages/book-mgt/components/card-property.tsx` | cùng đường dẫn | Bỏ category tắt khỏi gợi ý |
| `frontend/src/locales/{en,vi}/category.ts` | cùng đường dẫn | Khoá dịch mới |

---

<a id="2026-11-20-14"></a>
## 2026-11-20-14 · Swagger: server mặc định theo môi trường

**Web đã làm**

- Trước đây `servers` của Swagger chỉ có `https://book.anhtester.com`. Mở Swagger ở `localhost:4566` rồi bấm *Send* thì trình duyệt gọi sang production, bị CORS chặn → "Failed to fetch".
- `backend/src/regis.ts`: `servers` có cả `http://localhost:<PORT>` và `https://book.anhtester.com`. Chạy `bun run dev` thì localhost lên đầu (mặc định), chạy `bun run start` thì production lên đầu.
- `backend/scripts/export-openapi.ts`: file `docs/api/openapi.json` luôn xếp production lên đầu.

**API**: không đổi endpoint, request hay response. **Locator**: không có.

**Mobile**: không cần làm gì (app gọi thẳng `https://book.anhtester.com`, không dùng Swagger). Deploy backend chỉ để Swagger production có thêm dòng localhost trong ô Server, không bắt buộc.

---

<a id="2026-11-20-15"></a>
## 2026-11-20-15 · Dashboard: sửa bố cục thẻ số liệu, gắn link, khối kiểm thử thông báo

**Web đã làm**

- 4 thẻ số liệu (Quản lý người dùng / sách / danh mục / khuyến mãi): icon trước đây `position: absolute` ở góc phải, tiêu đề tiếng Việt dài bị icon đè lên. Nay icon nằm trong ô vuông 52px **phía trên** tiêu đề (cùng kiểu hai thẻ Swagger / Xin chào), tiêu đề dài thì xuống dòng, 4 thẻ luôn cao bằng nhau.
- Tên và icon của 4 thẻ là link (React Router, không tải lại trang) sang màn tương ứng: Người dùng → `/user-management`, Sách → `/book-management`, Danh mục → `/category-management`, Khuyến mãi → `/promotion-book-management`. Tên gạch chân khi hover, icon phóng nhẹ + nền đậm hơn khi hover. Link tên chỉ rộng bằng chữ (`inline-block`), bấm chỗ trống trong thẻ không chuyển trang.
- Lưới thẻ: 1 cột (mobile) → 2 cột (`sm`) → 4 cột từ `lg` (trước là từ `md`, khi đó thẻ quá hẹp).
- Khối "Kiểm thử thông báo từ server": nhãn nhỏ nằm đè lên viền thẻ đổi thành tiêu đề thẻ (`CardHeader`). Chữ "Thời gian chờ" không còn xuống 2 dòng cạnh thanh trượt.
- Đã kiểm ở 1600px, 1280px (tiêu đề xuống 2 dòng, không đè), 375px (không tràn ngang), vi và en.

**API**: không đổi. **Chữ / khoá i18n**: không đổi.

**Locator cho test**: mỗi thẻ có 2 link `a[data-action="open-page"]` cùng `href`: icon (role `link`, aria-label = tên thẻ) và tên (role `link`, tên = chữ tiêu đề) — `getByRole('link', { name: 'Quản lý sách' })` khớp **2** phần tử, cần `.first()` / `.last()` hoặc lọc theo `h6` bên trong. Chữ giữ nguyên nên `getByText` vẫn chạy. Đổi thẻ HTML: tiêu đề thẻ số liệu từ `span.MuiCardHeader-title` thành `h6`; "tổng: n …" từ `span.MuiCardHeader-subheader` thành `p`; tiêu đề khối kiểm thử thông báo từ `span` (LabelBorder) thành `span.MuiCardHeader-title`.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/home/page.tsx` | cùng đường dẫn | Chép `ViewCard` (prop `href` mới, link tên + icon), đổi `columns` của Grid, thay `LabelBorder` bằng `CardHeader`, chữ "Thời gian chờ" `whiteSpace: nowrap` |

---

<a id="2026-11-20-16"></a>
## 2026-11-20-16 · Form sách: bảng giá theo khuyến mãi, cảnh báo, hộp chi tiết KM

**Web đã làm**

- Danh sách chọn KM gồm cả KM **sắp chạy** (chưa tới ngày bắt đầu). Trước đây chọn KM sắp chạy thì giá không đổi và không có lời giải thích. Nay dưới chip có bảng giá: *Giá gốc* → từng KM đã chọn (nhãn trạng thái Đang chạy / Sắp chạy / Hết hạn / Đã tắt + mức giảm; KM chưa chạy thì mức giảm gạch ngang, miễn phí ship ghi "Không đổi giá") → *Giá bán hiện tại* → *Giá khi khuyến mãi sắp chạy bắt đầu* (chỉ hiện khi khác) → khung cảnh báo vàng liệt kê KM chưa trừ vào giá kèm lý do (VD "BLACKFRIDAY30: chưa bắt đầu, áp dụng từ 25/11/2026 02:56").
- Bấm chip KM (hoặc mã KM trong bảng giá) mở hộp **Chi tiết khuyến mãi**: mã, tên, mô tả, loại, giá trị, thời gian, mức giảm cho sách này (giá trước → sau), nút *Mở trang khuyến mãi* (tab mới), *Bỏ khỏi sách*, *Đóng*. Nút x trên chip vẫn bỏ KM như cũ.
- Quy tắc tính giá giữ nguyên như backend (chỉ KM đang hiệu lực trừ vào giá bán).

**API**: không đổi.

**Locator cho test**: `[data-testid="promotion-price-summary"]`, `promotion-price-row-<CODE>`, `promotion-current-price`, `promotion-upcoming-price`, `promotion-not-applied-warning`, chip `selected-promotion-<CODE>` (role `button`), hộp `[data-testid="promotion-detail-dialog"]` (role `dialog`, tên = "Chi tiết khuyến mãi" / "Promotion details"), các dòng `promotion-detail-<code|name|description|type|value|period|discount>`. Khối giá cũ (`h6` có giá gạch ngang nằm `position: absolute`) đã thay bằng các dòng trên.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/book-mgt/components/card-promotion.tsx` | cùng đường dẫn | Chép file (bỏ `handlePrice` cũ) |
| `frontend/src/pages/book-mgt/components/promotion-detail-dialog.tsx` (mới) | cùng đường dẫn | Chép; hộp `fullWidth` nên vừa màn nhỏ |
| `frontend/src/pages/book-mgt/utils/pricing.ts` (mới) | cùng đường dẫn | Chép |
| `frontend/src/locales/{en,vi}/book.ts` | cùng đường dẫn | Thêm khoá `book.promotion.price.*`, `book.promotion.detail.*` |

---

<a id="2026-11-20-17"></a>
## 2026-11-20-17 · Sách: 6 trường không bắt buộc

**API** (cần deploy backend + `bunx prisma db push` trên VPS để thêm 6 cột nullable, không mất dữ liệu):

- `POST /api/book`, `PATCH /api/book/{id}` nhận thêm (đều tuỳ chọn, `null` hoặc `""` để xoá): `author` (≤191 ký tự), `publisher` (≤191), `publishYear` (số nguyên 1000 – năm hiện tại), `pageCount` (1 – 100.000), `isbn` (ISBN-10/13, có thể có gạch ngang, phải đúng chữ số kiểm tra; lưu không gạch ngang), `language` (≤50). Lỗi → 422 `fields.publishYear` / `fields.isbn` (hoặc lỗi schema).
- `GET /api/book` và `GET /api/book/{id}` trả thêm 6 trường (giá trị `null` khi chưa có). Tìm kiếm chuỗi thường khớp thêm `author`, `publisher`, `isbn`; `sort` nhận thêm `author`, `publisher`, `publishYear`, `pageCount`.
- Sách cũ: cả 6 trường `null`. Seed (`bun run seed`) điền `author` cho sách mẫu.

**Web đã làm**: thẻ mới **Thông tin thêm** trong form tạo / sửa sách (giữa *Thuộc tính* và *Khuyến mãi*), 6 ô không bắt buộc, lưới 2 cột (1 cột trên màn hẹp `xs`). Trang chi tiết sách hiện các trường có giá trị dưới phần mô tả.

**Locator cho test**: ô nhập `input[name="author|publisher|publishYear|pageCount|isbn|language"]` — ⚠️ `[name="author"]` không kèm `input` khớp `<meta name="author">` trước. Nhãn: Tác giả / Nhà xuất bản / Năm xuất bản / Số trang / ISBN / Ngôn ngữ (en: Author / Publisher / Publish year / Pages / ISBN / Language). Trang chi tiết: `[data-testid="book-more-info"]`, giá trị `[data-testid="book-<field>"]`.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/book-mgt/components/card-more-info.tsx` (mới) | cùng đường dẫn | Chép, thêm `<CardMoreInfo />` vào `add-overview.tsx` + giá trị rỗng khi `reset` tạo mới |
| `frontend/src/pages/book-mgt/utils/book-extra.ts` (mới) | cùng đường dẫn | Chép; `create-book.ts`, `modify-book.ts` thêm `...bookExtraPayload(book)` |
| `frontend/src/pages/book-mgt/stores/type.d.ts` | cùng đường dẫn | Thêm 6 trường vào `BookForm`, `BookView` |
| `frontend/src/pages/book-mgt/detail.tsx` | cùng đường dẫn | Thêm khối `dl` thông tin thêm |
| `frontend/src/locales/{en,vi}/book.ts` | cùng đường dẫn | Khoá `book.moreInfo.*`, `book.validation.{maxLength,integer,publishYearRange,pageCountRange,isbn}` |

**Mobile cần**: chỉ làm sau khi backend production đã deploy. Production chưa deploy thì chưa có 6 cột, trường mới sẽ không được lưu (chưa kiểm production trả lỗi hay bỏ qua) — deploy trước rồi mới làm mobile.

---

<a id="2026-11-20-18"></a>
## 2026-11-20-18 · Swagger ẩn File + Database; CORS cho `/api/*`

- Swagger (`/swagger`, `docs/api/openapi.json`) không còn nhóm *File Management* và *Database*. API vẫn chạy (app dùng `/api/file` để upload ảnh sách).
- Backend trả header CORS cho mọi `/api/*` (`Access-Control-Allow-Origin: *`, không credentials), preflight `OPTIONS` trả 204. Sửa lỗi "Failed to fetch" khi Send từ Swagger mở ở origin khác server đang chọn (VD `http://localhost:3039/swagger` gọi `http://localhost:4566`).

**Mobile**: không cần làm gì (app native Capacitor gọi thẳng production). Deploy backend để Swagger production có thay đổi.

---

<a id="2026-11-21-01"></a>
## 2026-11-21-01 · Đơn hàng (backend)

**API mới** (nhóm Swagger *Order Management*, chi tiết: `memory/features/order.md`):

| Method | Path | Token | Việc |
|---|---|---|---|
| POST | `/api/order/quote` | Không | Báo giá giỏ `{ items: [{ bookId, quantity }] }` → dòng (`available`, `error`), `subtotal`, `discount`, `shippingFee`, `freeShipping`, `freeShipThreshold`, `total`, `canCheckout` |
| POST | `/api/order` | Có | Đặt đơn: `items`, `recipientName`, `phone`, `province`, `ward`, `street`, `note?`, `paymentMethod?` (`COD` / `BANK_TRANSFER`) → 201 `{ msg, order }`; lỗi 422 `{ msg, fields }` |
| GET | `/api/order` | Có | Đơn của mình, `page`, `limit` (≤ 100), `status?` |
| GET | `/api/order/{id}` | Có | id hoặc mã đơn (`BK261121A7K2`); đơn người khác → 404 |
| PATCH | `/api/order/{id}/cancel` | Có | `PENDING` → `CANCELLED`; đã huỷ → 409 |

- Giá do server tính từ `currentPrice` của sách; phí vận chuyển 30.000, miễn phí khi tạm tính ≥ 500.000 hoặc có sách gắn KM FREE_SHIPPING đang hiệu lực.
- `phone` phải là số di động Việt Nam (`0` hoặc `+84`, đầu 3/5/7/8/9, 10 số), `province` / `ward` phải lấy từ `GET /api/address` và `GET /api/address/{tỉnh}`.
- Giỏ hàng lưu ở client (web: `frontend/src/store/cart.ts`), không có API giỏ hàng.

**Web**: UI xong 2026-11-21, xem [2026-11-21-04](#2026-11-21-04).

**Mobile cần**: ⚠️ app gọi API production, nên phải **deploy backend + chạy `bunx prisma db push` trên VPS** (thêm bảng `Order`, `OrderItem`, enum `OrderStatus`, `PaymentMethod`, không đụng dữ liệu cũ) trước khi làm màn giỏ hàng / checkout bên mobile.

---

<a id="2026-11-21-02"></a>
## 2026-11-21-02 · Giao diện theo AT UI kit

Tone màu lấy từ AT UI kit của repo `anhtester_lms` (`public/build/css/at-ui.css`). Quy ước: **cam** = hành động chính (1 nút / màn), **xanh lá logo** = phụ / đang chọn, **xanh dương** = thông tin / xem trước, **đỏ** = xoá. Tone phụ (`sky` xanh dương nhạt, `indigo`, `cyan`, `purple`, `pink`, `teal`, `mint`, `amber`) cho nhãn thể loại, bìa mặc định, ô icon tiêu đề.

- Palette MUI (`theme-config.ts`): primary `#42BC40 → #268A24`, secondary `#FB8A2E → #E06004`, info `#1570CD`, error `#C9302C`, grey = slate. Màu chủ đạo user chọn ở Cài đặt vẫn đè được primary (mặc định `#42BC40` dùng đúng palette AT).
- Nút `contained` tô gradient light → main + bóng cùng màu; card bo 16px, viền mảnh; ô nhập bo 11px, vòng focus xanh; đầu bảng chữ in hoa nhỏ, hàng bảng hover xanh nhạt.
- Font: **Inter** (giao diện, đủ dấu tiếng Việt, thay DM Sans) và **Merriweather** (tên sách, tiêu đề lớn, trình đọc thử, thay Barlow), cài bằng `@fontsource-variable/*` nên chạy offline.
- **Chữ to hơn toàn site**: body1 17px, body2 15.5px, caption 13.5px, nút 15px, h4–h6 tăng 1–2px.
- **Sidebar thu gọn**: nút tròn xanh ở mép sidebar; thu gọn còn 88px (icon + tooltip). Lưu `localStorage` khoá `book-anhtester:nav-collapsed` → chỉ áp dụng cho trình duyệt đó. Drawer trên màn nhỏ không đổi.
- Thanh cuộn gradient xanh lá → cam, con trỏ chuột mũi tên xanh lá / bàn tay cam (`public/assets/cursors/*.svg`), màu bôi đen chữ xanh lá.
- Tiêu đề trang dùng `PageHeader` (ô icon gradient + tiêu đề + mô tả + nút) ở User, Category, Promotion, form sách / khuyến mãi, Hồ sơ, Cài đặt, Đơn hàng. Nút chính (tạo mới, lưu, đăng nhập, đăng ký) đổi sang màu cam.
- Dashboard: thẻ số liệu bỏ chữ "mgt" (en: Users / Books / Categories / Promotions; vi: Người dùng / Sách / Danh mục / Khuyến mãi).
- Header có nút giỏ hàng (số trên huy hiệu = tổng số cuốn).
- Ô avatar (Hồ sơ, form user): ảnh không tải được thì hiện lại icon "Upload photo" (trước đây thành vòng tròn trống).
- Mọi ô tìm kiếm (User, Book, Category, Promotion, băng rôn Book) đổi sang `type="search"` + `autocomplete="off"` (`components/fields/search-input-props.ts`): Chrome không còn tự điền email đã lưu vào ô tìm trang User làm danh sách bị lọc sẵn khi mở trang. ⚠️ Locator kiểu `input[type="text"]` cho ô tìm phải đổi; dùng placeholder / role `searchbox`.
- Trang Category: dòng tổng `#category-summary` nhảy theo ô tìm ("1 of 9 categories · 7 of 56 book links").

**Locator mới**: `[data-testid="nav-toggle"]` (`aria-expanded`), `[data-testid="nav-desktop"][data-collapsed="true|false"]`, mục menu khi thu gọn có `aria-label` = tên mục; `[data-testid="page-header"]`; `[data-testid="header-cart"]`, `[data-testid="header-cart-count"]`. ⚠️ Nút tạo mới ở User / Category / Promotion chỉ đổi màu, không đổi chữ / id.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/theme/theme-config.ts`, `theme/core/{palette,typography,components}.tsx`, `theme/at-tones.ts` (mới), `theme/theme-provider.tsx` | cùng đường dẫn | Chép nguyên; kiểm lại cỡ chữ trên màn nhỏ |
| `frontend/src/global.css`, `components/scrollbar/styles.css`, `public/assets/cursors/` | cùng đường dẫn | Chép; con trỏ chuột không có tác dụng trên điện thoại |
| `frontend/src/app.tsx` | cùng đường dẫn | Palette mặc định dùng `themeConfig.palette.primary` |
| `frontend/src/store/nav-collapse.ts`, `layouts/dashboard/{nav,layout,css-vars}.tsx` | cùng đường dẫn | Tuỳ chọn (mobile dùng drawer) |
| `frontend/src/components/page-header/page-header.tsx` + các trang dùng nó | cùng đường dẫn | Chép |
| `frontend/src/components/fields/avatar-field.tsx` | cùng đường dẫn | Chép |
| `frontend/package.json` | cùng file | Thêm `@fontsource-variable/inter`, `@fontsource-variable/merriweather` |

**Mobile cần**: không phụ thuộc backend, làm được ngay.

---

<a id="2026-11-21-03"></a>
## 2026-11-21-03 · Màn Book kiểu nhà sách + trang chi tiết + đọc thử

**API** (cần deploy backend + `bunx prisma db push` trên VPS: thêm 2 cột nullable `previewTitle` VARCHAR(191), `previewContent` TEXT, không mất dữ liệu):

- `POST /api/book`, `PATCH /api/book/{id}` nhận thêm `previewTitle` (≤191) và `previewContent` (≤20.000 ký tự; đoạn cách nhau bằng dòng trống, dòng `## ` là tiêu đề nhỏ); `null` / `""` để xoá.
- `GET /api/book/{id}` trả thêm `previewTitle`, `previewContent`. `GET /api/book` trả `previewTitle` + `hasPreview` (boolean), **không** trả nội dung cho nhẹ.

**Web**:
- Danh sách: băng rôn gradient (tìm nhanh theo tên / tác giả / NXB / ISBN, số sách, số thể loại, 3 sách xem nhiều), tab thể loại dạng pill, dòng "Hiển thị x / y cuốn sách", lưới tối đa **4 cột**. Thẻ sách: bìa dọc 2:3 có gáy + mép giấy, nhãn giảm % / Mới / Đọc thử / Hết hàng, thể loại, tên (Merriweather), tác giả, lượt xem, giá, nút thêm giỏ. Bỏ kiểu 3 thẻ lớn đầu trang dành cho khách.
- Chi tiết: breadcrumb, ảnh lớn **rê chuột 1 giây thì lật sang trang kế** (hiệu ứng lật trang 3D, giữ chuột thì lật tiếp; locator lớp đang lật `book-gallery-flip`), dải ảnh nhỏ, **xem toàn màn hình** (`ImageLightbox`: zoom nút / con lăn / nhấp đúp, kéo, xoay, ← →, Esc), pill trạng thái / lượt xem / số trang / ngôn ngữ, khung giá (giá bán, giá gốc, % giảm, KM, gợi ý miễn phí ship), ô số lượng + **Thêm vào giỏ** + **Mua ngay** (thiếu chỗ thì hàng nút xuống dưới), **Đọc thử** (dialog: cỡ chữ A- / A+, nền Sáng / Giấy / Tối nhớ theo trình duyệt, thanh tiến độ đọc), sao chép liên kết / ISBN, thông số có icon, người đăng, kệ **sách cùng thể loại**.
- Form sách: thẻ mới **Chương đọc thử** (tiêu đề + nội dung, đếm ký tự).

**Locator mới**: thẻ `[data-testid="book-card-<slug>"]` (giữ `#book-<id>`, `#img-book-<id>`), `book-card-add-to-cart`, `book-card-{discount,new,preview,unavailable,category,author,current-price}`; băng rôn `book-hero`, `book-hero-search`, `book-hero-search-submit`, `book-results`. Chi tiết: `book-detail-name`, `book-current-price`, `book-qty-{decrease,input,increase}`, `book-add-to-cart`, `book-buy-now`, `book-read-sample`, `book-continue-reading`, `book-gallery-main`, `book-gallery-thumb-<i>`, `book-gallery-fullscreen`, `image-lightbox`, `lightbox-{zoom-in,zoom-out,rotate,reset,close,prev,next,counter,zoom}`, `book-reader`, `reader-{font-smaller,font-larger,theme-light,theme-paper,theme-dark,close,title,content}`, `related-books`. Giữ `book-more-info`, `book-<field>`. Form: `card-preview`, `preview-title-input`, `preview-content-input`. ⚠️ Tiêu đề h4 "Book Management" ở trang danh sách đã thay bằng băng rôn.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/book-mgt/page.tsx`, `components/{book-hero,book-3d,card-book-view,filter-book,book-cover}.tsx` | cùng đường dẫn | Chép; màn nhỏ lưới 2 cột |
| `frontend/src/pages/book-mgt/detail.tsx`, `components/{book-gallery,book-reader,related-books}.tsx`, `components/lightbox/image-lightbox.tsx`, `components/quantity-input/` | cùng đường dẫn | Chép; reader tự toàn màn hình khi hẹp |
| `frontend/src/pages/book-mgt/components/card-preview.tsx`, `utils/book-extra.ts`, `stores/type.d.ts`, `hooks/use-add-to-cart.ts` | cùng đường dẫn | Chép |
| `frontend/src/locales/{en,vi}/bookstore.ts` (mới) | cùng đường dẫn | Chép + đăng ký trong `locales/index.ts` |

**Mobile cần**: giao diện làm được ngay; đọc thử + `hasPreview` chỉ có dữ liệu sau khi deploy backend và nhập nội dung trên production.

---

<a id="2026-11-21-04"></a>
## 2026-11-21-04 · Giỏ hàng, thanh toán, đơn hàng (UI)

- **Giỏ hàng** lưu ở trình duyệt (`store/cart.ts`, `localStorage` khoá `book-anhtester:cart`, tối đa 50 đầu sách, mỗi sách 1–99 cuốn), không cần đăng nhập. Giá luôn lấy từ `POST /api/order/quote`. Trang `/cart`: dòng sách (ảnh, giá, số lượng, thành tiền, xoá), báo hết hàng / không tồn tại, tóm tắt (tạm tính, tiết kiệm, phí ship, thanh "mua thêm X để miễn phí ship", tổng).
- **Thanh toán** `/checkout` 4 bước: Giỏ hàng → Địa chỉ giao hàng (cần đăng nhập; tên, số điện thoại, tỉnh / phường từ API address, số nhà, ghi chú, COD / chuyển khoản; điền sẵn từ hồ sơ) → Xác nhận & thanh toán → Hoàn tất (mã đơn, tổng tiền). Đặt xong giỏ được xoá. Lỗi 422 của server gán vào từng ô; lỗi `items` quay về bước giỏ.
- **Đơn hàng của tôi** `/orders` (lọc Tất cả / Đã đặt / Đã huỷ) và chi tiết `/orders/<mã>` có nút **Huỷ đơn** (hộp xác nhận). Menu tài khoản có mục "Đơn hàng của tôi".

**Locator**: `header-cart`, `cart-line-<slug>`, `cart-qty-<slug>-{decrease,input,increase}`, `cart-remove-<slug>`, `cart-clear`, `cart-checkout`, `cart-empty`, `order-summary`, `summary-{subtotal,discount,shipping,total,freeship}`; `checkout-stepper`, `checkout-step-{cart,address,confirm}`, `checkout-{recipient-name,phone,province,ward,street,note}`, `checkout-payment-{COD,BANK_TRANSFER}`, `checkout-next`, `checkout-back`, `checkout-place-order`, `checkout-sign-in`, `checkout-success`, `success-order-code`, `success-order-total`, `success-view-order`; `orders-list`, `order-<code>`, `order-status`, `orders-empty`, `order-detail-code`, `order-cancel`, `order-cancel-confirm`, `order-not-found`.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/store/cart.ts`, `layouts/components/cart-button.tsx`, `layouts/nav-config-account.tsx` | cùng đường dẫn | Chép |
| `frontend/src/pages/shop/**` (mới) | cùng đường dẫn | Chép; bố cục 1 cột trên màn nhỏ |
| `frontend/src/routes/sections.tsx` | cùng đường dẫn | Thêm route `cart`, `checkout`, `orders`, `orders/:code` |
| `frontend/src/locales/{en,vi}/shop.ts` (mới) | cùng đường dẫn | Chép + đăng ký trong `locales/index.ts` |

**Mobile cần**: ⚠️ phải deploy backend + `prisma db push` trên VPS (mục 2026-11-21-01) trước, vì app gọi API production.

---

<a id="2026-11-21-05"></a>
## 2026-11-21-05 · Upload an toàn hơn, tự xoá ảnh sách, phân trang trang Book

**API** (cần deploy backend, không đổi DB):

- `POST /api/file`:
  - **Tổng dung lượng các file trong một lần upload ≤ 4MB** (trước: mỗi file ≤ 5MB). Vượt → 422 `fields.files`: `Total upload size must not exceed 4MB (got x.xxMB).`
  - Mỗi user tối đa **20 lần upload / phút** → vượt thì 429 `{ msg }` + header `Retry-After` (giây).
  - Tên file / thư mục không được chứa `%`, bắt đầu bằng `.` hoặc kết thúc bằng `.` → 400 `Invalid file name.` / `Invalid path.` (áp cả cho đổi tên / copy / move).
  - Tổng thư mục upload tối đa **1GB**: upload hoặc `POST /api/file/copy` làm vượt → **507** `{ msg }` (xem dung lượng ở `GET /api/file/info`).
- `POST /api/book`, `PATCH /api/book/{id}`: `pictures` chỉ nhận file nằm trong `/$book-image/` (không `..`, không dấu phẩy) → sai thì 422 `fields.pictures`. Đường dẫn được chuẩn hoá (`\` → `/`, có `/` đầu).
- **Ảnh sách tự xoá**: `DELETE /api/book/{id}` xoá file ảnh của sách (trừ ảnh sách khác còn dùng) và thư mục ảnh rỗng; `PATCH` bỏ ảnh khỏi `pictures` thì xoá file ảnh bị bỏ. Server tự dọn ảnh mồ côi trong `$book-image` (không sách nào dùng, cũ hơn 24 giờ) lúc khởi động và mỗi giờ.
- ⚠️ Lỗ đã vá: trước đây xoá sách gọi `rmSync(path.join(upload, p), { recursive: true })` không kiểm đường dẫn, sách có `pictures: ["/../src"]` thì xoá sách là xoá luôn thư mục code server.

**Web**:
- Trang Book: **20 cuốn / trang + thanh phân trang** (thay cho cuộn tải thêm 36 cuốn). Trang hiện tại trên URL `?page=`; đổi thể loại / tìm / giá / sắp xếp thì về trang 1; dòng kết quả "Hiển thị 21–40 / 40 cuốn sách".
- Mọi bảng có phân trang (User, Promotion, chọn sách trong form khuyến mãi): bấm chuyển trang / đổi số dòng thì thanh phân trang **đứng yên tại chỗ** 1,5 giây cho tới khi dữ liệu mới vẽ xong (trước đây có lúc trang bị nhảy lên đầu). Hook `src/hooks/use-keep-in-view.ts`.
- Form sách / hộp upload file kiểm tổng ảnh mới ≤ 4MB (khớp API), thông báo mới.
- Form khuyến mãi: dải chip "sách đã chọn" tự xuống hàng (trước bị tràn ngang khi chọn nhiều sách), tên dài cắt "…", ảnh nhỏ trên chip hiện đúng bìa sách. Locator `[data-testid="selected-books"]`.

**Locator**: `[data-testid="book-pagination"]` (nút `Go to page N`, `Go to next page`…), `[data-testid="book-results"]` đổi chữ (from–to).

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/book-mgt/page.tsx`, `stores/filter.ts` | cùng đường dẫn | Chép (mobile có thể giữ cuộn tải thêm nếu hợp màn nhỏ hơn) |
| `frontend/src/components/grid-view/components/table-pagination-view.tsx`, `hooks/use-keep-in-view.ts` | cùng đường dẫn | Chép |
| `frontend/src/pages/promotions-mgt/components/card-book.tsx` | cùng đường dẫn | Chép |
| `frontend/src/components/fields/upload-limits.ts`, `pages/book-mgt/components/card-detail.tsx`, `pages/file-mgt/components/dialog-upload.tsx`, `locales/{en,vi}/{book,file,bookstore}.ts` | cùng đường dẫn | Chép |

**Mobile cần**: ⚠️ sau khi deploy backend, app upload ảnh > 4MB một lần sẽ bị 422 — kiểm app có nén / chia ảnh trước khi gửi không.

---

<a id="2026-11-21-06"></a>
## 2026-11-21-06 · Form khuyến mãi: ảnh bìa trong bảng chọn sách

**API**: không đổi.

**Web**:
- Bug: cột *Name* của bảng chọn sách (form tạo / sửa khuyến mãi) truyền thẳng đường dẫn ảnh trong DB (`/$book-image/...`) vào `src`, không qua `formatFilePath` (`/api/file?path=...`), nên ảnh lỗi và chỉ hiện icon album. Đã sửa.
- Ảnh đổi từ ô vuông `Avatar` sang **bìa dọc 2:3** (rộng 44px, gáy bo, đổ bóng) dùng `BookCover`, giống dòng sách trong giỏ hàng. Sách không có ảnh / ảnh lỗi thì hiện bìa mặc định theo màu tên sách.

**Locator**: ảnh bìa là `table img[alt="<tên sách>"]`; bìa mặc định là `[data-cover="placeholder"]` (`role="img"`).

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/promotions-mgt/hooks/columns.tsx` | cùng đường dẫn | Chép (cần có `pages/book-mgt/components/book-cover.tsx` của mục 2026-11-20-03) |

**Mobile cần**: không cần deploy backend.

---

<a id="2026-11-21-07"></a>
## 2026-11-21-07 · DB: ảnh trong dòng đơn hàng, hướng dẫn deploy

**DB**: `OrderItem.picture` đổi từ `VARCHAR(191)` sang `TEXT`. Ảnh sách nằm ở `/$book-image/<slug>/<file>`, slug dài tới ~191 ký tự nên đường dẫn có thể vượt 191: MySQL strict (production) trả lỗi → **`POST /api/order` 500** khi đặt sách đó; MySQL không strict (WAMP local) thì âm thầm cắt đường dẫn → ảnh trong đơn hỏng. `prisma db push` chỉ chạy `ALTER TABLE orderitem MODIFY picture TEXT NULL`, không mất dữ liệu.

**API**: không đổi hình dạng (`picture` vẫn là `string | null`).

**Đã kiểm trước deploy**: dựng DB theo schema của `ba42c0e` (trước đợt 2026-11-20), thêm dữ liệu, rồi nâng lên schema hiện tại → chỉ có `ADD COLUMN` (nullable / có default) và `CREATE TABLE`, dữ liệu cũ còn nguyên, category cũ thành `isActive = true`. Các bước cho devops: README mục *Cập nhật server production (VPS)*.

| Web | Mobile | Việc |
|---|---|---|
| `backend/prisma/schema.prisma` | — | Không có |

**Mobile cần**: không sửa code. Sau khi deploy backend + `prisma db push`, đặt sách có tên dài trên app sẽ hết lỗi 500.

---

<a id="2026-11-21-08"></a>
## 2026-11-21-08 · Web: mục Liên hệ ở đáy sidebar

**API**: không đổi.

**Web**:
- Mục **Contact / Liên hệ** ghim ở đáy sidebar (tách khỏi nhóm menu chính bằng đường kẻ đứt; sidebar thu gọn vẫn có icon + tooltip). Bấm mở `/contact`: trang trong dashboard, cùng nội dung trang `/help` (liên hệ, mạng xã hội, nhóm cộng đồng).
- Nội dung tách ra `pages/help/help-content.tsx`, dùng chung cho `/help` (chưa đăng nhập) và `/contact`.
- Cờ mới `NavItem.bottom` để ghim mục menu xuống đáy.

**Locator**: `[data-testid="nav-bottom"] a[href="/contact"]`, `[data-testid="contact-card"]`; các `help-contact-*`, `help-social-*`, `help-community-*` dùng chung với `/help`.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/help/{help-content,contact-page,page}.tsx`, `layouts/dashboard/nav.tsx`, `layouts/nav-config-dashboard.tsx`, `routes/sections.tsx`, `locales/{en,vi}/nav.ts` | — | Không cần: mobile đã có tab Liên hệ ở thanh tab đáy (`pages/contact`) |

**Mobile cần**: không.

---

<a id="2026-11-21-09"></a>
## 2026-11-21-09 · Giỏ hàng trên server

**API** (mới, cần token, tag *Cart Management*): `GET /api/cart` · `POST /api/cart/items` `{ bookId, quantity? }` (mới 201, cộng dồn 200) · `PUT /api/cart/items/{bookId}` `{ quantity }` · `DELETE /api/cart/items/{bookId}` · `DELETE /api/cart` · `POST /api/cart/merge` `{ items }` → `{ cart, skipped }`. Mọi lệnh sửa trả `{ msg, cart }`; `cart` = dòng báo giá (như `/api/order/quote`) + `addedAt`, kèm `totalQuantity` và các tổng tiền. `bookId` nhận id hoặc slug. Lỗi: 404 `Book not found.` / `Book is not in the cart.`, 422 hết hàng / > 99 cuốn / > 50 đầu sách. Chi tiết: `memory/features/cart.md`.

**API đổi**: `POST /api/order` thành công thì **bỏ các sách trong đơn khỏi giỏ server** (body không đổi).

**DB**: bảng mới `CartItem` (`userId` + `bookId` unique, Cascade khi xoá user / sách). Production InnoDB thì `bunx prisma db push` tạo thẳng.

**Web**:
- Khách: giỏ vẫn ở `localStorage` như cũ. Đăng nhập → giỏ khách được **gộp** vào giỏ server (cộng số lượng, tối đa 99; sách bị bỏ qua có toast). Đã đăng nhập: thêm / đổi số lượng / xoá / xoá hết gọi API, giỏ giống nhau trên mọi trình duyệt / thiết bị. Đăng xuất → giỏ trên trình duyệt xoá (vẫn còn trên server).
- Đặt đơn xong không xoá cả giỏ nữa, chỉ bỏ các sách vừa đặt rồi tải lại giỏ server.
- Không đổi giao diện, không đổi locator.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/api/cart.ts` (mới), `frontend/src/store/cart.ts` | cùng đường dẫn | Chép. Store phụ thuộc `store/auth.ts` (`auth.id`, `checked`) và `components/toast` |
| `frontend/src/pages/shop/checkout-page.tsx` | cùng đường dẫn | `clearCart()` → `afterOrder(items.map((i) => i.bookId))` |

**Mobile cần**: ⚠️ app gọi API production → **deploy backend + `bunx prisma db push` trên VPS trước**, rồi chép 2 file store/api. Chưa deploy mà đã chép thì đăng nhập sẽ gọi `/api/cart/merge` lỗi 404 (giỏ khách vẫn giữ, không mất).

---

<a id="2026-11-21-10"></a>
## 2026-11-21-10 · Swagger: tên API và endpoint

**API**: không đổi hành vi. Tài liệu (giữ tiếng Anh): mọi endpoint có `detail.summary` (menu trái Scalar hiện tên như *Log in*, *Add a book to my cart* thay cho đường dẫn), và mô tả mỗi API bắt đầu bằng dòng `METHOD /api/...` (chèn tự động lúc khởi động, `backend/src/utils/openapi-endpoint.ts`) nên endpoint hiện ngay dưới tên. `docs/api/openapi.json` đã xuất lại.

| Web | Mobile | Việc |
|---|---|---|
| `backend/src/routers/*-controller.ts`, `backend/src/index.ts`, `backend/src/utils/openapi-endpoint.ts` | — | Không có |

**Mobile cần**: không.

---

<a id="2026-11-21-11"></a>
## 2026-11-21-11 · Web sửa W21–W25 (mobile báo)

**API**: không đổi.

**Web** (chép theo bản sửa của mobile, giữ cách xoá ảnh của web: `DELETE /file` gửi cả mảng `path`):
- W21: `columns-promotion.tsx` — `columns(t)` / `fields(t)` nhận `t` (kiểu mới `TFn` trong `locales/index.ts`). Đổi ngôn ngữ khi form sách đang mở thì tên cột bảng khuyến mãi đổi theo (đã kiểm trên trình duyệt).
- W22: `api/{detail-book,get-books,get-book,delete-book}.ts`, `filter-book.tsx` (3 chỗ) đọc `err?.response?.data?.msg ?? translate(...)`. Mất mạng → toast *Cannot connect to the server…* (đã kiểm: chặn `/api/book` thì hiện toast).
- W23: `api/create-book.ts` có `setFieldErrors` (map `pictures` → ô `picture`) + `UPLOAD_TIMEOUT` 60s, `modify-book.ts` dùng lại. Toast lỗi mặc định `book.toast.createError` / `updateError`.
- W24: `filter-book.tsx` Tabs `minWidth: 0` + đệm quầng sáng, nút ⚙ `flexShrink: 0` + `aria-label`; `book-gallery.tsx` dải ảnh nhỏ có đệm + lề âm, ẩn thanh cuộn (đã kiểm ở 390px).
- W25: `book-reader.tsx` (khi `fullScreen`), `components/lightbox/image-lightbox.tsx` thêm `pt/pb: env(safe-area-inset-*)`. Trên trình duyệt web không đổi gì (web không có `viewport-fit=cover`).
- Khoá dịch mới `book.toast.{createError,deleteError,getError,networkError}` (en + vi).
- Locator: thêm `aria-label` cho nút `#setting-category` (dịch theo ngôn ngữ, nên vẫn dùng `id`). Không đổi `id` / `data-*`.

| Web | Mobile | Việc |
|---|---|---|
| các file trên | cùng đường dẫn | Đã sửa trước bên mobile. Lần chép sau giữ phần riêng mobile (`deleteFiles` xoá từng file, `onPointerEnter` ở `book-gallery`, căn trái chương đọc thử ở màn hẹp) — web chưa lấy các phần này |

**Mobile cần**: không. Không cần deploy backend.

---

<a id="2026-11-21-12"></a>
## 2026-11-21-12 · Swagger favicon, `data-testid` cho tester

**API**: không đổi. Swagger (Scalar) có favicon `/assets/icon.png` (`backend/src/regis.ts`, `scalar.favicon`).

**Web**: thêm `data-testid` (Playwright `page.getByTestId()` đọc mặc định) cho nút, ô nhập, switch, tab, hàng bảng, dialog ở Login, Register, header / sidebar, Dashboard, User, Profile, Setting, Category, Book, Promotion, 404. Login / Register còn có `id` cùng tên (`#login-email`, `#login-password`, `#login-submit`, `#register-name`…). Ô nhập gắn trên thẻ `<input>` qua `textFieldTestId()` (`frontend/src/utils/test-id.ts`), dòng lỗi `<id>-error`. Nút ẩn / hiện mật khẩu có `aria-label` (khoá dịch mới `components.password.show|hide`). **Không đổi / xoá `id` nào đã có.** Danh sách đầy đủ: `memory/features/test-ids.md`.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/utils/test-id.ts` (mới), `components/fields/*`, `components/grid-view/components/*`, `components/dialog-confirm/*`, `layouts/components/*`, `layouts/dashboard/nav.tsx`, `pages/{sign-in,user-mgt,category-mgt,book-mgt,promotions-mgt,home,not-found-view}/**`, `locales/{en,vi}/components.ts` | cùng đường dẫn | Chép để locator WebView / mobile web giống web. Component dùng chung có prop mới (`testId`, `testIdPrefix`) nhưng đều có mặc định, không bắt buộc sửa chỗ gọi |

**Mobile cần**: tuỳ chọn (không ảnh hưởng chức năng). Deploy backend chỉ để Swagger production có favicon.

---

<a id="2026-11-22-01"></a>
## 2026-11-22-01 · Login: hết giật trang khi bấm avatar

**Triệu chứng (production)**: đăng nhập báo thành công nhưng avatar không có chữ cái đầu tên; bấm avatar không hiện menu mà trang giật (đi `/sign-in` rồi bật ngay về `/`).

**Nguyên nhân**
- Backend production: mọi route có guard `auth` (`GET /api/me`, `/api/cart`, `/api/order`…) trả **500** `Internal server error.`, kể cả khi không gửi token (đáng lẽ 401). Local cùng code trả 401 đúng. `GET /api/file` (gọi `verifyAccessToken` trong handler) vẫn 401 đúng. Cần xem log server production (đang tìm nguyên nhân, chưa sửa).
- Web: `/me` lỗi thì `auth` = null nhưng form login vẫn chuyển về `/`; cờ `isSubmitSuccessful` của `formControl` (cấp module) không được reset, nên mỗi lần mở `/sign-in` trang tự đẩy về `/` → giật.

**Web đã sửa**: `pages/sign-in/components/content-fields-login.tsx` — reset form khi mở trang và sau mỗi lần submit; chỉ `router.replace` khi `/me` thành công; `/me` lỗi thì xoá `accessToken`, ở lại Sign in, toast `auth.toast.loadAccountFailed` (khoá mới en + vi). Locator không đổi.

| Web | Mobile | Việc |
|---|---|---|
| `frontend/src/pages/sign-in/components/content-fields-login.tsx`, `frontend/src/locales/{en,vi}/auth.ts` | cùng đường dẫn | Chép nếu mobile còn đoạn `router.replace` chạy trước khi `/me` xong |

**Mobile cần**: kiểm tra màn Login của app. App gọi API production nên **đang bị ảnh hưởng** bởi lỗi 500 của `/api/me` cho tới khi backend production được sửa. Không cần deploy backend cho phần web này.

---

<a id="2026-11-23-01"></a>
## 2026-11-23-01 · Header CORS bị lặp làm app Android không tải được dữ liệu

**Triệu chứng (production)**: app mobile bản release (gọi `https://book.anhtester.com`) mở được nhưng Dashboard toàn số 0, danh sách trống. Web không bị.

**Nguyên nhân**: WebView Capacitor Android có origin `https://localhost`. Với origin này response có **2 dòng** `Access-Control-Allow-Origin`:
- backend (`src/index.ts`, `corsHeaders`, từ 2026-11-20) luôn thêm `*` + `Max-Age: 600`;
- nginx trên VPS có cấu hình riêng cho `https://localhost`: tự trả lời preflight `OPTIONS` (204) và thêm `Allow-Origin: https://localhost` + `Allow-Credentials: true`.
Trình duyệt / WebView từ chối response có nhiều giá trị `Allow-Origin` ⇒ mọi request của app bị chặn. Origin khác (web, Swagger, `capacitor://localhost` của iOS) chỉ nhận `*` nên không bị.

**Sửa (backend)**: `PROXY_CORS_ORIGINS` (env, mặc định `https://localhost`): request có `Origin` thuộc danh sách thì backend **không** thêm header CORS (cả preflight), để nginx lo. Đã kiểm local: `https://localhost` không có header của backend; `http://localhost:3039`, `capacitor://localhost`, không có `Origin` vẫn nhận `*` như cũ.

**Deploy**: `git pull origin deploy-vps` → khởi động lại backend (không đổi DB, không cần `db push`). Kiểm: `curl -s -D - -o /dev/null -H "Origin: https://localhost" https://book.anhtester.com/api/book?limit=1 | grep -i allow-origin` ra **1 dòng**.

| Web | Mobile | Việc |
|---|---|---|
| `backend/src/index.ts`, `backend/.env.example`, `README.md` | — | Không cần sửa code mobile. APK `v1.0.0` (GitHub Release của repo mobile) chạy được ngay sau khi deploy |

**Mobile cần**: không. Sau deploy mở lại app bản release, Dashboard phải ra số liệu production.

---

<a id="2026-11-25-01"></a>
## 2026-11-25-01 · App iOS không đăng nhập được vì CORS `*` với credentials

**Triệu chứng (production, suy từ header, chưa chạy trên iPhone thật)**: WKWebView của app iOS Capacitor có origin `capacitor://localhost`. Production trả cho origin này `Access-Control-Allow-Origin: *` (của backend), không có `Allow-Credentials`. App mobile gửi `withCredentials: true` ở `POST /api/login` (`src/pages/sign-in/api/login.ts`), `POST /api/refetch-token` (`src/api/axios.ts`), `DELETE /api/logout` (`src/api/logout.ts`). Trình duyệt từ chối `*` cho request có credentials ⇒ đăng nhập trên iOS bị chặn. Android (`https://localhost`) không bị vì nginx trả đúng origin + credentials (mục 2026-11-23-01).

**Sửa (backend)**: `APP_CORS_ORIGINS` (env, mặc định `capacitor://localhost`) trong `src/index.ts`: request có `Origin` thuộc danh sách nhận `Allow-Origin: <origin>`, `Allow-Credentials: true`, `Vary: Origin` (cả preflight `OPTIONS` 204). Origin khác giữ nguyên (`*`; `https://localhost` vẫn để nginx lo). Không trang web nào có origin `capacitor://` nên không mở cookie cho site lạ.

Đã kiểm local: `capacitor://localhost` GET + preflight `/api/login` ra đúng origin + credentials; `POST /api/login` (admin@example.com) 200 kèm header; `https://localhost` không có header của backend; `http://localhost:3039`, origin lạ vẫn `*`.

**Deploy**: `git pull origin deploy-vps` → khởi động lại backend (không đổi DB). Không cần đặt `.env` (dùng mặc định). Kiểm: `curl -s -D - -o /dev/null -H "Origin: capacitor://localhost" https://book.anhtester.com/api/book?limit=1 | grep -i allow-` có đúng 1 dòng `Allow-Origin: capacitor://localhost` + `Allow-Credentials: true`.

**Lưu ý**: cookie `refetchToken` là `SameSite=Strict` nên không được gửi từ app (cả Android lẫn iOS, origin khác site). Làm mới token trong app vì vậy không chạy, hết hạn access token thì phải đăng nhập lại. Không thuộc phạm vi mục này.

| Web | Mobile | Việc |
|---|---|---|
| `backend/src/index.ts`, `backend/.env.example`, `README.md` | — | Không cần sửa code mobile, không cần build lại app iOS |

**Mobile cần**: không. Sau deploy, chạy app iOS (Xcode) và đăng nhập thử.

---

<a id="2026-12-08-01"></a>
## 2026-12-08-01 · Số sách theo thể loại sai ở chế độ khách (mobile báo, W27)

**API**: không đổi. `GET /api/category-book` vẫn trả `bookCount` = mọi sách của thể loại (cả `UNAVAILABLE`).

**Lỗi**: khách chỉ thấy sách `AVAILABLE` (`book-mgt/stores/filter.ts`), nhưng số trên tab thể loại, băng rôn "n categories" và nhãn "n books" ở màn Category lấy `bookCount` ⇒ trên production tab "Công nghệ thông tin 7" bấm vào chỉ có 6 cuốn (Khoa học 4/3, Tâm lý 6/5, Thiếu nhi 8/6, Văn học 12/11; tổng 40, đang bán 35).

**Web** (chép nguyên bản sửa của mobile):
- `book-mgt/api/categorys.ts`: thêm `Category.getAvailable` — lấy danh sách rồi đếm lại từng thể loại bằng `GET /api/book?limit=1&search={categories…, status: "AVAILABLE"}` (thể loại `bookCount` 0 thì bỏ qua); các lần gọi trùng thời điểm (băng rôn + tab) dùng chung một promise.
- `book-mgt/page.tsx`, `book-mgt/components/filter-book.tsx`, `category-mgt/page.tsx`: `useRequest(auth ? Category.get : Category.getAvailable)`. Đã đăng nhập giữ `bookCount` (danh sách hiện mọi trạng thái).
- `filter-book.tsx` trước gọi `useRequest(() => Category.get())` (callback inline — đúng kiểu từng gây vòng lặp `/category-book` ở mobile khi React Compiler bỏ qua component); giờ truyền hàm cố định.
- Đã kiểm trên trình duyệt (khách, `/api` proxy đọc production): tab 6/3/5/9/5/5/6/11, bấm Công nghệ thông tin / Thiếu nhi / Văn học ra 6 / 6 / 11 cuốn; màn Category "View 6 book(s)…"; mỗi lần mở trang một lượt đếm, không lặp.
- Locator: không đổi.

| Web | Mobile | Việc |
|---|---|---|
| các file trên | cùng đường dẫn (commit mobile `855f965`) | Mobile sửa trước, đã kiểm trên emulator Pixel_10_Pro_XL |

**Mobile cần**: không. Không cần deploy backend (chỉ frontend; web cần build + deploy như thường). Hướng gọn hơn về sau: backend trả thêm số sách `AVAILABLE` mỗi thể loại thì bỏ được 8 request đếm ở cả hai bên.

---

<a id="2026-12-11-01"></a>
## 2026-12-11-01 · App desktop Windows / macOS (Electron)

**API**: không đổi, **không cần deploy backend**. App desktop gọi `/api` tương đối qua giao thức `app://book`; main process Electron chuyển tiếp sang `https://book.anhtester.com` (đổi bằng `--api-url=` / `BOOK_API_URL`), nên không cần thêm origin vào CORS. Cookie refresh token nằm trong session của Electron (chưa kiểm đăng nhập thật: MySQL local tắt, không dùng tài khoản production).

**Repo mobile** (`../mobile-app-book`, chưa commit):
- `electron/main.cjs`: cửa sổ (tiêu đề cố định `Book AnhTester`, nhớ vị trí), giao thức `app://book` phục vụ `dist/` + fallback `index.html`, proxy `/api` + `/view-file`, zoom 80–200% (lưu `%APPDATA%\Book AnhTester\desktop-settings.json`), menu File / Edit / View / Help vi ⇄ en, About là hộp thoại native, thanh cuộn mảnh (CSS chèn khi chạy), luôn bật accessibility và tắt cơ chế ngừng vẽ khi cửa sổ bị che (để cây UI Automation không cũ).
- `electron/preload.cjs`: `window.bookDesktop` (zoom, ngôn ngữ); phần tử có `id` chỉ chứa chữ được gắn `aria-label` = chữ để giữ AutomationId (VD `sign-in-email-helper-text`). `electron/menu-i18n.cjs`: nhãn menu. `electron-builder.yml`: bộ cài NSIS (Windows), `.dmg` universal ký ad-hoc (macOS).
- `src/desktop/`: `ZoomControl` (nút `zoom-button` trên header + bảng `zoom-panel`), `DesktopBridge` (bong bóng `zoom-indicator`, báo ngôn ngữ cho menu). Gắn vào `layouts/mobile-layout`, `layouts/auth/layout.tsx`, `app.tsx`; trên Android / iOS / web tự ẩn.
- `src/api/axios.ts`: bản desktop `URLBASE = ''`.
- Lệnh: `bun run desktop`, `desktop:dev`, `desktop:dist:win`, `desktop:dist:mac`. README repo mobile mục 5.

**Locator**: `id` HTML = AutomationId (Appium WinCore `accessibility id`), cùng tên với `resource-id` Android. Mới: `zoom-button`, `zoom-panel`, `zoom-title`, `zoom-out`, `zoom-slider`, `zoom-in`, `zoom-value` (role status, Name = `110%`), `zoom-reset`, `zoom-indicator`. `data-testid` không có trong cây UI Automation.

**Web cần**: không. Nếu muốn web có tỉ lệ giao diện thì trình duyệt đã có sẵn Ctrl + / −.

**Bổ sung 2026-12-11 (tối)**
- **Cập nhật phiên bản** (`electron/updater.cjs`, `electron-updater`): tự kiểm tra ngầm khi mở app + *Help → Check for updates…*, hộp thoại native tải / cài, tiến độ trên taskbar; nguồn là release *Latest* trên GitHub (`latest.yml` + `.exe` + `.blockmap`). macOS chỉ báo và mở trang tải (tự cập nhật cần ký Apple). Tham số `--no-update-check` cho test automation. Main process gộp kèm `electron-updater` thành `electron/main.bundle.cjs` (`bun run desktop:bundle-main`) vì bản đóng gói không có `node_modules`.
- **My orders** (`pages/shop/orders-page.tsx`): màn rộng dùng tab vừa chữ + đường kẻ dưới thay cho 3 tab kéo giãn hết bề ngang; điện thoại giữ nguyên. Web có màn tương tự thì nên xem lại cùng vấn đề.
- **Sửa lỗi**: chuỗi đếm tiếng Anh có dạng số ít `_one` (`1 item`, `1 book in your cart`, `1 view`, `Remove 1 book`, `1 category`...) — các namespace này chép từ web nên **web cũng đang sai** (`1 items`); cửa sổ không còn mở ra ngoài màn hình khi màn phụ đã rút; bấm Kiểm tra cập nhật lúc đang kiểm tra / tải thì báo; macOS so phiên bản với GitHub thay vì chỉ mở trang tải; tên gói `book-anhtester`. Đã thử trọn luồng tự cập nhật (tải → khởi động lại → cài → mở lại) bằng bản thử cài riêng.

---

<a id="2026-12-11-02"></a>
## 2026-12-11-02 · Web: chữ đếm tiếng Anh đúng số ít

**API**: không đổi. **Không cần deploy backend** (chỉ frontend; web build + deploy như thường).

**Lỗi**: chữ đếm tiếng Anh luôn ở dạng nhiều: `Shopping cart (1 items)`, `1 views`, `Remove 1 books`, `1 categories`; màn Category viết `View 1 book(s)`, `1 book(s) will no longer belong…`.

**Web đã làm**:
- `frontend/src/locales/index.ts`: `pluralKey()` — `params.count` (số, hoặc chuỗi đã định dạng như `fNumber` trả `"1,234"`) thuộc dạng `"one"` của `Intl.PluralRules(lang)` thì dùng khoá `<key>_one` nếu có, không thì khoá gốc. Tiếng Việt không có dạng `"one"` nên luôn dùng khoá gốc.
- Thêm `_one` (en) cho `shop.cart.count`, `shop.orders.itemsCount`, `bookstore.*.views`, `bookstore.detail.pages`, `category.summary`, `category.viewBooks`, `category.deleteWarning`, `promotion.books.removeAll`, `book.promotion.removeAll`. `category.viewBooks` / `deleteWarning` bỏ `(s)`. Bản `vi` có khoá `_one` trùng chữ để khớp kiểu `Translation`.
- `db.columnCount` / `rowCount` giữ cách cũ (khoá `...One` riêng).
- Đã kiểm trên trình duyệt: hàm dịch ra đúng 12 trường hợp en / vi; trang giỏ hàng khách với 1 cuốn hiện `Shopping cart (1 item)`.
- Locator: không đổi. Test nào assert chữ `book(s)` / `1 items` cần sửa theo chữ mới.

**Mobile**: dùng i18next, đã sửa các khoá `_one` tương tự ở commit `3a54676` của `mobile-app-book`. Còn `View {{count}} book(s)` / `book(s) will…` ở `category` — sửa khi tiện (thêm `_one`, bỏ `(s)`).
