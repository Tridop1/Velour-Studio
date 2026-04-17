import { useState } from 'react';
import { GalleryItem } from '../types';
import GalleryHero from '../components/gallery_components/GalleryHero';
import GalleryGrid from '../components/gallery_components/GalleryGrid';
import VideoReel from '../components/gallery_components/VideoReel';
import Lightbox from '../components/gallery_components/Lightbox';
import CTABanner from '../components/gallery_components/CTABanner';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <div className="pt-24">
      <GalleryHero />
      <GalleryGrid onImageSelect={setSelectedImage} />
      <VideoReel />
      <Lightbox selectedImage={selectedImage} onClose={() => setSelectedImage(null)} />
      <CTABanner />
    </div>
  );
}
