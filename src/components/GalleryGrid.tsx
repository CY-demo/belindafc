import { Link } from "react-router-dom";

interface GalleryItem {
  id: string;
  title: string;
  image_url: string;
}

interface GalleryGridProps {
  items: GalleryItem[];
  basePath: string;
  isLoading?: boolean;
}

const GalleryGrid = ({ items, basePath, isLoading }: GalleryGridProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="gallery-card aspect-[4/3] bg-muted animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <p className="text-lg">No items to display yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item, index) => (
        <Link
          key={item.id}
          to={`${basePath}/${item.id}`}
          className="gallery-card group cursor-pointer"
          style={{
            animationDelay: `${index * 0.1}s`,
          }}
        >
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={item.image_url}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default GalleryGrid;
