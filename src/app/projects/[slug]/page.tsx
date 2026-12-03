
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectDetailPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectDetailPage({
    params,
}: ProjectDetailPageProps) {
    const { slug } = await params;

    const project = projects.find(
        (item) => item.slug === slug
    );

    if (!project) {
        notFound();
    }

    return (
        <main className="project-detail-page">
            <header className="archive-header">
                <Link href="/" className="logo">
                    CIXOVEN<span>.</span>
                </Link>

                <nav>
                    <Link href="/">HOME</Link>
                    <Link href="/works">WORKS</Link>
                    <Link href="/projects">PROJECTS</Link>
                    <a href="/#about">ABOUT</a>
                </nav>
            </header>

            <section className="project-detail-hero">
                <div
                    className="project-detail-image"
                    style={{
                        backgroundImage: `url(${project.image})`,
                    }}
                />

                <div className="project-detail-overlay" />

                <div className="project-detail-heading">
                    <p className="eyebrow">
                        {project.number} / {project.category} / {project.year}
                    </p>

                    <h1>{project.title}</h1>

                    <p>{project.description}</p>
                </div>
            </section>

            <section className="project-detail-content">
                <div className="project-detail-meta">
                    <div>
                        <span className="eyebrow">STATUS</span>
                        <p>{project.status}</p>
                    </div>

                    <div>
                        <span className="eyebrow">PROGRESS</span>
                        <p>{project.progress}%</p>
                    </div>

                    <div>
                        <span className="eyebrow">YEAR</span>
                        <p>{project.year}</p>
                    </div>
                </div>

                <div className="project-detail-concept">
                    <p className="eyebrow">PROJECT CONCEPT</p>
                    <h2>The Idea Behind<br />The Project.</h2>
                    <p>{project.concept}</p>
                </div>

                <div className="project-detail-focus">
                    <p className="eyebrow">CURRENT FOCUS</p>

                    <div className="project-tags">
                        {project.focus.map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </div>
                </div>

                <Link href="/projects" className="back-to-projects">
                    ← BACK TO PROJECTS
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
