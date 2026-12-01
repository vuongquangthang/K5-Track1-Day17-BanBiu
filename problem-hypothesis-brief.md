---
noteId: "9afdfc10eda111f1834c6f14073a2eba"
tags: []

---

# Problem Hypothesis Brief – Case 6

**Nhóm:** BanBiu  
**Case:** Meeting notes – Biên bản và chia việc tự động  
**Trạng thái sau phỏng vấn:** Hai giả thuyết ban đầu vẫn được giữ; evidence hiện chưa đủ để kết luận chúng đã được chứng minh.

## 1. Solution

Khi nhóm họp online, AI ghi âm và chép lời. Sau cuộc họp, AI có thể tóm tắt quyết định và trích xuất nhiệm vụ, người phụ trách, deadline rồi chia sẻ trong nhóm chat để thành viên xem và xác nhận. Đây là solution directive ban đầu, không phải problem đã được chứng minh.

## 2. Change

- Output có thể có: biên bản, danh sách nhiệm vụ, người phụ trách, deadline và thông báo.
- Outcome kỳ vọng: thành viên hiểu việc cần làm, giảm kiểm tra lại, giảm công tổng hợp và nhắc tiến độ.
- Giả định cần tiếp tục kiểm tra: người dùng tin tưởng thông tin, có quyền chỉnh sửa và thực hiện cập nhật sau cuộc họp.

## 3. Actor

| Actor | Công việc | Evidence hoặc giả định |
|---|---|---|
| Người điều phối/người theo dõi | Ghi biên bản, phân công, hỏi lại, nhắc tiến độ, tổng hợp trạng thái | Evidence từ hai record: có người ghi Google Docs/Sheet/Jira; có hành vi nhắc và tổng hợp thủ công. |
| Thành viên nhận nhiệm vụ | Hiểu, thực hiện, báo tiến độ và hỏi rõ khi thiếu thông tin | Evidence: thành viên trong lượt 2A202603518 chủ động hỏi lại và gọi điện; còn thiếu nhiều góc nhìn độc lập. |
| Cả nhóm | Chia sẻ quyết định, cập nhật trạng thái, hỗ trợ nhau hoàn thành | Evidence sơ bộ từ Jira, Google Docs/Sheet/chat; chưa xác nhận pattern chung. |

## 4. Situation & Job

Sau cuộc họp nhóm, thành viên cần tiếp tục thực hiện công việc đã thảo luận. Situation được ghi nhận gồm hai toolchain: Google Docs/Messenger và Google Sheet/group chat; lượt draft 599 cũng nêu Jira/Gate note.

**Job:** giữ thông tin nhiệm vụ, người phụ trách và thời hạn đủ rõ để phối hợp và hoàn thành công việc.

## 5. JTBD Hypothesis

Khi cuộc họp kết thúc và có nhiều công việc cần thực hiện, tôi muốn xác định rõ việc cần làm, người chịu trách nhiệm và thời hạn để triển khai công việc chung mà không phải liên tục hỏi lại hoặc tự tổng hợp thông tin.

## 6. Pain Hypothesis A

**Giả thuyết ban đầu:** người điều phối gặp khó khăn duy trì thông tin rõ ràng và thống nhất về nhiệm vụ, người phụ trách và deadline sau cuộc họp.

**Nhận định sau phỏng vấn:** Lượt 2A202603518 mô tả yêu cầu không rõ, mất 15–20 phút để hỏi và đôi khi phải gọi điện. Lượt 2A202603855 mô tả cần làm rõ phạm vi giao diện mất khoảng 5 phút, nhưng transcript trùng Mock Interview và chưa được xác minh. Lượt 599 mô tả Jira thiếu thông tin nhưng là bản draft chưa xác nhận.

**Trạng thái hiện tại:** Được ủng hộ sơ bộ ở một participant, chưa đủ bằng chứng; không kết luận validated.

## 7. Pain Hypothesis B

**Giả thuyết ban đầu:** thành viên đã hiểu nhiệm vụ và deadline nhưng vẫn gặp khó khăn thực hiện, theo dõi tiến độ hoặc hoàn thành công việc.

**Nhận định sau phỏng vấn:** một participant mô tả thành viên trễ việc dù đã rõ người và deadline do chưa sắp xếp thời gian hoặc việc cá nhân đột xuất. Lượt 2A202603855 cũng kể trường hợp tương tự do bận ôn thi, cùng với chi phí nhắc nhở và chia lại công việc. Đây là evidence cho nguyên nhân thực thi, nhưng hai ghi nhận không được coi là ba nguồn độc lập.

**Trạng thái hiện tại:** Được ủng hộ sơ bộ, chưa đủ để kết luận chung.

## 8. Evidence Map

| Nhận diện evidence | Evidence thực tế | Kết luận có thể rút ra |
|---|---|---|
| Nhiệm vụ phải làm rõ | Nhắn hỏi lại nhóm trưởng 15–20 phút; gọi điện để giải quyết; phạm vi giao diện chưa rõ | Hỗ trợ A sơ bộ |
| Deadline đã rõ nhưng công việc trễ | Thành viên trễ do thiếu thời gian hoặc việc cá nhân; nhóm chia lại công việc | Hỗ trợ B sơ bộ |
| Theo dõi thủ công | Liên tục nhắn hỏi, nhắc nhở và tổng hợp trạng thái trong Google Sheet/chat | Thể hiện chi phí phối hợp, hỗ trợ cả A và B |
| Quy trình có tool | Google Docs/Sheet/Messenger, Jira/Gate note | Không loại trừ A/B; chưa biết tool nào giải quyết được pain |
| Trùng lặp dữ liệu | Transcript 2A202603855 trùng nguyên văn với Mock Interview AI | Không dùng làm evidence độc lập cho tới khi xác minh recording |

## 9. Problem Hypothesis mang sang ngày 19

Hypothesis cần tiếp tục kiểm tra:

1. Sau cuộc họp, người dùng có thể mất công xác nhận lại phạm vi, người phụ trách hoặc deadline do thông tin ghi nhận chưa đủ rõ.
2. Dù thông tin đã rõ, người dùng vẫn có thể gặp khó khăn theo dõi thực thi vì thời gian, nguồn lực, ưu tiên hoặc thay đổi công việc.
3. Chi phí lớn có thể nằm ở việc theo dõi/nhắc nhở/tổng hợp trạng thái thủ công, không chỉ ở bản ghi cuộc họp.

Problem Hypothesis vẫn ở trạng thái chưa rõ; tiếp tục kiểm tra bằng prototype và event/behavior cụ thể thay vì đánh giá AI theo ý kiến chung.

## 10. Những điều có thể làm sửa hoặc bác bỏ giả thuyết

- Tài liệu/Sheet/Jira đã chứa đủ phạm vi, người phụ trách và deadline; việc hỏi lại hiếm và không gây delay.
- Tiến độ trễ chủ yếu do năng lực hoặc nguồn lực, không do trạng thái công việc phân tán.
- Hệ thống nhắc/thống nhất được người dùng chủ động cập nhật và ít tốn công.
- Recording hoặc transcript chứng minh ba câu chuyện trùng nhau, có sẵn câu trả lời mẫu, hoặc không phải trải nghiệm riêng biệt.
- Evidence chỉ từ interviewee, không thể hiện pain của người điều phối hoặc ngược lại.

## 11. Solution Parking Lot

| Hướng giải quyết | Hướng AI/Không AI |
|---|---|
| Tóm tắt cuộc họp và trích xuất quyết định | AI |
| Trích xuất/đề xuất người phụ trách và deadline | AI |
| Yêu cầu thành viên xác nhận phạm vi trước khi đóng đầu việc | AI hoặc quy trình |
| Google Sheet/Jira chung để cập nhật trạng thái | Không AI |
| Mẫu biên bản chuẩn: quyết định – việc – người – hạn | Không AI |
| 5 phút đọc lại và xác nhận đầu việc cuối họp | Không AI |
| Nhắc deadline cá nhân và tổng hợp tiến độ | Có thể dùng AI hoặc quy tắc |
