"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/site";

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="THANVASU หน้าหลัก">
      <Image src="/images/logo.png" alt="THANVASU" width={165} height={52} priority />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  const links = navItems.map((item) => (
    <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
      {item.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Brand />
        <nav className="desktop-nav" aria-label="เมนูหลัก">{links}</nav>
        <Link className="button button--primary header-cta" href="/#contact">ขอเดโม/นัดหมาย</Link>
        <details className="mobile-nav">
          <summary aria-label="เปิดเมนู"><span></span><span></span><span></span></summary>
          <nav aria-label="เมนูมือถือ">{links}<Link href="/#contact">ขอเดโม/นัดหมาย</Link></nav>
        </details>
      </div>
    </header>
  );
}
