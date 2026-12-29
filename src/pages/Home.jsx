import { useEffect, useState } from "react";

import { NavBar } from "../components/other/NavBar";
import { Footer } from "../components/other/Footer";
import { Experience } from "../components/home/Experience";
import { Contact } from "../components/home/Contact";
import { CardGrid } from "../components/home/CardGrid";
import { HomeIntro } from "../components/home/HomeIntro";
import { ScrollTracker } from "../components/other/ScrollTracker";
import { About } from "../components/home/About";
import { LoadingScreen } from "../components/other/LoadingScreen";


export function Home() {
  console.log("all env:", import.meta.env);
  console.log("API base:", import.meta.env.VITE_API_BASE_URL);

  const [page, setPage] = useState(null);
  const API = import.meta.env.VITE_API_BASE_URL;


  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/pages/home`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched page:", data);
        console.log(data);
        setPage(data);
      })
      .catch((err) => console.error("Failed to fetch page:", err));
  }, []);

  if (!page) return <LoadingScreen />;

  const {
    greet,
    introTitle,
    subtitle,
    description,
    githubURL,
    linkedinURL,
    aboutTitle,
    aboutDescription,
    aboutPortrait,
    contactTitle,
    contactDescription,
    contactButton,
    contactButtonURL,
    experience,
  } = page;

  console.log({
    greet,
    introTitle,
    subtitle,
    description,
    githubURL,
    linkedinURL,
    aboutTitle,
    aboutDescription,
    aboutPortrait,
    contactTitle,
    contactDescription,
    contactButton,
    contactButtonURL,
  });

  

  return (
    <>
      <NavBar />
      <ScrollTracker />
      <div className="relative z-0 h-full bg-[#FFF6F6] flex flex-col items-start px-4 md:px-8 lg:px-48 max-w-full overflow-x-hidden">
        <div className="w-full max-w-[800px] mx-auto">
          <HomeIntro
            greet={greet}
            introTitle={introTitle}
            subtitle={subtitle}
            description={description}
            githubURL={githubURL}
            linkedinURL={linkedinURL}
          />

          {/* Featured Projects */}
          <section id="work">
            <CardGrid />
          </section>

          {/* About Me */}
          <section id="about">
            <About
              aboutTitle={aboutTitle}
              aboutDescription={aboutDescription}
              aboutPortrait={aboutPortrait}
            />
          </section>

          {/* Experience */}
          <section id="experience">
            <Experience experience={experience} />
          </section>
        </div>
        {/* The gradient returns behind the end of the page */}
        <div className="closing relative w-full">
          <div className="closing-glow" aria-hidden="true">
            <i className="glow-pink"></i>
            <i className="glow-yellow"></i>
            <i className="glow-blue"></i>
          </div>
          {/* Contact */}
          <section id="contact" className="w-full max-w-[800px] mx-auto">
            <Contact
              contactTitle={contactTitle}
              contactDescription={contactDescription}
              contactButton={contactButton}
              contactButtonURL={contactButtonURL}
            />
          </section>
          <Footer />
        </div>
      </div>
    </>
  );
}
