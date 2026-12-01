# K5 Track 1 – Lab ngày 17 | Nhóm BanBiu

**Case:** Case 6 – Meeting notes: Biên bản và chia việc tự động  
**Repo:** https://github.com/vuongquangthang/K5-Track1-Day17-BanBiu  
**Thành viên:** xem [TEAM.md](TEAM.md)

> **Trạng thái hồ sơ:** Đã có notes cho lượt phỏng vấn của Vương Quang Thăng với Hoàng Xuân Thiên theo xác nhận của interviewer. Tuy nhiên, các câu trả lời được báo cáo là trùng nguyên văn với Mock Interview do ChatGPT tạo trước đó; cần đối chiếu recording/ghi chép gốc và khai báo rõ hiện tượng này trước khi xem là evidence độc lập. Recording, consent và transcript gốc vẫn chờ bổ sung/xác minh. Hai lượt phỏng vấn còn lại, Reflection và Insight Summary cuối cùng vẫn chờ dữ liệu thực tế.

## 1. Case đã chọn

### Case 6 – Meeting notes: Biên bản và chia việc tự động

Khi nhóm họp online, AI vào cuộc họp để ghi âm và chép lời. Khi cuộc họp kết thúc, AI dùng bản chép lời để:

1. Viết biên bản tóm tắt các ý chính và quyết định.
2. Nhận ra ai nhận việc gì, hạn khi nào.
3. Gửi biên bản và danh sách việc vào nhóm chat.
4. Nhắc từng người trước hạn.

Thành viên có thể sửa biên bản và danh sách việc ngay trong nhóm chat.

**Đối tượng tuyển phỏng vấn theo đề:** Người trong 7 ngày gần đây đã họp nhóm (học hoặc làm việc), rồi sau đó phải theo dõi ai làm việc gì.

## 2. Problem Hypothesis Brief

Tài liệu chi tiết: [problem-hypothesis-brief.md](problem-hypothesis-brief.md)

### Capability trung tính

Tạo ra một bản ghi thống nhất về nội dung đã thống nhất trong cuộc họp, gồm quyết định, nhiệm vụ, người phụ trách và thời hạn; giúp các thành viên cùng xem, cập nhật và theo dõi công việc sau cuộc họp. Capability này không mặc định phải dùng AI.

### Chuỗi thay đổi kỳ vọng

Solution → nội dung và quyết định được hệ thống hóa → thành viên nắm nhiệm vụ, người phụ trách và thời hạn → thành viên thực hiện/cập nhật công việc → nhóm phối hợp và hoàn thành kế hoạch tốt hơn.

Đây là chuỗi thay đổi được kỳ vọng, chưa phải kết quả đã quan sát.

### Actor ưu tiên điều tra

Người điều phối hoặc người đang theo dõi công việc sau cuộc họp. Đây là lựa chọn để điều tra trước, chưa khẳng định họ là người có pain lớn nhất. Nhóm cũng cần hỏi trải nghiệm của thành viên trực tiếp nhận nhiệm vụ.

### Situation & Job

Khi cuộc họp nhóm kết thúc và có các công việc cần tiếp tục thực hiện, người điều phối cố gắng đảm bảo mọi người hiểu rõ nhiệm vụ, trách nhiệm và thời hạn bằng cách tổng hợp, phân công và theo dõi thông tin qua các công cụ hiện có.

### JTBD Hypothesis

Khi cuộc họp nhóm kết thúc và có nhiều công việc cần tiếp tục thực hiện, tôi muốn xác định rõ những việc cần làm, ai chịu trách nhiệm và khi nào cần hoàn thành, để có thể phối hợp các thành viên và triển khai công việc chung đúng kế hoạch mà không phải liên tục hỏi lại hoặc tự tổng hợp thông tin.

### Pain Hypothesis A – Thiếu rõ ràng về nhiệm vụ và trách nhiệm

Khi cuộc họp kết thúc và có nhiều công việc cần thực hiện, người điều phối có thể gặp khó khăn trong việc duy trì thông tin rõ ràng, thống nhất về nhiệm vụ, người phụ trách và thời hạn vì thông tin được trao đổi bằng lời nói hoặc phân tán ở nhiều nguồn; điều này có thể khiến họ phải tổng hợp, hỏi lại hoặc nhắc nhở, làm tăng nguy cơ bỏ sót hay hiểu nhầm nhiệm vụ.

### Pain Hypothesis B – Khó theo dõi và thúc đẩy tiến độ

Khi nhiệm vụ đã được phân công, người điều phối vẫn có thể gặp khó khăn trong việc đảm bảo công việc được thực hiện đúng kế hoạch vì tiến độ phụ thuộc vào thời gian, mức độ ưu tiên, nguồn lực và sự phối hợp của từng thành viên; điều này có thể dẫn đến chậm tiến độ hoặc phải phân chia lại công việc.

**Hướng ưu tiên kiểm tra ban đầu:** A. **Hướng cạnh tranh cần kiểm tra:** B. Nhóm không mặc định A đúng; câu hỏi phỏng vấn cần có khả năng làm A yếu đi và cho thấy B hoặc một cách giải thích khác phù hợp hơn.

### Điều gì có thể làm giả thuyết yếu đi hoặc bị bác bỏ?

- Nhóm đã có quy trình rõ ràng, ổn định và ít tốn công để ghi nhận, phân công và chia sẻ nhiệm vụ.
- Thành viên hiểu rõ nhiệm vụ, người phụ trách và thời hạn mà không cần hỏi lại.
- Việc chậm tiến độ chủ yếu do thiếu thời gian, năng lực, nguồn lực hoặc mức độ ưu tiên, không phải thiếu thông tin sau họp.
- Vấn đề hiếm khi xảy ra, không gây hậu quả đáng kể hoặc không khiến người dùng phải tìm cách xử lý.

## 3. Conversation Guide

Tài liệu chi tiết: [conversation-guide.md](conversation-guide.md)

### Tiêu chí tuyển

Người đã tham gia một cuộc họp nhóm học tập hoặc làm việc trong **7 ngày gần đây**, và sau đó phải theo dõi ai làm việc gì.

### Recruitment check

“Trong 7 ngày gần đây, bạn có tham gia cuộc họp nhóm nào mà sau đó bạn phải theo dõi các thành viên thực hiện những công việc đã thống nhất không?”

Câu này chỉ dùng để tuyển đúng người, không tính là evidence chính.

### Lời mở đầu

“Chào bạn, nhóm mình đang tìm hiểu cách mọi người phối hợp và theo dõi công việc sau các cuộc họp. Mình muốn nghe về một trải nghiệm gần đây của bạn, không có câu trả lời đúng hay sai. Mình xin phép ghi chú; nếu bạn đồng ý, mình sẽ ghi âm để không bỏ sót nội dung. Bản ghi chỉ phục vụ việc xem lại và làm bài học, không chia sẻ công khai. Bạn có đồng ý cho mình ghi âm không?”

Chỉ bắt đầu ghi âm sau khi người tham gia đồng ý. Nếu họ không đồng ý, không ghi âm; hỏi giảng viên về phương án ghi chép thay thế nếu cần.

### Story opener

“Kể mình nghe về lần gần nhất nhóm bạn tổ chức một cuộc họp và sau đó có những công việc cần tiếp tục thực hiện nhé?”

### Big 3 Questions

1. **Quy trình thực tế:** “Sau khi cuộc họp đó kết thúc, mọi việc được tiếp nối như thế nào từ lúc các thành viên rời cuộc họp cho đến khi bắt đầu thực hiện những công việc đã thống nhất?”
2. **Pain và workaround:** “Trong quá trình đó, có việc nào cần được làm rõ hoặc xác nhận lại sau cuộc họp không? Bạn kể mình nghe một tình huống cụ thể nhé. Nếu mọi thứ đều rõ ràng ngay từ đầu thì điều gì giúp nhóm làm được như vậy?”
3. **Câu hỏi đáng sợ – kiểm tra B:** “Bạn có nhớ lần nào một công việc đã được thống nhất rõ người phụ trách và thời hạn, nhưng cuối cùng vẫn bị chậm hoặc không hoàn thành không? Chuyện gì đã xảy ra trong lần đó?”

Nếu người tham gia không nhớ tình huống như câu 3, hỏi: “Trong những lần nhóm hoàn thành công việc đúng kế hoạch, điều gì giúp mọi người thực hiện được như vậy?”

### Probe bank

- “Lúc đó chuyện gì xảy ra tiếp theo?”
- “Bạn đã làm gì?”
- “Vì sao bạn chọn cách đó?”
- “Phần nào khó nhất?”
- “Bạn đã thử cách nào khác chưa?”
- “Việc đó kéo theo hậu quả gì?”
- “Lần gần nhất trước đó là khi nào?”
- “Bạn đã mất bao nhiêu thời gian để xử lý việc đó?”
- “Cuối cùng mọi chuyện được giải quyết như thế nào?”

### Ba phản xạ khi data lệch

| Người tham gia đưa ra | Phản xạ | Cách quay lại evidence |
|---|---|---|
| Lời khen | Deflect | Cảm ơn ngắn rồi hỏi về lần gần nhất họ thực sự xử lý việc đó. |
| Câu chung chung/lời hứa tương lai | Anchor | “Lần gần nhất chuyện đó xảy ra là khi nào?” |
| Ý tưởng/feature request | Dig | “Điều đó giúp bạn làm được gì? Hiện tại bạn xử lý ra sao?” |

## 4. Insight Summary

**Trạng thái: Có một Interview Record do interviewer cung cấp; cần xác minh nguồn gốc bằng chứng.** Interviewer Vương Quang Thăng xác nhận Hoàng Xuân Thiên thực sự tự trả lời và các câu trả lời trùng nguyên văn với kịch bản Mock Interview do ChatGPT tạo trước đó. Đây là điểm trùng khớp bất thường cần minh bạch và đối chiếu với recording/ghi chép gốc. Chưa được coi là pattern hoặc bằng chứng độc lập đã xác minh khi chưa kiểm tra nguồn gốc.

### Bảng gom evidence

| Thành viên/interviewee | Người dùng đã nói hoặc làm gì? (theo transcript do interviewer cung cấp) | Nhóm hiểu điều đó nghĩa là gì? (diễn giải) | Với giả thuyết A/B: ủng hộ, bác bỏ hay chưa rõ? |
|---|---|---|---|
| Vương Quang Thăng – Hoàng Xuân Thiên (P01) | Kể rằng dùng Google Docs ghi nhiệm vụ/người phụ trách/deadline và Messenger để chia sẻ; có một lần phải nhắn xác nhận phạm vi giao diện, mất khoảng 5 phút; kể một dự án trước có thành viên trễ việc dù nhiệm vụ rõ vì bận ôn thi, nhóm phải chia lại việc. | Quy trình ghi nhận/chia sẻ có thể đã đáp ứng phần lớn nhu cầu; một mơ hồ nhỏ được xử lý nhanh. Trường hợp trễ việc gợi ý nguyên nhân thực thi/khả năng sắp xếp thời gian. | A: dấu hiệu yếu, chưa đủ kết luận. B: có một câu chuyện hỗ trợ. Cần xác minh do transcript trùng nguyên văn với Mock Interview AI. |
| Nguyễn Mạnh Quy – interviewee mã: chờ bổ sung | Chờ phỏng vấn | Chưa diễn giải | Chưa rõ |
| Nguyễn Xuân Hùng – interviewee mã: chờ bổ sung | Chờ phỏng vấn | Chưa diễn giải | Chưa rõ |

### Insight 1–3 (tạm thời, chỉ từ P01 và chờ xác minh)

- **Insight tạm 1:** P01 được ghi nhận là đang dùng Google Docs kết hợp Messenger để ghi nhận và chia sẻ nhiệm vụ. Evidence: “Mình là người điều phối nên có ghi chú trong Google Docs.” Cần đối chiếu recording vì câu trả lời trùng nguyên văn với Mock Interview AI.
- **Insight tạm 2:** Một nhiệm vụ chưa rõ phạm vi được xác nhận lại qua tin nhắn; người trả lời ước tính mất khoảng 5 phút. Evidence: “Chắc khoảng 5 phút thôi. Không quá lâu, vì bạn ấy cũng trả lời nhanh.” Chưa đủ để kết luận pain đáng kể.
- **Insight tạm 3:** Có một trường hợp công việc chậm dù nhiệm vụ/deadline đã rõ, do thành viên bận ôn thi và nhóm phải chia lại việc. Evidence: “...nếu người nhận việc không có thời gian làm thì vẫn bị chậm như thường.” Điều này gợi ý cần kiểm tra giả thuyết B.

### Đánh giá giả thuyết

**Chưa đủ bằng chứng.** Trong một câu chuyện được báo cáo, B có dấu hiệu được hỗ trợ hơn A; tuy nhiên, nội dung trùng nguyên văn với Mock Interview AI và chưa có recording được đối chiếu. Chưa có hai interviewee độc lập còn lại để tìm pattern. Không tuyên bố “validated”.

### Ẩn số cần kiểm tiếp

- Pain chính nằm ở ghi nhận/phân công thông tin hay nằm ở thực thi/theo dõi tiến độ?
- Mức độ thường xuyên và hậu quả thực tế của vấn đề là gì?
- Người điều phối và thành viên nhận nhiệm vụ có mô tả cùng một vấn đề hay không?
- Các workaround hiện tại giải quyết được đến đâu và còn tốn công sức gì?

## 5. Reflection

Mỗi thành viên tự hoàn thành sau lượt phỏng vấn do chính mình thực hiện. Không dùng câu trả lời giả định hoặc yêu cầu AI viết thay trải nghiệm cá nhân.

### Vương Quang Thắng – 2A202603855

1. Qua cuộc phỏng vấn, mình nhìn ra điều gì mới về người dùng hoặc về giả thuyết? **[Chờ tự viết sau phỏng vấn]**
2. Câu hỏi nào giúp người dùng kể tình huống cụ thể? Chỗ nào mình đã dẫn dắt hoặc bỏ lỡ tín hiệu? **[Chờ tự viết sau phỏng vấn]**
3. Nếu phỏng vấn lại, mình sẽ đổi gì: hỏi ai, hỏi gì? **[Chờ tự viết sau phỏng vấn]**

### Nguyễn Mạnh Quyền – 2A202603518

1. Qua cuộc phỏng vấn, mình nhìn ra điều gì mới về người dùng hoặc về giả thuyết?

Mình thấy khó khăn không nằm ở việc ghi nhận công việc, vì nhóm đã có Google Sheet và deadline thống nhất trong buổi họp. Vấn đề nằm ở khâu sau họp. Một số nhiệm vụ không rõ yêu cầu nên thành viên phải nhắn hỏi lại nhóm trưởng, mỗi lần mất khoảng 15–20 phút. Trao đổi qua tin nhắn đôi khi không rõ ràng, đến mức bạn ấy phải gọi điện để giải quyết nhanh hơn. Tình trạng này xảy ra vài lần, gần nhất là cuộc họp tuần trước, và làm tiến độ chậm "một chút". Ở phía nhóm trưởng, việc tốn công nhất là liên tục nhắn hỏi tiến độ, nhắc nhở và tổng hợp việc nào đã xong, việc nào còn tồn đọng. Mình cũng nhận ra nguyên nhân trễ việc ở đây là chưa sắp xếp được thời gian và việc cá nhân đột xuất, nên nếu chỉ làm công cụ nhắc việc thì có thể chưa giải quyết hết vấn đề.

2. Câu hỏi nào giúp người dùng kể tình huống cụ thể? Chỗ nào mình đã dẫn dắt hoặc bỏ lỡ tín hiệu?

- Những câu neo vào thời điểm cụ thể ("trong 7 ngày gần đây", "lần gần nhất") giúp bạn ấy kể được buổi họp thực tế, từ họp, chat nhóm, Google Sheet đến việc nhắn hỏi lại.
- Mình bỏ lỡ tín hiệu ở câu "khó nhất là trao đổi qua tin nhắn, đôi khi không rõ ràng". Mình chưa hỏi sâu là không rõ ở điểm nào, hiểu sai chuyện gì, và gọi điện xong thì đã giải quyết hết chưa.
- Con số 15–20 phút cũng chưa được đào sâu. Mình chưa hỏi bao lâu một lần, ảnh hưởng đến việc gì và so với bình thường thì thế nào.
- Bạn ấy nói về cả việc nhắn hỏi nhóm trưởng lẫn việc nhắc nhở thành viên, nhưng mình chưa làm rõ bạn ấy đang ở vai nào.
- Câu về thành viên hoàn thành muộn có vẻ là câu đóng (có/không), nên có thể mình đã dẫn dắt một chút.

3. Nếu phỏng vấn lại, mình sẽ đổi gì: hỏi ai, hỏi gì?

- Hỏi ai: mình sẽ phỏng vấn thêm một nhóm trưởng, người chịu chi phí lớn nhất khi nhắc việc và tổng hợp tiến độ. Mình cũng muốn nghe một thành viên hay trễ deadline để hiểu từ phía họ.
- Hỏi gì: mình sẽ chuyển sang câu mở như "Kể mình nghe lần gần nhất bạn phải nhắc ai đó, từ lúc nhận ra đến lúc xong". Mình cũng muốn hỏi vì sao Google Sheet và nhóm chat hiện tại chưa đủ, mỗi tuần mất bao nhiêu thời gian cho việc này, và họ đã thử cách nào khác chưa.

### Nguyễn Xuân Hùng – 2A202603599

1. Qua cuộc phỏng vấn, mình nhìn ra điều gì mới về người dùng hoặc về giả thuyết? **[Chờ tự viết sau phỏng vấn]**
2. Câu hỏi nào giúp người dùng kể tình huống cụ thể? Chỗ nào mình đã dẫn dắt hoặc bỏ lỡ tín hiệu? **[Chờ tự viết sau phỏng vấn]**
3. Nếu phỏng vấn lại, mình sẽ đổi gì: hỏi ai, hỏi gì? **[Chờ tự viết sau phỏng vấn]**

## 6. AI Support Log

### Công cụ và mục đích

- **Công cụ:** ChatGPT.
- **Các hạng mục được AI hỗ trợ:** phân tích solution directive Case 6; đề xuất cách diễn đạt capability trung tính; dựng bản nháp Change, Actor, Situation & Job, JTBD và hai Pain Hypothesis cạnh tranh; soạn/rà soát Conversation Guide & kịch bản lời thoại phỏng vấn; bóc transcript nguyên văn từ file ghi âm thật của `2A202603518` và điền bản nháp Interview Record; đề xuất cấu trúc Insight Summary, README và mẫu repo.
- **Người sử dụng:** Nguyễn Mạnh Quyền (2A202603518) sử dụng để soạn kịch bản lời thoại, bóc transcript và tổng hợp ghi chú từ bản ghi âm thật (cần bổ sung thêm tên các thành viên khác nếu có sử dụng).

### Giới hạn, điểm có thể sai/hời hợt và cách nhóm xử lý

- AI có thể mặc định người điều phối là actor có pain chính; nhóm cần kiểm tra thêm góc nhìn của thành viên nhận nhiệm vụ.
- AI có thể đề xuất các workaround hoặc hậu quả chưa xảy ra; chỉ ghi chúng là evidence nếu interviewee thực sự kể.
- AI đã tạo một kịch bản Mock Interview trước khi interviewer cung cấp transcript cuộc phỏng vấn với Hoàng Xuân Thiên. Interviewer sau đó xác nhận interviewee tự trả lời trùng nguyên văn với kịch bản. Vì sự trùng khớp này bất thường, nhóm phải công khai trong hồ sơ, đối chiếu recording/ghi chép gốc và kiểm tra xem interviewee có được tiếp xúc với kịch bản hay câu trả lời mẫu trước đó không. Chưa sử dụng nội dung này như evidence độc lập đã xác minh cho đến khi hoàn tất kiểm tra nguồn gốc.
- Nhóm phải tự đối chiếu transcript/recording thật, tách fact khỏi interpretation và cập nhật hoặc bác bỏ giả thuyết khi có evidence trái chiều.
- Reflection là trải nghiệm cá nhân của từng thành viên; không dùng AI viết thay.

**Khai báo bổ sung:** 15 phút suy luận độc lập đầu Chặng 1 là yêu cầu của bài Lab. Nhóm cần ghi đúng việc các thành viên đã thực hiện; không khai rằng đã suy luận độc lập nếu thực tế không làm như vậy.

## 7. Tổ chức file và trạng thái nộp

Hồ sơ phỏng vấn nằm trong [thư mục interview](interview/). Mỗi bộ hồ sơ gồm ghi chú, transcript và bản ghi hoặc đường dẫn bản ghi. Tên file bắt đầu bằng mã học viên.

**Trạng thái hiện tại:**

- [x] TEAM.md đã có danh sách thành viên.
- [x] Case 6 đã được chọn và mô tả.
- [x] Problem Hypothesis Brief có bản nháp.
- [x] Conversation Guide có bản nháp.
- [ ] Hoàn tất kiểm tra nguồn gốc và đối chiếu recording/ghi chép của lượt Vương Quang Thăng – Hoàng Xuân Thiên; xác nhận consent.
- [ ] Hai cuộc phỏng vấn còn lại của Nguyễn Mạnh Quy và Nguyễn Xuân Hùng hoàn thành.
- [ ] Có consent và recording/đường dẫn recording hợp lệ cho từng lượt có ghi âm.
- [ ] Có transcript trung thực của từng cuộc phỏng vấn, không chép lại Mock Interview.
- [ ] Insight Summary được cập nhật sau khi xem xét cả ba nguồn độc lập.
- [ ] Ba Reflection cá nhân được hoàn thành.
- [x] AI Support Log có bản khai báo ban đầu; cần nhóm xác nhận người sử dụng.

**Hạn nộp theo đề:** 23:59 ngày 01/12/2026. Mỗi thành viên dán link repo nhóm vào Lab Submission theo yêu cầu giảng viên.
