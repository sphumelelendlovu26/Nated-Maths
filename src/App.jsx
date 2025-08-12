import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import WelcomePage from "./components/WelcomePage";
import N4Component from "./components/N4Component";
import N5Component from "./components/N5Component";
import N6Component from "./components/N6Component";
import { motion, AnimatePresence } from "framer-motion";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <WelcomePage />
            </PageWrapper>
          }
        />
        <Route
          path="n4"
          element={
            <PageWrapper>
              <N4Component />
            </PageWrapper>
          }
        />
        <Route
          path="n5"
          element={
            <PageWrapper>
              <N5Component />
            </PageWrapper>
          }
        />
        <Route
          path="n6"
          element={
            <PageWrapper>
              <N6Component />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      style={{ height: "100%", overflow: "hidden" }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
