import { useState } from "react";
import PDFViewerModal from "./PDFViewerModal";

interface ProjectCardProps {
  id: string;
  title: string;
  type: string;
  location: string;
  image: string;
  description: string;
  pdfUrl?: string;
}

const ProjectCard = ({
  id,
  title,
  type,
  location,
  image,
  description,
  pdfUrl,
}: ProjectCardProps) => {
  const [showPDF, setShowPDF] = useState(false);

  const handleClick = () => {
    if (pdfUrl) {
      setShowPDF(true);
    }
  };

  return (
    <>
      <article
        className="hover-lift focus-ring rounded-sm overflow-hidden cursor-pointer"
        onClick={handleClick}
      >
        {/* Project Image */}
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Project Info */}
        <div className="p-6">
          <div className="mb-2">
            <span className="text-sm font-medium text-accent-foreground bg-accent px-2 py-1 rounded">
              {type}
            </span>
          </div>
          <h3 className="text-headline mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">{location}</p>
          <p className="text-body text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </article>

      {/* PDF Modal */}
      {showPDF && pdfUrl && (
        <PDFViewerModal
          pdfUrl={pdfUrl}
          title={title}
          onClose={() => setShowPDF(false)}
        />
      )}
    </>
  );
};

export default ProjectCard;
