import { useState, useEffect } from "react";
import Loader from "./components/Loader";
import Avatar from "./components/Avatar";
import { motion, AnimatePresence } from "framer-motion";

/* 🔥 TYPE LOOP */
function useTypeLoop(text, start) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!start) return;

    let i = 0;
    let forward = true;
    let timeout;

    const typeSpeed = 140;
    const deleteSpeed = 60;
    const pause = 2200;

    const run = () => {
      if (forward) {
        i++;
        setDisplay(text.slice(0, i));

        if (i === text.length) {
          forward = false;
          timeout = setTimeout(run, pause);
          return;
        }

        timeout = setTimeout(run, typeSpeed);
      } else {
        i--;
        setDisplay(text.slice(0, i));

        if (i === 0) {
          forward = true;
          timeout = setTimeout(run, 400);
          return;
        }

        timeout = setTimeout(run, deleteSpeed);
      }
    };

    run();

    return () => clearTimeout(timeout);
  }, [text, start]);

  return { display };
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showText, setShowText] = useState(false);
  const [section, setSection] = useState("home");
  const [openResume, setOpenResume] = useState(false);

  /* 🔥 PROJECT SLIDER */
  const projects = [
    {
      title: "E-Commerce Website",
      image: "/project1.png",
      desc: "Modern ecommerce platform with authentication and payments.",
    },

    {
      title: "3D Portfolio",
      image: "/project2.png",
      desc: "Interactive portfolio with Three.js animations.",
    },

    {
      title: "Chat Application",
      image: "/project3.png",
      desc: "Realtime chat application using socket technology.",
    },
  ];

  const [currentProject, setCurrentProject] = useState(0);

  /* 🔥 AUTO SLIDE */
  useEffect(() => {
    if (section !== "work") return;

    const interval = setInterval(() => {
      setCurrentProject((prev) =>
        prev === projects.length - 1 ? 0 : prev + 1
      );
    }, 4500);

    return () => clearInterval(interval);
  }, [section]);

  const nextProject = () => {
    setCurrentProject((prev) =>
      prev === projects.length - 1 ? 0 : prev + 1
    );
  };

  const prevProject = () => {
    setCurrentProject((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
  };

  const [s1, setS1] = useState(false);
  const [s2, setS2] = useState(false);
  const [s3, setS3] = useState(false);
  const [s4, setS4] = useState(false);

  const name = useTypeLoop("CHERMAN", s1);
  const sub = useTypeLoop("ESWAR T", s2);
  const roleA = useTypeLoop("A", s3);
  const roleDev = useTypeLoop("DEVELOPER", s4);

  useEffect(() => {
    if (!showText) return;

    setS1(true);

    setTimeout(() => setS2(true), 900);
    setTimeout(() => setS3(true), 1700);
    setTimeout(() => setS4(true), 2100);
  }, [showText]);

  return (
    <>
      {loading && <Loader onFinish={() => setLoading(false)} />}

      {!loading && (
        <>
          {/* 🔥 NAVBAR */}
          <div className="fixed top-0 w-full flex justify-center gap-12 py-4 z-50 text-white backdrop-blur-md bg-black/20">
            {["home", "about", "work", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => setSection(item)}
                className={`tracking-widest transition duration-300 ${
                  section === item
                    ? "text-green-400 drop-shadow-[0_0_10px_#22c55e]"
                    : "hover:text-green-400"
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>

          {/* 🔥 RESUME BUTTON */}
          <button
            onClick={() => setOpenResume(true)}
            className="fixed top-4 right-6 z-50 
            px-5 py-2 rounded-md 
            bg-black/40 backdrop-blur-md
            border border-green-400/30
            text-green-400 font-semibold tracking-widest
            shadow-[0_0_15px_#22c55e]
            hover:shadow-[0_0_25px_#22c55e]
            hover:bg-green-400/10
            transition duration-300"
          >
            RESUME
          </button>

          {/* 🔥 HERO */}
          <div className="h-screen relative overflow-hidden">
            <Avatar
              onIdle={() => setShowText(true)}
              section={section}
            />

            {/* 🔥 HOME LEFT */}
            {showText && section === "home" && (
              <motion.div
                className="absolute left-10 top-1/2 -translate-y-1/2 flex items-center gap-6"
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="w-[4px] h-32 bg-green-400 shadow-[0_0_15px_#22c55e]" />

                <div>
                  <h1 className="text-5xl font-orbitron text-green-400 font-bold">
                    {name.display}
                  </h1>

                  <h1 className="text-4xl text-white mt-2">
                    {sub.display}
                  </h1>
                </div>
              </motion.div>
            )}

            {/* 🔥 HOME RIGHT */}
            {showText && section === "home" && (
              <motion.div
                className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-6"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="text-right">
                  <h2 className="text-4xl text-white opacity-70">
                    {roleA.display}
                  </h2>

                  <h2 className="text-5xl font-orbitron text-green-400 font-bold mt-2">
                    {roleDev.display}
                  </h2>
                </div>

                <div className="w-[4px] h-32 bg-green-400 shadow-[0_0_15px_#22c55e]" />
              </motion.div>
            )}

            {/* 🔥 ABOUT SECTION */}
            <AnimatePresence mode="wait">
              {section === "about" && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, x: 120 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -120 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute right-8 top-20 z-40
                  w-[540px] h-[82vh] overflow-y-auto pr-2"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  {/* ABOUT CARD */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="backdrop-blur-xl bg-black/20
                    border border-green-400/20
                    rounded-3xl p-7 mb-6
                    shadow-[0_0_40px_rgba(34,197,94,0.08)]"
                  >
                    <h2 className="text-green-400 text-xl tracking-[4px] mb-5">
                      ABOUT ME
                    </h2>

                    <p className="text-gray-300 leading-8 text-[15px]">
                      I'm Cherman Eswar, a passionate full stack developer
                      focused on futuristic UI, immersive 3D experiences,
                      animations and modern web technologies.
                    </p>
                  </motion.div>

                  {/* EDUCATION */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="backdrop-blur-xl bg-black/20
                    border border-green-400/20
                    rounded-3xl p-7 mb-6"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h1 className="text-3xl font-bold text-white">
                        Education
                      </h1>

                      <div className="w-14 h-[2px] bg-green-400" />
                    </div>

                    <div className="space-y-6">
                      <div className="border-l-2 border-green-400/40 pl-5">
                        <h2 className="text-white text-xl font-semibold">
                          B.Tech – Information Technology
                        </h2>

                        <p className="text-green-400 mt-1">
                          Francis Xavier Engineering College
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                          2023 – 2027
                        </p>
                      </div>

                      <div className="border-l-2 border-green-400/40 pl-5">
                        <h2 className="text-white text-xl font-semibold">
                          Higher Secondary Certificate (HSC)
                        </h2>

                        <p className="text-green-400 mt-1">
                          Kendriya Vidyalaya Higher Secondary School
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                          Year of Passing: 2023 | Percentage: 80%
                        </p>
                      </div>

                      <div className="border-l-2 border-green-400/40 pl-5">
                        <h2 className="text-white text-xl font-semibold">
                          Secondary School Leaving Certificate (SSLC)
                        </h2>

                        <p className="text-green-400 mt-1">
                          Government Boys Higher Secondary School
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                          Year of Passing: 2021
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* INTERNSHIP */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="backdrop-blur-xl bg-black/20
                    border border-green-400/20
                    rounded-3xl p-7 mb-6"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h1 className="text-3xl font-bold text-white">
                        Internships
                      </h1>

                      <div className="w-14 h-[2px] bg-green-400" />
                    </div>

                    <div className="space-y-8">
                      <div>
                        <h2 className="text-white text-xl font-semibold">
                          Web Development Intern
                        </h2>

                        <p className="text-green-400 mt-1">
                          INFOSMITE Technologies
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                          June 2024 – July 2024
                        </p>

                        <ul className="mt-4 text-gray-300 space-y-2 list-disc pl-5">
                          <li>
                            Worked on frontend web development tasks
                          </li>

                          <li>
                            Built responsive UI components and basic web pages
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h2 className="text-white text-xl font-semibold">
                          Data Science Intern
                        </h2>

                        <p className="text-green-400 mt-1">
                          E-dot Technologies
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                          June 2025 – July 2025
                        </p>

                        <ul className="mt-4 text-gray-300 space-y-2 list-disc pl-5">
                          <li>
                            Worked on data analysis and preprocessing tasks
                          </li>

                          <li>
                            Gained exposure to Python-based data workflows
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>

                  {/* CERTIFICATIONS */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="backdrop-blur-xl bg-black/20
                    border border-green-400/20
                    rounded-3xl p-7"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h1 className="text-3xl font-bold text-white">
                        Certifications
                      </h1>

                      <div className="w-14 h-[2px] bg-green-400" />
                    </div>

                    <div className="space-y-4">
                      {[
                        "Figma for UI Design (Online Course)",
                        "C Programming – Beginner Level (Online Course)",
                        "NPTEL The Joy of Computing using Python",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-4
                          border border-green-400/10
                          bg-black/30
                          rounded-2xl p-4"
                        >
                          <div
                            className="w-3 h-3 rounded-full
                            bg-green-400 shadow-[0_0_10px_#22c55e]"
                          />

                          <p className="text-gray-300">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 🔥 WORK */}
            <AnimatePresence mode="wait">
              {section === "work" && (
                <motion.div
                  key="work"
                  initial={{ opacity: 0, x: 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -80 }}
                  transition={{ duration: 0.8 }}
                  className="absolute right-8 top-20 z-40
                  w-[500px] h-[82vh] overflow-y-auto pr-2"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  {/* FRONTEND */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="backdrop-blur-xl bg-black/20
                    border border-green-400/20
                    rounded-3xl p-6 mb-6"
                  >
                    <h2 className="text-white text-4xl font-bold mb-4">
                      FRONTEND
                    </h2>

                    <p className="text-gray-300 leading-7">
                      Building interactive UI with modern frameworks
                      and smooth responsive experiences.
                    </p>

                    <div className="flex flex-wrap gap-3 mt-5">
                      {["React", "Tailwind", "Framer Motion", "Three.js"].map(
                        (skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-full
                            border border-green-400/30
                            text-green-300 text-sm
                            bg-green-400/5"
                          >
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </motion.div>

                  {/* BACKEND */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="backdrop-blur-xl bg-black/20
                    border border-green-400/20
                    rounded-3xl p-6 mb-8"
                  >
                    <h2 className="text-white text-4xl font-bold mb-4">
                      BACKEND
                    </h2>

                    <p className="text-gray-300 leading-7">
                      Designing scalable backend systems,
                      APIs and database-driven applications.
                    </p>

                    <div className="flex flex-wrap gap-3 mt-5">
                      {["Node.js", "Express", "MongoDB", "REST APIs"].map(
                        (skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-full
                            border border-green-400/30
                            text-green-300 text-sm
                            bg-green-400/5"
                          >
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </motion.div>

                  {/* 🔥 PROJECTS */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="backdrop-blur-xl bg-black/20
                    border border-green-400/20
                    rounded-3xl p-6"
                  >
                    <h1 className="text-5xl font-bold text-white mb-8">
                      My <span className="text-green-400">Work</span>
                    </h1>

                    <div className="relative overflow-hidden rounded-3xl">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={projects[currentProject].image}
                          src={projects[currentProject].image}
                          alt="project"
                          initial={{
                            opacity: 0,
                            x: 160,
                            scale: 0.9,
                            rotateY: 10,
                            filter: "blur(12px)",
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            rotateY: 0,
                            filter: "blur(0px)",
                          }}
                          exit={{
                            opacity: 0,
                            x: -160,
                            scale: 0.9,
                            rotateY: -10,
                            filter: "blur(12px)",
                          }}
                          transition={{
                            duration: 1,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="w-full h-[260px] object-cover rounded-3xl"
                        />
                      </AnimatePresence>

                      {/* LEFT BUTTON */}
                      <button
                        onClick={prevProject}
                        className="absolute left-4 top-1/2 
                        -translate-y-1/2 w-12 h-12
                        rounded-full bg-black/60
                        border border-green-400/30
                        text-white text-2xl
                        backdrop-blur-md"
                      >
                        ←
                      </button>

                      {/* RIGHT BUTTON */}
                      <button
                        onClick={nextProject}
                        className="absolute right-4 top-1/2 
                        -translate-y-1/2 w-12 h-12
                        rounded-full bg-black/60
                        border border-green-400/30
                        text-white text-2xl
                        backdrop-blur-md"
                      >
                        →
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={projects[currentProject].title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.5 }}
                        className="mt-6"
                      >
                        <h2 className="text-3xl text-white font-bold mb-3">
                          {projects[currentProject].title}
                        </h2>

                        <p className="text-gray-400 leading-7">
                          {projects[currentProject].desc}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 🔥 CONTACT */}
            <AnimatePresence mode="wait">
              {section === "contact" && (
                <motion.div
                  key="contact"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 z-40
                  flex items-center justify-center"
                >
                  <div
                    className="w-[500px]
                    backdrop-blur-xl bg-black/30
                    border border-green-400/20
                    rounded-3xl p-10
                    text-center
                    shadow-[0_0_40px_rgba(34,197,94,0.2)]"
                  >
                    <h2 className="text-5xl font-bold text-green-400 mb-6">
                      CONTACT
                    </h2>

                    <p className="text-gray-300 text-lg mb-4">
                      Let's build something amazing together.
                    </p>

                   <div className="space-y-5 mt-8 text-left">

  <div className="flex items-center gap-4 text-white text-lg">
    <span className="text-green-400 text-2xl">✉</span>
    <span>chermaneswar@gmail.com</span>
  </div>

  <div className="flex items-center gap-4 text-white text-lg">
    <span className="text-green-400 text-2xl">☎</span>
    <span>+91 93452 49727</span>
  </div>

  <div className="flex items-center gap-4 text-white text-lg">
    <span className="text-green-400 text-2xl">📍</span>
    <span>Tirunelveli, Tamil Nadu, India</span>
  </div>

  <div className="flex items-center gap-4 text-white text-lg">
    <span className="text-green-400 text-2xl">💻</span>
    <a
      href="https://github.com/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-green-400 transition"
    >
      github.com/yourusername
    </a>
  </div>

  <div className="flex items-center gap-4 text-white text-lg">
    <span className="text-green-400 text-2xl">🔗</span>
    <a
      href="https://linkedin.com/in/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-green-400 transition"
    >
      linkedin.com/in/yourusername
    </a>
  </div>
</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 🔥 RESUME PANEL */}
          <AnimatePresence>
            {openResume && (
              <motion.div
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 right-0 w-[420px] h-full z-50
                bg-black/90 backdrop-blur-xl
                border-l border-green-400/20
                shadow-[-10px_0_40px_#22c55e]"
              >
                <div className="flex justify-between p-4 border-b border-green-400/20">
                  <h2 className="text-green-400">
                    RESUME SYSTEM
                  </h2>

                  <button
                    onClick={() => setOpenResume(false)}
                    className="text-red-400"
                  >
                    ✕
                  </button>
                </div>

                <iframe
                  src="/resume.pdf"
                  className="w-full h-full"
                  title="resume"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
}