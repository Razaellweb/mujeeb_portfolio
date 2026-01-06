import potrait from "@/assets/mujeeb.jpg";


const About = () => {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-16 section-padding bg-card">
        <div className="container-narrow">
          <h1 className="text-display mb-8">About Adeleke Mujeeb</h1>
          <p className="text-subhead">
            Welcome to the personal portfolio of Adeleke Mujeeb, where thoughtful design meets purposeful architecture. Explore my journey, philosophy, and selected works.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 section-padding">
        <div className="container-narrow">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Biography */}
            <div className="md:col-span-2">
              <h2 className="text-headline mb-6">Adeleke Mujeeb</h2>
              <div className="space-y-6 text-body text-muted-foreground">
                <p>
                  My name is Adeleke Mujeeb, a recent graduate of Architecture from Obafemi Awolowo University, now beginning my Master’s program at the same institution. I approach design with calmness, curiosity, and a deep respect for the people who will eventually inhabit the spaces I create.
                </p>
                <p>
                  As a designer, I enjoy slowing down to observe patterns, emotions, and movement. I think about light, the user’s journey, the stories a space tells, and the balance between function and expression. My work reflects an analytical mind, an expressive hand, and a user-focused personality.
                </p>
                <p>
                  I am currently seeking opportunities to gain real project experience, learn within a professional environment, and grow into a stronger, more confident designer. I want to be exposed to real challenges: technical, creative, and collaborative, so I can continue shaping my voice as an architect.
                </p>
              </div>
            </div>

            {/* Portrait */}
            <div className="md:col-span-1">
              <div className="bg-muted aspect-[3/4] rounded-sm">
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
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 section-padding bg-card">
        <div className="container-narrow">
          <h2 className="text-headline mb-8">Design Philosophy</h2>
          <div className="space-y-8 text-body text-muted-foreground">
            <p>
              My design philosophy is rooted in human experience. I believe architecture should feel intuitive, welcoming, and meaningful. I am drawn to designs that balance functionality with emotion, where space works well but also speaks to people on a deeper level.
            </p>
            <p>
              I think of architecture as a carefully choreographed rhythm: light guiding movement, materials creating warmth, form expressing intention, and details shaping how people feel within a space. I am naturally analytical, but also expressive. I enjoy finding that middle ground where logic and creativity meet.
            </p>
            <p>
              Every project I work on is an attempt to understand context, respond to users, and create spaces that are not just occupied, but genuinely lived in.
            </p>
          </div>
        </div>
      </section>

      {/* Career Goals */}
      <section className="py-16 section-padding">
        <div className="container-narrow">
          <h2 className="text-headline mb-8">Career Goals</h2>
          <div className="space-y-6 text-body text-muted-foreground">
            <p>
              As I begin my architectural journey, my goal is simple: to learn, to grow, and to contribute meaningfully. I want hands-on experience that exposes me to real design challenges, team collaboration, construction processes, client needs, and the everyday realities of architectural practice.
            </p>
            <p>
              I hope to bring the skills I already have and the passion I carry to support a team while learning from those ahead of me. I am eager, open, and ready to absorb everything I can.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
