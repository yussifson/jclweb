import Image from 'next/image';
import Link from 'next/link';
import { completedProjects } from '@/data/projectMedia';
export default function CompletedProjects({ preview = false }: { preview?: boolean }) {
 const projects = completedProjects.filter(project=>project.photos.length>0);
 if (!projects.length) return null;
 return <section className="content-width completed-projects" aria-labelledby={preview?'featured-projects-title':'completed-projects-title'}>
  <div className="section-heading"><div><p className="eyebrow">Built by JCL</p><h2 id={preview?'featured-projects-title':'completed-projects-title'}>Completed projects.</h2></div>{preview&&<Link href="/projects" className="text-link">View all completed projects</Link>}</div>
  <div className="completed-project-grid">{(preview?projects.slice(0,2):projects).map(project=><article key={project.id} id={project.id}>
   <div className="project-cover"><Image src={project.photos[0].src} alt={project.photos[0].alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
   <h3>{project.title}</h3><p className="project-location">{project.location}{project.completionYear?' · Completed '+project.completionYear:''}</p><p>{project.scope}</p>
   {preview?<Link href={'/projects#'+project.id} className="text-link">View this project</Link>:project.photos.length>1&&<details><summary>View more photos of {project.title}</summary><div className="project-gallery">{project.photos.slice(1).map(photo=><figure key={photo.src}><Image src={photo.src} alt={photo.alt} width={1000} height={750} sizes="(max-width: 700px) 100vw, 50vw" className="w-full h-auto"/><figcaption>{photo.alt}</figcaption></figure>)}</div></details>}
  </article>)}</div>
 </section>;
}
