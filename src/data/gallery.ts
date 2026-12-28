// Project names and locations follow the JCL portfolio where the image could be identified.
export type GalleryCategory = 'completed' | 'in-progress' | 'groundworks' | 'drawing-to-delivery' | 'designs';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  description: string;
  category: GalleryCategory;
  featured?: boolean;
}

export const companyFilm = {
  title: 'A day with JCL',
  src: '/videos/jcl-partnership.mp4',
  poster: '/videos/jcl-partnership.jpg',
  description: 'See a neighbourhood from above, follow our team on a site visit, then step inside the office for a closer look at a scale model.',
};

export const galleryVideos = [
  {
    src: '/videos/stores.mp4',
    poster: '/videos/stores.jpg',
    title: 'Stores and apartments',
    description: 'Follow the street frontage past the gated entrance to the apartments and balconies.',
  },
  {
    src: '/videos/church.mp4',
    poster: '/videos/church.jpg',
    title: 'Christ Apostolic Church',
    description: 'See how the entrance, perimeter fence and church building face the road.',
  },
  {
    src: '/videos/apartments.mp4',
    poster: '/videos/apartments.jpg',
    title: 'Six two-bedroom apartments',
    description: 'Move from the entrance to a wider view of the balconies, boundary wall and landscaping.',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'bungalow-black-roof',
    src: '/images/projects/project-01.jpg',
    alt: 'Pale bungalow with arched porch and dark roof',
    caption: 'Completed bungalow',
    description: 'A dark pitched roof frames the arched entrance and covered porch of this single-storey home.',
    category: 'completed',
  },
  {
    id: 'bungalow-roofing',
    src: '/images/projects/project-02.jpg',
    alt: 'Unrendered block walls beneath a brown metal roof',
    caption: 'Bungalow roofing',
    description: 'Metal sheets cover the main roof while the block walls and window openings remain exposed.',
    category: 'in-progress',
  },
  {
    id: 'bungalow-carpentry',
    src: '/images/projects/project-04.jpg',
    alt: 'Exposed roof timbers between sections of metal sheeting',
    caption: 'Roof framing and sheeting',
    description: 'Open sections in the roof reveal the timber rafters beneath the sheets.',
    category: 'in-progress',
  },
  {
    id: 'two-storey-near-completion',
    src: '/images/projects/project-06.jpg',
    alt: 'Glazed balcony between round columns',
    caption: 'Two-storey residence',
    description: 'Blue glazing and metal railings line the upper balcony above the columned entrance.',
    category: 'in-progress',
  },
  {
    id: 'commercial-arcade',
    src: '/images/projects/project-07.jpg',
    alt: 'Arched concrete arcade around an unpaved courtyard',
    caption: 'Courtyard building',
    description: 'A two-storey arcade wraps around an open courtyard, with a row of arches at ground level.',
    category: 'in-progress',
  },
  {
    id: 'kasoa-homes',
    src: '/images/projects/project-09.jpg',
    alt: 'Attached homes along a dirt access road',
    caption: 'Millennium City, Kasoa',
    description: 'The residential development has recessed entrances and balconies overlooking a shared access road.',
    category: 'in-progress',
  },
  {
    id: 'townhouse-row',
    src: '/images/projects/project-10.jpg',
    alt: 'Open upper floors above recessed doorways',
    caption: 'Townhouses under construction',
    description: 'The unfinished façades show where the upper floors project over the entrances.',
    category: 'in-progress',
  },
  {
    id: 'afienya-entrance',
    src: '/images/projects/project-11.jpg',
    alt: 'Scaffolding across a two-storey entrance',
    caption: 'Afienya residence',
    description: 'Timber scaffolding surrounds the arched openings above the front entrance.',
    category: 'in-progress',
  },
  {
    id: 'afienya-site',
    src: '/images/projects/project-12.jpg',
    alt: 'Wide view of a blockwork house inside a boundary wall',
    caption: 'Afienya site view',
    description: 'A view across the walled plot shows the two-storey house and its projecting ground-floor wing.',
    category: 'in-progress',
  },
  {
    id: 'townhouse-balconies',
    src: '/images/projects/project-13.jpg',
    alt: 'Row of unfinished balconies overlooking a grassy strip',
    caption: 'Townhouse façades',
    description: 'Deep balcony openings repeat along the row of homes as exterior work continues.',
    category: 'in-progress',
  },
  {
    id: 'residential-row',
    src: '/images/projects/project-14.jpg',
    alt: 'Walled entrances beside a row of homes',
    caption: 'Residential compound',
    description: 'Low dividing walls separate the entrances along the paved side of the homes.',
    category: 'in-progress',
  },
  {
    id: 'dodowa-residence',
    src: '/images/projects/project-15.jpg',
    alt: 'Scaffolding and sand piles in front of a roofed house',
    caption: 'Dodowa residence',
    description: 'Timber scaffolding reaches the roofline of the two-storey home as work continues on the exterior walls.',
    category: 'in-progress',
  },
  {
    id: 'red-roof',
    src: '/images/projects/project-18.jpg',
    alt: 'Red roof above a porch with arched openings',
    caption: 'Exterior finishes',
    description: 'Red roofing and matching window surrounds stand out against the unfinished porch columns.',
    category: 'in-progress',
  },
  {
    id: 'adenta',
    src: '/images/projects/adenta.webp',
    alt: 'Aerial view of a concrete frame above nearby rooftops',
    caption: 'Commercial development in Adenta',
    description: 'An aerial view shows the concrete floor slabs and columns of the commercial building under construction.',
    category: 'in-progress',
  },
  {
    id: 'ashaiman',
    src: '/images/projects/ashaiman.webp',
    alt: 'Pool under construction beside palm trees',
    caption: 'Residential site in Ashaiman',
    description: 'A long pool runs beside a row of palms within the residential grounds.',
    category: 'in-progress',
  },
  {
    id: 'foundation-plots',
    src: '/images/projects/project-03.jpg',
    alt: 'Excavated foundation lines in a walled plot',
    caption: 'Foundation trenches',
    description: 'Trenches trace the footprint of the building inside the perimeter wall.',
    category: 'groundworks',
  },
  {
    id: 'blockwork-plots',
    src: '/images/projects/project-08.jpg',
    alt: 'Workers building low block walls on red soil',
    caption: 'Foundation blockwork',
    description: 'Workers lay the first courses of blocks along the trenches to define the rooms.',
    category: 'groundworks',
  },
  {
    id: 'drawing-to-reality',
    src: '/images/projects/project-05.jpg',
    alt: 'Site photograph above a rendering of the house',
    caption: 'From drawing to site',
    description: 'The block walls above follow the layout of the home shown in the architectural rendering below.',
    category: 'drawing-to-delivery',
    featured: true,
  },
  {
    id: 'roof-progress',
    src: '/images/projects/project-16.jpg',
    alt: 'Blue roof covering compared with exposed timber rafters',
    caption: 'From rafters to roof tiles',
    description: 'The lower photograph shows the timber frame before the blue roof covering went on.',
    category: 'drawing-to-delivery',
  },
  {
    id: 'tarkwa-interior',
    src: '/images/projects/project-17.jpg',
    alt: 'Block partition beside a finished wall with display niches',
    caption: 'Interior finishes in Tarkwa',
    description: 'The same openings appear in the bare block partition and the finished display wall of this home.',
    category: 'drawing-to-delivery',
  },
  {
    id: 'bortianor',
    src: '/images/projects/bortianor.webp',
    alt: 'Rendering of white homes with balcony railings beside a drive',
    caption: 'Three homes in Bortianor Redtop',
    description: 'Each of the three residences has three bedrooms. Upper balconies overlook the drive.',
    category: 'designs',
  },
  {
    id: 'dawhenya',
    src: '/images/projects/dawhenya.webp',
    alt: 'Rendering of apartments with paired balconies',
    caption: 'Apartments in Dawhenya',
    description: 'The design groups six two-bedroom apartments around a central entrance in Greater Accra.',
    category: 'designs',
  },
  {
    id: 'ablekuma',
    src: '/images/projects/ablekuma.webp',
    alt: 'Church rendering with yellow fins and a stone entrance',
    caption: 'Christ Economy Church, Ablekuma',
    description: 'Tall yellow panels mark the side of the church, with a cross set into the front façade.',
    category: 'designs',
  },
  {
    id: 'achimota',
    src: '/images/projects/achimota.webp',
    alt: 'Rendering of a multistorey building with staggered terraces',
    caption: 'Commercial building in Achimota',
    description: 'The mixed-use design places a penthouse on the sixth floor above a stepped street façade.',
    category: 'designs',
  },
  {
    id: 'tema',
    src: '/images/projects/tema.webp',
    alt: 'Rendering of a broad staircase against a brick façade',
    caption: 'Emmanuel Events Centre, Tema Community 5',
    description: 'An external staircase connects the levels of a development that combines an events centre, a clinic and apartments.',
    category: 'designs',
  },
  {
    id: 'twin-towers',
    src: '/images/projects/twin-towers.webp',
    alt: 'Hostel rendering framed by palm trees',
    caption: 'Twin Towers Hostel',
    description: 'The design combines hostel accommodation and commercial space, with a covered entrance facing the landscaped grounds.',
    category: 'designs',
  },
];

export const galleryCategories: { id: GalleryCategory; eyebrow: string; title: string; description: string }[] = [
  {
    id: 'designs',
    eyebrow: 'Architectural designs',
    title: 'Six projects on the drawing board',
    description: 'These 3D renderings show how each building sits on its site, from a three-home development to a neighbourhood church.',
  },
  {
    id: 'in-progress',
    eyebrow: 'In progress',
    title: 'On site across Ghana',
    description: 'Follow the work from exposed block walls to roofing, glazing and exterior finishes.',
  },
  {
    id: 'groundworks',
    eyebrow: 'Groundworks',
    title: 'Where a build begins',
    description: 'Foundation trenches and low walls show the layout of the rooms before the building takes shape.',
  },
  {
    id: 'drawing-to-delivery',
    eyebrow: 'Drawing to delivery',
    title: 'Before and after',
    description: 'Compare a design with the work on site and see how individual details change during construction.',
  },
  {
    id: 'completed',
    eyebrow: 'Completed',
    title: 'A finished family home',
    description: 'The covered entrance provides a shaded space between the driveway and the front door.',
  },
];
