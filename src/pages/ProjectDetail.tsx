import { useParams, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { getProjectById } from "@/data/projects";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  
  if (!id) {
    return <Navigate to="/portfolio" replace />;
  }

  const project = getProjectById(id);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <div className="min-h-screen pt-24">
      {/* Back Button */}
      <section className="py-8 section-padding">
        <div className="container-wide">
          <Button asChild variant="ghost">
            <Link to="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
        </div>
      </section>

      {/* Hero Image */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="aspect-[16/9] bg-muted rounded-sm overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="py-16 section-padding">
        <div className="container-narrow">
          {/* Header */}
          <div className="mb-12">
            <div className="mb-4">
              <span className="text-sm font-medium text-accent-foreground bg-accent px-3 py-1 rounded">
                {project.type}
              </span>
            </div>
            <h1 className="text-display mb-4">{project.title}</h1>
            <p className="text-subhead mb-6">{project.location}</p>
          </div>

          {/* Concept */}
          <div className="mb-16">
            <h2 className="text-headline mb-6">Project Concept</h2>
            <p className="text-body text-muted-foreground text-lg leading-relaxed">
              {project.concept}
            </p>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 section-padding bg-card">
        <div className="container-wide">
          <h2 className="text-headline mb-12 text-center">Project Gallery</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {project.images.map((image, index) => (
              <div key={index} className="aspect-[4/3] bg-muted rounded-sm overflow-hidden">
                <img
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-full object-cover hover-lift"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;