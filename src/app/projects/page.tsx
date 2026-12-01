
import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
    return (
        <main className="projects-page">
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

            <section className="projects-intro">
                <p className="eyebrow">
                    THE CREATIVE PROCESS / 2026
                </p>

                <h1>
                    Ongoing
                    <br />
                    <em>Projects.</em>
                </h1>

                <div className="projects-intro-bottom">
                    <p>
                        Ideas in motion.
                        <br />
                        Stories waiting to take shape.
                    </p>

                    <span>
                        {String(projects.length).padStart(2, "0")} PROJECTS
                    </span>
                </div>
            </section>

            <section className="projects-list">
                {projects.map((project) => (
                    <Link
                        href={`/projects/${project.slug}`}
                        className="project-card"
                        key={project.slug}
                    >
                        <div
                            className="project-image"
                            style={{
                                backgroundImage: `url(${project.image})`,
                            }}
                        >
                            <span>{project.number}</span>
                            <span className="project-status">
                                {project.status}
                            </span>
                        </div>

                        <div className="project-info">
                            <div className="project-heading">
                                <p className="eyebrow">
                                    {project.category} / {project.year}
                                </p>

                                <h2>{project.title}</h2>

                                <p className="project-description">
                                    {project.description}
                                </p>
                            </div>

                            <div className="project-progress">
                                <div className="progress-label">
                                    <span>PROJECT PROGRESS</span>
                                    <span>{project.progress}%</span>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${project.progress}%`,
                                        }}
                                    />
                                </div>

                                <p className="eyebrow">CURRENT FOCUS</p>

                                <div className="project-tags">
                                    {project.focus.map((item) => (
                                        <span key={item}>{item}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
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
