import React, { useState, useEffect } from 'react';
import pic1 from "../assets/pic1.jpg"; 
import pic2 from "../assets/pic2.jpg"; 
import pic3 from "../assets/pic3.jpg"; 
import pic4 from "../assets/pic4.jpg"; 
import { useNavigate } from 'react-router-dom';


const Body = ({ isAuthenticated }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { 
      id: 1, 
      image: pic2,
      heading: "Smart, Simple, and Just for You",
      position: "top-10 right-10", // Top right
      logo: true
    },
    { 
      id: 2, 
      image: pic1,
      heading: "Choose Smarter, Dream Bigger",
      position: "bottom-10 left-10", // Bottom left
      logo: true
    },
    { 
      id: 3, 
      image: pic3,
      heading: "Next-gen guidance for next-gen learners",
      position: "top-10 left-10", // Top left
      logo: true
    },
    { 
      id: 4, 
      image: pic4, // Using pic2 again for the 4th slide
      heading: "Bringing Opportunities to Students",
      position: "bottom-10 right-10", // Bottom right
      logo: true
    }
  ];
  
  useEffect(() => {
    // Auto-advance slides every 5 seconds
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [slides.length]);
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
  
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/student-registration');
    } else {
      navigate('/login', { state: { from: '/student-registration' } });
    }
  };

  return (
    <>
      {/* Heading Section */}
      <section className="flex flex-col items-center justify-center py-16 bg-white">    
         <div className="w-full max-w-4xl mx-auto text-center px-4">      
           <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-none mb-4">       
              <span className="block">AI-guided choices</span>          
              <span className="block">for future-ready students</span>    
            </h1> 
            <p className="text-base md:text-lg text-gray-700 mt-3 mb-1">Designed to empower every student with equal access to the right education.</p> 
            <p className="text-base md:text-lg text-gray-700 mb-8">Your marks, your preferences, your future — all mapped smartly.</p> 
            <div><button onClick={handleGetStarted} className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-8 rounded-full transition duration-300">Get Started</button></div> 
          </div>  
       </section>  
      {/* Image Slider Section with Speech Bubble Text Overlays */}
      <section className="py-10 px-12 mx-12 mb-12">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl h-96">
            {/* Slides */}
            <div 
              className="flex transition-transform duration-500 ease-in-out h-full" 
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide) => (
                <div key={slide.id} className="min-w-full flex-shrink-0 relative h-full">
                  <img 
                    src={slide.image} 
                    alt={`Slide ${slide.id}`} 
                    className="w-full h-full object-cover"
                  />
                  {/* Light overlay */}
                  <div className="absolute inset-0 bg-white opacity-20"></div>
                  
                  {/* Speech Bubble Text Overlay */}
                  <div className={`absolute ${slide.position} z-20 max-w-xs`}>
                    <div className="bg-white p-4 rounded-2xl shadow-md">
                      <div className="font-bold text-lg text-gray-900">
                        {slide.heading}
                      </div>
                      {slide.logo}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute top-1/2 left-4 -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10 hover:bg-gray-100"
            >
              ←
            </button>
            <button 
              onClick={nextSlide}
              className="absolute top-1/2 right-4 -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10 hover:bg-gray-100"
            >
              →
            </button>
            
            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full ${currentSlide === index ? 'bg-red-500' : 'bg-gray-300'}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Body;
