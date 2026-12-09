# AGENTS.md

Frontend React, TypeScript và Vite cho hệ thống tư vấn sức khỏe. Dùng Node 20 theo `.nvmrc` và npm. Chạy các lệnh từ thư mục repo này.

## Điểm vào và quy ước

- Đặt page, API, Redux slice/saga và types theo feature trong `src/features/`. Route và guards nằm ở `src/app/`. Khi thêm route hoặc state, rà `src/constants/routePaths.ts`, `src/state/rootReducer.ts` và `src/state/rootSaga.ts` tùy thay đổi.
- Dùng client trong `src/apis/core/` để giữ luồng gắn token, refresh và xử lý lỗi nhất quán. Với chat realtime, dùng phần chia sẻ trong `src/features/consultation/realtime/`. Các route guard hỗ trợ điều hướng. Backend chịu trách nhiệm kiểm tra quyền truy cập dữ liệu.
- Tái sử dụng component trong `src/components/` và các pattern PrimeReact, Tailwind, Formik/Yup có sẵn. Với UI mới, thêm bản dịch `vi` và `en` trong `src/i18n/` và xử lý các trạng thái tải, rỗng và lỗi phù hợp với luồng.

## Chạy và kiểm tra

- Cài bằng `npm ci`. Tạo `.env` từ `.env.example` nếu chưa có. Đặt `VITE_API_BASE_URL=http://localhost:4000` cho backend local và chạy `npm run dev`. Vite mặc định ở cổng `5173`.
- Chạy `npm run type-check` và `npm run lint` cho thay đổi TypeScript. Dùng `npm run build` khi sửa cấu hình build hoặc cần xác minh bản production.
- Playwright specs nằm trong `e2e/specs/`. Khi cần, cài trình duyệt bằng `npm run test:e2e:install`. Chạy test mục tiêu bằng `npm run test:e2e -- e2e/specs/<tên-file>.spec.ts`. Với luồng cần dữ liệu seed, chạy `npm run e2e:prepare` trong repo backend trên DB test có thể xóa, chạy backend rồi dùng `npm run test:e2e:seeded` tại đây.
