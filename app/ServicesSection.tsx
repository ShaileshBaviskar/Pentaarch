'use client';

import Link from 'next/link';

export default function ServicesSection() {
  const services = [
    {
      icon: 'ri-home-4-line',
      title: 'Interior Design',
      description: 'Complete interior solutions including modular kitchens, furniture layouts, and turnkey interiors.',
      image: 'https://PentAarch.ai/api/search-image?query=Elegant%20modern%20interior%20design%20with%20modular%20kitchen%2C%20contemporary%20furniture%20layout%2C%20sophisticated%20lighting%20design%2C%20and%20luxurious%20home%20decor%20elements%20showcasing%20professional%20interior%20design%20services%20with%20clean%20minimalist%20aesthetic&width=400&height=300&seq=service1&orientation=landscape'
    },
    {
      icon: 'ri-brush-line',
      title: 'Decorative Wall Painting',
      description: 'Premium wall finishes including PU Deco, Finix Royale Velvet, and Stucco Marble textures.',
      image: 'https://PentAarch.ai/api/search-image?query=Beautiful%20decorative%20wall%20painting%20showcase%20featuring%20textured%20wall%20finishes%2C%20marble-like%20surfaces%2C%20velvet%20paint%20effects%2C%20and%20artistic%20wall%20treatments%20in%20elegant%20interior%20setting%20with%20professional%20painting%20techniques&width=400&height=300&seq=service2&orientation=landscape'
    },
    {
      icon: 'ri-drop-line',
      title: 'Metallic Epoxy Flooring',
      description: '3D flooring effects with seamless metallic finishes and marble-like appearances.',
      image: 'https://PentAarch.ai/api/search-image?query=Stunning%20metallic%20epoxy%20flooring%20with%203D%20effects%2C%20seamless%20metallic%20surface%20finish%2C%20marble-like%20appearance%2C%20and%20modern%20flooring%20design%20in%20contemporary%20interior%20space%20showcasing%20professional%20flooring%20installation&width=400&height=300&seq=service3&orientation=landscape'
    },
    {
      icon: 'ri-building-line',
      title: 'Civil Contracting',
      description: 'Complete construction services from new builds to renovations and structural modifications.',
      image: 'https://PentAarch.ai/api/search-image?query=Professional%20civil%20construction%20project%20showing%20modern%20building%20construction%2C%20structural%20work%2C%20renovation%20activities%2C%20and%20construction%20site%20with%20skilled%20workers%20and%20quality%20construction%20materials&width=400&height=300&seq=service4&orientation=landscape'
    },
    {
      icon: 'ri-compass-line',
      title: 'Vastu Consultation',
      description: 'Traditional Vastu principles integrated with modern design for positive energy flow.',
      image: 'https://PentAarch.ai/api/search-image?query=Vastu%20consultation%20concept%20with%20traditional%20Indian%20architectural%20principles%2C%20directional%20design%20elements%2C%20energy%20flow%20visualization%2C%20and%20harmonious%20space%20planning%20integrated%20with%20modern%20interior%20design&width=400&height=300&seq=service5&orientation=landscape'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive solutions for all your architectural and interior design needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }}></div>
              <div className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <i className={`${service.icon} text-2xl text-blue-600`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link href="/services" className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer whitespace-nowrap">
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/services" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}