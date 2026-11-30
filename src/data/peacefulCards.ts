export type CardCategory = 'blue' | 'green' | 'warm';
export type CardFilter = 'random' | CardCategory;

export interface PeacefulCard {
  id: number;
  category: CardCategory;
  categoryLabel: string;
  title: string;
  guidance: string;
  tip: string;
}

export const PEACEFUL_CARDS: PeacefulCard[] = [
  // Nhóm 1: Áp lực học tập & thi cử (5 lá)
  {
    id: 1,
    category: 'blue',
    categoryLabel: 'Áp lực học tập & thi cử',
    title: 'Điểm số không định nghĩa giá trị của cậu',
    guidance:
      'Một bài kiểm tra chưa tốt chỉ là một nốt trầm nhỏ, không xóa đi sự cố gắng của cậu thời gian qua.',
    tip: 'Gấp vở lại 5 phút, uống một ngụm nước ấm và tự nhủ "Mình đã cố gắng hết sức hôm nay rồi".',
  },
  {
    id: 2,
    category: 'blue',
    categoryLabel: 'Áp lực học tập & thi cử',
    title: 'Chia nhỏ ngọn núi bài tập',
    guidance:
      'Nhìn cả đống bài tập ai cũng thấy ngợp, nhưng cậu không cần làm xong tất cả cùng một lúc.',
    tip: 'Chọn đúng 1 bài dễ nhất để làm trong 15 phút đầu tiên, làm xong hãy tự thưởng cho mình 3 phút nghỉ.',
  },
  {
    id: 3,
    category: 'blue',
    categoryLabel: 'Áp lực học tập & thi cử',
    title: 'Cho phép mình được mệt',
    guidance:
      'Cậu là học sinh, không phải cỗ máy. Nghỉ ngơi không phải là lười biếng, mà là nạp pin để đi tiếp.',
    tip: 'Đặt bút xuống, nhắm mắt và hít thở sâu theo nhịp 4-7-8 đúng 3 lần.',
  },
  {
    id: 4,
    category: 'blue',
    categoryLabel: 'Áp lực học tập & thi cử',
    title: 'Đừng so sánh mình với người khác',
    guidance:
      'Mỗi bông hoa có một mùa nở riêng. Cậu chỉ cần tốt hơn chính mình của ngày hôm qua một chút là đủ.',
    tip: 'Viết ra 1 điều nhỏ xíu mà cậu làm tốt hơn tuần trước.',
  },
  {
    id: 5,
    category: 'blue',
    categoryLabel: 'Áp lực học tập & thi cử',
    title: 'Nỗi sợ trước giờ kiểm tra',
    guidance:
      'Lo lắng nghĩa là cậu thực sự quan tâm đến kết quả. Hãy biến sự lo lắng thành sự tập trung nhé.',
    tip: 'Thả lỏng hai vai, đặt tay lên ngực và nói thầm: "Bình tĩnh nào, mình làm được".',
  },

  // Nhóm 2: Mâu thuẫn bạn bè & gia đình (5 lá)
  {
    id: 6,
    category: 'warm',
    categoryLabel: 'Mâu thuẫn bạn bè & gia đình',
    title: 'Khi bị hiểu lầm',
    guidance:
      'Bị người khác hiểu sai thật sự rất ấm ức, nhưng phản ứng lúc đang nóng giận dễ làm mọi chuyện tệ hơn.',
    tip: 'Đợi qua cơn giận, viết nháp điều cậu muốn giải thích ra giấy trước khi nói chuyện trực tiếp.',
  },
  {
    id: 7,
    category: 'warm',
    categoryLabel: 'Mâu thuẫn bạn bè & gia đình',
    title: 'Cậu không hề cô đơn',
    guidance:
      'Có những ngày cảm giác như chẳng ai hiểu mình, nhưng luôn có những người sẵn sàng lắng nghe cậu mà không phán xét.',
    tip: 'Mở mục Trò chuyện với Trợ lý AI hoặc gửi một lời nhắn ẩn danh cho Phòng Tư vấn tâm lý.',
  },
  {
    id: 8,
    category: 'warm',
    categoryLabel: 'Mâu thuẫn bạn bè & gia đình',
    title: 'Học cách nói "Không" nhẹ nhàng',
    guidance:
      'Cậu không cần phải làm vừa lòng tất cả mọi người để được yêu quý. Cảm xúc của cậu cũng rất quan trọng.',
    tip: 'Tập từ chối lịch sự khi có điều gì khiến cậu thấy không thoải mái.',
  },
  {
    id: 9,
    category: 'warm',
    categoryLabel: 'Mâu thuẫn bạn bè & gia đình',
    title: 'Khoảng cách với bố mẹ',
    guidance:
      'Đôi khi bố mẹ nghiêm khắc vì lo lắng nhưng chưa biết cách nói dịu dàng. Cậu có quyền bày tỏ cảm xúc thật của mình.',
    tip: 'Chọn một lúc cả nhà đang vui vẻ để chia sẻ nhẹ nhàng 1 điều khiến cậu áp lực.',
  },
  {
    id: 10,
    category: 'warm',
    categoryLabel: 'Mâu thuẫn bạn bè & gia đình',
    title: 'Lọc bỏ lời nói tiêu cực',
    guidance:
      'Những lời trêu chọc hay bình luận ác ý trên mạng nói lên vấn đề của người nói, không phải lỗi của cậu.',
    tip: 'Tạm tắt điện thoại 30 phút, tránh xa nguồn gây tổn thương và làm điều cậu thích.',
  },

  // Nhóm 3: Tự chăm sóc & chữa lành bản thân (5 lá)
  {
    id: 11,
    category: 'green',
    categoryLabel: 'Tự chăm sóc & chữa lành bản thân',
    title: 'Gọi tên cảm xúc',
    guidance:
      'Buồn, tức giận hay thất vọng đều là cảm xúc bình thường của con người. Cậu không cần phải giấu đi hay thấy có lỗi vì nó.',
    tip: 'Mở Sổ nhật ký cảm xúc và viết ra 3 dòng về điều đang khiến cậu bận lòng.',
  },
  {
    id: 12,
    category: 'green',
    categoryLabel: 'Tự chăm sóc & chữa lành bản thân',
    title: 'Đổi góc nhìn trong 1 phút',
    guidance:
      'Chuyện hôm nay có vẻ rất lớn, nhưng 1 năm nữa nhìn lại, nó sẽ chỉ là một kỷ niệm nhỏ thôi.',
    tip: 'Đứng dậy nhìn ra cửa sổ hoặc bầu trời trong 1 phút để mắt và đầu óc được giãn ra.',
  },
  {
    id: 13,
    category: 'green',
    categoryLabel: 'Tự chăm sóc & chữa lành bản thân',
    title: 'Tự ôm lấy chính mình',
    guidance:
      'Cậu đã luôn tử tế với bạn bè, hôm nay hãy tử tế với chính bản thân mình một chút nhé.',
    tip: 'Vòng tay ôm nhẹ lấy vai mình 10 giây và tự khen mình 1 câu thật lòng.',
  },
  {
    id: 14,
    category: 'green',
    categoryLabel: 'Tự chăm sóc & chữa lành bản thân',
    title: 'Nạp lại năng lượng tích cực',
    guidance:
      'Niềm vui đôi khi đến từ những điều rất nhỏ bé xung quanh mà mình vô tình quên mất.',
    tip: 'Nghe 1 bài hát cậu thích nhất hoặc vận động nhẹ, vươn vai trong 3 phút.',
  },
  {
    id: 15,
    category: 'green',
    categoryLabel: 'Tự chăm sóc & chữa lành bản thân',
    title: 'Tìm người đồng hành tin cậy',
    guidance:
      'Chia sẻ khó khăn với người lớn đáng tin cậy không phải là yếu đuối, mà là một lựa chọn rất dũng cảm.',
    tip: 'Nếu nỗi buồn kéo dài nhiều ngày, hãy đến Phòng Tư vấn tâm lý của trường hoặc gọi Tổng đài 111 nhé.',
  },
];

export const QUICK_CHAT_PROMPTS: string[] = [
  'Mình áp lực thi vào 10 quá',
  'Mình vừa bị điểm kém và sợ bố mẹ buồn',
  'Mình cảm thấy mệt mỏi, mất tập trung',
];

export interface MoodOption {
  id: 'happy' | 'calm' | 'anxious' | 'tired' | 'sad';
  emoji: string;
  label: string;
  bgClass: string;
  activeClass: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: 'happy',
    emoji: '😊',
    label: 'Vui vẻ',
    bgClass: 'bg-[#FFF9E8] border-[#EFE2B8] text-[#5E4A16]',
    activeClass: 'bg-[#FCECB8] border-[#D8B44A] text-[#453409] ring-2 ring-[#E8CC75]/60',
  },
  {
    id: 'calm',
    emoji: '😌',
    label: 'Bình yên',
    bgClass: 'bg-[#EFF8F2] border-[#CBE5D3] text-[#26543A]',
    activeClass: 'bg-[#D6F0DF] border-[#4A9469] text-[#1A402B] ring-2 ring-[#7AC297]/50',
  },
  {
    id: 'anxious',
    emoji: '😟',
    label: 'Lo lắng',
    bgClass: 'bg-[#EDF6FC] border-[#C8E0F0] text-[#224F68]',
    activeClass: 'bg-[#D4EAF8] border-[#3F8AB0] text-[#173B50] ring-2 ring-[#6EB4D6]/50',
  },
  {
    id: 'tired',
    emoji: '😫',
    label: 'Mệt mỏi',
    bgClass: 'bg-[#F6F3FA] border-[#DDD5EC] text-[#473A63]',
    activeClass: 'bg-[#E8E0F5] border-[#7E6BA8] text-[#32264A] ring-2 ring-[#A998CF]/50',
  },
  {
    id: 'sad',
    emoji: '😢',
    label: 'Buồn bã',
    bgClass: 'bg-[#FDF2F3] border-[#F1D3D6] text-[#6B333A]',
    activeClass: 'bg-[#F9DDE0] border-[#C9737E] text-[#522127] ring-2 ring-[#E09BA4]/50',
  },
];
