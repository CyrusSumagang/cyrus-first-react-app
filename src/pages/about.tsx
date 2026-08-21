import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { ProcessCard } from "@/components/ui/tools-card";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen scroll-smooth">
      <Header />

      <main className="flex-1">
        {/* About Me */}
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 py-8 flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
              About Me
            </h2>

            <p className="text-gray-600 text-justify mb-4 max-w-prose">
              Hi, I'm Cyrus Sumagang! I am a college student studying Information Technology, Section 3-B.
              As a student, I attend classes, study my lessons, complete assignments,
              and work on different school projects. I also spend time learning programming, Web/App developing and improving my computer skills.
              I try my best to manage my time, learn from my mistakes, and prepare myself for my future career.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-5">
              <Button>
                <a href="#skills">Skills</a>
              </Button>
              <Button>
                <a href="/#projects">Projects</a>
              </Button>
            </div>
          </div>

          <img
            src="/aboutme.jpg"
            alt="Profile"
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-80 shadow-lg object-cover rounded-lg shrink-0"
          />
        </div>

         <hr className="max-w-8xl mx-auto border-t-10 border-gray-200" />

        {/* Tools */}
        <div id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-30">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Tools</h2>
        </div>

        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <ProcessCard
              imgSrc="/react.png"
              imgAlt="React Logo"
              title="React"
              progress="10%"
            />
            <ProcessCard
              imgSrc="/php.jpg"
              imgAlt="PHP Logo"
              title="PHP"
              progress="13%"
            />
            <ProcessCard
              imgSrc="/laravel.jpg"
              imgAlt="Laravel Logo"
              title="Laravel"
              progress="23%"
            />
            <ProcessCard
              imgSrc="/tailwindcss.png"
              imgAlt="Tailwind Logo"
              title="Tailwind CSS"
              progress="30%"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Others</p>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ProcessCard
                imgSrc="/photoshop.jpg"
                title="Photoshop"
                progress="47%" />
              <ProcessCard
                imgSrc="/canva.jpg"
                title="Canva"
                progress="78%" />
              <ProcessCard
                imgSrc="/msoffice.jpg"
                title="Microsoft Office"
                progress="60%" />
              <ProcessCard
                imgSrc="/figma.png"
                imgAlt="Figma Logo"
                title="Figma"
                progress="65%"
              />
            </div>
          </div>
        </section>

        {/* Education */}
        <div className="text-center mt-5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Education</h2>
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProcessCard
            imgSrc="/elem.png"
            title="Day-as Elementary School"
            progress="100%" />

          <ProcessCard
            imgSrc="/high.jpg"
            title="Cordova High School"
            progress="100%" />

          <ProcessCard
            imgSrc="/cpc.jpg"
            title="Cordova Public College"
            progress="75%" />
        </section>
      </main>

      <Footer />
    </div>
  );
}