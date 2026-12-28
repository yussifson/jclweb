import Image from 'next/image';
import { COMPANY_INFO } from '@/data/mockData';

// JCL.pptx, slides 51 and 50. The photographs show project presentations.
const awards = [
  {
    title: 'Nkawkaw Police Division',
    src: '/images/projects/nkawkaw-police-division.jpg',
    alt: 'Eric Kwaw in a white shirt shaking hands with a uniformed police officer above the bungalow design board.',
    caption: `JCL CEO ${COMPANY_INFO.ceo.name} receives the contract for civil and infrastructure works on the senior police officers’ bungalow project in Nkawkaw.`,
  },
  {
    title: 'Kwame Nkrumah Memorial Hotel',
    src: '/images/projects/kwame-nkrumah-memorial-hotel.jpg',
    alt: 'A JCL team member in a reflective shirt shaking hands as the group holds up the hotel design.',
    caption: 'A member of the JCL team accepts the hotel project contract on behalf of the company.',
  },
];

export default function ContractAwards() {
  return (
    <section className="gallery-group contract-awards" id="contract-awards" aria-labelledby="awards-heading">
      <div className="gallery-group-head">
        <p className="eyebrow">JCL Royal Group</p>
        <h2 id="awards-heading">Contract <em>awards</em></h2>
      </div>
      <div className="gallery-grid gallery-grid-two">
        {awards.map(award => (
          <figure className="gallery-tile" key={award.src}>
            <Image
              src={award.src}
              alt={award.alt}
              width={1080}
              height={810}
              sizes="(max-width: 639px) 95vw, (max-width: 1400px) 46vw, 640px"
              className="w-full h-auto"
            />
            <figcaption>
              <strong>{award.title}</strong>
              {award.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
