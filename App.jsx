import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, ChevronRight, Trophy, AlertCircle, BookOpen } from 'lucide-react';

// --- DỮ LIỆU CÂU HỎI (Trích xuất từ file đính kèm) ---
// Do phần 1 trong file không ghi rõ đáp án, các đáp án dưới đây được thiết lập dựa trên kiến thức chuẩn của môn GDCD 12.
const PART_1_QUESTIONS = [
  { id: 1, text: "Câu 1: Theo quy định của pháp luật, việc hai vợ, chồng cùng bàn bạc, quyết định lựa chọn và sử dụng biện pháp kế hoạch hóa gia đình phù hợp là thể hiện nội dung quyền bình đẳng trong quan hệ", options: ["A. định đoạt.", "B. ủy thác.", "C. nhân thân.", "D. đơn phương."], correctIndex: 2 },
  { id: 2, text: "Câu 2: Anh H tự quyết định việc lựa chọn nơi cư trú mà không bàn bạc với vợ, anh H đã vi phạm quyền bình đẳng giữa vợ và chồng trong quan hệ", options: ["A. tài sản chung.", "B. tài sản và sở hữu.", "C. nhân thân.", "D. sở hữu."], correctIndex: 2 },
  { id: 3, text: "Câu 3: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng bình đẳng với nhau trong việc", options: ["A. Công khai danh tính người tố cáo.", "B. đề xuất mức lương khởi điểm.", "C. chăm lo giáo dục con phát triển.", "D. làm trái thỏa ước lao động tập thể."], correctIndex: 2 },
  { id: 4, text: "Câu 4: Tự do trong hôn nhân thể hiện qua việc cá nhân được tự do thực hiện quyền", options: ["A. Lấy bất cứ ai mà mình thích.", "B. Kết hôn theo luật định.", "C. Kết hôn ở độ tuổi mình thích.", "D. Lấy vợ, chồng theo ý muốn gia đình."], correctIndex: 1 },
  { id: 5, text: "Câu 5: Một trong những nội dung về mối quan hệ giữa các thành viên trong gia đình là cha mẹ có quyền và nghĩa vụ ngang nhau trong việc cùng", options: ["A. áp đặt quan điểm cá nhân.", "B. bác bỏ hôn nhân tiến bộ.", "C. chăm sóc, giáo dục con.", "D. che dấu hành vi bạo lực."], correctIndex: 2 },
  { id: 6, text: "Câu 6: Một trong những nội dung của quyền bình đẳng trong hôn nhân và gia đình là vợ, chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. tổ chức đối thoại truyền thống.", "B. kế hoạch điều tra nhân lực.", "C. kế hoạch hóa gia đình.", "D. quản lý bằng hệ thống phần mềm."], correctIndex: 2 },
  { id: 7, text: "Câu 7: Khoản 4 Điều 70 Luật Hôn nhân và gia đình năm 2014 quy định “Con đã thành niên có quyền tự do lựa chọn nghề nghiệp, nơi cư trú, học tập,.... theo nguyện vọng và khả năng của mình”. Quy định này nói về bình đẳng trong quan hệ nào dưới đây?", options: ["A. Giữa các thế hệ.", "B. Giữa các thành viên.", "C. Giữa người lớn và trẻ em.", "D. Giữa cha mẹ và con."], correctIndex: 3 },
  { id: 8, text: "Câu 8: Một trong những nội dung của quyền bình đẳng trong hôn nhân và gia đình được thể hiện ở việc đối với các cháu, ông, bà cần", options: ["A. bác bỏ quyền tự do tôn giáo.", "B. áp đặt quan điểm cá nhân", "C. sống mẫu mực và nêu gương.", "D. che dấu hành vi bạo lực."], correctIndex: 2 },
  { id: 9, text: "Câu 9: Để có tiền đi học nâng cao trình độ, chị V đã bán số vàng bố mẹ cho trước khi kết hôn. Mẹ chồng chị V là bà K, biết chuyện đã rất tức giận nên yêu cầu chị V không được đi học. Chồng chị V mặc dù không phản đối chị đi học, nhưng không đồng ý với việc vợ bán vàng mà không hỏi ý kiến của mình. Chị V buồn phiền và kể lại chuyện này với mẹ đẻ là bà P. Vì thương con gái, bà P lập tức gọi điện và có những lời lẽ xúc phạm bà K. Những ai sau đây vi phạm quyền và nghĩa vụ của công dân trong hôn nhân và gia đình?", options: ["A. Bà K và chồng chị V.", "B. Bà K, chồng chị V và bà P.", "C. Bà K và bà P.", "D. Vợ chồng chị V, bà K và bà P."], correctIndex: 0 },
  { id: 10, text: "Câu 10: Khi mục đích của hôn nhân không đạt được, chủ thể nào dưới đây không có thẩm quyền đề nghị cơ quan có thẩm quyền giải quyết việc ly hôn?", options: ["A. Người chồng.", "B. Người vợ.", "C. Cả hai vợ chồng.", "D. Người bảo lãnh."], correctIndex: 3 },
  { id: 11, text: "Câu 11: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng có trách nhiệm", options: ["A. sản xuất trái phép chất ma túy", "B. che giấu người nhập cảnh trái phép.", "C. làm giả nhãn hiệu hàng hóa.", "D. tôn trọng nhân phẩm của nhau."], correctIndex: 3 },
  { id: 12, text: "Câu 12: Theo quy định của pháp luật, việc hai vợ, chồng cùng chiếm hữu, sử dụng, định đoạt tài sản chung là thể hiện quyền bình đẳng giữa vợ chồng trong", options: ["A. tìm kiếm việc làm.", "B. quan hệ nhân thân.", "C. quan hệ về tài sản.", "D. việc nuôi dạy con cái."], correctIndex: 2 },
  { id: 13, text: "Câu 13: Do bất đồng quan điểm sống, anh T đã nhiều lần đánh vợ mình là chị X nên chị đã viết đơn li hôn gửi Tòa án nhân dân. Chị gái của chị X là chị M vì thương em nên đã bôi nhọ danh dự anh T trên mạng xã hội khiến uy tín của anh ở cơ quan bị ảnh hưởng. Bà Q là mẹ ruột của anh T biết chuyện liền đuổi chị X ra khỏi nhà mình. Bà Q còn gọi điện cho bố mẹ chị X để lăng mạ, xúc phạm gia đình thông gia. Những ai sau đây vi phạm quyền và nghĩa vụ của công dân trong hôn nhân và gia đình?", options: ["A. Anh T và bà Q.", "B. Anh T, bà Q và chị M.", "C. Chị X, anh T và chị M.", "D. Anh T và chị M."], correctIndex: 1 },
  { id: 14, text: "Câu 14: Quyền kết hôn của công dân được pháp luật ghi nhận và", options: ["A. bảo lãnh.", "B. nghiêm cấm.", "C. tài trợ.", "D. bảo vệ."], correctIndex: 3 },
  { id: 15, text: "Câu 15: Trong thời gian chờ quyết định li hôn của Tòa án, chị A nhận được tin đồn anh B chồng chị đang tổ chức tiệc cưới với chị H tại nhà hàng X. Vốn đã nghi ngờ từ trước, chị A cùng con rể đến nhà hàng, bắt gặp anh B đang liên hoan vui vẻ với các đồng nghiệp, hai mẹ con lao vào sỉ nhục anh thậm tệ. Những ai dưới đây vi phạm quyền và nghĩa vụ của công dân trong gia đình?", options: ["A. Chị A, anh B, con rể và chị H.", "B. Chị A, anh B và con rể.", "C. Chị A, anh B và chị H.", "D. Chị A và con rể."], correctIndex: 3 },
  { id: 16, text: "Câu 16: Một trong những nội dung của quyền bình đẳng trong hôn nhân và gia đình là vợ, chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. định đoạt tài sản công cộng", "B. lựa chọn việc làm phù hợp.", "C. mở rộng quy mô sản xuất.", "D. đề xuất mức lương khởi điểm."], correctIndex: 1 },
  { id: 17, text: "Câu 17: Theo quy của pháp luật, vợ chồng phải có trách nhiệm tôn trọng giữ gìn, danh dự, nhân phẩm, uy tín của nhau là thể hiện quyền bình đẳng giữa vợ và chồng trong quan hệ", options: ["A. nhân thân.", "B. việc làm.", "C. tài sản.", "D. chỗ ở."], correctIndex: 0 },
  { id: 18, text: "Câu 18: Theo quy định của pháp luật, quyền và nghĩa vụ của công dân trong hôn nhân gia đình thể hiện mọi công dân phải tuân thủ nguyên tắc", options: ["A. một vợ một chồng.", "B. nhiều vợ, nhiều chồng.", "C. một vợ nhiều chồng.", "D. một chồng nhiều vợ."], correctIndex: 0 },
  { id: 19, text: "Câu 19: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. áp đặt quan điểm cá nhân.", "B. chiếm hữu tài sản công cộng.", "C. tôn trọng danh dự của nhau.", "D. che giấu hành vi bạo lực."], correctIndex: 2 },
  { id: 20, text: "Câu 20: Theo quy định của pháp luật, nội dung nào dưới đây thể hiện quyền bình đẳng giữa vợ và chồng về quyền và nghĩa vụ?", options: ["A. Bảo vệ quyền lợi lao động", "B. Áp đặt mọi quan điểm riêng", "C. Định đoạt khối tài sản chung.", "D. Sử dụng nguyên liệu hữu cơ."], correctIndex: 2 },
  { id: 21, text: "Câu 21: Quan hệ hôn nhân giữa vợ và chồng chỉ được pháp luật bảo vệ sau khi hai người đã", options: ["A. có con chung.", "B. tự nguyện đến với nhau.", "C. đăng ký kết hôn.", "D. tổ chức đám cưới."], correctIndex: 2 },
  { id: 22, text: "Câu 22: Chị H tự ý bán ngôi nhà mà hai vợ chồng tích góp được khi chồng đi công tác xa, vậy chị H đã vi phạm quyền bình đẳng giữa vợ và chồng trong quan hệ", options: ["A. nhân thân.", "B. tài sản riêng.", "C. tình cảm.", "D. tài sản chung."], correctIndex: 3 },
  { id: 23, text: "Câu 23: Trong thời kì hôn nhân, ông A và bà B có mua một căn nhà. Khi li hôn, ông A tự ý bán căn nhà đó mà không hỏi ý kiến vợ. Việc làm đó của ông B đã vi phạm quan hệ", options: ["A. hôn nhân.", "B. sở hữu.", "C. tài sản.", "D. nhân thân."], correctIndex: 2 },
  { id: 24, text: "Câu 24: Trong trường hợp một bên vợ, chồng do bị bệnh tâm thần hoặc mắc bệnh khác mà không thể nhận thức làm chủ hành vi của mình thì cha mẹ hoặc người thân thích có quyền yêu cầu Tòa án giải quyết", options: ["A. ly hôn.", "B. ly thân.", "C. chia tài sản", "D. việc làm."], correctIndex: 0 },
  { id: 25, text: "Câu 25: Hôn nhân tự nguyện và tiến bộ còn thể hiện ở quyền tự do nào dưới đây?", options: ["A. Chia tài sản", "B. Tái hôn.", "C. Chia con cái.", "D. Li hôn."], correctIndex: 3 },
  { id: 26, text: "Câu 26: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. bài trừ tự do tín ngưỡng", "B. lựa chọn nơi cư trú.", "C. cùng nhau sử dụng bạo lực.", "D. định đoạt tài sản công cộng."], correctIndex: 1 },
  { id: 27, text: "Câu 27: Một trong những nội dung của quyền bình đẳng trong hôn nhân và gia đình là vợ, chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. làm trái thỏa ước lao động tập thể.", "B. tự do liên doanh, liên kết.", "C. thực hiện quan hệ giao tiếp.", "D. phụng dưỡng cha mẹ."], correctIndex: 3 },
  { id: 28, text: "Câu 28: Cô giáo H đã cho Hội khuyến học phường X mượn ngôi nhà cô được thừa kế riêng làm địa điểm mở lớp học tình thương mặc dù chồng cô muốn dành ngôi nhà đó để gia đình nghỉ ngơi vào cuối tuần. Cô giáo H không vi phạm quyền và nghĩa vụ giữa vợ và chồng trong hôn nhân và gia đình ở nội dung nào dưới đây?", options: ["A. Quan hệ đối lập.", "B. Quan hệ nhân thân.", "C. Quan hệ thừa kế.", "D. Quan hệ tài sản."], correctIndex: 3 },
  { id: 29, text: "Câu 29: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. bài trừ quyền tự do tín ngưỡng.", "B. áp đặt mọi quan điểm riêng.", "C. lựa chọn hành vi bạo lực.", "D. sở hữu tài sản chung."], correctIndex: 3 },
  { id: 30, text: "Câu 30: Hôn nhân là quan hệ giữa vợ và chồng sau khi", options: ["A. đám cưới.", "B. kết hôn.", "C. đính hôn.", "D. chung sống."], correctIndex: 1 },
  { id: 31, text: "Câu 31: Theo quy định của pháp luật, những tài sản của vợ hoặc chồng được thừa kế riêng, được tặng riêng trong thời kì hôn nhân thì vợ hoặc chồng có quyền sở", options: ["A. chung.", "B. riêng.", "C. tập thể.", "D. gia đình."], correctIndex: 1 },
  { id: 32, text: "Câu 32: Một trong những nội dung của quyền bình đẳng trong hôn nhân và gia đình là vợ, chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. việc chia đều của cải xã hội.", "B. thống nhất địa điểm cư trú.", "C. thay đổi loại hình doanh nghiệp", "D. việc san bằng thu nhập cá nhân."], correctIndex: 1 },
  { id: 33, text: "Câu 33: Theo quy định của pháp luật, nội dung nào dưới đây không thể hiện quyền bình đẳng giữa vợ và chồng về quyền và nghĩa vụ?", options: ["A. sở hữu tài sản chung.", "B. Tôn trọng và giữ gìn uy tín của nhau", "C. Công khai danh tính người mắc bệnh.", "D. Quyết định biện pháp kế hoạch hóa gia đình."], correctIndex: 2 },
  { id: 34, text: "Câu 34: Một trong những nội dung về mối quan hệ giữa các thành viên trong gia đình là đối với các con, cha mẹ không được", options: ["A. tư vấn hướng nghiệp.", "B. chăm sóc, đỡ đầu.", "C. ngược đãi, xúc phạm.", "D. giám hộ, bảo lãnh."], correctIndex: 2 },
  { id: 35, text: "Câu 35: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng có trách nhiệm", options: ["A. Tạo điều kiện cho nhau cùng phát triển", "B. tổ chức bán xăng giả.", "C. tạo lập bằng chứng ngoại phạm.", "D. thay đổi hiện trường gây án."], correctIndex: 0 },
  { id: 36, text: "Câu 36: Theo quy định của pháp luật, việc dùng tài sản chung để đầu tư kinh doanh khi có sự bàn bạc, thỏa thuận giữa vợ và chồng thể hiện nội dung quyền bình đẳng giữa vợ và chồng trong quan hệ", options: ["A. tài sản.", "B. giám hộ.", "C. nhân thân.", "D. giao dịch."], correctIndex: 0 },
  { id: 37, text: "Câu 37: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng bình đẳng với nhau trong việc", options: ["A. chế tạo trái phép vũ khí quân dụng.", "B. làm giả hồ sơ bảo hiểm.", "C. thống nhất địa điểm cư trú.", "D. tài trợ hoạt động khủng bố."], correctIndex: 2 },
  { id: 38, text: "Câu 38: Một trong những nội dung cơ bản của chế độ hôn nhân hiện nay ở nước ta là hôn nhân", options: ["A. Một vợ, một chồng và bình đẳng.", "B. Ép buộc và dựa trên lợi ích kinh tế.", "C. Có sự trục lợi về kinh tế.", "D. Tự do và dựa vào nền tảng gia đình."], correctIndex: 0 },
  { id: 39, text: "Câu 39: Người chồng không có quyền yêu cầu ly hôn trong trường hợp nào dưới đây?", options: ["A. Người vợ mắc bệnh tâm thần.", "B. Người vợ bỏ nhà đi biệt tích.", "C. Là nạn nhân của bạo lực gia đình.", "D. Người vợ mang thai con gái."], correctIndex: 3 },
  { id: 40, text: "Câu 40: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. áp đặt quan điểm cá nhân.", "B. áp đặt mọi quan điểm riêng.", "C. phê duyệt ngân sách quốc gia.", "D. lựa chọn việc làm phù hợp."], correctIndex: 3 },
  { id: 41, text: "Câu 41: Theo quy định của pháp luật, quyền và nghĩa vụ của công dân trong hôn nhân gia đình thể hiện ở việc trước khi tiến hành quan hệ hôn nhân gia đình, công dân phải", options: ["A. có nghề nghiệp và thu nhập ổn định.", "B. tiến hành đăng ký kết hôn theo quy định.", "C. có tiềm lực tài chính vững mạnh.", "D. từ bỏ quan hệ nhân thân trong gia đình."], correctIndex: 1 },
  { id: 42, text: "Câu 42: Anh A là giám đốc một công ty tư nhân, do nghĩ xe ô tô là do mình mua nên tự mình có quyền bán xe. Trong trường hợp này anh A đã vi phạm nội dung nào về quan hệ tài sản giữa vợ và chồng?", options: ["A. Sở hữu tài sản chung.", "B. Chiếm hữu tài sản.", "C. Khai tác tài sản.", "D. Mua bán tài sản."], correctIndex: 0 },
  { id: 43, text: "Câu 43: Một trong những nội dung về mối quan hệ giữa các thành viên trong gia đình là đối với cha mẹ, con cái không được", options: ["A. kính trọng.", "B. nuôi dưỡng.", "C. xúc phạm.", "D. phụng dưỡng."], correctIndex: 2 },
  { id: 44, text: "Câu 44: Một trong những nội dung của bình đẳng trong hôn nhân và gia đình là đối với ông bà, các cháu không được", options: ["A. kính trọng.", "B. nuôi dưỡng.", "C. chăm sóc.", "D. hành hạ."], correctIndex: 3 },
  { id: 45, text: "Câu 45: Ông Q có người con trai vừa tốt nghiệp đại học và xin được việc làm tốt, ông đã dùng tiền của gia đình mua xe ô tô cho con trai nhưng không trao đổi với vợ. Trường hợp này, việc làm của ông Q đã không tôn trọng quyền bình đẳng giữa vợ và chồng về", options: ["A. nghĩa vụ với con.", "B. quan hệ tình cảm.", "C. quan hệ tài sản.", "D. quan hệ nhân thân."], correctIndex: 2 },
  { id: 46, text: "Câu 46: Khoảng thời gian tồn tại quan hệ vợ chồng, tính từ ngày đăng kí kết hôn đến ngày chấm dứt hôn nhân là thời kì gì?", options: ["A. Li hôn", "B. Hoà giải", "C. Li thân", "D. Hôn nhân"], correctIndex: 3 },
  { id: 47, text: "Câu 47: Một trong những nội dung về mối quan hệ giữa các thành viên trong gia đình là đối với cha mẹ, con cái không được", options: ["A. yêu quý.", "B. chăm sóc.", "C. ngược đãi.", "D. kính trọng."], correctIndex: 2 },
  { id: 48, text: "Câu 48: Theo quy của pháp luật, tài sản chung của vợ, chồng là những tài sản mà hai vợ chồng có được", options: ["A. trước khi kết hôn.", "B. do thừa kế riêng.", "C. sau khi kết hôn.", "D. trong gia đình."], correctIndex: 2 },
  { id: 49, text: "Câu 49: Theo quy định của pháp luật, trong hôn nhân và gia đình, vợ và chồng có quyền và nghĩa vụ ngang nhau trong việc", options: ["A. che dấu hành vi bạo lực.", "B. bài trừ quyền tự do tín ngưỡng.", "C. kế hoạch hóa gia đình.", "D. ngăn cản mọi nghi lễ tôn giáo."], correctIndex: 2 },
  { id: 50, text: "Câu 50: Do phải chuyển công tác nên anh H đã bắt vợ mình phải chuyển gia đình đến ở gần nơi công tác mới của mình. Anh H đã vi phạm quyền bình đẳng giữa vợ và chồng về", options: ["A. sở hữu tài sản riêng.", "B. lựa chọn nơi cư trú.", "C. danh dự của nhau.", "D. sở hữu tài sản chung."], correctIndex: 1 },
  // Câu 60 -> 70 Học tập
  { id: 60, text: "Câu 60: Nội dung nào dưới đây không thể hiện quyền và nghĩa vụ học tập của công dân?", options: ["A. Công dân được cung cấp đầy đủ các thông tin trong quá trình học tập.", "B. Công dân tố cáo các hành vi vi phạm quyền học tập của công dân.", "C. Công dân được tôn trọng về nhân phẩm, danh dự trong học tập.", "D. Công dân được hưởng đời sống vật chất và tinh thần đầy đủ."], correctIndex: 3 },
  { id: 61, text: "Câu 61: Theo quy định của pháp luật, một trong những nội dung của quyền học tập là mọi công dân đều được", options: ["A. miễn, giảm học phí.", "B. học bằng nhiều hình thức.", "C. cộng điểm ưu tiên.", "D. đặc cách xét tốt nghiệp."], correctIndex: 1 },
  { id: 62, text: "Câu 62: Nhận thấy em N có năng lực trong tính toán, cô giáo đã tạo điều kiện cho N tham gia đội tuyển học sinh giỏi Toán cấp trưởng. Việc làm này của cô giáo đã góp phần thực hiện quyền nào của công dân?", options: ["A. Quyền tự do.", "B. Quyền học tập.", "C. Quyền sáng tạo.", "D. Quyền bình đẳng."], correctIndex: 1 },
  { id: 63, text: "Câu 63: Một trong những nội dung của quyền học tập là mọi công đân đều được", options: ["A. chuyển nhượng bản quyền tác giả.", "B. học thường xuyên, học suốt đời.", "C. chuyển nhượng bản quyền sáng chế.", "D. học vượt cấp, vượt lớp."], correctIndex: 1 },
  { id: 64, text: "Câu 64: Công dân có thể đăng ký học từ xa, học hệ vừa học vừa làm là", options: ["A. hưởng mọi chính sách ưu đãi.", "B. tự điều chỉnh kết quả tuyển sinh.", "C. học thường xuyên, học suốt đời.", "D. từ bỏ phương pháp học truyền thống."], correctIndex: 2 },
  { id: 65, text: "Câu 65: Một trong những nội dung cơ bản của quyền học tập là mọi công dân đều được", options: ["A. hưởng tất cả chế độ ưu đãi.", "B. lựa chọn loại hình trường lớp.", "C. thay đổi đồng bộ chương trình giáo dục.", "D. điều chỉnh phương thức đào tạo."], correctIndex: 1 },
  { id: 66, text: "Câu 66: Công dân có thể học bằng nhiều hình thức khác nhau và học ở các loại hình trường, lớp khác nhau là biểu hiện của quyền học tập ở nội dung", options: ["A. học bất cứ nơi nào.", "B. bình đẳng về cơ hội học tập.", "C. học thường xuyên, học suốt đời.", "D. học không hạn chế."], correctIndex: 2 },
  { id: 67, text: "Câu 67: Do không đủ điều kiện để theo học đại học sau khi tốt nghiệp THPT, nên H đã lựa chọn hệ vừa học vừa làm. Trong trường hợp này, H đã thực hiện quyền học tập ở nội dung nào dưới đây?", options: ["A. Học không hạn chế.", "B. Học bất cứ ngành nghề nào.", "C. Học thường xuyên, học suốt đời.", "D. Học từ thấp đến cao."], correctIndex: 2 },
  { id: 68, text: "Câu 68: Phát biểu nào dưới đây sai về quyền học tập của công dân?", options: ["A. Công dân có quyền học thường xuyên, học suốt đời.", "B. Công dân có quyền học tập theo yêu cầu của gia đình.", "C. Công dân có thể học bất cứ ngành, nghề nào.", "D. Mọi công dân đều có quyền học tập không hạn chế."], correctIndex: 1 },
  { id: 69, text: "Câu 69: Công dân hoàn thành tốt các chương trình giáo dục theo quy định là thực hiện nội dung nào dưới đây về quyền và nghĩa vụ của công dân trong học tập?", options: ["A. Nghĩa vụ.", "B. Hậu quả pháp lý.", "C. Quyền.", "D. Trách nhiệm pháp lý."], correctIndex: 0 },
  { id: 70, text: "Câu 70: Một trong những nội dung của quyền học tập là bất kì công dân nào cũng được", options: ["A. hoàn trả kinh phí đào tạo.", "B. hưởng các loại phụ cấp.", "C. tự quyết định học bổng.", "D. học bằng nhiều hình thức."], correctIndex: 3 },
  // Bài 12
  { id: 71, text: "BÀI 12 - Câu 1: Theo quy định của pháp luật, trong việc bảo đảm an sinh xã hội, mọi công dân đều được tạo điều kiện để", options: ["A. miễn phí dịch vụ.", "B. hưởng mọi phụ cấp.", "C. trợ cấp ưu đãi.", "D. tiếp cận các dịch vụ xã hội."], correctIndex: 3 },
  { id: 72, text: "BÀI 12 - Câu 2: Trong công tác bảo vệ và chăm sóc sức khỏe, công dân có quyền được", options: ["A. xúc phạm cán bộ y tế.", "B. miễn phí mọi dịch vụ.", "C. làm những gì mình thích.", "D. đối xử bình đẳng."], correctIndex: 3 },
  { id: 73, text: "BÀI 12 - Câu 4: Nội dung nào dưới đây không thể hiện quyền được bảo đảm an sinh xã hội của công dân?", options: ["A. Bảo đảm nhu cầu sinh hoạt.", "B. Tiếp cận các thông tin y tế.", "C. Hỗ trợ việc làm, thu nhập.", "D. Hưởng các trợ cấp xã hội."], correctIndex: 1 }
];

const PART_2_QUESTIONS = [
  {
    id: 1,
    context: "Câu 1: Vợ chồng anh B, chị A cùng 2 con gái chung sống với mẹ đẻ của anh B là bà C làm giám đốc một công ty tư nhân. Do không ép được chị A sinh thêm con thứ 3 với hi vọng có được cháu trai, bà C đã bịa đặt chị A ngoại tình rồi gửi đơn ra tòa án đề nghị xem xét cho anh B li hôn vợ. Bức xúc với mẹ chồng, chị A đã bí mật rút tiền tiết kiệm của 2 vợ chồng rồi bỏ việc công ty của bà C về kinh doanh cùng mẹ đẻ của chị là bà H. Trong thời gian chị A đi vắng, được bà C hứa sẽ hỗ trợ một khoản tiền lớn, chị M nhân viên của bà C cũng vừa ly hôn, đồng ý mang thai hộ cho anh B. Sau khi biết chị chị M và anh rể có con chung, anh Q là em trai chị A đã dùng hung khí uy hiếp và đánh anh B bị thương. Khi phát hiện mình đã có thai với anh B, chị M đã thông tin tới chị A và yêu cầu chị ly hôn để anh B kết hôn với chị và được chị A đồng ý.",
    statements: [
      { id: 'a', text: "a) Bà C có quyền đề nghị tòa án xem xét ly hôn cho anh B và chị A vì chị A đã vi phạm nghiêm trọng đời sống hôn nhân.", isTrue: false },
      { id: 'b', text: "b) Chị M mang thai hộ cho anh B nên không vi phạm quyền và nghĩa vụ của công dân trong hôn nhân và gia đình.", isTrue: false },
      { id: 'c', text: "c) Anh Q uy hiếp và đánh anh B bị thương là vi phạm quyền và nghĩa vụ giữa các thành viên trong gia đình.", isTrue: true },
      { id: 'd', text: "d) Chị A rút tiền tiết kiệm của hai vợ chồng để kinh doanh là phù hợp.", isTrue: false }
    ]
  },
  {
    id: 2,
    context: "Câu 2: Vợ chồng anh K và chị P cùng con nhỏ một năm tuổi sống chung với mẹ chồng là bà Y đồng thời là giám đốc một doanh nghiệp tư nhân. Trong thời gian ở nhà một mình, chị P bị đối tượng trốn lệnh truy nã tên M uy hiếp buộc chị phải cho hắn ẩn nấp trong nhà chị. Do ghen tuông, lại bị bà Y xúi giục, anh K ép chị P phải kí vào đơn ly hôn nhưng bị chị từ chối, bức xúc, anh K nhờ bạn thân là anh X ghép ảnh phản cảm nhằm hạ uy tín của vợ trên mạng xã hội. Vốn có ý coi thường anh K và bà Y, sau khi có được những bằng chứng về việc bà Y ngoài việc sử dụng công nhân không thông qua ký kết hợp đồng lao động và thường xuyên cung cấp các thực phẩm không rõ nguồn gốc bán cho khách hàng, anh H em trai chị P đã làm đơn tố cáo tới cơ quan chức năng, khiến bà Y bị thiệt hại nặng. Khi anh K gặp anh H yêu cầu rút đơn, do thiếu kiềm chế nên anh K và anh H đã lớn tiếng xúc phạm nhau, bức xúc, anh K đã đánh anh H bị thương nhẹ.",
    statements: [
      { id: 'a', text: "a) Bà Y và anh K vi phạm quyền và nghĩa vụ của công dân trong hôn nhân và gia đình.", isTrue: true },
      { id: 'b', text: "b) Bà Y đồng thời vi phạm quyền và nghĩa vụ của công dân trong kinh doanh và trong hôn nhân và gia đình.", isTrue: true },
      { id: 'c', text: "c) Anh H vi phạm quyền bình đẳng trong hôn nhân.", isTrue: false },
      { id: 'd', text: "d) Anh K và anh H vi phạm quyền bình đẳng trong gia đình.", isTrue: true }
    ]
  },
  {
    id: 3,
    context: "Câu 1 (Học tập): Gần đây, Trường Đại học C tổ chức kì thi kết thúc học phần nhưng do không nắm vững kiến thức các môn học nên M (sinh viên Trường Đại học C) quyết định tìm người thi hộ. Thông qua mạng xã hội, M thuê B (sinh viên một trường đại học khác trên địa bàn) thi hộ hai môn chuyên ngành với giá 600.000 đồng/môn. Tuy nhiên, khi B đang sử dụng giấy tờ giả để tham dự kì thi hộ M thì đã bị giám thị phát hiện. Sau đó các cơ quan chức năng đã tiến hành xử lý hành vi vi phạm của cả M và B bằng hình thức đuổi học.",
    statements: [
      { id: 'a', text: "a) Sinh viên M đã vi phạm quyền học tập của sinh viên B.", isTrue: false },
      { id: 'b', text: "b) Bạn M và B đều được học tập tại các trường đại học là thực hiện quyền học tập của công dân.", isTrue: true },
      { id: 'c', text: "c) Việc cơ quan chức năng tiến hành đuổi học bạn M và bạn B là vi phạm quyền học tập của công dân.", isTrue: false },
      { id: 'd', text: "d) Việc bạn M và bạn B khiếu nại quyết định kỷ luật đối với mình là không phù hợp vì hành vi của 2 người là cụ thể.", isTrue: false }
    ]
  },
  {
    id: 4,
    context: "Câu 2 (Học tập): Trước đây, điều kiện gia đình khó khăn nên ông Đ phải nghỉ học giữa chừng để kiếm tiền phụ giúp bố mẹ. Mỗi khi nhìn bạn bè theo đuổi con đường học tập, ông luôn cảm thấy tiếc nuối. Khi lập gia đình và có con, ông Đ đặt hết mọi kì vọng của bản thân lên các con của mình. Vì vậy, ông luôn cố gắng tạo điều kiện về kinh tế để các con yên tâm học tập nhưng lại luôn so sánh, tạo sức ép, bắt các con phải tập trung học tập, ngăn cấm các con tham gia những hoạt động văn hoá, văn nghệ, thể dục thể thao và những hoạt động xã hội khác. Gần đây, khi nhận tin con trai cả không thi đỗ vào trường chuyên của tỉnh, ông Đ vô cùng tức giận. Ông dùng nhiều lời lẽ tiêu cực để so sánh con với các bạn học khác và tuyên bố không cho con đi học.",
    statements: [
      { id: 'a', text: "a) Ông Đ bị xâm phạm đến quyền học tập của công dân.", isTrue: false },
      { id: 'b', text: "b) Các con của ông Đ đã được thực hiện tốt quyền học tập của mình.", isTrue: true },
      { id: 'c', text: "c) Việc cấm các con không được tham gia các hoạt động văn hóa, văn nghệ để học tập là phù hợp với quyền và nghĩa vụ giữa cha mẹ và con.", isTrue: false },
      { id: 'd', text: "d) Việc dùng lời lẽ tiêu cực và so sánh kết quả học tập của con mình với các bạn khác của ông Đ là hành vi xâm phạm đến quyền của công dân trong gia đình và trong học tập.", isTrue: true }
    ]
  }
];

export default function App() {
  const [currentPart, setCurrentPart] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  // Trạng thái cho Phần 1
  const [errorShake, setErrorShake] = useState(false);
  
  // Trạng thái cho Phần 2
  const [part2Answers, setPart2Answers] = useState([null, null, null, null]);
  const [part2Feedback, setPart2Feedback] = useState(null);

  const [isFinished, setIsFinished] = useState(false);

  // Xử lý Phần 1: Nhiều lựa chọn
  const handlePart1Select = (index) => {
    const question = PART_1_QUESTIONS[currentQuestionIndex];
    if (index === question.correctIndex) {
      // Đúng -> Chuyển câu
      if (currentQuestionIndex < PART_1_QUESTIONS.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        // Hết phần 1, chuyển phần 2
        setCurrentPart(2);
        setCurrentQuestionIndex(0);
      }
    } else {
      // Sai -> Rung màn hình, không hiện đáp án
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
    }
  };

  // Xử lý Phần 2: Đúng/Sai
  const handlePart2Toggle = (index, value) => {
    const newAnswers = [...part2Answers];
    newAnswers[index] = value;
    setPart2Answers(newAnswers);
    setPart2Feedback(null); // Tắt thông báo lỗi khi người dùng thay đổi lựa chọn
  };

  const handlePart2Submit = () => {
    // Kiểm tra xem đã chọn đủ 4 ý chưa
    if (part2Answers.includes(null)) {
      setPart2Feedback("Vui lòng chọn Đúng hoặc Sai cho tất cả 4 nhận định!");
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
      return;
    }

    const question = PART_2_QUESTIONS[currentQuestionIndex];
    let isAllCorrect = true;

    for (let i = 0; i < 4; i++) {
      if (part2Answers[i] !== question.statements[i].isTrue) {
        isAllCorrect = false;
        break;
      }
    }

    if (isAllCorrect) {
      if (currentQuestionIndex < PART_2_QUESTIONS.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setPart2Answers([null, null, null, null]);
        setPart2Feedback(null);
      } else {
        setIsFinished(true);
      }
    } else {
      setPart2Feedback("Có câu trả lời chưa chính xác. Hãy đọc kỹ lại và tự sửa nhé!");
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
      // Đặt lại mảng để người dùng phải chọn lại
      setPart2Answers([null, null, null, null]); 
    }
  };

  // Giao diện khi hoàn thành
  if (isFinished) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans text-slate-800">
        <div className="bg-white p-10 rounded-2xl shadow-xl max-w-lg w-full text-center">
          <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Chúc mừng!</h1>
          <p className="text-lg text-slate-600 mb-8">Bạn đã xuất sắc hoàn thành toàn bộ bài ôn tập. Sự kiên trì tự tìm ra đáp án đúng sẽ giúp bạn nhớ bài rất lâu!</p>
          <button 
            onClick={() => {
              setCurrentPart(1);
              setCurrentQuestionIndex(0);
              setIsFinished(false);
              setPart2Answers([null, null, null, null]);
            }}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-colors"
          >
            Ôn tập lại từ đầu
          </button>
        </div>
      </div>
    );
  }

  // --- RENDERS ---
  const renderPart1 = () => {
    const q = PART_1_QUESTIONS[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / PART_1_QUESTIONS.length) * 100;

    return (
      <div className={`w-full max-w-3xl mx-auto transition-transform ${errorShake ? 'animate-shake' : ''}`}>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-blue-800">Phần I: Trắc nghiệm 4 lựa chọn</h2>
            <span className="text-sm font-medium text-slate-500">Câu {currentQuestionIndex + 1} / {PART_1_QUESTIONS.length}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-100">
          <p className="text-lg md:text-xl font-medium text-slate-800 mb-8 leading-relaxed">
            {q.text}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handlePart1Select(idx)}
                className="text-left p-4 rounded-xl border-2 border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group flex items-start"
              >
                <div className="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-blue-500 mr-3 flex-shrink-0 flex items-center justify-center mt-0.5">
                </div>
                <span className="text-slate-700 group-hover:text-blue-900 font-medium">{opt}</span>
              </button>
            ))}
          </div>
          
          {errorShake && (
             <p className="text-red-500 font-medium mt-6 text-center animate-pulse flex items-center justify-center">
               <XCircle className="w-5 h-5 mr-2" /> Sai rồi, hãy đọc kỹ và chọn lại nhé!
             </p>
          )}
        </div>
      </div>
    );
  };

  const renderPart2 = () => {
    const q = PART_2_QUESTIONS[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / PART_2_QUESTIONS.length) * 100;

    return (
      <div className={`w-full max-w-4xl mx-auto transition-transform ${errorShake ? 'animate-shake' : ''}`}>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-purple-800">Phần II: Trắc nghiệm Đúng/Sai</h2>
            <span className="text-sm font-medium text-slate-500">Đoạn thông tin {currentQuestionIndex + 1} / {PART_2_QUESTIONS.length}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-purple-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-100 flex flex-col md:flex-row gap-8">
          
          <div className="md:w-1/2 bg-slate-50 p-5 rounded-xl border border-slate-200">
            <div className="flex items-center mb-3 text-slate-700">
              <BookOpen className="w-5 h-5 mr-2 text-purple-600" />
              <h3 className="font-bold">Đọc đoạn thông tin sau:</h3>
            </div>
            <p className="text-slate-700 text-justify leading-relaxed whitespace-pre-line">
              {q.context}
            </p>
          </div>

          <div className="md:w-1/2 flex flex-col justify-center">
            <h3 className="font-bold text-slate-800 mb-4 text-center md:text-left">Đánh giá các nhận định:</h3>
            <div className="space-y-4">
              {q.statements.map((statement, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-purple-300 transition-colors">
                  <span className="text-sm text-slate-700 mb-3 sm:mb-0 sm:pr-4 flex-1">{statement.text}</span>
                  <div className="flex space-x-2 flex-shrink-0">
                    <button
                      onClick={() => handlePart2Toggle(idx, true)}
                      className={`px-4 py-1.5 rounded-md font-medium transition-colors border ${part2Answers[idx] === true ? 'bg-green-500 text-white border-green-500' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-green-50'}`}
                    >
                      Đúng
                    </button>
                    <button
                      onClick={() => handlePart2Toggle(idx, false)}
                      className={`px-4 py-1.5 rounded-md font-medium transition-colors border ${part2Answers[idx] === false ? 'bg-red-500 text-white border-red-500' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-red-50'}`}
                    >
                      Sai
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {part2Feedback && (
              <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg flex items-center border border-red-200">
                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                <span className="text-sm font-medium">{part2Feedback}</span>
              </div>
            )}

            <button
              onClick={handlePart2Submit}
              className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold shadow-md transition-all flex justify-center items-center group"
            >
              Kiểm tra & Đi tiếp
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 font-sans selection:bg-blue-200">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          50% { transform: translateX(8px); }
          75% { transform: translateX(-8px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}} />

      <header className="max-w-4xl mx-auto mb-10 text-center">
        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-3 tracking-tight">
          Hệ Thống Ôn Thi KTPL
        </h1>
        <p className="text-slate-500">Chế độ học tập chủ động: Chọn đúng để đi tiếp - Không hiển thị sẵn đáp án</p>
      </header>

      <main>
        {currentPart === 1 ? renderPart1() : renderPart2()}
      </main>
      
      <footer className="max-w-4xl mx-auto mt-12 text-center text-slate-400 text-sm">
        Trích xuất từ file: 2526-DC ON TAP GHKII-GDKTPL-12-GV.doc
      </footer>
    </div>
  );
}