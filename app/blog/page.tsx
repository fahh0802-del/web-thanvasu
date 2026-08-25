import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { articles, popularArticles } from "@/data/site";

const categories = ["ทั้งหมด", "POS", "การบริหารร้าน", "การตลาด", "CRM", "สต็อก", "เทคโนโลยี", "Case Study"];

export default function BlogPage() {
  return (
    <main>
      <section className="hero hero--blog"><div className="container hero__grid"><div className="hero__copy"><p className="eyebrow">Blog & Knowledge Hub</p><h1><span>บทความ</span>และข่าวสาร</h1><p className="hero__lead">อัปเดตความรู้ เทคนิค และเทรนด์การบริหารธุรกิจ ที่ช่วยให้ร้านของคุณเติบโตได้อย่างมีประสิทธิภาพ</p><div className="blog-metrics"><div><b>100+</b><small>บทความคุณภาพ</small></div><div><b>20,000+</b><small>ผู้อ่านต่อเดือน</small></div><div><b>ทุกสัปดาห์</b><small>อัปเดตเทรนด์</small></div></div></div><div className="hero__visual"><Image src="/images/blog-dashboard.png" alt="THANVASU Blog บนหน้าจอแล็ปท็อป" width={481} height={285} priority /></div></div></section>

      <section className="section featured-wrap"><div className="container"><p className="feature-label">☆ บทความเด่น</p><article className="featured-article"><Image src="/images/featured-article.jpg" alt="เจ้าของร้านอาหารกำลังวิเคราะห์ธุรกิจ" width={536} height={260} /><div><span className="eyebrow">การบริหารร้าน</span><h2>7 วิธีบริหารร้านอาหาร ให้ลดต้นทุนและเพิ่มกำไร</h2><p>รวมเทคนิคการบริหารร้านอาหารที่เจ้าของร้านต้องรู้ ตั้งแต่การควบคุมต้นทุนวัตถุดิบ การจัดการพนักงาน ไปจนถึงการเพิ่มยอดขายอย่างยั่งยืน</p><ButtonLink href="#latest">อ่านบทความ</ButtonLink></div></article></div></section>

      <nav className="container category-nav" aria-label="หมวดหมู่บทความ">{categories.map((category, index) => <Link className={index === 0 ? "is-active" : ""} href="#latest" key={category}>{category}</Link>)}</nav>

      <section className="section article-section" id="latest"><div className="container"><SectionHeading eyebrow="บทความล่าสุด" title="ความรู้ใหม่สำหรับธุรกิจของคุณ" align="left" /><div className="article-grid">{articles.map((article) => <ArticleCard key={article.title} {...article} />)}</div></div></section>

      <section className="section popular-section"><div className="container"><SectionHeading eyebrow="บทความยอดนิยม" title="เรื่องที่ผู้ประกอบการกำลังอ่าน" align="left" /><div className="popular-grid">{popularArticles.map((article, index) => <article key={article.title}><div><Image src={article.image} alt="" fill sizes="33vw" /><b>{index + 1}</b></div><h3>{article.title}</h3><p><span>{article.category}</span> ◉ {article.views}</p></article>)}</div></div></section>

      <section className="container insight-banner"><div><h2>บริหารร้านให้ง่ายขึ้น<br />ด้วยข้อมูลที่คุณใช้ได้จริง</h2><p>เริ่มต้นจากบทความคุณภาพ ที่ช่วยให้ธุรกิจของคุณเติบโตอย่างยั่งยืน</p></div><ButtonLink href="#latest" variant="secondary">ดูบทความทั้งหมด →</ButtonLink></section>

      <section className="section case-section"><div className="container"><SectionHeading eyebrow="Case Study" title="เรื่องราวความสำเร็จจากธุรกิจจริง" align="left" /><div className="case-grid">{articles.slice(0, 3).map((article) => <ArticleCard key={article.title} {...article} />)}</div></div></section>
    </main>
  );
}
