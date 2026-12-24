import { type Metadata } from "next";
import Footer from "~/components/footer";
import Header from "~/components/header";
import ProjectGallery from "~/components/ProjectGallery";
import Words from "~/components/Words";

export const metadata: Metadata = {
    title: "Projects and Hackathons | Alan Munschy",
    description: "Robots, drones and three winning hackathon projects by Alan Munschy.",
};

export default function ProjectsPage() {
    return (
        <>
            <Header />
            <main>
                <h1 className="display gutter pb-14 pt-14 text-[clamp(2.75rem,7vw,7rem)] lg:pb-20 lg:pt-20">
                    <Words text="Robots I've built" />
                </h1>
                <ProjectGallery />
            </main>
            <Footer />
        </>
    );
}
