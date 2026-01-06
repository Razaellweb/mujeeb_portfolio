import ProjectCard from "@/components/ProjectCard";
import { exteriors, interiors, projects } from "@/data/projects";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Portfolio = () => {
  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 section-padding bg-card">
        <div className="container-wide">
          <h1 className="text-display mb-6">Portfolio</h1>
          <p className="text-subhead max-w-3xl">
            A comprehensive collection of my architectural projects, spanning 
            residential, commercial, and cultural work. Each project reflects 
            my commitment to modern minimalist design principles.
          </p>
        </div>
      </section>

      {/* Portfolio Tabs */}
      <section className="py-16 section-padding">
        <div className="container-wide">
          <Tabs defaultValue="full" className="w-full">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="w-full overflow-x-auto">
                <TabsList className="min-w-max">
                  <TabsTrigger value="full">Full Projects</TabsTrigger>
                  <TabsTrigger value="exterior">Exterior Renders</TabsTrigger>
                  <TabsTrigger value="interior">Interior Renders</TabsTrigger>
                  {/* <TabsTrigger value="product">Product Designs</TabsTrigger> */}
                </TabsList>
              </div>
            </div>

            <TabsContent value="full">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="exterior">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {exteriors.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="interior">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {interiors.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="product">
              <div className="rounded-sm border bg-card p-10 text-center">
                <h3 className="text-headline mb-2">Product Designs</h3>
                <p className="text-muted-foreground">
                  Product and furniture explorations will be displayed here.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;