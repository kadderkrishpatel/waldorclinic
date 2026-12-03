"use client";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import clsx from "clsx";
import { Eyebrow, Heading } from "@/src/components/ui/Typography";
import useSectionReveal from "@/src/components/hooks/useSectionReveal";
import { microneedlingSuccessStories } from "./Microneedling.data";
import "swiper/css";
import "swiper/css/pagination";

/**
 * Real client reviews, same look as the other treatment pages. Long reviews
 * use a smaller quote size so every card stays a comfortable height.
 */
export default function SuccessStories() {
  const sectionRef = useSectionReveal();
  const swiperRef = useRef<SwiperType | null>(null);
  const data = microneedlingSuccessStories;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#3D4844] rounded-[24px] lg:rounded-[40px] m-2 lg:m-4 py-5"
    >
      <Image
        src={data.rightImage}
        alt=""
        width={320}
        height={257}
        className="absolute right-0 top-5 w-[120px] md:w-[180px] lg:w-[320px]"
      />

      <div className="rounded-[24px] px-5 lg:rounded-[32px] bg-[#515D59] py-16 md:py-20 lg:py-[120px] overflow-hidden">
        {/* Heading */}
        <div className="mb-10 md:mb-14 lg:mb-20 flex flex-col gap-4 lg:gap-6 px-5 md:px-8 lg:px-[60px]">
          <Eyebrow variant="secondary">{data.eyebrow}</Eyebrow>

          <Heading
            className="text-[#E4E6E5] lg:text-[64px]"
            before={data.headingBefore}
            highlight={data.headingHighlight}
          />
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Pagination]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          pagination={{
            el: ".success-pagination",
            clickable: true,
          }}
          loop={false}
          speed={500}
          allowTouchMove
          spaceBetween={20}
          slidesPerView={1.05}
          breakpoints={{
            480: { slidesPerView: 1.1 },
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 1.2 },
            1024: { slidesPerView: 1.35 },
          }}
          className="!overflow-visible px-5 md:px-8 lg:!pl-[60px]"
        >
          {data.testimonials.map((item) => {
            const isLong = item.review.length > 260;

            return (
              <SwiperSlide key={item.name} className="!h-auto">
                <article
                  data-reveal
                  data-direction="left"
                  className="flex h-full min-h-[420px] flex-col justify-between rounded-[20px] lg:rounded-[24px] bg-[#3D4844] p-6 md:p-8 lg:p-10"
                >
                  <p
                    className={clsx(
                      "whitespace-pre-line font-fraunces text-[#E3E5E5]",
                      isLong
                        ? "text-[17px] md:text-[18px] lg:text-[20px] leading-[1.6]"
                        : "text-[22px] md:text-[24px] lg:text-[28px] leading-[1.5]",
                    )}
                  >
                    “{item.review}”
                  </p>

                  <div className="mt-8 pt-6">
                    <p className="text-sm md:text-base tracking-[2px] text-[#7D8582]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs md:text-sm tracking-[1.5px] text-[#C5A375]">
                      {item.treatment}
                    </p>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Pagination */}
        <div className="mt-8 lg:mt-12 flex justify-start px-5 md:px-8 lg:px-[60px]">
          <div className="success-pagination flex items-center gap-3" />
        </div>
      </div>
    </section>
  );
}
