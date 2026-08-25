export const navItems = [
  { href: "/", label: "หน้าหลัก" },
  { href: "/products", label: "Our Products" },
  { href: "/blog", label: "บทความและข่าวสาร" },
  { href: "/#support", label: "ศูนย์ช่วยเหลือ" },
  { href: "/#about", label: "เกี่ยวกับเรา" },
  { href: "/#contact", label: "ติดต่อเรา" },
] as const;

export const contacts = [
  { label: "โทรศัพท์", value: "02-XXX-XXXX", href: "tel:02XXXXXXX" },
  { label: "อีเมล", value: "info@thanvasu.com", href: "mailto:info@thanvasu.com" },
  { label: "LINE", value: "@thanvasupos", href: "https://line.me" },
] as const;

export const proofs = [
  { icon: "↧", value: "1,500+", label: "จุดติดตั้งทั่วประเทศ" },
  { icon: "♙", value: "10+", label: "ปีแห่งประสบการณ์" },
  { icon: "♥", value: "24/7", label: "Hypercare Support" },
  { icon: "♟", value: "100+", label: "ทีมงานมืออาชีพ" },
] as const;

export const features = [
  { icon: "▣", title: "ระบบ POS", description: "จัดการออเดอร์หน้าร้าน รองรับทุกการชำระเงิน และการออกบิล" },
  { icon: "◎", title: "ระบบ CRM", description: "บริหารความสัมพันธ์ลูกค้า สะสมแต้ม สิทธิพิเศษ และกิจกรรมการตลาด" },
  { icon: "◇", title: "ระบบจัดการสต็อก", description: "ควบคุมสต็อกสินค้าแบบเรียลไทม์ ลดการสูญเสียและวางแผนได้แม่นยำ" },
  { icon: "▥", title: "ระบบ Dashboard & Report", description: "สรุปข้อมูลสำคัญเป็นกราฟ วิเคราะห์ยอดขายและตัดสินใจได้ง่าย" },
  { icon: "▤", title: "ระบบสั่งอาหารออนไลน์", description: "เพิ่มช่องทางขายออนไลน์ ลูกค้าสั่งง่าย ร้านจัดการออเดอร์สะดวก" },
  { icon: "⬡", title: "ระบบ ERP", description: "เชื่อมโยงทุกระบบงานบัญชี คลังสินค้า และการบริหารธุรกิจ" },
] as const;

export const solutions = [
  { image: "/images/restaurant.jpg", title: "Restaurant Solutions", description: "จัดการออเดอร์ โต๊ะอาหาร และระบบครัวได้อย่างมีประสิทธิภาพ ช่วยลดความผิดพลาดและเพิ่มความรวดเร็วในการให้บริการ" },
  { image: "/images/cafe.jpg", title: "Cafe & Beverage Solutions", description: "รองรับการขายหน้าร้าน การจัดการเมนู โปรโมชั่น ระบบสมาชิก และการชำระเงินแบบครบวงจร" },
  { image: "/images/buffet.jpg", title: "Buffet Solutions", description: "บริหารจัดการจำนวนลูกค้า เวลาเข้าใช้บริการ โปรโมชั่น และระบบคิดเงินได้อย่างสะดวก" },
  { image: "/images/pub.jpg", title: "Pub & Bar Solutions", description: "รองรับการจัดการออเดอร์เครื่องดื่ม โปรโมชั่น Happy Hour และระบบชำระเงินที่รวดเร็ว" },
  { image: "/images/retail.jpg", title: "Retail Solutions", description: "บริหารการขายสินค้า ระบบสต็อก และรายงานยอดขายแบบเรียลไทม์ ช่วยให้การดำเนินงานง่ายขึ้น" },
  { image: "/images/warehouse.jpg", title: "Grocery & Wholesale Solutions", description: "รองรับการขายปลีกและขายส่ง พร้อมจัดการสต็อก ราคา และลูกค้าอย่างเป็นระบบ" },
] as const;

export const businessTypes = [
  ["♨", "ร้านอาหาร"], ["☕", "คาเฟ่ / เครื่องดื่ม"], ["♧", "เบเกอรี่ / ขนมหวาน"], ["⌒", "บุฟเฟต์"],
  ["▽", "ผับ / บาร์"], ["▱", "ร้านค้าปลีก"], ["▥", "โรงแรม / รีสอร์ต"], ["▰", "ร้านขายของชำ"],
  ["♙", "คลินิก / โรงพยาบาล"], ["⌁", "ฟิตเนส / ยิม"], ["♨", "สปา / คลินิกความงาม"], ["♜", "ธุรกิจหลายสาขา"],
] as const;

export const customers = [
  { name: "SHINSEN", detail: "8 Stores · Japanese Restaurant" },
  { name: "EASY!", detail: "14 Stores · Restaurant" },
  { name: "WHITE STORY", detail: "114 Stores · Retail Bakery" },
  { name: "ONE TO TWO", detail: "90 Stores · Coffee Shop" },
  { name: "ทำช่าง", detail: "7 Stores · Pub & Restaurant" },
  { name: "BUDDY GROUP", detail: "15 Stores · Pub & Restaurant" },
] as const;

export const articles = [
  { image: "/images/article-pos.jpg", category: "POS", title: "POS คืออะไร? ทำไมร้านค้าสมัยใหม่ต้องมีระบบ POS", excerpt: "ทำความเข้าใจระบบ POS และประโยชน์ที่ช่วยให้ร้านค้าจัดการธุรกิจได้ง่ายและมีประสิทธิภาพมากขึ้น" },
  { image: "/images/article-food-cost.jpg", category: "การบริหารร้าน", title: "5 วิธีลด Food Cost อย่างได้ผล โดยไม่กระทบคุณภาพอาหาร", excerpt: "กลยุทธ์ลดต้นทุนวัตถุดิบด้วยการบริหารร้านอาหารที่เป็นระบบ" },
  { image: "/images/article-crm.jpg", category: "CRM", title: "CRM ช่วยเพิ่มลูกค้าประจำและยอดขายซ้ำได้อย่างไร", excerpt: "ใช้ระบบ CRM บริหารความสัมพันธ์ลูกค้า สร้างความประทับใจ และเพิ่มยอดขายอย่างต่อเนื่อง" },
  { image: "/images/article-stock.jpg", category: "สต็อก", title: "วิธีจัดการสต็อกสินค้าให้แม่นยำ ลดของเสีย และไม่ขาดสต็อก", excerpt: "เทคนิคการบริหารสต็อกด้วยระบบที่ช่วยควบคุมสินค้าได้แม่นยำ" },
  { image: "/images/article-dashboard.jpg", category: "เทคโนโลยี", title: "Dashboard สำหรับเจ้าของร้านดูอะไรได้บ้าง?", excerpt: "เจาะลึกข้อมูลสำคัญบน Dashboard ที่ช่วยให้คุณตัดสินใจได้เร็วขึ้น" },
  { image: "/images/article-case-study.jpg", category: "Case Study", title: "เปิดร้านหลายสาขาอย่างเป็นระบบด้วยระบบ POS", excerpt: "แนวทางการขยายธุรกิจหลายสาขาให้เติบโตด้วยระบบที่เชื่อมต่อกัน" },
] as const;

export const popularArticles = [
  { image: "/images/article-dashboard.jpg", title: "10 KPI ร้านอาหาร ที่เจ้าของร้านต้องดูทุกวัน", category: "การบริหารร้าน", views: "25,861" },
  { image: "/images/article-food-cost.jpg", title: "ทำเมนูอย่างไรให้ขายดี เพิ่มกำไรไม่เพิ่มต้นทุน", category: "การตลาด", views: "18,734" },
  { image: "/images/article-pos.jpg", title: "เลือกโปรแกรม POS อย่างไรให้คุ้มค่า", category: "เทคโนโลยี", views: "15,299" },
] as const;
