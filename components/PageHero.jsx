import Link from "next/link";

export default function PageHero({ crumb, title, text, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="crumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>{crumb}</span>
        </p>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
    </section>
  );
}
