import Navbar from "./Navbar.tsx";
import duckGif from "./assets/duck-dance.gif";
import Projects from "./Projects.tsx";
import About from "./About.tsx";
import Education from "./Education.tsx";

function App() {
  return (
    <>
      <div className="w-full bg-nearwhite text-darkgrey">
        <Navbar />
        <div className="min-h-dvh w-full flex flex-col">
          <main className="flex-1 flex flex-col items-center justify-center gap-4 px-4">
            <h1 className="text-3xl font-bold text-darkgrey text-center">
              Welcome to my portfolio
            </h1>
            <img
              src={duckGif}
              alt="Duck Dance GIF"
              className="w-100 h-auto rounded-lg mix-blend-multiply brightness-105 contrast-105"
            />
            <p className="text-base sm:text-lg text-darkgrey/80 text-center max-w-md">
              Hi, I'm Rian — a CS student at SMU.
            </p>
            <div className="absolute bottom-6 right-6 flex items-center gap-2 border border-darkgrey bg-nearwhite px-3 py-1.5 rounded-md text-darkgrey text-sm font-medium">
              <span>more below</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </div>
          </main>
        </div>
        <div>
          <About />
        </div>
        <div>
          <Projects />
        </div>
        <div>
          <Education />
        </div>
      </div>
    </>
  );
}

export default App;
