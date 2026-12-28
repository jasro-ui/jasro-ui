import { Card } from "@jasro/card.tsx";
import { Carousel } from "@jasro/carousel.tsx";

const slides = [1, 2, 3, 4, 5];

export default function CarouselStill() {
  return (
    <Carousel aria-label="Numbers" className="max-w-xs" animated={false}>
      {slides.map((slide) => (
        <Card key={slide} className="grid h-44 place-items-center text-4xl font-semibold">
          {slide}
        </Card>
      ))}
    </Carousel>
  );
}
