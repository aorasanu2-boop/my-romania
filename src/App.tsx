import { AppProvider } from "./lib/store";
import { useRoute } from "./lib/router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SEOProvider } from "./components/SEO";
import { HomePage } from "./pages/HomePage";
import { MapPage } from "./pages/MapPage";
import { ExplorePage } from "./pages/ExplorePage";
import { DestinationPage } from "./pages/DestinationPage";
import { ItineraryPage } from "./pages/ItineraryPage";
import { RoutesPage } from "./pages/RoutesPage";
import { RouteDetailPage } from "./pages/RouteDetailPage";
import { ExperiencesPage } from "./pages/ExperiencesPage";
import { GastronomyPage } from "./pages/GastronomyPage";
import { ToolsPage } from "./pages/ToolsPage";
import { HotelsPage } from "./pages/HotelsPage";
import { RestaurantsPage } from "./pages/RestaurantsPage";
import { EventsPage } from "./pages/EventsPage";
import { ProductsPage } from "./pages/ProductsPage";
import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";
import { AccountPage } from "./pages/AccountPage";
import { PartnerPage } from "./pages/PartnerPage";
import { PartnerNewPage } from "./pages/PartnerNewPage";
import { AdminPage } from "./pages/AdminPage";
import { AssistantPage } from "./pages/AssistantPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { SourcesPage } from "./pages/SourcesPage";
import { EditorialPolicyPage } from "./pages/EditorialPolicyPage";
import { AffiliateDisclosurePage } from "./pages/AffiliateDisclosurePage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { BlogListPage } from "./pages/BlogListPage";
import { BlogArticlePage } from "./pages/BlogArticlePage";

function Router() {
  const route = useRoute();
  const page = (() => {
    switch (route.name) {
      case "home": return <HomePage />;
      case "map": return <MapPage />;
      case "explore": return <ExplorePage />;
      case "destination": return <DestinationPage slug={route.slug} />;
      case "itinerary": return <ItineraryPage />;
      case "routes": return <RoutesPage />;
      case "route": return <RouteDetailPage slug={route.slug} />;
      case "experiences": return <ExperiencesPage tab={route.tab} />;
      case "gastronomy": return <GastronomyPage />;
      case "tools": return <ToolsPage />;
      case "hotels": return <HotelsPage />;
      case "restaurants": return <RestaurantsPage />;
      case "events": return <EventsPage />;
      case "marketplace": return <ProductsPage />;
      case "signin": return <SignInPage />;
      case "signup": return <SignUpPage />;
      case "account": return <AccountPage />;
      case "partner": return <PartnerPage />;
      case "partner-new": return <PartnerNewPage kind="destination" />;
      case "admin": return <AdminPage />;
      case "assistant": return <AssistantPage />;
      case "about": return <AboutPage />;
      case "contact": return <ContactPage />;
      case "sources": return <SourcesPage />;
      case "editorial-policy": return <EditorialPolicyPage />;
      case "affiliate-disclosure": return <AffiliateDisclosurePage />;
      case "privacy-policy": return <PrivacyPolicyPage />;
      case "blog": return <BlogListPage />;
      case "blog-article": return <BlogArticlePage slug={route.slug} />;
    }
  })();
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{page}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <SEOProvider>
        <Router />
      </SEOProvider>
    </AppProvider>
  );
}
