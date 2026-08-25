import Link from "next/link";
import Image from "next/image";
import { contacts, navItems } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div>
          <Image src="/images/logo.png" alt="THANVASU" width={165} height={52} />
          <p>ผู้ให้บริการระบบบริหารจัดการธุรกิจแบบครบวงจร เพื่อให้ธุรกิจของคุณเติบโตอย่างยั่งยืน</p>
        </div>
        <div>
          <h2>เมนู</h2>
          {navItems.slice(0, 4).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
        <div>
          <h2>ติดต่อเรา</h2>
          {contacts.map((item) => <a key={item.label} href={item.href}>{item.value}</a>)}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2024 THANVASU Co., Ltd. All Rights Reserved.</span>
        <span>นโยบายความเป็นส่วนตัว · ข้อกำหนดการใช้งาน</span>
      </div>
    </footer>
  );
}
