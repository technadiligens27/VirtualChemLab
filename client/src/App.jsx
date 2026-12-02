
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./App.css";

import Loader01 from "./UI/Loader01/Loader01.jsx";
import LandingPage from "./UI/LandingPage/LandingPage.jsx";

const DesktopApp = lazy(() =>
  import("./DesktopApp/DesktopApp.jsx")
);

function App() {
  return (
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />}/>
        {/* 3D Chemistry Lab */}
        <Route path="/lab" element={
            <main className="lab-screen">
              <div className="lab-view">
                <Suspense fallback={<Loader01 />}>
                  <DesktopApp />
                </Suspense>
              </div>
            </main>
          }
        />
      </Routes>
  );
}

export default App;
