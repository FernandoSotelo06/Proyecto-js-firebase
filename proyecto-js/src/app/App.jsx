import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AmbientBackdrop from "../components/ui/AmbientBackdrop";
import ThemeToggle from "../components/ui/ThemeToggle";
import Login from "../features/auth/Login";
import Slider from "../features/showcase/Slider";
import AboutAI from "../features/showcase/AboutAI";
import Gallery from "../features/showcase/Gallery";
import Forum from "../features/community/Forum";
import ContactForm from "../features/community/ContactForm";

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  if (loading) {
    return (
      <div className="loading-state" role="status" aria-live="polite">
        Cargando portal...
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app-shell">
      <div id="scroll-progress" aria-hidden="true" />
      <AmbientBackdrop />
      <Header userEmail={user.email} onSignOut={handleSignOut} />

      <main className="container main-content">
        <Slider />
        <AboutAI />
        <Gallery />

        <div className="community-grid">
          <Forum />
          <ContactForm />
        </div>
      </main>

      <Footer />
      <ThemeToggle />
    </div>
  );
};

export default App;
