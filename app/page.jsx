// app/page.jsx
import HeroSection from "../components/home/HeroSection";
import CompanyInfoSection from "../components/home/CompanyInfoSection";
import RoadmapSection from "../components/home/RoadmapSection";
import PortfolioSection from "../components/home/PortfolioSection";
import NftSection from "../components/home/NftSection";
import ReserveValidationSection from "../components/home/ReserveValidationSection";
import AddressValidationSection from "../components/home/AddressValidationSection";
import PolicySection from "../components/home/PolicySection";
import CompanyPolicySection from "../components/home/CompanyPolicySection";
import SocialMediaSection from "../components/home/SocialMediaSection";
import UpdatesSection from "../components/home/UpdatesSection";
import ValidationsSection from "../components/home/ValidationsSection";
import TroupeIncSection from "../components/home/TroupeIncSection";
import ZigZagSection from "../components/home/ZigZagSection";
import SignupForm from "../components/home/SignupForm";
import AnimatedBackground from "../components/home/AnimatedBackground";
import CoinStats from "../components/home/CoinStats";
import LiveCryptospaceTracker from "../components/home/LiveCryptospaceTracker";
import CryptospaceTracker from "../components/home/CryptospaceTracker";
import LiveTransactionTracker from "../components/home/LiveTransactionTracker";
import LiveTransactionFeed from "../components/home/LiveTransactionFeed";
import TransactionTracker from "../components/home/TransactionTracker";

export default function HomePage() {
  return (
    <main>
      <AnimatedBackground />
      <HeroSection />
      <CompanyInfoSection />
      <RoadmapSection />
      <PortfolioSection />
      <NftSection />
      <ReserveValidationSection />
      <AddressValidationSection />
      <PolicySection />
      <CompanyPolicySection />
      <SocialMediaSection />
      <UpdatesSection />
      <ValidationsSection />
      <TroupeIncSection />
      <ZigZagSection />
      <SignupForm />
      <CoinStats />
      <LiveCryptospaceTracker />
      <CryptospaceTracker />
      <LiveTransactionTracker />
      <LiveTransactionFeed />
      <TransactionTracker />
    </main>
  );
}
