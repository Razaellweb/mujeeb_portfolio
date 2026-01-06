import { CheckCircle } from "lucide-react";

const Services = () => {
  const services = [
    {
      title: "Residential Design",
      description: "Custom homes that balance modern aesthetics with functional living spaces, tailored to your lifestyle and site conditions.",
      features: [
        "Single-family homes",
        "Multi-family housing",
        "Home renovations & additions",
        "Interior space planning",
        "Sustainable design solutions"
      ]
    },
    {
      title: "Commercial Architecture",
      description: "Professional spaces that enhance productivity and reflect your brand identity through thoughtful design.",
      features: [
        "Office buildings",
        "Retail spaces",
        "Mixed-use developments",
        "Hospitality projects",
        "Adaptive reuse"
      ]
    },
    {
      title: "Cultural & Institutional",
      description: "Public and cultural spaces that serve communities while making a lasting architectural statement.",
      features: [
        "Museums & galleries",
        "Educational facilities",
        "Community centers",
        "Religious buildings",
        "Healthcare facilities"
      ]
    },
    {
      title: "Planning & Consulting",
      description: "Strategic architectural guidance from concept through completion, ensuring your vision becomes reality.",
      features: [
        "Site analysis & feasibility studies",
        "Zoning & permit assistance",
        "Design development",
        "Construction administration",
        "Project management"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 section-padding bg-card">
        <div className="container-narrow text-center">
          <h1 className="text-display mb-6">My Services</h1>
          <p className="text-subhead max-w-3xl mx-auto">
            From initial concept to final construction, I provide comprehensive architectural services that bring your vision to life with precision and elegance.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={index} className="bg-card p-8 rounded-lg">
                <h3 className="text-headline mb-4">{service.title}</h3>
                <p className="text-body text-muted-foreground mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-body">
                      <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 section-padding bg-card">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-4">My Process</h2>
            <p className="text-subhead">
              A collaborative approach that ensures every detail aligns with your vision.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We begin with understanding your needs, site conditions, and design aspirations."
              },
              {
                step: "02",
                title: "Concept",
                description: "Initial design concepts are developed, exploring spatial relationships and form."
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed design development with material selection and technical resolution."
              },
              {
                step: "04",
                title: "Delivery",
                description: "Construction documentation and administration to ensure design integrity."
              }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-light text-primary mb-4">{phase.step}</div>
                <h4 className="text-lg font-medium mb-3">{phase.title}</h4>
                <p className="text-body text-muted-foreground">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;