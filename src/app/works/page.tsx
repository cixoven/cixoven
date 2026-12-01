
import Link from "next/link";
import { works } from "@/data/works";

export default function WorksPage() {
    return (
        <main className="archive-page">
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

            <section className="archive-intro">
                <p className="eyebrow">THE CREATIVE ARCHIVE / 2026</p>
                <h1>
                    All
                    <br />
                    <em>Works.</em>
                </h1>
                <div className="archive-intro-bottom">
                    <p>
                        A collection of ideas, experiments,
                        <br />
                        and things brought into existence.
                    </p>
                    <span>{String(works.length).padStart(2, "0")} WORKS</span>
                </div>
            </section>

            <section className="archive-grid">
                {works.map((work) => (
                    <Link
                        href={`/works/${work.slug}`}
                        className="archive-card"
                        key={work.slug}
                    >
                        <div
                            className="archive-image"
                            style={{ backgroundImage: `url(${work.image})` }}
                        >
                            <span>{work.number}</span>
                            <span className="archive-arrow">↗</span>
                            <span className="demo-label">{work.status}</span>
                        </div>

                        <div className="archive-card-info">
                            <div>
                                <p className="eyebrow">{work.category}</p>
                                <h2>{work.title}</h2>
                            </div>
                            <span>{work.year}</span>
                        </div>

                        <p className="archive-description">
                            {work.description}
                        </p>
                    </Link>
                ))}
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
