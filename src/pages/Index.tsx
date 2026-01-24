import MainLayout from "@/components/MainLayout";
import GalleryGrid from "@/components/GalleryGrid";
import { usePaintings } from "@/hooks/usePaintings";

const Index = () => {
  const { data: paintings, isLoading } = usePaintings();

  return (
    <MainLayout>
      <div className="max-w-5xl animate-fade-in">
        <GalleryGrid
          items={paintings || []}
          basePath="/work"
          isLoading={isLoading}
        />
      </div>
    </MainLayout>
  );
};

export default Index;
