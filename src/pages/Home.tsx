import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, CheckCircle, Award, Users, Target } from 'lucide-react';
import tutLogo from '../assets/tut-logo.jpg';
import DBSALogo from '../assets/(DBSA).png';
import IECLogo from '../assets/IEC_SA.png';
import MpumalangaUniversityLogo from '../assets/Mpumalanga-University.png';
import SASSALogo from '../assets/SASSA.jpg';
import SITALogo from '../assets/State-Information-Technology-Agency-SITA.jpg';
import LimpopoDepartmentOfAgricultureLogo from '../assets/Limpopo_agriculture.png';
import MopaniDistrictMunicipalityLogo from '../assets/Mopani.png';
import PolokwaneLocalMunicipalityLogo from '../assets/polokwane.jpg';
import MarulengLocalMunicipalityLogo from '../assets/maruleng.jpg';
import BloubergLocalMunicipalityLogo from '../assets/Blouberg.jpg';
import logoBg from '../assets/image.png';
import serversImg from '../assets/servers_and_hardware.jpg';
import dataCablingImg from '../assets/data_cabling.jpeg';
import officeTelImg from '../assets/office_telephone_systems.jpg';


const clientLogos = [
  {
    src: IECLogo,
    alt: 'IEC (Electoral Commission of South Africa)',
  },
  {
    src: DBSALogo,
    alt: 'Development Bank of Southern Africa (DBSA)',
  },
  {
    src: MpumalangaUniversityLogo,
    alt: 'Mpumalanga University',
  },
  {
    src: tutLogo,
    alt: 'Tshwane University of Technology',
  },
  {
    src: SASSALogo,
    alt: 'South African Social Security Agency (SASSA)',
  },
  {
    src: SITALogo,
    alt: 'SITA (State Information Technology Agency)',
  },
  {
    src: LimpopoDepartmentOfAgricultureLogo,
    alt: 'Limpopo Department of Agriculture',
  },
  {
    src: MopaniDistrictMunicipalityLogo,
    alt: 'Mopani District Municipality',
  },
  {
    src: PolokwaneLocalMunicipalityLogo,
    alt: 'Polokwane Local Municipality',
  },
  {
    src: MarulengLocalMunicipalityLogo,
    alt: 'Maruleng Local Municipality',
  },
  {
    src: BloubergLocalMunicipalityLogo,
    alt: 'Blouberg Local Municipality',
  },
];

const LOGOS_PER_VIEW = 4;
const heroImages = [
  logoBg,
  serversImg,
  dataCablingImg,
  officeTelImg
];

const Home = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [imageError, setImageError] = useState(Array(clientLogos.length).fill(false));
  const [heroIndex, setHeroIndex] = useState(0);
  const features = [
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: "Industry Excellence",
      description: "Recognized leaders in our field with multiple industry awards and certifications."
    },
    {
      icon: <Users className="h-8 w-8 text-teal-600" />,
      title: "Expert Team",
      description: "Highly skilled professionals with decades of combined experience and expertise."
    },
    {
      icon: <Target className="h-8 w-8 text-orange-600" />,
      title: "Results Focused",
      description: "Committed to delivering measurable results that drive your business forward."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-green-600" />,
      title: "Proven Track Record",
      description: "Consistently successful outcomes across diverse industries and business sizes."
    }
  ];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) =>
        prev + LOGOS_PER_VIEW >= clientLogos.length ? 0 : prev + 1
      );
    }, 3000); // Change slide every 3 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const prevLogo = () => {
    setCarouselIndex((prev) => (prev === 0 ? Math.max(clientLogos.length - LOGOS_PER_VIEW, 0) : prev - 1));
  };
  const nextLogo = () => {
    setCarouselIndex((prev) =>
      prev + LOGOS_PER_VIEW >= clientLogos.length ? 0 : prev + 1
    );
  };

  const handleImageError = (idx: number) => {
    setImageError((prev) => {
      const updated = [...prev];
      updated[idx] = true;
      return updated;
    });
  };

  return (
    <div className="pt-32">
      {/* Hero Section with Carousel */}
      <section
        className="relative flex items-center justify-center h-[480px] md:h-[520px] w-full overflow-hidden"
      >
        <img
          src={heroImages[heroIndex]}
          alt="Hero Background"
          className={`absolute inset-0 w-full h-full transition-all duration-700 z-0 ${heroIndex === 0 ? 'object-contain bg-white' : 'object-cover'}`}
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 z-10 transition-all duration-700" />
        <div className="relative z-20 flex flex-col items-center justify-center w-full h-full text-center">
          <Link
            to="/contact"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded font-semibold text-lg transition-colors duration-200 mb-4"
          >
            TALK WITH OUR EXPERT
          </Link>
        </div>
      </section>

      {/* Clients and Partners Carousel */}
      <section className="bg-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4">
            <span className="text-lg font-semibold text-gray-800">Clients And Partners</span>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button
              aria-label="Previous client"
              onClick={prevLogo}
              className="bg-red-600 hover:bg-red-700 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl focus:outline-none"
            >
              &#60;
            </button>
            <div className="flex gap-6 w-full max-w-4xl justify-center">
              {clientLogos.slice(carouselIndex, carouselIndex + LOGOS_PER_VIEW).map((logo, idx) => (
                <div key={carouselIndex + idx} className="flex flex-col items-center w-48">
                  {!imageError[carouselIndex + idx] ? (
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="h-20 object-contain mx-auto transition-all duration-300 bg-white rounded shadow"
                      style={{ maxWidth: '200px' }}
                      onError={() => handleImageError(carouselIndex + idx)}
                    />
                  ) : (
                    <div className="h-20 flex items-center justify-center mx-auto bg-gray-100 rounded px-4 w-full" style={{ maxWidth: '200px' }}>
                      <span className="text-sm font-semibold text-gray-700 text-center">{logo.alt}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button
              aria-label="Next client"
              onClick={nextLogo}
              className="bg-red-600 hover:bg-red-700 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl focus:outline-none"
            >
              &#62;
            </button>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results for our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have transformed their businesses with our professional services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
            >
              Contact Us Today
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-200 font-semibold"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;