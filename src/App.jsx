import Header   from "./components/Header";
import Accueil  from "./components/Accueil";
import Services from "./components/Services";
import Chambres from "./components/Chambres";
import Contact  from "./components/Contact";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <Accueil />
        <Services />
        <Chambres />
        <Contact />
      </main>
    </>
  );
}

export default App;