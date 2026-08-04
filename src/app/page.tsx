import Header from "~/components/header";
import Footer from "~/components/footer";
import AnimatedHeading from "~/components/AnimatedHeading";
import FlowyProjects from "~/components/splash/FlowyProjects";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-neutral-950 flex flex-col">
            <Header variant="dark" />
            <main className="flex-grow">
                <div className="flex flex-col items-center pt-16">
                    <AnimatedHeading className="text-white" />
                    <p
                        className="fade-in-up container mx-auto max-w-3xl px-4 text-center text-2xl text-white/70"
                        style={{ animationDelay: "0.9s" }}
                    >
                        I like robotics, in particular how we can use intelligence to perform tasks which we would rather not.
                    </p>
                </div>
                <FlowyProjects />
            </main>
            <Footer variant="dark" />
        </div>
    );
}
