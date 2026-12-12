# App desktop (Electron) — Windows / macOS

Lập 2026-12-11. Code ở repo mobile `D:\source-book.anhtester.com\mobile-app-book` (không phải `../mobile-book.anhtester.com` như ghi chú cũ), thư mục `electron/` + `src/desktop/`. Test mẫu Appium WinCore ở repo `D:\ANHTESTER\Appium\appium-java-v4`.

## Quyết định đã chốt với user

- Dùng **Electron** (nhanh, dùng lại code React của app mobile), không làm WPF native.
- Desktop phải có **tăng / giảm cỡ chữ giao diện kiểu Telegram**: 80% → 200%, nấc 10%, nút trên header + `Ctrl + / − / 0` + Ctrl + lăn chuột + menu View, nhớ cho lần mở sau.
- Thanh cuộn kiểu app desktop (mảnh, không mũi tên, chỉ hiện khi rê chuột), không để thanh cuộn xám của trình duyệt.
- Test desktop dùng **Appium 4 + driver WinCore** (`appium-wincore-driver`, automationName `Wincore`, không cần WinAppDriver), viết trong `appium-java-v4`.
- macOS: user tự build `.dmg` trên MacBook (`bun run desktop:dist:mac`).

## Điều không đọc ra từ code

- Chromium đưa `id` HTML ra **AutomationId** của UI Automation; `data-testid` không ra. `aria-label` / chữ ra **Name**. `role="status"` không lấy chữ bên trong làm Name ⇒ `zoom-value` có thêm `aria-label`.
- Phần tử có `id` chỉ chứa chữ (`<p id="...-helper-text">`) bị gộp vào nút Text con, mất AutomationId ⇒ `preload.cjs` gắn `aria-label` = chữ (đánh dấu `data-desktop-label`), theo dõi bằng MutationObserver. `role="alert"/"status"` không giải quyết được (Name rỗng).
- java-client 11: phần tử là `AppiumWebElement`, ép sang `RemoteWebElement` lỗi ⇒ dùng `AppBy.elementId()` khi gọi `windows: scrollIntoView / setFocus / maximize`.
- Kết quả 2026-12-11: suite Windows 6/6 PASS hai lần liên tiếp (Appium 4.1.0 + WinCore 6.2.0).
- Cập nhật phiên bản: `electron-updater` đọc `latest.yml` của release **Latest** (github provider). Release phải có `latest.yml` + `.exe` + `.blockmap`. Bản đóng gói loại `node_modules` ⇒ main được gộp bằng `bun build` (`electron/main.bundle.cjs`, `extraMetadata.main`). Hộp thoại `dialog.showMessageBox` trên Windows là TaskDialog: nút `CCPushButton` không có Invoke trong UIA managed, bấm được bằng `BM_CLICK` vào handle (hoặc chuột). Thử luồng cập nhật: `BOOK_UPDATE_URL=<thư mục chứa latest.yml>` (provider generic), bản thử build với `-c.extraMetadata.version=1.0.1 -c.directories.output=...`. Đã thử trọn luồng 2026-12-11 bằng bản thử có appId / productName riêng (`-c.appId=com.anhtester.book.updtest -c.productName=BookUpdateTest`): cài lặng `/S` bản 1.0.0 → tự phát hiện 1.0.1 → tải → Restart now → cài đè, app tự mở lại, file exe báo 1.0.1; gỡ bằng `Uninstall*.exe /S`. Không cài bản thử dưới tên thật để khỏi đè app user.
- macOS / chạy từ source: so tag của `api.github.com/repos/anhtester/mobile-app-book/releases/latest` với `app.getVersion()` (`isNewer` trong `updater.cjs`).
- Tên gói `package.json` là `book-anhtester` (trước là `book-ui-minimal` của template) ⇒ cache cập nhật ở `%LOCALAPPDATA%\book-anhtester-updater`.
- Cửa sổ chỉ dùng lại vị trí đã lưu khi còn nằm trên một màn hình đang cắm (`restorableBounds`).
- Test chức năng trên Windows (2026-12-12): Register / Login / Book / Zoom 26/26 PASS hai lần với backend local (`Suite_BookApp_Windows_Local.xml`, device `book_desktop_local` mở app kèm `--api-url=http://localhost:4566`). Ba bẫy đã xử lý trong `appium-java-v4`: (1) bộ gõ Telex của máy biến chữ khi WinCore gõ phím (`auto.test` → `auto.tét`) ⇒ `BasePage.setText` dùng `windows: setValue`; (2) UIA trả cả phần tử dưới mép cửa sổ với `displayed = false` ⇒ mọi locator Windows trong `AppBy` tự `windows: scrollIntoView`; (3) chữ ghép nhiều mẩu JSX thành nhiều nút Text ⇒ dòng `book-results` của app gộp thành một chuỗi + `id`.
- MySQL của WAMP chạy được không cần admin: `c:\wamp64\bin\mysql\mysql8.4.13\bin\mysqld.exe --defaults-file=<my.ini> --console` (dịch vụ `wampmysqld64` cần admin).
- Test WinCore mở app với `--no-update-check`, nếu không hộp thoại cập nhật (sau 8 giây) chặn test.
- Cửa sổ Electron bị cửa sổ khác che thì Chromium ngừng cập nhật cây accessibility (WinCore đọc cây cũ) ⇒ `main.cjs` tắt `CalculateNativeWinOcclusion` + backgrounding.
- `app.setName` phải chạy trước khi đọc `userData`, nếu không settings rơi vào `%APPDATA%\book-ui-minimal`.
- `net.fetch` đã giải nén body ⇒ proxy phải bỏ `content-encoding` / `content-length`.
- Phím tắt gửi bằng CDP `Input.dispatchKeyEvent` **không** qua `before-input-event`; phím thật thì có.
- Menu cửa sổ Electron trên Windows: nút File / Edit / View / Help không có Invoke pattern, AutomationId tự sinh (`view_1`...) ⇒ tìm theo Name, click chuột.
- WinCore click bằng **chuột thật** vào giữa phần tử và gửi phím vào cửa sổ đang focus ⇒ phần tử ngoài vùng nhìn thấy phải `windows: scrollIntoView` trước, phím tắt phải `windows: setFocus` cửa sổ app trước. Lần đầu chạy thiếu hai bước này, click/phím rơi sang app khác trên máy user (app Maono bật lên).
- Java (JDK 17) trên máy này: `Unable to establish loopback connection` khi TEMP không tạo được socket AF_UNIX ⇒ `JAVA_TOOL_OPTIONS=-Djdk.net.unixdomain.tmpdir=C:\gtmp` (hoặc thư mục ngắn khác).
- Từ 2026-12-12 máy cài **Appium 4.1.0 toàn cục** (đã gỡ Appium 2.15, xoá `~/.appium` cũ), driver `wincore@6.2.0` + `uiautomator2@10.8.2`. Cài npm toàn cục phải chạy trong terminal của user (run_in_terminal): `%APPDATA%\npm` bị app Claude ảo hoá.
