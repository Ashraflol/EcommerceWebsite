"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

const galleryImages = [
  "littlelions.jpg",
  "littlelionstreet.jpg",
  "product1.jpg",
  "storein.jpg",
  "storein2.jpg",
  "storein3.jpg",
  "storein4.jpg",
  "storein5.jpg",
  "storein6.jpg",
  "storein7.jpg",
  "storein8.jpg",
].map((name) => new URL(`../../assets/gallery/${name}`, import.meta.url).href);

export function GalleryCarousel() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-20">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10">
        <div>
          <p className="text-xs font-semibold text-accent uppercase tracking-[0.32em] mb-2">
            Gallery
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Little Lion in action
          </h2>
        </div>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Browse our newest product shots and store scenes from the Little Lion
          collection. Swipe or use the arrows to explore the full lineup.
        </p>
      </div>

      <Carousel
        className="relative"
        opts={{ align: "start", containScroll: "trimSnaps", loop: false }}
      >
        <CarouselPrevious className="bg-foreground text-background border border-border shadow-sm hover:bg-foreground/90" />
        <CarouselNext className="bg-foreground text-background border border-border shadow-sm hover:bg-foreground/90" />
        <CarouselContent className="flex">
          {galleryImages.map((src, index) => (
            <CarouselItem key={src} className="w-full md:w-[80%] lg:w-[70%]">
              <div className="rounded-[2rem] overflow-hidden border border-border bg-background shadow-xl">
                <img
                  src={src}
                  alt={`Little Lion gallery ${index + 1}`}
                  className="w-full h-[420px] object-cover md:h-[500px]"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
