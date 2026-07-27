export default function JournalPage() {
  const posts = [
    ["01", "Journaling", "5 cách bắt đầu một trang nhật ký khi bạn chưa biết viết gì", "Không cần một câu chuyện lớn. Chỉ cần bắt đầu bằng điều nhỏ nhất bạn nhìn thấy hôm nay."],
    ["02", "Gift guide", "Một tấm thiệp viết tay vẫn luôn là món quà rất riêng", "Lời nhắn ngắn có thể trở thành phần được giữ lại lâu nhất của một món quà."],
    ["03", "Behind the scenes", "Từ một tờ giấy đến chiếc sổ nằm trên bàn bạn", "Câu chuyện về chất liệu, màu mực và những chi tiết được hoàn thiện bằng tay."],
  ];
  return (
    <main className="inner-page">
      <section className="page-intro"><p className="eyebrow">Bi Diary Journal</p><h1>Stories worth<br /><em>keeping</em></h1><p>Ý tưởng nhỏ để viết, tặng và sống chậm hơn mỗi ngày.</p></section>
      <section className="journal-list">{posts.map(([number, category, title, excerpt]) => <article key={number}><span>{number}</span><div><small>{category} · 6 phút đọc</small><h2>{title}</h2><p>{excerpt}</p></div><b>↗</b></article>)}</section>
    </main>
  );
}
