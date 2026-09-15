import { Navigate, Route, Routes, useParams } from 'react-router-dom';

import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import FloatingWhatsApp from './Components/FloatingWhatsApp';
import MobileActionBar from './Components/MobileActionBar';

import Home from './Pages/Home';
import Projects from './Pages/Projects';
import ProjectPage from './Pages/ProjectPage';
import ProjectVideos from './Pages/ProjectVideos';
import IndHouses from './Pages/IndHouses';
import About from './Pages/About';
import Locations from './Pages/Locations';
import LocationPage from './Pages/LocationPage';
import PropertyGuide from './Pages/PropertyGuide';
import ArticlePage from './Pages/ArticlePage';
import Contact from './Pages/Contact';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import Terms from './Pages/Terms';
import Blogs from './Pages/Blogs';
import BlogDetail from './Pages/Blogdetail';
import AdminLogin from './Pages/AdminLogin';
import AdminBlogs from './Pages/AdminBlogs';
import NotFound from './Pages/NotFound';

import {
  LEGACY_PROJECT_CITY_PATHS,
  LEGACY_PROJECT_PATHS,
} from './data/projects';

/* Old one-segment project URLs (/projects/aero-connect) now live at
   /projects/:city/:slug, so redirect them instead of 404-ing. */
const LegacyProjectRedirect = () => {
  const { slug } = useParams();
  const target = LEGACY_PROJECT_PATHS[slug];

  return target ? <Navigate to={target} replace /> : <NotFound />;
};

/* A project whose city segment changed after its district was checked
   against the official project page. The old two-segment URL still
   resolves so existing links and bookmarks do not 404. */
const LegacyCityRedirects = () =>
  Object.entries(LEGACY_PROJECT_CITY_PATHS).map(([from, to]) => (
    <Route key={from} path={from} element={<Navigate to={to} replace />} />
  ));

const App = () => {
  return (
    /* pb-action-bar reserves the height of the fixed mobile action bar
       so the last row of the footer is never sitting underneath it. The
       utility is a no-op from `sm` up, where the bar is not rendered. */
    <div className="pb-action-bar flex min-h-screen w-full max-w-full overflow-x-hidden flex-col bg-brand-canvas">
      <ScrollToTop />
      {/* Each page renders its own <main>, so this wrapper stays a div. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <div id="main-content" className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/videos" element={<ProjectVideos />} />
          <Route path="/projects/videos/:slug" element={<ProjectVideos />} />
          <Route path="/projects/independent-houses" element={<IndHouses />} />
          <Route path="/projects/independent-houses/:slug" element={<IndHouses />} />
          {/* Resale Plots was removed from the site on 2026-09-08. The
              paths are kept as redirects rather than deleted outright:
              they were indexable and are in the wild, so 404ing them
              would strand real inbound links. They now land on the
              projects list. A matching 301 is emitted into dist/_redirects
              so the edge does it properly, not just the client. */}
          <Route path="/projects/resale-plots" element={<Navigate to="/projects" replace />} />
          <Route path="/projects/resale-plots/:slug" element={<Navigate to="/projects" replace />} />
          {LegacyCityRedirects()}
          <Route path="/projects/:city/:slug" element={<ProjectPage />} />
          <Route path="/projects/:slug" element={<LegacyProjectRedirect />} />
          <Route path="/project-videos" element={<Navigate to="/projects/videos" replace />} />
          <Route path="/ind-houses" element={<Navigate to="/projects/independent-houses" replace />} />
          <Route path="/resale-plots" element={<Navigate to="/projects" replace />} />
          {/* Both are top-level routes rather than /projects/* so the
              two-segment project matcher above cannot swallow them. */}
          <Route path="/about" element={<About />} />
          <Route path="/locations" element={<Locations />} />
          {/* The state hub and the three district hubs share one
              template; LocationPage renders <NotFound /> for a slug
              that is not a real location, so /locations/anything
              cannot answer 200 with an empty shell. */}
          <Route path="/locations/:slug" element={<LocationPage />} />
          <Route path="/property-guide" element={<PropertyGuide />} />
          <Route path="/property-guide/:slug" element={<ArticlePage />} />
          <Route path="/resources" element={<Navigate to="/property-guide" replace />} />
          <Route path="/contact" element={<Contact />} />
          {/* Legal routes */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/terms-and-conditions" element={<Navigate to="/terms" replace />} />
          {/* Blog & Admin routes */}
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/blog/*" element={<BlogDetail />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
          <Route path="/admin/blogs" element={<AdminBlogs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      {/* Two presentations of the same quick contact, never both at
          once: phones get the three-up action bar pinned to the bottom
          of the screen, tablet and desktop keep the floating WhatsApp
          button. <FloatingWhatsApp> hides itself below `sm`. */}
      <MobileActionBar />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
