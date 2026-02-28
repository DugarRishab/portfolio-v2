import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WORK_EXPERIENCE } from '../../constants-new';
import WorkExperienceCard from '../cards/WorkExperienceCard';

const WorkCarouselSection: React.FC = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Infinite Carousel Logic
  // We duplicate the array to create a seamless loop effect visually
  const carouselItems = [...WORK_EXPERIENCE, ...WORK_EXPERIENCE];

  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % WORK_EXPERIENCE.length);
    }, 10000); // Moves every 10 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative px-6 md:px-16 mb-40 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        {/* Carousel Container */}
        <div className="flex gap-6 md:gap-8 overflow-visible">
          <motion.div
            className="flex gap-6 md:gap-8"
            animate={{
              x: `-${carouselIndex * 340}px` // Assumes card width + gap is approx 340px
            }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          >
            {carouselItems.map((item, index) => (
              <WorkExperienceCard
                key={`${item.id}-${index}`}
                company={item.company}
                role={item.role}
                description={item.description}
                duration={item.duration}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default WorkCarouselSection;
