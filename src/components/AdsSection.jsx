import { useData } from '../context/DataContext';

const AdsSection = () => {
  const { ads } = useData();

  if (ads.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Special Offers
        </h2>
        <div className="flex flex-nowrap gap-4 overflow-x-auto pb-4">
          {ads.map((ad) => (
            <a
              key={ad.id}
              href={ad.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 group"
            >
              <div className="w-64 h-32 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src={ad.url}
                  alt={ad.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdsSection;