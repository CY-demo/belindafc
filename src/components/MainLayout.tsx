import { ReactNode } from "react";
import ArtistSidebar from "./ArtistSidebar";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <ArtistSidebar />
      <main className="ml-80 min-h-screen p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
