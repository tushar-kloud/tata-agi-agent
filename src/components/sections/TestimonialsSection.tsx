import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

interface TestimonialProps {
  name: string;
  rating: number;
  comment: string;
}

function Testimonial({ name, rating, comment }: TestimonialProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex items-center space-x-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={i < rating ? "#33b1d4" : "none"}
              stroke={i < rating ? "#33b1d4" : "#d1d5db"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>
        <p className="text-gray-700 mb-4 text-sm">{comment}</p>
        <div className="text-[#224473] font-medium">{name}</div>
      </CardContent>
    </Card>
  );
}

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Anil Dafale",
      rating: 5,
      comment: "Very good. keep growing. Best of luck tata group and company's.",
    },
    {
      name: "Rahul Sharma",
      rating: 4,
      comment: "Great experience with TATA AIG. The policy was issued instantly and the customer support was very helpful.",
    },
    {
      name: "Priya Patel",
      rating: 5,
      comment: "I've been using TATA AIG for car insurance for 5 years. Their claim settlement process is smooth and hassle-free.",
    },
    {
      name: "Suresh Kumar",
      rating: 4,
      comment: "Good service overall. The premium rates are competitive and the coverage is extensive.",
    },
  ];

  return (
    <section className="py-16 bg-white" id="testimonials">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#224473]">
            What Our Customers Are Saying
          </h2>
          <Link href="#" className="text-sm text-[#33b1d4] hover:underline">
            Read All Reviews
          </Link>
        </div>

        <Carousel className="w-full">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-2">
                <Testimonial
                  name={testimonial.name}
                  rating={testimonial.rating}
                  comment={testimonial.comment}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-4">
            <CarouselPrevious className="relative static" />
            <CarouselNext className="relative static" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
