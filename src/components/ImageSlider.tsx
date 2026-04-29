import { useState } from 'react';

const SLIDES = 
[
  { src: '/thegrill_primerib.jpg', text: 'Wood-Fired Ribeye' },
  { src: '/thegrill_salmon.jpg', text: 'Smoked Cedar Salmon' },
  { src: '/thegrill_veggieskewer.jpg', text: 'Charred Veggie Skewers' },
  { src: '/thegrill_cheeseburger.jpg', text: 'The Grill Burger' },
  { src: '/thegrill_oysters.jpg', text: 'Cheesy Grilled Oysters' },
  { src: '/thegrill_lampchops.jpg', text: 'Lampchop Rack' },
];

export default function ImageSlider() 
{
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => 
    {
    setCurrentIndex((prevIndex) => (prevIndex === SLIDES.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => 
  {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? SLIDES.length - 1 : prevIndex - 1));
  };

  const goToSlide = (slideIndex: number) => 
  {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className="max-w-[1000px] w-[90%] mx-auto relative group mt-16 mb-8">
      
      <div className="relative w-full h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl border border-neutral-700">
        
        <img 
          src={SLIDES[currentIndex].src} 
          alt={SLIDES[currentIndex].text}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        
        <div className="absolute bottom-0 w-full bg-black/60 text-white text-center py-4 text-2xl font-bold backdrop-blur-sm">
          {SLIDES[currentIndex].text}
        </div>
      </div>

      <button 
        onClick={prevSlide}
        className="absolute top-[50%] -translate-y-[-50%] left-0 text-3xl text-white bg-black/50 hover:bg-black/80 px-4 py-3 rounded-r cursor-pointer transition-colors"
      >
        &#10094;
      </button>

      <button 
        onClick={nextSlide}
        className="absolute top-[50%] -translate-y-[-50%] right-0 text-3xl text-white bg-black/50 hover:bg-black/80 px-4 py-3 rounded-l cursor-pointer transition-colors"
      >
        &#10095;
      </button>

      <div className="flex justify-center gap-3 mt-6">
        {SLIDES.map((_, index) => (
          <div 
            key={index}
            onClick={() => goToSlide(index)}
            className={`
              cursor-pointer h-4 w-4 rounded-full transition-colors 
              ${currentIndex === index ? 'bg-grill-red' : 'bg-neutral-500 hover:bg-neutral-400'}
            `}
          ></div>
        ))}
      </div>
    </div>
  );
}