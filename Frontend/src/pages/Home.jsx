import React, { Suspense, lazy } from "react";

import HeroSection from "../components/HeroSection";
import HowWeWork from "../components/HowWeWork";
import WhyChooseUs from "../components/WhyChooseUs";
import ProjectSection2 from "../components/ProjectSection2";
import VastuSection from "../components/VastuSection";

// Blueprint to About Transition
import BlueprintTransition from "../components/common/BlueprintTransition";

const DirectorSection = lazy(() =>
  import("../components/DirectorSection")
);

const ServiceSection = lazy(() =>
  import("../components/ServiceSection")
);

const TestimonialSection = lazy(() =>
  import("../components/TestimonialSection")
);

const BlogSection = lazy(() =>
  import("../components/BlogSection")
);

const Spinner = () => (
  <div className="flex justify-center items-center py-20">
    <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <HeroSection />

      {/* Blueprint to About Section Animation */}
      <BlueprintTransition />

      {/* Project Section */}
      <Suspense fallback={<Spinner />}>
        <ProjectSection2 />
      </Suspense>

      {/* Vastu Section */}
      <Suspense fallback={<Spinner />}>
        <VastuSection />
      </Suspense>

      {/* Services Section */}
      <Suspense fallback={<Spinner />}>
        <ServiceSection />
      </Suspense>

      {/* How We Work */}
      <Suspense fallback={<Spinner />}>
        <HowWeWork />
      </Suspense>

      {/* Director Section */}
      <Suspense fallback={<Spinner />}>
        <DirectorSection />
      </Suspense>

      {/* Why Choose Us */}
      <Suspense fallback={<Spinner />}>
        <WhyChooseUs />
      </Suspense>

      {/* Testimonials */}
      <Suspense fallback={<Spinner />}>
        <TestimonialSection />
      </Suspense>

      {/* Blog Section */}
      <Suspense fallback={<Spinner />}>
        <BlogSection />
      </Suspense>

    </div>
  );
}

export default Home;