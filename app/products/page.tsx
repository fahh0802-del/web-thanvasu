import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeading } from "@/components/SectionHeading";
import { businessTypes, features, solutions } from "@/data/site";

export default function ProductsPage() {
  return (
    <main>
      <section className="hero hero--products">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Our products</p><h1>ผลิตภัณฑ์ของเรา</h1><h2>ครบทุกฟังก์ชันที่ธุรกิจต้องการ</h2>
            <p className="hero__lead">ออกแบบมาเพื่อช่วยให้เจ้าของธุรกิจบริหารร้านได้ง่ายขึ้น ลดงานซ้ำซ้อน และตัดสินใจได้รวดเร็วจากข้อมูลจริง</p>
            <ButtonLink href="#solutions">ดูโซลูชันธุรกิจ</ButtonLink>
          </div>
          <div className="hero__visual"><Image src="/images/product-devices.png" alt="อุปกรณ์และระบบ THANVASU" width={460} height={270} priority /></div>
        </div>
      </section>

      <section className="section"><div className="container"><SectionHeading title={<><span className="accent">ฟีเจอร์เด่น</span>ของระบบ</>} /><div className="feature-grid">{features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}</div></div></section>

      <section className="section section--soft" id="solutions">
        <div className="container"><SectionHeading title={<><span className="accent">โซลูชันธุรกิจ</span>ที่ตอบโจทย์คุณ</>} />
          <div className="solution-grid">{solutions.map((solution) => <article className="solution-card" key={solution.title}><Image src={solution.image} alt="" width={512} height={264} /><div><h3>{solution.title}</h3><p>{solution.description}</p></div></article>)}</div>
        </div>
      </section>

      <section className="section"><div className="container business-layout"><SectionHeading eyebrow="ธุรกิจที่รองรับ" title="รองรับหลากหลายประเภทธุรกิจ" description="ไม่ว่าจะเป็นร้านอาหาร คาเฟ่ ร้านค้าปลีก โรงแรม รีสอร์ต ฟิตเนส หรือธุรกิจที่มีหลายสาขา THANVASU พร้อมช่วยให้การบริหารจัดการเป็นเรื่องง่าย" align="left" /><div className="business-grid">{businessTypes.map(([icon, label]) => <div key={label}><span aria-hidden="true">{icon}</span><p>{label}</p></div>)}</div></div></section>

      <section className="container consultation"><div><strong>สนใจระบบของเรา?</strong><p>เราพร้อมให้คำปรึกษา และแนะนำโซลูชันที่เหมาะกับธุรกิจของคุณ</p></div><div><ButtonLink href="/products" variant="secondary">ดูรายละเอียดเพิ่มเติม</ButtonLink><ButtonLink href="#contact">ติดต่อเรา</ButtonLink></div></section>
    </main>
  );
}
