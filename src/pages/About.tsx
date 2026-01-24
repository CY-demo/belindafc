import MainLayout from "@/components/MainLayout";

const About = () => {
  return (
    <MainLayout>
      <div className="max-w-3xl animate-fade-in">
        <h1 className="artwork-title text-5xl mb-8">About</h1>
        
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Belinda FC Lo is a visual artist whose oil paintings explore the 
            interplay of light, color, and emotion. Her work draws inspiration 
            from the natural world, capturing fleeting moments of beauty in 
            landscapes, florals, and quiet interior scenes.
          </p>
          
          <p>
            With a classical approach to technique and a contemporary eye for 
            composition, Belinda creates works that invite contemplation and 
            connection. Each piece is crafted with meticulous attention to detail, 
            resulting in paintings that feel both timeless and intimately personal.
          </p>
          
          <p>
            Originally trained in traditional oil painting, Belinda has developed 
            a distinctive style that balances realism with a subtle impressionistic 
            quality. Her palette reflects the warm, golden tones of the California 
            landscape where she lives and works.
          </p>
          
          <p>
            Belinda's work has been exhibited in galleries throughout the Bay Area 
            and is held in private collections worldwide.
          </p>
        </div>
      </div>
    </MainLayout>
  );
};

export default About;
