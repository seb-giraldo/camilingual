import { Courses } from "./components/Courses";
import { Hero } from "./components/Hero";
import { Testimonials } from "./components/Testimonials";

export default function Home() {
  return (
    <>
      <main className="w-full flex-1">
        <Hero />
        <Courses />
        <Testimonials />
      </main>

    </>
  );
}
