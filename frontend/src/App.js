import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Homepage } from "@/pages/Homepage";
import { FeaturesPage } from "@/pages/FeaturesPage";
import { RoadmapPage } from "@/pages/RoadmapPage";
import { PricingPage } from "@/pages/PricingPage";
import { AboutPage } from "@/pages/AboutPage";
import { FAQPage } from "@/pages/FAQPage";
import { BlogPage } from "@/pages/BlogPage";
import { ContactPage } from "@/pages/ContactPage";
import { HashtagGenerator } from "@/pages/HashtagGenerator";
import { 
  ContentCalendar, 
  CaptionWriter, 
  ImageResizer, 
  VideoTrimmer, 
  EngagementCalculator, 
  AIPostGenerator 
} from "@/pages/ToolPages";
import {
  BestTimeDemo,
  UTMBuilder,
  HookGenerator,
  PostIdeas
} from "@/pages/AdditionalTools";
import { 
  PrivacyPolicy, 
  TermsOfService, 
  AcceptableUse, 
  SubProcessors, 
  DPA 
} from "@/pages/LegalPages";
import { ENABLE_ANALYTICS, GA4_ID, META_PIXEL_ID } from "@/config/analytics";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    if (ENABLE_ANALYTICS) {
      if (typeof window.gtag !== 'undefined') {
        window.gtag('config', GA4_ID);
      }
      
      if (typeof window.fbq !== 'undefined') {
        window.fbq('init', META_PIXEL_ID);
        window.fbq('track', 'PageView');
      }
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        <Route path="/tools/hashtag-generator" element={<HashtagGenerator />} />
        <Route path="/tools/content-calendar" element={<ContentCalendar />} />
        <Route path="/tools/caption-writer" element={<CaptionWriter />} />
        <Route path="/tools/image-resizer" element={<ImageResizer />} />
        <Route path="/tools/video-trimmer" element={<VideoTrimmer />} />
        <Route path="/tools/engagement-calculator" element={<EngagementCalculator />} />
        <Route path="/tools/ai-post-generator" element={<AIPostGenerator />} />
        <Route path="/tools/best-time-demo" element={<BestTimeDemo />} />
        <Route path="/tools/utm-builder" element={<UTMBuilder />} />
        <Route path="/tools/hook-generator" element={<HookGenerator />} />
        <Route path="/tools/post-ideas" element={<PostIdeas />} />
        
        <Route path="/legal/privacy" element={<PrivacyPolicy />} />
        <Route path="/legal/terms" element={<TermsOfService />} />
        <Route path="/legal/acceptable-use" element={<AcceptableUse />} />
        <Route path="/legal/sub-processors" element={<SubProcessors />} />
        <Route path="/legal/dpa" element={<DPA />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
