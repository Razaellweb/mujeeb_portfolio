import exterior1 from "@/assets/kyle-projects/exterior/exterior1.png";
import exterior2 from "@/assets/kyle-projects/exterior/exterior2.png";
import exterior3 from "@/assets/kyle-projects/exterior/exterior3.png";
import exterior4 from "@/assets/kyle-projects/exterior/exterior4.jpeg";
import exterior5 from "@/assets/kyle-projects/exterior/exterior5.png";
import exterior6 from "@/assets/kyle-projects/exterior/exterior6.png";
import exterior7 from "@/assets/kyle-projects/exterior/exterior7.jpeg";
import exterior8 from "@/assets/kyle-projects/exterior/exterior8.jpeg";
import exterior9 from "@/assets/kyle-projects/exterior/exterior9.jpeg";
import exterior10 from "@/assets/kyle-projects/exterior/exterior10.jpeg";
import exterior11 from "@/assets/kyle-projects/exterior/exterior11.jpeg";
import exterior12 from "@/assets/kyle-projects/exterior/exterior12.jpeg";
import exterior13 from "@/assets/kyle-projects/exterior/exterior13.jpeg";
import exterior14 from "@/assets/kyle-projects/exterior/exterior14.jpeg";
import exterior15 from "@/assets/kyle-projects/exterior/exterior15.jpeg";
import interior1 from "@/assets/kyle-projects/interior1.png";
import interior2 from "@/assets/kyle-projects/interior2.png";
import interior3 from "@/assets/kyle-projects/interior3.png";
import interior4 from "@/assets/kyle-projects/interior4.png";
import interior5 from "@/assets/kyle-projects/interior5.png";
import interior6 from "@/assets/kyle-projects/interior6.jpeg";
import interior7 from "@/assets/kyle-projects/interior7.jpeg";
import interior8 from "@/assets/kyle-projects/interior8.jpeg";
import interior9 from "@/assets/kyle-projects/interior9.jpeg";
import interior10 from "@/assets/kyle-projects/interior10.jpeg";
import interior11 from "@/assets/kyle-projects/interior11.jpeg";
import interior12 from "@/assets/kyle-projects/interior12.jpeg";
import interior13 from "@/assets/kyle-projects/interior13.jpeg";
import interior14 from "@/assets/kyle-projects/interior14.jpeg";
import interior15 from "@/assets/kyle-projects/interior15.jpeg";
import interior16 from "@/assets/kyle-projects/interior16.jpeg";
import interior17 from "@/assets/kyle-projects/interior17.jpeg";
import interior18 from "@/assets/kyle-projects/interior18.jpeg";
import interior19 from "@/assets/kyle-projects/interior19.jpeg";
import interior20 from "@/assets/kyle-projects/interior20.jpeg";
import interior21 from "@/assets/kyle-projects/interior21.png";
import dummy1 from "@/assets/kyle-projects/projects/6.jpg";
import dummy2 from "@/assets/kyle-projects/projects/17.jpg";
import dummy3 from "@/assets/kyle-projects/projects/20.jpg";
import onex from "@/assets/kyle-projects/projects/1x.pdf";
import twox from "@/assets/kyle-projects/projects/2x.pdf";
import threex from "@/assets/kyle-projects/projects/3x.pdf";
import fourx from "@/assets/kyle-projects/projects/4x.pdf";
import fivex from "@/assets/kyle-projects/projects/5x.pdf";
import sixx from "@/assets/kyle-projects/projects/6x.pdf";
import sevenx from "@/assets/kyle-projects/projects/7x.pdf";
import eightx from "@/assets/kyle-projects/projects/8x.pdf";
import ninex from "@/assets/kyle-projects/projects/9x.pdf";
import tenx from "@/assets/kyle-projects/projects/10x.pdf";


export interface Project {
  id: string;
  title: string;
  type: string;
  location: string;
  image: string;
  pdfUrl?: string;
  description: string;
  concept: string;
  images: string[];
}

// Placeholder project data - to be replaced with actual content
export const projects: Project[] = [
  {
    id: "proposed-building-site-plan",
    title: "Proposed Building Development – Site Plan",
    type: "Architectural Planning",
    location: "Urban Residential Plot",
    image: dummy1,
    pdfUrl: onex,
    description:
      "A detailed site planning proposal illustrating land use distribution, building footprint placement, and spatial organization within a defined plot boundary.",
    concept:
      "This drawing focuses on the overall site strategy for a proposed building development. The plan illustrates plot boundaries, setbacks, access points, and the precise positioning of the proposed building within the available land area. Key site metrics such as total land area, building coverage, and unused land percentage are clearly indicated, supporting planning approval and regulatory compliance. Hardscape and landscape zones are strategically allocated to ensure functional circulation, service access, and environmental balance. The site plan demonstrates efficient land utilization while maintaining adequate open space and adherence to zoning requirements.",
    images: [
      dummy1,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "proposed-building-architectural-layout",
    title: "Proposed Building – Architectural Layout Drawings",
    type: "Architectural Design",
    location: "Urban Development Context",
    image: dummy2,
    pdfUrl: twox,
    description:
      "Architectural layout drawings defining internal spatial organization and functional planning for the proposed building.",
    concept:
      "This board presents the architectural layout strategy for the proposed building, focusing on internal space planning and functional zoning. The drawings communicate room distribution, wall arrangements, circulation paths, and spatial relationships between primary and secondary areas. Emphasis is placed on efficiency, usability, and clarity of movement throughout the building. The layouts are structured to support practical construction execution while ensuring spatial comfort and logical organization aligned with the overall site strategy.",
    images: [
      dummy2,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "proposed-building-3d-view-1",
    title: "Proposed Building – 3D Exterior Perspective",
    type: "Architectural Visualization",
    location: "Urban Residential Setting",
    image: dummy3,
    pdfUrl: threex,
    description:
      "A three-dimensional exterior visualization illustrating the architectural form, massing, and material expression of the proposed building.",
    concept:
      "This 3D perspective view communicates the architectural intent of the proposed building through massing, proportion, and façade articulation. The visualization highlights the relationship between solid and void, roof form, and overall building geometry. Material finishes, window placements, and vertical hierarchy are used to create a modern and coherent architectural identity. This view supports design presentation, client understanding, and planning authority review by translating technical drawings into a realistic spatial experience.",
    images: [
      dummy3,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "proposed-building-3d-view-2",
    title: "Proposed Building – Approval 3D Visualization",
    type: "Architectural Visualization",
    location: "Developed Urban Plot",
    image: dummy1,
    pdfUrl: fourx,
    description:
      "An architectural 3D view prepared for approval and presentation, emphasizing form clarity and overall building appearance.",
    concept:
      "This visualization is structured for regulatory and stakeholder approval, focusing on clear representation of the building’s final form. The perspective emphasizes scale, height, and external composition while maintaining simplicity and readability. Architectural elements such as balconies, openings, and rooflines are presented with proportional accuracy to support evaluation. The rendering complements technical drawings by providing a visual summary of the proposed development.",
    images: [
      dummy1,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "proposed-building-supporting-drawings",
    title: "Proposed Building – Supporting Architectural Documentation",
    type: "Architectural Documentation",
    location: "Project Site",
    image: dummy2,
    pdfUrl: fivex,
    description:
      "Supporting architectural documentation contributing to the overall design and approval package of the proposed building.",
    concept:
      "This board forms part of the supplementary architectural documentation set, likely including additional views, notes, or construction-related information. It supports the primary drawings by reinforcing design intent, dimensional clarity, or approval requirements. While visual clarity is limited, the board plays a role in completing the comprehensive architectural submission necessary for project validation and execution.",
    images: [
      dummy2,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "urban-residential-complex",
    title: "Urban Residential Living Complex",
    type: "Residential",
    location: "Urban Neighborhood",
    image: dummy3,
    pdfUrl: sixx,
    description:
      "A contemporary residential development designed to provide comfortable urban living through efficient spatial planning, modern aesthetics, and community-oriented amenities.",
    concept:
      "This residential complex is conceived as a response to increasing urban density, emphasizing efficient use of space while maintaining a high quality of living for residents. The building massing is organized to create clear transitions between public, semi-private, and private zones, ensuring privacy while encouraging social interaction. Residential units are designed with optimized layouts that prioritize natural ventilation, daylight penetration, and flexible living arrangements. Circulation cores are strategically positioned to reduce travel distances and enhance wayfinding. Material selection focuses on durability and low maintenance, combining clean façade treatments with subtle textural variation to give the building a strong yet refined identity.",
    images: [
      dummy3,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "community-civic-center",
    title: "Community Civic Engagement Center",
    type: "Civic / Community",
    location: "Municipal District",
    image: dummy1,
    pdfUrl: sevenx,
    description:
      "A civic-focused architectural proposal designed to support public engagement, administrative functions, and flexible community activities within a unified built form.",
    concept:
      "The Community Civic Engagement Center is designed as an inclusive public building that serves as both an administrative hub and a social anchor within its context. The architectural form emphasizes openness and accessibility, with clearly articulated entrances and transparent public-facing spaces that invite community participation. Internal zoning separates high-traffic public areas from quieter administrative and support functions, ensuring operational efficiency without compromising user comfort.",
    images: [
      dummy1,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "mixed-use-commercial-hub",
    title: "Mixed-Use Commercial Hub",
    type: "Commercial / Mixed-Use",
    location: "Urban Commercial Corridor",
    image: dummy2,
    pdfUrl: eightx,
    description:
      "A mixed-use commercial development that integrates retail, office, and shared social spaces into a cohesive architectural framework.",
    concept:
      "This project explores the integration of multiple commercial functions within a single, flexible architectural system. Retail spaces are positioned at ground level to activate the street frontage, while upper floors accommodate office and shared work environments designed for adaptability. The building’s form is shaped by programmatic layering, with vertical zoning that allows independent operation of each use while maintaining a unified architectural identity.",
    images: [
      dummy2,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "multi-family-housing-development",
    title: "Multi-Family Housing Development",
    type: "Residential",
    location: "Suburban Transition Zone",
    image: dummy3,
    pdfUrl: ninex,
    description:
      "A multi-family housing proposal focused on efficient unit layouts, shared amenities, and a strong architectural identity suitable for medium-density residential environments.",
    concept:
      "The Multi-Family Housing Development is designed to bridge the scale between individual housing and high-density urban apartments. The project emphasizes repetition and modularity to achieve construction efficiency while introducing variation through façade articulation and balcony arrangements. Units are carefully planned to maximize usable space, daylight, and cross-ventilation.",
    images: [
      dummy3,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  {
    id: "contemporary-worship-and-community-center",
    title: "Contemporary Worship & Community Center",
    type: "Religious / Community",
    location: "Urban Community District",
    image: dummy1,
    pdfUrl: tenx,
    description:
      "A modern worship and community facility designed to support spiritual gatherings, social interaction, and administrative functions within a contemporary architectural expression.",
    concept:
      "This project reinterprets traditional religious architecture through a contemporary lens, focusing on spatial clarity, symbolism, and community engagement. The main worship hall is conceived as a central gathering space with careful attention to acoustics, sightlines, and controlled natural lighting to enhance the spiritual experience. Supporting functions are arranged around this core, creating a clear hierarchy of sacred and auxiliary spaces.",
    images: [
      dummy1,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
];


export const exteriors: Project[] = [
  {
    id: "stadium-complex",
    title: "Media & Sports Facility",
    type: "Public / Sports",
    location: "",
    image: exterior1,
    description:
      "A grand multi-sport facility featuring a massive stadium grandstand and integrated administrative buildings.",
    concept:
      "The stadium design utilizes large-scale cantilevered concrete structures to create a dramatic roofline for the grandstand. The adjacent multi-story building provides essential services, while the open grassy surroundings offer flexible space for events and spectators.",
    images: [
      exterior1,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "stadium-grandstand",
    title: "Grandstand Pavilion",
    type: "Public / Sports",
    location: "",
    image: exterior2,
    description:
      "A detailed view of the iconic stadium grandstand, highlighting the Brutalist-inspired concrete pillars and sweeping roof.",
    concept:
      "This structure focuses on structural honesty, exposing the powerful concrete bents that support the seating tiers. The rhythmic repetition of the vertical elements creates a sense of scale and permanence, defining the architectural identity of the campus.",
    images: [
      exterior2,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "sports-hall",
    title: "Multipurpose Sports Hall",
    type: "Commercial / Sports",
    location: "",
    image: exterior3,
    description:
      "An modern indoor sports hall featuring a translucent mesh facade and an external cantilevered staircase.",
    concept:
      "Designed for daylighting and transparency, the building uses a perforated screen to filter light and provide privacy while maintaining a lightweight appearance. The prominent external staircase encourages vertical movement and adds a dynamic sculptural element to the facade.",
    images: [
      exterior3,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "house-marve-day",
    title: "House Marve - Luxury Residence",
    type: "Residential",
    location: "",
    image: exterior4,
    description:
      "A premium contemporary villa defined by sleek horizontal planes, natural stone cladding, and floor-to-ceiling glass.",
    concept:
      "House Marve explores the intersection of luxury and minimalism. The design uses a 'stacked box' composition to create deep overhangs for solar shading, while the interplay of white plaster and dark marble textures emphasizes the building's sophisticated geometry.",
    images: [
      exterior4,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "sema-container-hub",
    title: "SEMA Container Hub",
    type: "Commercial / Retail",
    location: "",
    image: exterior5,
    description:
      "An innovative retail and social space constructed from repurposed shipping containers, featuring vibrant colors and integrated greenery.",
    concept:
      "This project showcases adaptive reuse as a tool for urban revitalization. By stacking containers in a staggered arrangement, the design creates elevated terraces and sheltered pockets for social interaction. The bold graphics and lush plantings transform industrial objects into an inviting community landmark.",
    images: [
      exterior5,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "stepped-pavilion",
    title: "The Stepped Green Pavilion",
    type: "Landscape / Public",
    location: "",
    image: exterior6,
    description:
      "A unique red-walled structure where the roof behaves as a lush, stepped landscape for seating and exploration.",
    concept:
      "Merging landscape with architecture, this pavilion blurs the line between ground and building. The grass-covered steps serve as an amphitheater or a quiet resting spot in the forest, creating a symbiotic relationship with its wooded surroundings.",
    images: [
      exterior6,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "house-marve-evening",
    title: "House Marve - Evening Glow",
    type: "Residential",
    location: "",
    image: exterior7,
    description:
      "The House Marve residence illuminated at night, showcasing the warm interior glow and dramatic architectural lighting.",
    concept:
      "Nighttime transforms the building into a lantern-like structure. The strategic lighting scheme highlights the stone textures and deep soffits, while the large glass expanses provide views into the luxurious living spaces, emphasizing the home's role as a sanctuary.",
    images: [
      exterior7,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "house-marve-perspective",
    title: "House Marve - Modern Perspective",
    type: "Residential",
    location: "",
    image: exterior8,
    description:
      "A perspective view of House Marve, emphasizing its integration with the landscape and its imposing street presence.",
    concept:
      "This view emphasizes the building's massing and its relationship to the surrounding site. The strong horizontal lines of the balconies and roof plane provide a sense of balance, while the manicured gardens in the foreground soften the modern hardscape.",
    images: [
      exterior8,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "minimalist-pool-villa",
    title: "Minimalist Pool Villa",
    type: "Residential",
    location: "",
    image: exterior9,
    description:
      "A serene modern home featuring a reflecting pool that wraps around the living quarters, creating a sense of floating on water.",
    concept:
      "Water is used as a primary architectural element here, reflecting the building's white facades and stone features. The design prioritizes tranquility and visual continuity, with large glass doors that open directly onto the water's edge.",
    images: [
      exterior9,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "urban-logic-townhouse",
    title: "Urban Logic Townhouse",
    type: "Residential",
    location: "",
    image: exterior10,
    description:
      "A multi-story urban residence maximizing a narrow footprint with vertical stacking and recessed terraces.",
    concept:
      "This project addresses the challenges of urban density through verticality. Each level is dedicated to a specific function, with private balconies carved out of the building's volume to provide outdoor space without compromising the clean, rectangular envelope.",
    images: [
      exterior10,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "residence-24-front",
    title: "Residence 24 - Front Elevation",
    type: "Residential",
    location: "",
    image: exterior11,
    description:
      "A striking modern facade featuring a rhythmic 'pixelated' window pattern and clean white volumes.",
    concept:
      "The '24' residence uses light as a decorative tool. The lower level's unique screen creates a play of light and shadow during the day and glows from within at night, while the upper volumes maintain a minimalist, cubic form.",
    images: [
      exterior11,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "residence-24-perspective",
    title: "Residence 24 - Urban Context",
    type: "Residential",
    location: "",
    image: exterior12,
    description:
      "A wider view of Residence 24, showing how it relates to its neighboring structures in a high-end urban environment.",
    concept:
      "Visual continuity is maintained through the use of consistent white cladding and dark accents. The building stands out through its unique geometry and pattern-work while respecting the scale of its surroundings.",
    images: [
      exterior12,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "residence-24-detail",
    title: "Residence 24 - Architectural Detail",
    type: "Residential",
    location: "",
    image: exterior13,
    description:
      "A close-up view of Residence 24's upper balconies and the integrated lighting that defines its nighttime appearance.",
    concept:
      "This detail highlights the precision of the building's construction. The thin-profile edges and concealed lighting strips emphasize the simplicity and luxury of the modern architectural language.",
    images: [
      exterior13,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "b13-estate-entrance",
    title: "B13 Estate Entrance",
    type: "Public / Infrastructure",
    location: "",
    image: exterior14,
    description:
      "The monumental entrance to the B13 Estate, featuring a floating roof canopy and integrated security kiosk.",
    concept:
      "As the threshold to a private community, the entrance is designed to be both welcoming and secure. The broad, cantilevered roof provides shelter and a sense of grandeur, while the minimalist signage and landscaping set the tone for the development.",
    images: [
      exterior14,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "modern-residential-terrace",
    title: "Modern Residential Terrace",
    type: "Residential",
    location: "",
    image: exterior15,
    description:
      "A row of high-end townhouses featuring modular white facades, vertical louvers, and private balconies.",
    concept:
      "The design emphasizes the 'terrace' typology, creating a cohesive row of units while giving each residence a distinct identity through material variations and private outdoor niches. The open parking court in front prioritizes convenience and accessibility.",
    images: [
      exterior15,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
];

export const interiors: Project[] = [
  {
    id: "vintage-bathroom-green",
    title: "Vintage Bathroom with Green Accents",
    type: "Interior",
    location: "",
    image: interior1,
    description:
      "A classic bathroom design featuring half-height sage green tiling, a sculptural oval mirror, and a vintage-style vanity with shutter doors.",
    concept:
      "This design evokes a sense of nostalgia through its material palette and fixtures. The handmade-style green tiles provide a textured backdrop for the almond-toned vanity, while the irregularly shaped mirror adds a modern organic touch. The black and white starburst floor tiles ground the space with a traditional pattern, creating a balanced and charming atmosphere.",
    images: [
      interior1,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },{
    id: "modern-classroom",
    title: "Modern Academic Classroom",
    type: "Interior",
    location: "",
    image: interior2,
    description:
      "A bright and functional classroom featuring modular wooden desks, a large chalkboard, and integrated technology for modern learning.",
    concept:
      "Designed for focus and collaboration, this classroom utilizes natural light and warm wood tones to create an inviting educational environment. The systematic arrangement of desks ensures clear sightlines to the board, while the clean architectural lines and neutral walls minimize distraction.",
    images: [
      interior2,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "executive-boardroom",
    title: "Executive Boardroom",
    type: "Interior",
    location: "",
    image: interior3,
    description:
      "A professional boardroom designed for high-level meetings, featuring a massive light-wood table, ergonomic seating, and sophisticated cove lighting.",
    concept:
      "The boardroom design emphasizes hierarchy and focus. The central table acts as the spatial anchor, highlighted by a geometric ceiling recess with integrated LED strips. Vertical wood paneling adds warmth and acoustic dampening, while the large-scale window provides a sense of connection to the outside world.",
    images: [
      interior3,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
    // 6, 9, 13, 16, 20
  },{
    id: "sculptural-lounge",
    title: "Sculptural Minimalist Lounge",
    type: "Interior",
    location: "",
    image: interior4,
    description:
      "A Zen-inspired living space with curved minimalist sofas, an avant-garde ring chandelier, and a monochrome color palette.",
    concept:
      "This lounge explores the beauty of form and shadow. The oversized, sinuous chandelier serves as a floating sculpture, casting soft light over the curved upholstery. The minimal use of furniture and the stark white surfaces create an atmospheric and contemplative environment.",
    images: [
      interior4,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "curated-gallery-living",
    title: "Curated Gallery-Wall Living Room",
    type: "Interior",
    location: "",
    image: interior5,
    description:
      "A cozy beige-toned living room featuring a modular sectional sofa and a carefully curated gallery wall of nature-inspired photography.",
    concept:
      "Personalization and warmth are at the heart of this design. The earth-toned textiles and wooden elements create a tactile and inviting space, while the gallery wall adds a layer of curated storytelling. Dramatic sunbeams highlight the textures, emphasizing the room's role as a private sanctuary.",
    images: [
      interior5,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },{
    id: "bright-minimalist-kitchen",
    title: "Bright Minimalist Kitchen Study",
    type: "Interior",
    location: "",
    image: interior6,
    description:
      "A clean, vertical composition of a white kitchen corner, featuring wooden countertops, subway tiles, and a vibrant red amaryllis adding a focal point of color.",
    concept:
      "Focused on the intersection of utility and beauty, this corner study highlights how natural light and simple materials like oak and ceramic create a warm, functional atmosphere. The red floral accent and small spice ledge introduce a lived-in character to the minimalist framework.",
    images: [
      interior6,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "kitchen-detail-focus",
    title: "Artisanal Kitchen Detail",
    type: "Interior",
    location: "",
    image: interior7,
    description:
      "A close-up view of the white Scandi kitchen, highlighting the integration of daily essentials into the design via oak shelving and ceramic vessels.",
    concept:
      "This detail view explores the 'lived-in' quality of the design. By treating kitchenware as decorative objects, the space feels approachable and curated. The play of light through the blinds adds a layer of dynamic texture to the smooth cabinetry.",
    images: [
      interior7,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },{
    id: "dark-noir-kitchen",
    title: "Dark Noir Culinary Studio",
    type: "Interior",
    location: "",
    image: interior8,
    description:
      "A high-end modern kitchen with dark grey cabinetry, light oak flooring, and a dramatic black exhaust hood over a central island.",
    concept:
      "This kitchen employs a 'stealth' aesthetic, using dark matte surfaces to create a sense of luxury and depth. The herringbone wood flooring provides a warm counterpoint to the cool grey tones, while the integrated lighting within the shelving and ceiling adds surgical precision to the workspace.",
    images: [
      interior8,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "luxe-wine-lounge",
    title: "Luxury Grand Lounge & Wine Gallery",
    type: "Interior",
    location: "",
    image: interior9,
    description:
      "An expansive high-ceilinged living space anchored by a massive L-shaped sofa and a dramatic, backlit wine display wall that doubles as a graphic focal point.",
    concept:
      "This design defines modern grandeur through scale and repetition. The repeating lattice of the wine wall creates a rhythmic backdrop, complemented by the crystalline glow of a large ring chandelier. Polished marble and soft drapes work together to balance the hard architectural lines with tactile luxury.",
    images: [
      interior9,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "luxe-lounge-pov",
    title: "Opulent Living Perspective",
    type: "Interior",
    location: "",
    image: interior10,
    description:
      "An alternative perspective of the grand living hall, highlighting the custom wine wall and the seamless flow between lounging and dining areas.",
    concept:
      "This view emphasizes the architectural depth of the space. The black lattice wine display adds a graphic, functional element that defines the room's character, while the soft drapes and warm lighting maintain a hospitable and luxurious feel.",
    images: [
      interior10,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "culinary-island-hub",
    title: "Contemporary Island Kitchen",
    type: "Interior",
    location: "",
    image: interior11,
    description:
      "A sleek urban kitchen featuring a light-oak island with integrated dining, dark grey full-height cabinetry, and professional-grade appliances.",
    concept:
      "The design focuses on ergonomic efficiency and social interaction. The wooden dining ledge attached to the island creates a casual gathering spot, while the dark, monolithic cabinetry hides storage for a clean, architectural appearance. Warm LED lighting in the display areas adds a touch of domesticity to the high-tech kitchen.",
    images: [
      interior11,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "blue-grey-farmhouse-kitchen",
    title: "Coastal Farmhouse Kitchen",
    type: "Interior",
    location: "",
    image: interior12,
    description:
      "A charming kitchen blending traditional shaker-style blue-grey cabinetry with light-wood countertops and an industrial pendant lamp.",
    concept:
      "This space balances rustic charm with modern utility. The blue-grey tones evoke a coastal feel, while the wooden textures and farmhouse sink add a timeless, tactile quality. Integrated wine storage and a central island make it a functional heart for a family home.",
    images: [
      interior12,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "zen-minimalist-bedroom",
    title: "Zen Minimalist Master Bedroom",
    type: "Interior",
    location: "",
    image: interior13,
    description:
      "A serene sleep sanctuary featuring a low-profile bed with striped textiles, set against a backdrop of warm vertical wood slats and integrated cove lighting.",
    concept:
      "Inspired by Japandi principles, this bedroom prioritizes rhythm and natural materials. The verticality of the wood paneling is echoed in the bedding’s stripes, while the curved ceiling transition and concealed LED strips soften the room's geometry, promoting a sense of deep tranquility.",
    images: [
      interior13,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "modern-art-lounge",
    title: "Modern Art-Centric Lounge",
    type: "Interior",
    location: "",
    image: interior14,
    description:
      "A refined living space featuring a collection of abstract monochrome art, a low-profile white sofa, and a sculptural wooden coffee table.",
    concept:
      "The lounge acts as a private gallery, where the art and furniture are in dialogue. The clean, off-white walls provide a perfect backdrop for the bold graphics, while the warm wood tones of the circular coffee table and side tables add a natural, grounded element to the composition.",
    images: [
      interior14,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "media-wall-living",
    title: "Media Hub Living Space",
    type: "Interior",
    location: "",
    image: interior15,
    description:
      "A contemporary living room featuring a custom media wall with a textured wave panel, minimalist cabinetry, and a cozy seating arrangement for entertainment.",
    concept:
      "The design centers on the TV wall as a functional focal point. The wave-patterned panel adds a subtle architectural texture, while the dark wood and rattan detailing on the low-profile media unit provide a sophisticated material contrast. The open layout and soft lighting make it an ideal space for relaxation and family gatherings.",
    images: [
      interior15,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },{
    id: "monolithic-stone-bathroom",
    title: "Monolithic Stone & Stealth Bath",
    type: "Interior",
    location: "",
    image: interior16,
    description:
      "A spa-like bathroom defined by large-format grey stone surfaces, a matte black freestanding bathtub, and a sleek vertical towel radiator.",
    concept:
      "The space explores the 'stealth' luxury aesthetic, using a monochromatic stone palette to create a seamless, monolithic volume. The dark tub acts as a sculptural anchor, while the minimal fixtures and clean architectural lines emphasize the purity of the space’s form and function.",
    images: [
      interior16,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "master-walk-in-closet",
    title: "Haute Couture Walk-in Closet",
    type: "Interior",
    location: "",
    image: interior17,
    description:
      "A grand walk-in closet featuring floor-to-ceiling glass display cases, integrated LED illumination, and a central island with marble flooring.",
    concept:
      "Designed as a personal boutique, the closet uses light as the primary organizational tool. Every garment and accessory is showcased within illuminated glass bays, while the light-oak millwork and white marble floor maintain a sense of airy luxury. The central island provides efficient storage for delicate items while serving as a dressing anchor.",
    images: [
      interior17,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },{
    id: "closet-storage-detail",
    title: "Bespoke Storage System",
    type: "Interior",
    location: "",
    image: interior18,
    description:
      "A detailed view of the walk-in closet's storage logic, showing the integration of lighting, shelving, and pull-out organizers.",
    concept:
      "This detail focuses on precision and accessibility. The slim-profile LED strips ensure all items are visible, while the disciplined spacing of the shelves and the use of glass doors create a highly organized and visually satisfying environment.",
    images: [
      interior18,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "marble-grand-dining",
    title: "Grand Marble Dining & Kitchen",
    type: "Interior",
    location: "",
    image: interior19,
    description:
      "A spacious open-plan dining area featuring a massive marble table, sculptural white spherical pendants, and a clean minimalist kitchen backdrop.",
    concept:
      "The design celebrates pure materiality and scale. The book-matched marble dining table serves as a heroic architectural element, anchored by the rhythmic arrangement of spherical lighting. The neutral color palette and large-format flooring unify the dining and kitchen zones into a singular, high-end hospitality environment.",
    images: [
      interior19,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },{
    id: "opulent-texture-bedroom",
    title: "Opulent Textured Master Suite",
    type: "Interior",
    location: "",
    image: interior20,
    description:
      "A luxurious master bedroom blending deep vertical wall paneling with a signature gold eclipse art piece, complemented by a zebra-patterned rug and velvet upholstery.",
    concept:
      "This suite is a study in material richness and contrast. The hard geometry of the paneled walls is softened by oversized plush pillows and a textured rug, while the gold wall sculpture provides a metallic 'sun' that reflects the room's warm ambient lighting.",
    images: [
      interior20,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },
  {
    id: "heritage-fusion-bedroom",
    title: "Transcontinental Heritage Bedroom",
    type: "Interior",
    location: "",
    image: interior21,
    description:
      "A culturally rich bedroom design blending traditional wooden furniture and masks with modern minimalist interiors and clean architectural lines.",
    concept:
      "This project explores the fusion of personal heritage and contemporary living. The client's collection of African masks and artisanal weaponry is given a place of honor above the bed, transformed into art within the clean, white-walled sanctuary. The dark wood of the furniture provides a strong, grounded contrast to the airy, high-ceilinged room.",
    images: [
      interior21,
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  }
];
export const getFeaturedProjects = () => projects.slice(0, 3);
export const getProjectById = (id: string) => projects.find((p) => p.id === id);
