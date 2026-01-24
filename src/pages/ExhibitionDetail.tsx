import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar } from "lucide-react";
import MainLayout from "@/components/MainLayout";
import { useExhibition } from "@/hooks/useExhibitions";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

const ExhibitionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: exhibition, isLoading } = useExhibition(id || "");

  const formatDateRange = () => {
    if (!exhibition?.start_date) return null;
    const start = format(new Date(exhibition.start_date), "MMMM d, yyyy");
    if (exhibition.end_date) {
      const end = format(new Date(exhibition.end_date), "MMMM d, yyyy");
      return `${start} — ${end}`;
    }
    return start;
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="max-w-5xl animate-pulse">
          <div className="aspect-[16/9] bg-muted rounded-gallery mb-8" />
          <div className="h-12 bg-muted rounded w-1/2 mb-4" />
          <div className="h-6 bg-muted rounded w-3/4" />
        </div>
      </MainLayout>
    );
  }

  if (!exhibition) {
    return (
      <MainLayout>
        <div className="max-w-5xl">
          <Link
            to="/exhibitions"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to exhibitions
          </Link>
          <p className="text-lg text-muted-foreground">Exhibition not found.</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-5xl animate-fade-in">
        <Link
          to="/exhibitions"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to exhibitions
        </Link>

        {/* Poster Image */}
        <div className="gallery-card mb-8">
          <img
            src={exhibition.poster_url}
            alt={exhibition.title}
            className="w-full h-auto max-h-[60vh] object-contain"
          />
        </div>

        {/* Exhibition Details */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h1 className="artwork-title text-5xl mb-6">{exhibition.title}</h1>
            {exhibition.description && (
              <p className="text-muted-foreground leading-relaxed text-lg">
                {exhibition.description}
              </p>
            )}
          </div>

          <div className="space-y-4">
            {exhibition.venue && (
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">{exhibition.venue}</p>
                  {exhibition.location && <p>{exhibition.location}</p>}
                </div>
              </div>
            )}
            
            {formatDateRange() && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Calendar className="w-5 h-5 flex-shrink-0" />
                <p>{formatDateRange()}</p>
              </div>
            )}

            <Button className="mt-6 rounded-full px-8 py-6 text-base">
              Learn more
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ExhibitionDetail;
