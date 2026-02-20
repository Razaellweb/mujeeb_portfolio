import { useState } from "react";
import PDFViewerModal from "./PDFViewerModal";
import { ChevronDown, ChevronUp } from "lucide-react";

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
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    if (pdfUrl) {
      setShowPDF(true);
    }
  };

  const toggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const isLongDescription = description.length > 150;
  const displayDescription = isExpanded || !isLongDescription
    ? description
    : `${description.substring(0, 150)}...`;

  return (
    <>
      <article
        className="hover-lift focus-ring rounded-sm overflow-hidden cursor-pointer h-full flex flex-col"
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
        <div className="p-6 flex-grow flex flex-col">
          <div className="mb-2">
            <span className="text-sm font-medium text-accent-foreground bg-accent px-2 py-1 rounded">
              {type}
            </span>
          </div>
          <h3 className="text-headline mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">{location}</p>
          <div className="mt-auto">
            <p className="text-body text-muted-foreground leading-relaxed">
              {displayDescription}
            </p>
            {isLongDescription && (
              <button
                onClick={toggleExpand}
                className="mt-2 text-sm font-medium text-primary flex items-center hover:underline focus:outline-none"
              >
                {isExpanded ? (
                  <>
                    Read Less <ChevronUp className="ml-1 h-3 w-3" />
                  </>
                ) : (
                  <>
                    Read More <ChevronDown className="ml-1 h-3 w-3" />
                  </>
                )}
              </button>
            )}
          </div>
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
