import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  // Add escape key listener to close and arrow keys to navigate
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden'; // Lock scrolling
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset'; // Restore scrolling
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  if (currentIndex === null || !images || images.length === 0) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="lightbox-close" onClick={onClose} aria-label="Close lightbox">
          <X size={32} />
        </button>

        {/* Previous Button */}
        {images.length > 1 && (
          <button className="lightbox-nav prev" onClick={onPrev} aria-label="Previous image">
            <ChevronLeft size={32} />
          </button>
        )}

        {/* Current Image */}
        <img 
          src={images[currentIndex]} 
          alt={`Gallery image ${currentIndex + 1}`} 
          className="lightbox-img" 
        />

        {/* Next Button */}
        {images.length > 1 && (
          <button className="lightbox-nav next" onClick={onNext} aria-label="Next image">
            <ChevronRight size={32} />
          </button>
        )}
      </div>
    </div>
  );
}
