---
noteId: "9ad628c0eda111f1834c6f14073a2eba"
tags: []

---

# K5 Track 1 – Lab ngày 17 | Nhóm BanBiu

**Case:** Case 6 – Meeting notes: Biên bản và chia việc tự động  
**Repository:** [K5-Track1-Day17-BanBiu](https://github.com/vuongquangthang/K5-Track1-Day17-BanBiu)  
**Thành viên:** xem [TEAM.md](TEAM.md)

> **Tình trạng dữ liệu:** Có hai bộ interview record/transcript do nhóm cung cấp; lượt phỏng vấn của Vương Quang Thắng có trùng lặp bất thường với Mock Interview do AI tạo, nên chưa được coi là evidence độc lập đã xác minh. Lượt của Nguyễn Xuân Hùng hiện là bản draft từ transcript tự động, còn thiếu xác nhận recording và nhiều chi tiết tuyển người; chỉ được ghi nhận là dữ liệu cần xác minh. Không khai báo ba nguồn là độc lập nếu chưa có bằng chứng.

## 1. Case đã chọn

### Case 6 – Meeting notes: Biên bản và chia việc tự động

Khi nhóm họp online, AI tham gia cuộc họp để ghi âm và chép lời. Sau cuộc họp, AI sử dụng bản chép lời để:

1. Viết biên bản tóm tắt ý chính và quyết định.
2. Nhận diện nhiệm vụ, người phụ trách và deadline.
3. Gửi biên bản và danh sách công việc vào nhóm chat.
4. Nhắc từng người trước hạn.

Thành viên có thể sửa biên bản và danh sách việc trong nhóm chat.

### Danh sách thành viên

| Thành viên | Mã học viên |
|---|---|
| Vương Quang Thắng | 2A202603855 |
| Nguyễn Mạnh Quý | 2A202603518 |
| Nguyễn Xuân Hùng | 2A202603599 |

## 2. Problem Hypothesis Brief

Tài liệu chi tiết: [problem-hypothesis-brief.md](problem-hypothesis-brief.md)

### Capability trung tính

Tạo ra một bản ghi thống nhất gồm quyết định, nhiệm vụ, người phụ trách và thời hạn; giúp các thành viên xem, xác nhận, cập nhật và theo dõi công việc sau cuộc họp. Capability không mặc định phải dùng AI.

### Change

Biên bản và danh sách công việc được hệ thống hóa → thành viên nắm nhiệm vụ, trách nhiệm và deadline → thành viên thực hiện và cập nhật → nhóm phối hợp và hoàn thành kế hoạch tốt hơn. Đây là chuỗi kỳ vọng, chưa phải kết quả đã được xác nhận.

### Actor

Người điều phối/người theo dõi công việc là actor ưu tiên điều tra ban đầu. Thành viên nhận nhiệm vụ cũng cần được phỏng vấn để đối chiếu góc nhìn.

### Situation & Job

Sau cuộc họp có công việc cần tiếp tục, người điều phối và thành viên cố gắng giữ cho thông tin nhiệm vụ, người phụ trách và thời hạn nhất quán để tiếp tục thực hiện.

### JTBD Hypothesis

Khi cuộc họp kết thúc và có nhiều công việc cần tiếp tục thực hiện, tôi muốn xác định rõ việc cần làm, người chịu trách nhiệm và thời hạn để triển khai công việc chung mà không phải liên tục hỏi lại hoặc tự tổng hợp thông tin.

### Pain Hypothesis A

Người điều phối có thể gặp khó khăn duy trì thông tin rõ ràng và thống nhất về nhiệm vụ, người phụ trách và deadline sau cuộc họp.

### Pain Hypothesis B

Các thành viên có thể đã hiểu nhiệm vụ và deadline nhưng vẫn gặp khó khăn thực hiện, theo dõi tiến độ hoặc hoàn thành công việc.

### Evidence Map

Evidence khả dụng hiện tại tập trung vào việc ghi công việc vào Google Docs/Sheet/Jira, hỏi lại phạm vi hoặc yêu cầu qua chat/điện thoại, nhắc tiến độ thủ công, trễ deadline do thiếu thời gian và chia lại công việc.

- **Hỗ trợ hoặc gợi ý:** hai interview record mô tả trường hợp cần xác nhận yêu cầu sau họp và trường hợp công việc trễ dù đã rõ người/deadline.
- **Chưa đủ:** chưa có ba nguồn độc lập được xác minh; hai nguồn còn lại có vấn đề về tính độc lập hoặc dữ liệu.
- **Có thể làm giả thuyết sai:** quy trình hiện tại đã rõ và ít tốn công; chậm chủ yếu do thời gian, năng lực, nguồn lực hoặc mức ưu tiên.

### Problem Hypothesis ban đầu

Nhóm mang sang Lab ngày 17 giả định cả A và B đều đáng kiểm tra, nhưng ưu tiên điều tra ban đầu là A. Sau phỏng vấn, vẫn giữ cả hai giả thuyết cạnh tranh; chưa kết luận A hay B được validated.

## 3. Conversation Guide

Conversation Guide chính thức: [conversation-guide.md](conversation-guide.md).

Nhóm đã sử dụng recruitment check trong 7 ngày gần đây, lời mở đầu, story opener theo lần họp gần nhất, ba câu hỏi lớn và probe về hành động, thời lượng, hậu quả, lặp lại. Các câu hỏi cụ thể cho lượt phỏng vấn có thể đối chiếu trực tiếp trong [mẫu transcript của Vương Quang Thắng](interview/2A202603855-transcript.md) và [transcript của Nguyễn Mạnh Quyền](interview/2A202603518-transcript.md).

## 4. Insight Summary

Chi tiết: [insight-summary-template.md](insight-summary-template.md).

### Insight 1 – Sau họp vẫn có tình huống cần làm rõ chi tiết công việc

- **Evidence/quote:** “Có một số nhiệm vụ chưa rõ yêu cầu nên các thành viên phải nhắn tin hỏi lại nhóm trưởng để xác nhận.” ([Nguyễn Mạnh Quyền, 2A202603518](interview/2A202603518-notes.md))
- **Evidence bổ sung:** một interviewee trong lượt của Vương Quang Thắng kể rằng phạm vi giao diện chưa rõ và phải nhắn xác nhận; việc mất khoảng 5 phút; tuy nhiên transcript này trùng nội dung với Mock Interview AI.
- **Diễn giải:** công cụ ghi Sheet/Docs có thể lưu người và deadline, nhưng chưa chắc làm rõ được phạm vi yêu cầu ở mọi đầu việc.
- **Ảnh hưởng:** **Hypothesis A được ủng hộ sơ bộ** theo một ghi nhận nhất quán trong record có transcript thực; không đủ kết luận do chưa được kiểm tra trên ba người độc lập.

### Insight 2 – Việc đã rõ người và deadline vẫn có thể chậm do thực thi

- **Evidence/quote:** “Có một thành viên từng hoàn thành công việc muộn do là chưa sắp xếp được thời gian và có việc cá nhân đột xuất.” ([Nguyễn Mạnh Quyền, 2A202603518](interview/2A202603518-notes.md))
- **Evidence bổ sung:** lượt của Vương Quang Thắng kể một thành viên trễ phần cơ sở dữ liệu dù deadline rõ vì bận ôn thi; cần xác minh nguồn gốc do trùng Mock Interview.
- **Diễn giải:** thời gian cá nhân, mức ưu tiên và nguồn lực có thể là nguyên nhân chậm tiến độ ngoài vấn đề ghi nhận.
- **Ảnh hưởng:** **Hypothesis B được ủng hộ sơ bộ**; tuy vậy đây mới là evidence từ các câu chuyện, chưa đủ để đánh giá mức độ lặp lại.

### Insight 3 – Theo dõi tiến độ bằng thủ công tạo chi phí lặp lại

- **Evidence/quote:** “Điều khiến tôi mất công nhất là phải liên tục nhắn tin hỏi tiến độ, nhắc nhở thành viên và tổng hợp xem những công việc nào đã hoàn thành và công việc nào vẫn còn đang tồn đọng để tiếp tục xử lý.” ([Nguyễn Mạnh Quyền, 2A202603518](interview/2A202603518-notes.md))
- **Diễn giải:** công cụ hiện tại ghi và chia sẻ được công việc, nhưng tiến độ, nhắc nhở và tổng hợp trạng thái vẫn cần thao tác thủ công.
- **Ảnh hưởng:** tạo thêm nền cho cả A và B: thiếu nhất quán thông tin có thể làm tăng trao đổi (A); trạng thái chưa được tổng hợp có thể làm việc theo dõi khó hơn dù đã phân công (B). Đánh giá tổng thể của A và B hiện là **chưa đủ bằng chứng** để kết luận validated.

### Bảng tổng hợp ba lượt

| Thành viên | Evidence/Quote | Nhận định | Ủng hộ A | Ủng hộ B |
|---|---|---|---|---|
| Vương Quang Thắng – 2A202603855 | Google Docs/Messenger; hỏi lại phạm vi giao diện mất 5 phút; công việc trễ dù rõ việc/deadline do thiếu thời gian; [chờ xác minh recording] | Có dấu hiệu A yếu và B mạnh hơn, nhưng không dùng làm evidence độc lập cho tới khi xác minh | Chưa đủ | Sơ bộ |
| Nguyễn Mạnh Quyền – 2A202603518 | Interviewee 2A202603419 mô tả hỏi lại yêu cầu 15–20 phút, gọi điện, nhắc tiến độ và trễ deadline do sắp xếp thời gian | Hỗ trợ cả hai giả thuyết, nhưng evidence chỉ là một participant; pattern chưa được xác nhận | Sơ bộ | Sơ bộ |
| Nguyễn Xuân Hùng – 2A202603599 | Jira/Gate note; hỏi PO khi thiếu thông tin; một buổi làm việc bị trễ hiển thị do lỗi tích hợp; bản draft chưa xác nhận | Có thể liên quan A/B, nhưng dữ liệu chưa đủ chi tiết, thời gian và quote nguyên văn cần xác minh | Chưa đủ | Chưa đủ |

## 5. Reflection

Mỗi thành viên cần hoàn thành bằng trải nghiệm cá nhân thực tế; AI không thay thế phần này.

### Vương Quang Thắng – 2A202603855

1. Qua cuộc phỏng vấn, mình nhìn ra điều gì mới? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**
2. Câu hỏi nào giúp người dùng kể tình huống cụ thể? Mình đã dẫn dắt hoặc bỏ lỡ tín hiệu nào? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**
3. Nếu phỏng vấn lại, mình sẽ thay đổi điều gì? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**

### Nguyễn Mạnh Quý – 2A202603518

1. Qua cuộc phỏng vấn, mình nhìn ra điều gì mới? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**
2. Câu hỏi nào giúp người dùng kể tình huống cụ thể? Mình đã dẫn dắt hoặc bỏ lỡ tín hiệu nào? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**
3. Nếu phỏng vấn lại, mình sẽ thay đổi điều gì? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**

### Nguyễn Xuân Hùng – 2A202603599

1. Qua cuộc phỏng vấn, mình nhìn ra điều gì mới? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**
2. Câu hỏi nào giúp người dùng kể tình huống cụ thể? Mình đã dẫn dắt hoặc bỏ lỡ tín hiệu nào? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**
3. Nếu phỏng vấn lại, mình sẽ thay đổi điều gì? **[CHƯA CÓ DỮ LIỆU – CẦN BỔ SUNG]**

## 6. AI Support Log

- ChatGPT đã hỗ trợ đề xuất capability trung tính, chuỗi Change, Actor, Situation & Job, JTBD và hai Pain Hypothesis cạnh tranh.
- ChatGPT đã hỗ trợ xây dựng và rà soát Conversation Guide, nhưng nội dung câu hỏi thực tế được giữ theo transcript/notes và không ghi là đã hỏi nếu dữ liệu không cho thấy.
- AI đã hỗ trợ mô phỏng cuộc phỏng vấn để luyện tập; bản Mock Interview không được dùng làm evidence của người dùng thật.
- AI đã hỗ trợ bóc transcript cho lượt 2A202603518 và hỗ trợ tổng hợp/định dạng tài liệu; việc ghi source, consent và evidence do nhóm kiểm tra.
- AI hiện hỗ trợ tổng hợp hồ sơ Lab dựa trên tài liệu đầu vào; nhóm phải tự đối chiếu recording, xác nhận quote và hoàn thành Reflection cá nhân.

Nội dung AI đề xuất đã được nhóm hoặc tài liệu repo kiểm tra khi có evidence. Các nhận định và quote chưa được xác minh không được tuyên bố là fact. Recording của 2A202603855 chưa được cung cấp để xác minh trùng lặp với Mock Interview; lượt 2A202603599 là bản draft cần nghe lại.
