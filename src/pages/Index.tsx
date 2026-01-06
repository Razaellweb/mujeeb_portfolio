import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProjectCard from "@/components/ProjectCard";
import { getFeaturedProjects } from "@/data/projects";
import heroArchitecture from "@/assets/hero-architecture.jpg";
import heroModernHome from "@/assets/hero-modern-home.jpg";
import heroCommercial from "@/assets/hero-commercial.jpg";
import heroInterior from "@/assets/hero-interior.jpg";
import potrait from "@/assets/mujeeb.jpg";

const Index = () => {
  const featuredProjects = getFeaturedProjects();

  const heroImages = [
    { src: heroArchitecture, alt: "Modern minimalist architecture" },
    { src: heroModernHome, alt: "Contemporary residential design" },
    { src: heroCommercial, alt: "Commercial office building" },
    { src: heroInterior, alt: "Minimalist interior space" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Carousel className="absolute inset-0" opts={{ loop: true }}>
          <CarouselContent>
            {heroImages.map((image, index) => (
              <CarouselItem key={index}>
                <div className="relative h-screen">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-8" />
          <CarouselNext className="right-8" />
        </Carousel>

        <div className="relative z-10 text-center section-padding">
          <div className="inline-block bg-black/70 rounded-lg px-8 py-6 shadow-lg">
            <h1 className="text-display mb-6 font-light text-white drop-shadow-lg">
              Adeleke Mujeeb
              <br />
              Architect Portfolio
            </h1>
            <p className="text-subhead mb-8 max-w-2xl mx-auto text-white drop-shadow-md">
              Welcome to my personal portfolio. I am Adeleke Mujeeb, an architect passionate about creating innovative, sustainable, and functional spaces that inspire and serve communities.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link to="/portfolio">
                View Portfolio
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white bg-black/20 hover:bg-white hover:text-primary backdrop-blur-sm"
            >
              <Link to="/contact">Contact</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 section-padding bg-card">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-headline mb-6">About Me</h2>
              <p className="text-body mb-6 text-muted-foreground">
                I am Adeleke Mujeeb, an architect dedicated to purposeful simplicity and contextual design. My work is driven by a belief in the power of architecture to improve lives and create lasting value.
              </p>
              <p className="text-body text-muted-foreground">
                Every project is an opportunity to blend creativity, sustainability, and functionality. I approach each design with a commitment to excellence and a respect for the unique needs of my clients and their environments.
              </p>
            </div>
            <div className="bg-muted aspect-square rounded-sm">
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <img
                  src={potrait}
                  alt="Adeleke Mujeeb Portrait"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-4">Selected Work</h2>
            <p className="text-subhead max-w-2xl mx-auto">
              A curated selection of my recent projects showcasing my
              commitment to modern minimalist design principles.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/portfolio">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
