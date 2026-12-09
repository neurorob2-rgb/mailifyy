import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <Navbar />

        <div className="page-content">
          {children}
        </div>

        {/* FOOTER */}
        <footer className="app-footer">
          <p>
            © 2026 MAILIFYY. All rights reserved.
            <span> A unit of NEUROSIL AI TECHNO LLP.</span>
          </p>
        </footer>

      </main>

    </div>
  );
}

export default MainLayout;