import Image from "next/image";
import Link from "next/link";

type ArticleCardProps = {
  image: string;
  category: string;
  title: string;
  excerpt?: string;
  href?: string;
};

export function ArticleCard({ image, category, title, excerpt, href = "#" }: ArticleCardProps) {
  return (
    <article className="article-card">
      <div className="article-card__media">
        <Image src={image} alt="" fill sizes="(max-width: 680px) 100vw, 33vw" />
      </div>
      <div className="article-card__body">
        <span className="article-card__category">{category}</span>
        <h3>{title}</h3>
        {excerpt && <p>{excerpt}</p>}
        <Link href={href}>อ่านเพิ่มเติม <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
