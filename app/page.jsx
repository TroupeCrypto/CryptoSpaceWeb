import CoinTicker from "../components/global/CoinTicker";
import HeroSection from "../components/homepage/HeroSection";
import CompanyInfoSection from "../components/homepage/CompanyInfoSection";
import RoadmapSection from "../components/homepage/RoadmapSection";
import PortfolioSection from "../components/homepage/PortfolioSection";
import NftSection from "../components/homepage/NftSection";
import ReserveValidationSection from "../components/homepage/ReserveValidationSection";
import AddressValidationSection from "../components/homepage/AddressValidationSection";
import PolicySection from "../components/homepage/PolicySection";
import CompanyPolicySection from "../components/homepage/CompanyPolicySection";
import SocialMediaSection from "../components/homepage/SocialMediaSection";
import UpdatesSection from "../components/homepage/UpdatesSection";
import ValidationsSection from "../components/homepage/ValidationsSection";
import TroupeIncSection from "../components/homepage/TroupeIncSection";
import ZigZagSection from "../components/homepage/ZigZagSection";
import SignupForm from "../components/homepage/SignupForm";
import AnimatedBackground from "../components/homepage/AnimatedBackground";
import CoinStats from "../components/homepage/CoinStats";
import LiveCryptospaceTracker from "../components/homepage/LiveCryptospaceTracker";
import CryptospaceTracker from "../components/homepage/CryptospaceTracker";
import LiveTransactionTracker from "../components/homepage/LiveTransactionTracker";
import LiveTransactionFeed from "../components/homepage/LiveTransactionFeed";
import TransactionTracker from "../components/homepage/TransactionTracker";

export default function HomePage() {
  return (
    <main>
      {/* TRC Live Ticker */}
      <CoinTicker />

      {/* Hero Section */}
      <HeroSection />

      {/* Signup Section */}
      <SignupForm />

      {/* Updates Section */}
      <UpdatesSection />
      
      <AnimatedBackground />
      <CompanyInfoSection />
      <RoadmapSection />
      <PortfolioSection />
      <NftSection />
      <ReserveValidationSection />
      <AddressValidationSection />
      <PolicySection />
      <CompanyPolicySection />
      <SocialMediaSection />
      <ValidationsSection />
      <TroupeIncSection />
      <ZigZagSection />
      <CoinStats />
      <LiveCryptospaceTracker />
      <CryptospaceTracker />
      <LiveTransactionTracker />
      <LiveTransactionFeed />
      <TransactionTracker />
    </main>
  );
}
