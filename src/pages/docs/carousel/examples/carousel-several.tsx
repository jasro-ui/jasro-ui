import { Card } from "@jasro/card.tsx";
import { Carousel } from "@jasro/carousel.tsx";

const slides = [1, 2, 3, 4, 5, 6];

export default function CarouselSeveral() {
  return (
    <Carousel aria-label="Products" slideClassName="basis-1/2 sm:basis-1/3">
      {slides.map((slide) => (
        <Card key={slide} className="grid h-32 place-items-center text-2xl font-semibold">
          {slide}
        </Card>
      ))}
    </Carousel>
  );
}
