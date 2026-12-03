import Image from 'next/image';
import ConstructionLayout from '@/components/ConstructionLayout';
import ConstructionInquiryForm from '@/components/ConstructionInquiryForm';
import { COMPANY_INFO } from '@/data/mockData';
import { constructionServices } from '@/data/construction';

export default function ContactPage({ searchParams }: { searchParams: { service?: string } }) {
  const initialService = (searchParams.service === 'payment-packages' || constructionServices.some(s => s.id === searchParams.service)) ? searchParams.service : '';
  return <ConstructionLayout><div className="content-width py-14 sm:py-20">
    <header className="max-w-3xl mb-12"><p className="text-sm uppercase tracking-widest font-semibold text-[#176b4a] mb-4">Contact JCL</p><h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Let’s talk about your build.</h1><p className="mt-6 text-lg text-slate-600 leading-relaxed">Contact our construction team about drawings, site preparation, building work, project management or payment packages.</p><div className="flex flex-wrap gap-4 mt-6"><a className="button" href={"tel:" + COMPANY_INFO.phones[0].clean}>Call JCL</a><a className="text-link" href={COMPANY_INFO.social.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div></header>
    <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12">
      <section className="border border-slate-200 rounded-lg p-6 sm:p-8 self-start"><h2 className="text-2xl font-semibold mb-6">Project inquiry</h2><ConstructionInquiryForm initialService={initialService} /></section>

      <section className="space-y-6"><Image src="/images/office/office-building-1.jpg" alt="JCL office at New Bortiano" width={900} height={600} className="w-full h-auto rounded-md" />
        <div><h2 className="text-2xl font-semibold">Visit our office</h2><p className="mt-3 text-base text-slate-600 leading-relaxed">{COMPANY_INFO.address}</p><p className="mt-2 text-base text-slate-600">{COMPANY_INFO.locationDetails.building}</p></div>
        <div><h3 className="font-semibold text-lg">Find us</h3><p className="mt-3 text-slate-600 leading-relaxed">{COMPANY_INFO.locationDetails.directions}</p><a className="text-link inline-block mt-4" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('JCL Real Estate ' + COMPANY_INFO.address)} target="_blank" rel="noopener noreferrer">Find our office on Google Maps (opens a new tab)</a></div>
        <div><h3 className="font-semibold text-lg">Call or email</h3>{COMPANY_INFO.phones.map(phone => <a key={phone.clean} href={'tel:' + phone.clean} className="block mt-3 text-[#102b3c] hover:underline">{phone.number}</a>)}<a href={'mailto:' + COMPANY_INFO.email} className="block mt-3 text-[#102b3c] hover:underline break-all">{COMPANY_INFO.email}</a></div>
        <a href={COMPANY_INFO.social.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-3 border border-slate-300 rounded-md font-semibold hover:bg-slate-50">Chat on WhatsApp</a>
      </section>
    </div>
    <section className="office-gallery" aria-labelledby="office-gallery-heading"><h2 id="office-gallery-heading">Recognise our office</h2><div className="office-gallery-grid">{COMPANY_INFO.officeImages.slice(1).map(photo => <figure key={photo.src}><a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={'View larger photo: ' + photo.title + ' (opens a new tab)'}><Image src={photo.src} alt={photo.alt} width={640} height={480} sizes="(max-width: 639px) 100vw, 33vw" /></a><figcaption>{photo.title}. <a href={photo.src} target="_blank" rel="noopener noreferrer" className="text-link">View larger photo</a></figcaption></figure>)}</div></section>
  </div></ConstructionLayout>;
}
