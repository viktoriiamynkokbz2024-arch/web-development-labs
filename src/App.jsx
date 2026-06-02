import { useEffect, useState } from "react";

import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }, []);

  return (
    <div
      className={
        theme === "light"
          ? "min-h-screen bg-gray-100 p-6"
          : "min-h-screen bg-gray-900 text-white p-6"
      }
    >
      <div className="max-w-4xl mx-auto">

        <button
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Змінити тему
        </button>

        <Header />
        <Experience />
        <Education />
        <Reviews />
        <Footer />
        <ContactForm />

      </div>
    </div>
  );
}

export default App;