import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeading } from "@/components/SectionHeading";
import { contacts, customers, features, proofs } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <section className="hero hero--home">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">ALL-IN-ONE BUSINESS SOLUTIONS</p>
            <h1><span>ระบบบริหารธุรกิจ</span><br />ครบวงจร</h1>
            <h2>สำหรับร้านอาหารและค้าปลีก</h2>
            <p className="hero__lead">ระบบที่ปรับให้เข้ากับธุรกิจของคุณ เชื่อมต่อทุกการทำงาน เพื่อให้บริหารง่ายและเติบโตได้อย่างมั่นใจ</p>
            <ul className="hero__bullets">
              <li><b>1,000+</b> แบรนด์ชั้นนำไว้วางใจ</li>
              <li>ให้บริการร้านมากกว่า <b>40 จังหวัด</b></li>
              <li>สมาชิกในระบบกว่า <b>2,000,000 Member</b></li>
            </ul>
            <div className="hero__actions"><ButtonLink href="#contact">ขอเดโม/นัดหมาย</ButtonLink><ButtonLink href="/products" variant="secondary">ดูโซลูชันทั้งหมด</ButtonLink></div>
          </div>
          <div className="hero__visual"><Image src="/images/home-devices.png" alt="ระบบ THANVASU บนอุปกรณ์สำหรับหน้าร้าน" width={594} height={520} priority /></div>
        </div>
      </section>

      <section className="proof-strip" aria-label="ข้อมูลความน่าเชื่อถือ">
        <div className="container proof-grid">
          {proofs.map((proof) => <div className="proof" key={proof.label}><span aria-hidden="true">{proof.icon}</span><div><strong>{proof.value}</strong><small>{proof.label}</small></div></div>)}
        </div>
      </section>

      <section className="section customer-section">
        <div className="container">
          <SectionHeading title="โลโก้ลูกค้า" />
          <div className="customer-rail">
            {customers.map((customer, index) => <article className="customer" key={customer.name}><div className={`customer__logo customer__logo--${index + 1}`}>{customer.name}</div><p>{customer.detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container split-section">
          <SectionHeading eyebrow="Features" title="ทุกระบบที่เชื่อมต่อกัน" description="เชื่อมต่อทุกการทำงานของธุรกิจอย่างไร้รอยต่อ ยกระดับบริหารจัดการต้นทุน ทุกฟังก์ชันในระบบเดียว" align="left" />
          <div className="feature-grid feature-grid--compact">{features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}</div>
        </div>
      </section>

      <section className="section team-section">
        <div className="container">
          <SectionHeading title="Our Team" />
          <div className="team-grid">{Array.from({ length: 6 }, (_, index) => <div className="team-member" key={index}><span aria-hidden="true">●</span></div>)}</div>
        </div>
      </section>

      <section className="section contact-section" id="support">
        <div className="container">
          <SectionHeading eyebrow="ช่องทางการติดต่อ" title="พร้อมดูแลธุรกิจของคุณ" />
          <div className="contact-grid">
            {contacts.map((contact) => <a href={contact.href} className="contact-card" key={contact.label}><span aria-hidden="true">{contact.label === "โทรศัพท์" ? "☎" : contact.label === "อีเมล" ? "✉" : "LINE"}</span><small>{contact.label}</small><strong>{contact.value}</strong></a>)}
          </div>
        </div>
      </section>
    </main>
  );
}
