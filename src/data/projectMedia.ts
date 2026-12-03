// Add only approved JCL project media and verified descriptions here.
// Keep original 2K footage separately; use a short compressed web MP4 here.
export const heroMedia: {
 poster: string; alt: string; credit: string; videoSrc?: string;
} = {
 poster: '/images/architecture/residence.jpg',
 alt: 'Contemporary residence; architecture inspiration, not a JCL project',
 credit: 'Architecture inspiration · Unsplash',
 // videoSrc: '/videos/jcl-project-hero.mp4',
};

export interface CompletedProject {
 id: string;
 title: string;
 location: string;
 scope: string;
 completionYear?: string;
 photos: { src: string; alt: string }[];
}

// Populate when JCL supplies its completed-project photographs.
export const completedProjects: CompletedProject[] = [];
