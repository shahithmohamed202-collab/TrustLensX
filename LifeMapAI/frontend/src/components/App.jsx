import "./App.css";
import { lazy, Suspense } from "react";
import RoutePlanner from "./components/RoutePlanner";
import SmoothScroll from "./components/SmoothScroll";
import FloatingNavbar from "./components/FloatingNavbar";
import Sidebar from "./components/Sidebar";
import HomeSection from "./components/HomeSection";
import TravelRank from "./components/TravelRank";
import AnimatedBackground from "./components/AnimatedBackground";

const AITravelAssistant = lazy(() => import("./components/AITravelAssistant"));
const BudgetCalculator = lazy(() => import("./components/BudgetCalculator"));
const TravelRecommendations = lazy(() => import("./components/TravelRecommendations"));
const TravelCommandCenter = lazy(() => import("./components/TravelCommandCenter"));
const TravelInsights = lazy(() => import("./components/TravelInsights"));
const AchievementWall = lazy(() => import("./components/AchievementWall"));
const FuelPredictor = lazy(() => import("./components/FuelPredictor"));
const SOSPanel = lazy(() => import("./components/SOSPanel"));
const Leaderboard = lazy(() => import("./components/Leaderboard"));
const TravelServices = lazy(() => import("./components/TravelServices"));
const Stats = lazy(() => import("./components/Stats"));
const TravelGoals = lazy(() => import("./components/TravelGoals"));
const TravelDNA = lazy(() => import("./components/TravelDNA"));
const RiderAnalytics = lazy(() => import("./components/RiderAnalytics"));
const ClimatePanel = lazy(() => import("./components/ClimatePanel"));
const SmartNavigator = lazy(() => import("./components/SmartNavigator"));
const TravelCalculator = lazy(() => import("./components/TravelCalculator"));
const ProgressRing = lazy(() => import("./components/ProgressRing"));
const TravelAI = lazy(() => import("./components/TravelAI"));
const LocationTracker = lazy(() => import("./components/LocationTracker"));
const EarthGlobe = lazy(() => import("./components/EarthGlobe"));
const CommandCenter = lazy(() => import("./components/CommandCenter"));
const BucketList = lazy(() => import("./components/BucketList"));
const XPSystem = lazy(() => import("./components/XPSystem"));
const TravelProgress = lazy(() => import("./components/TravelProgress"));
const Trips = lazy(() => import("./components/Trips"));
const TripHistory = lazy(() => import("./components/TripHistory"));
const AboutProject = lazy(() => import("./components/AboutProject"));
const DeveloperCard = lazy(() => import("./components/DeveloperCard"));
const ProjectLinks = lazy(() => import("./components/ProjectLinks"));
const Dashboard = lazy(() => import("./components/Dashboard"));
const TravelAnalytics = lazy(() => import("./components/TravelAnalytics"));
const IndiaTravelMap = lazy(() => import("./components/IndiaTravelMap"));
const TravelJournal = lazy(() => import("./components/TravelJournal"));
const CarbonTracker = lazy(() => import("./components/CarbonTracker"));

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <AnimatedBackground />
        <FloatingNavbar />
        <SmoothScroll />
        <HomeSection />
        <RoutePlanner />
        <TravelRank />

        <Suspense fallback={<div className="loading-card">Loading travel insights...</div>}>
          <AITravelAssistant />
          <BudgetCalculator />
          <TravelRecommendations />
          <TravelCommandCenter />
          <TravelInsights />
        </Suspense>

        <Suspense fallback={<div className="loading-card">Loading dashboard tools...</div>}>
          <Dashboard />
          <TravelAnalytics />
          <IndiaTravelMap />
          <TravelJournal />
          <CarbonTracker />
        </Suspense>

        <Suspense fallback={<div className="loading-card">Loading exploration tools...</div>}>
          <AchievementWall />
          <FuelPredictor />
          <SOSPanel />
          <Leaderboard />
          <TravelServices />
          <Stats />
          <TravelGoals />
          <TravelDNA />
          <RiderAnalytics />
        </Suspense>

        <Suspense fallback={<div className="loading-card">Loading navigator and travel utilities...</div>}>
          <ClimatePanel />
          <SmartNavigator />
          <TravelCalculator />
          <ProgressRing />
          <TravelAI />
          <LocationTracker />
          <EarthGlobe />
          <CommandCenter />
          <BucketList />
          <XPSystem />
          <TravelProgress />
          <Trips />
          <TripHistory />
          <AboutProject />
          <DeveloperCard />
          <ProjectLinks />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
