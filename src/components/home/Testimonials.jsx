import React, { useState, useEffect } from 'react';

const testimonialsData = [
  {
    id: 1,
    name: "Victoria Charles",
    designation: "Quebec",
    quote: "It is a long-established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more",
    rating: 4.8,
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Benjamin Adams",
    designation: "New York",
    quote: "Experience was excellent! Every detail was taken care of. The resort environment is breathtaking and the service is second to none.",
    rating: 5.0,
    avatar: "https://randomuser.me/api/portraits/men/44.jpg",
  },
  {
    id: 3,
    name: "Chloe Evans",
    designation: "Paris",
    quote: "The Katpana Desert view is out of this world. Combining the unique desert landscape with modern resort luxury was a masterstroke.",
    rating: 4.9,
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const floatingAvatarsData = [
  { id: 1, image: "https://randomuser.me/api/portraits/women/43.jpg", positionStyle: { top: '15%', left: '8%' } },
  { id: 2, image: "https://randomuser.me/api/portraits/men/22.jpg", positionStyle: { bottom: '25%', left: '4%' } },
  { id: 3, image: "https://randomuser.me/api/portraits/men/55.jpg", positionStyle: { top: '15%', right: '10%' } },
  { id: 4, image: "https://randomuser.me/api/portraits/women/31.jpg", positionStyle: { top: '50%', right: '2%', width: '90px', height: '90px' } },
  { id: 5, image: "https://randomuser.me/api/portraits/men/11.jpg", positionStyle: { bottom: '20%', right: '15%' } },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-slide logic: Changes every 3 seconds (3000ms), pauses if user hovers
  useEffect(() => {
    if (isHovered) return; // Stop sliding when hovered

    const slideInterval = setInterval(() => {
      setActiveIndex((current) => (current === testimonialsData.length - 1 ? 0 : current + 1));
    }, 3000);

    return () => clearInterval(slideInterval); // Cleanup interval on unmount
  }, [isHovered]);

  const currentTestimonial = testimonialsData[activeIndex];

  return (
    <section className="bg-neutral-100 py-32 md:py-48 relative overflow-hidden">

      {/* Premium Inline Animations */}
      <style>
        {`
          @keyframes premiumFadeIn {
            0% { opacity: 0; transform: translateY(15px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes gentleFloat {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
          }
          .animate-premium-fade {
            animation: premiumFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        `}
      </style>

      {/* World Map Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSIjYThhOGE4IiBmaWxsLW9wYWNpdHk9IjAuNSI+PHBhdGggZD0iTTAgMGg2MHY2MEgwem0zMCAzMWMtNS41MjMgMC0xMC00LjQ3Ny0xMC0xMFMzNC40NzcgMTEgNDAgMTFzMTAgNC40NzcgMTAgMTAtNC40NzcgMTAtMTAgMTB6bTAgMEM0NS41MjMgMzEgNTAgMzUuNDc3IDUwIDQxcy00LjQ3NyAxMC0xMCAxMC0xMC00LjQ3Ny0xMC0xMCA0LjQ3Ny0xMCAxMCAxMHoiLz48L2c+PC9zdmc+')" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col items-center">

        {/* Section Title */}
        <h2 className="text-center text-4xl sm:text-5xl md:text-6xl font-serif text-[#084236] leading-tight mb-20 max-w-2xl">
          Hear From Our Satisfied<br />Customers
        </h2>

        {/* CENTRAL TESTIMONIAL CARD
          Includes mouse events to pause auto-slide, and the React 'key' trick 
          to force the animation to replay every time the slide changes.
        */}
        <div
          className="w-full flex flex-col items-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Key triggers re-render for animation */}
          <div key={activeIndex} className="animate-premium-fade relative flex flex-col items-center max-w-4xl w-full text-center p-6 md:p-10">

            {/* Avatar & Rating Badge */}
            <div className="flex items-center mb-10 relative">
              <img
                src={currentTestimonial.avatar}
                alt={currentTestimonial.name}
                className="w-28 h-28 md:w-32 md:h-32 rounded-full aspect-square object-cover shadow-[0_15px_30px_rgba(0,0,0,0.15)] border-[5px] border-white"
              />
              <div className="absolute -right-4 bottom-2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#084236] text-white flex items-center justify-center font-bold text-lg md:text-xl shadow-[0_10px_20px_rgba(8,66,54,0.3)] border-4 border-white">
                <span className="text-sm text-[#c59b27] mr-1">★</span> {currentTestimonial.rating.toFixed(1)}
              </div>
            </div>

            {/* Quote */}
            <p className="font-sans text-lg md:text-2xl text-neutral-600 leading-relaxed max-w-3xl mb-10 font-light px-4 italic">
              "{currentTestimonial.quote}"
            </p>

            {/* Name & Designation */}
            <h4 className="font-serif text-2xl md:text-3xl font-bold text-[#084236] mb-2 tracking-wide">
              {currentTestimonial.name}
            </h4>
            <p className="text-md md:text-lg text-[#c59b27] font-medium tracking-widest uppercase text-[11px]">
              {currentTestimonial.designation}
            </p>

          </div>
        </div>

        {/* PAGINATION DOTS */}
        <div className="flex row items-center justify-center gap-3 mt-12 md:mt-16">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`transition-all duration-500 ease-in-out rounded-full ${index === activeIndex
                  ? 'w-8 h-2.5 bg-[#c59b27]' // Active state stretches out
                  : 'w-2.5 h-2.5 bg-neutral-300 hover:bg-[#084236]' // Inactive state
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>

      {/* THE 'CLOUD' OF FLOATING AVATARS */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {floatingAvatarsData.map(avatar => (
          <img
            key={avatar.id}
            src={avatar.image}
            alt="customer"
            className="hidden md:block absolute rounded-full w-16 h-16 md:w-20 md:h-20 aspect-square object-cover shadow-[0_15px_30px_rgba(0,0,0,0.1)] border-4 border-white opacity-80"
            style={{
              ...avatar.positionStyle,
              // Stagger the floating animation so they don't all move up and down at the exact same time
              animation: `gentleFloat ${4 + avatar.id}s ease-in-out infinite`
            }}
          />
        ))}
      </div>

    </section>
  );
}