import Navbar from '@/components/Navbar';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <div className="bg-green-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Explore the beauty and comfort of our guest house
            </p>
          </div>
        </div>
        <Gallery />
      </div>
      <Footer />
    </div>
  );
}