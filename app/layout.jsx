import './globals.css';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        <div className="layout-container">
          <Sidebar />
          <div className="main-content">
            <Navbar />
            <div className="page-content">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
