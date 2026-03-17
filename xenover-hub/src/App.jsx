import React from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AdminPanel from "./components/AdminPanel";
import {
  AboutPage,
  AdminLoginPage,
  AIServicesPage,
  ContactPage,
  CoursesPage,
  FAQPage,
  HomePage,
  ItemDetailPage,
  MaintenancePage,
  MarketplacePage,
  ProductsPage,
  SiteShell,
  SoftwarePage
} from "./components/PublicSite";
import { fetchSiteContent, saveSiteContent } from "./lib/api";
import {
  getCurrentUser,
  getUserToken,
  initIdentity,
  isAdminUser,
  logoutIdentity,
  offIdentity,
  onIdentity,
  openIdentity
} from "./lib/auth";
import { cloneDefaultContent } from "./lib/defaultContent";

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loader-ring" />
      <p>Loading Xenover Hub...</p>
    </div>
  );
}

function useDocumentMeta(siteContent) {
  const location = useLocation();

  React.useEffect(() => {
    const siteTitle = siteContent?.seoSettings?.defaultSiteTitle || "Xenover Hub";
    const path = location.pathname;
    let title = siteTitle;
    let description =
      siteContent?.seoSettings?.homepageMetaDescription ||
      "Premium courses, digital products, software tools, and AI services.";

    if (path === "/") {
      title = siteContent?.seoSettings?.homepageMetaTitle || title;
    } else if (path.startsWith("/courses")) {
      title = `Courses | ${siteTitle}`;
    } else if (path.startsWith("/digital-products")) {
      title = `Digital Products | ${siteTitle}`;
    } else if (path.startsWith("/software")) {
      title = `Software | ${siteTitle}`;
    } else if (path.startsWith("/ai-services")) {
      title = `AI Services | ${siteTitle}`;
    } else if (path.startsWith("/marketplace")) {
      title = `Marketplace | ${siteTitle}`;
    } else if (path.startsWith("/about")) {
      title = `About | ${siteTitle}`;
    } else if (path.startsWith("/faq")) {
      title = `FAQ | ${siteTitle}`;
    } else if (path.startsWith("/contact")) {
      title = `Contact | ${siteTitle}`;
    } else if (path.startsWith("/admin")) {
      title = `Admin | ${siteTitle}`;
    }

    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [location.pathname, siteContent]);
}

function AppRoutes() {
  const [siteContent, setSiteContent] = React.useState(cloneDefaultContent());
  const [loading, setLoading] = React.useState(true);
  const [user, setUser] = React.useState(getCurrentUser());
  const [saving, setSaving] = React.useState(false);
  const [saveStatus, setSaveStatus] = React.useState(null);
  const location = useLocation();

  useDocumentMeta(siteContent);

  React.useEffect(() => {
    let mounted = true;
    initIdentity();

    fetchSiteContent().then((data) => {
      if (mounted) {
        setSiteContent(data);
        setLoading(false);
      }
    });

    const onLogin = (nextUser) => setUser(nextUser || getCurrentUser());
    const onLogoutHandler = () => setUser(null);
    const onInit = (nextUser) => setUser(nextUser || getCurrentUser());

    onIdentity("login", onLogin);
    onIdentity("logout", onLogoutHandler);
    onIdentity("init", onInit);

    return () => {
      mounted = false;
      offIdentity("login", onLogin);
      offIdentity("logout", onLogoutHandler);
      offIdentity("init", onInit);
    };
  }, []);

  React.useEffect(() => {
    if (!saveStatus) return;
    const timer = window.setTimeout(() => setSaveStatus(null), 3200);
    return () => window.clearTimeout(timer);
  }, [saveStatus]);

  const saveAll = async (nextContent = siteContent) => {
    try {
      setSaving(true);
      const token = getUserToken();
      if (!token) {
        throw new Error("No admin token found. Please log in again.");
      }
      const saved = await saveSiteContent(nextContent, token);
      setSiteContent(saved);
      setSaveStatus({ type: "success", message: "Changes saved successfully." });
    } catch (error) {
      setSaveStatus({ type: "error", message: error.message || "Save failed." });
      throw error;
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logoutIdentity();
    setUser(null);
    setSaveStatus({ type: "success", message: "Logged out successfully." });
  };

  const isAdmin = isAdminUser(user);
  const inAdminRoute = location.pathname.startsWith("/admin");

  if (loading) return <LoadingScreen />;

  if (siteContent.maintenanceMode.enabled && !inAdminRoute && location.pathname !== "/admin-login") {
    return <MaintenancePage siteContent={siteContent} />;
  }

  return (
    <Routes>
      <Route
        path="/admin-login"
        element={
          <AdminLoginPage
            siteContent={siteContent}
            onLoginClick={() => openIdentity("login")}
            user={user}
            isAdmin={isAdmin}
          />
        }
      />

      <Route
        path="/admin"
        element={
          isAdmin ? (
            <AdminPanel
              siteContent={siteContent}
              setSiteContent={setSiteContent}
              onSave={saveAll}
              saving={saving}
              saveStatus={saveStatus}
              user={user}
              onLogout={handleLogout}
            />
          ) : (
            <Navigate to="/admin-login" replace />
          )
        }
      />

      <Route
        path="*"
        element={
          <SiteShell siteContent={siteContent}>
            <Routes>
              <Route path="/" element={<HomePage siteContent={siteContent} />} />
              <Route path="/marketplace" element={<MarketplacePage siteContent={siteContent} />} />
              <Route path="/courses" element={<CoursesPage siteContent={siteContent} />} />
              <Route path="/digital-products" element={<ProductsPage siteContent={siteContent} />} />
              <Route path="/software" element={<SoftwarePage siteContent={siteContent} />} />
              <Route path="/ai-services" element={<AIServicesPage siteContent={siteContent} />} />
              <Route path="/about" element={<AboutPage siteContent={siteContent} />} />
              <Route path="/faq" element={<FAQPage siteContent={siteContent} />} />
              <Route path="/contact" element={<ContactPage siteContent={siteContent} />} />
              <Route path="/item/:type/:slug" element={<ItemDetailPage siteContent={siteContent} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </SiteShell>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}