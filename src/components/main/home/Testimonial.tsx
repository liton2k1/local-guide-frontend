/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useGetAllReviewsQuery } from "@/redux/features/review/reviewApi";

const Testimonial = () => {
  const { data, isLoading, isError } = useGetAllReviewsQuery(undefined);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2);
      } else {
        setCardsToShow(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
  }, [cardsToShow]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive">Failed to load data !</p>
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const reviews = data.data;

  if (reviews.length === 0) {
    return (
      <div className="container mx-auto px-5 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Travelers Say</h2>
          <p className="text-muted-foreground">No testimonials available yet</p>
        </div>
      </div>
    );
  }

  const maxIndex = Math.max(0, reviews.length - cardsToShow);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <div className="container mx-auto px-5 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">What Our Travelers Say</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Read authentic experiences from travelers who have explored Bangladesh
          with our expert local guides
        </p>
      </div>

      <div className="relative">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(calc(-${
                currentIndex * (100 / cardsToShow)
              }% - ${currentIndex * 20}px))`,
              gap: "20px",
            }}
          >
            {reviews.map((review: any) => (
              <div
                key={review._id}
                className="shrink-0 flex-none"
                style={{
                  width: `calc(${100 / cardsToShow}% - ${
                    (20 * (cardsToShow - 1)) / cardsToShow
                  }px)`,
                }}
              >
                <Card className="shadow-none p-0 h-full">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <Quote className="w-10 h-10 text-primary/20" />
                    </div>

                    <div className="flex items-center gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-foreground mb-6 line-clamp-4">
                      {review.comment}
                    </p>

                    <div className="flex items-center gap-3 pt-4 border-t">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={review.tourist?.profilePic || "/placeholder.jpg"}
                          alt={review.tourist?.name}
                        />
                        <AvatarFallback>
                          {review.tourist?.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm">
                          {review.tourist?.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Tour: {review.listing?.title}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3 pt-3 border-t">
                      <Avatar className="w-8 h-8">
                        <AvatarImage
                          src={review.guide?.profilePic || "/placeholder.jpg"}
                          alt={review.guide?.name}
                        />
                        <AvatarFallback>
                          {review.guide?.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Guided by{" "}
                          <span className="font-medium text-foreground">
                            {review.guide?.name}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full disabled:opacity-50"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="rounded-full disabled:opacity-50"
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
