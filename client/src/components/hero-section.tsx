import SearchBar from "./search-bar";

export default function HeroSection() {
  return (
    <section className="hero-gradient text-primary-foreground py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find the best <br className="hidden md:block"/>
            <span className="text-accent">professionals</span> in the US
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
            Get free quotes within minutes
          </p>
          
          <SearchBar />
          
          <p className="mt-4 text-sm text-primary-foreground/80">
            Popular: <span className="font-medium">House Cleaning, Web Design, Personal Trainers</span>
          </p>
        </div>
      </div>
    </section>
  );
}
