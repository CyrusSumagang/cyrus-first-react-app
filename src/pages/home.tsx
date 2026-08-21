import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* About Me */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
            Cyrus Sumagang's Portfolio
            </h2>

            <p className="text-gray-600 mb-4">
              Know more about me by clicking the About button in the navigation bar above.
            </p>
          </div>

          <img className="w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-80 shadow-lg object-cover rounded-lg shrink-0"
            src="/meow.gif"
            alt="Profile"
          />
        </div>

        <hr className="max-w-8xl mx-auto border-t-6 border-gray-200" />

        {/* Projects */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">My Projects</h2>
          <p className="text-gray-600 mb-8">
            Here are some of the projects I've worked on. Click on the project to learn more about it.
          </p>
          

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow bg-white">
              <img
                src="/cypaul.png"
                alt="Project One"
                className="w-full h-48 object-cover bg-gray-100"
              />

              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-xl font-semibold mb-2">CyPaul Pilot service</h3>
                <p className="text-gray-600 text-sm">
                  This project is a web-based Mobile Legends: Bang Bang (MLBB) pilot service where players
                  can request skilled pilots to play and improve their accounts.
                </p>


              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}