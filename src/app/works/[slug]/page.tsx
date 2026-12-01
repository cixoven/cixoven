
import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "@/data/works";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return works.map((work) => ({
        slug: work.slug,
    }));
}

export default async function WorkDetailPage({ params }: Props) {
    const { slug } = await params;
    const work = works.find((item) => item.slug === slug);

    if (!work) {
        notFound();
    }

    const currentIndex = works.findIndex(
        (item) => item.slug === slug
    );

    const nextWork = works[(currentIndex + 1) % works.length];

    return (
        <main className="detail-page">
            <header className="archive-header">
                <Link href="/" className="logo">
                    CIXOVEN<span>.</span>
                </Link>

                <nav>
                    <Link href="/">HOME</Link>
                    <Link href="/works">WORKS</Link>
                    <a href="/#projects">PROJECTS</a>
                    <a href="/#about">ABOUT</a>
                </nav>
            </header>

            <section className="detail-hero">
                <div className="detail-topline">
                    <Link href="/works">← BACK TO WORKS</Link>
                    <span>{work.status}</span>
                </div>

                <p className="eyebrow">
                    {work.number} / {work.category} / {work.year}
                </p>

                <h1>{work.title}</h1>

                <p className="detail-description">
                    {work.description}
                </p>

                <div
                    className="detail-cover"
                    style={{ backgroundImage: `url(${work.image})` }}
                />
            </section>

            <section className="detail-content">
                <div className="detail-section-title">
                    <p className="eyebrow">01 / ABOUT THE WORK</p>
                    <h2>About<br />the work.</h2>
                </div>

                <div className="detail-section-body">
                    <p>{work.concept}</p>
                </div>
            </section>

            <section className="detail-content detail-border">
                <div className="detail-section-title">
                    <p className="eyebrow">02 / PROJECT INFORMATION</p>
                    <h2>Project<br />details.</h2>
                </div>

                <div className="detail-section-body">
                    <div className="detail-info-row">
                        <span>TYPE</span>
                        <strong>{work.category}</strong>
                    </div>

                    <div className="detail-info-row">
                        <span>YEAR</span>
                        <strong>{work.year}</strong>
                    </div>

                    <div className="detail-info-row">
                        <span>ROLE</span>
                        <strong>{work.role}</strong>
                    </div>

                    <div className="detail-info-row">
                        <span>DURATION / FORMAT</span>
                        <strong>{work.duration}</strong>
                    </div>

                    <div className="detail-info-row">
                        <span>TOOLS</span>
                        <strong>{work.tools.join(" / ")}</strong>
                    </div>
                </div>
            </section>

            <section className="next-work">
                <p className="eyebrow">CONTINUE EXPLORING</p>

                <Link href={`/works/${nextWork.slug}`}>
                    <span>NEXT WORK ↗</span>
                    <h2>{nextWork.title}</h2>
                </Link>

                <Link href="/works" className="text-link">
                    VIEW ALL WORKS →
                </Link>
            </section>

            <footer className="archive-footer">
                <Link href="/" className="logo">
                    CIXOVEN<span>.</span>
                </Link>
                <p>AN INDEPENDENT CREATIVE ARCHIVE</p>
                <span>© 2026 CIXOVEN</span>
            </footer>
        </main>
    );
}
