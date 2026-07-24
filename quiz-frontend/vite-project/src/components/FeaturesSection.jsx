import React from "react";
import FeatureCard from "./FeatureCard";

function FeaturesSection() {
  const features = [
    { title: "Custom Quizzes", description: "Create quizzes with multiple formats." },
    { title: "Analytics", description: "Track performance of each quiz easily." },
    { title: "Sharing", description: "Share quizzes via link with friends." },
  ];

  return (
    <section className="features-section">
      {features.map((f, idx) => (
        <FeatureCard key={idx} title={f.title} description={f.description} />
      ))}
    </section>
  );
}

export default FeaturesSection;
