"use client";
import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ProductItems, ProductSections } from "@/app/api/data";
import Link from "next/link";

const ProductInfo = () => {
  /**
   * Product Info Component
   */

  return (
    <section className="dark:bg-darkmode py-14 sccrollbar-hide">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4 space-y-32">
        {ProductSections.length && ProductSections.map((section, i) => (
          <ProductSection key={i} section={section} index={i} />
        ))}
      </div>
    </section>
  );
};

type RelatedProduct = {
  title: string;
  link: string;
};

type ProductSectionType = {
  title: string;
  description: string;
  image: string;
  slice: number[];
  reverse: boolean;
  relatedProducts: RelatedProduct[];
};

const ProductSection = ({ section, index }: { section: ProductSectionType; index: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const bottomAnimation = {
    initial: { y: 40, opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 },
    transition: { duration: 0.5, delay: index * 0.1 },
  };

  return (
    <motion.div
      ref={ref}
      {...bottomAnimation}
      className="flex flex-col"
    >
            <div>
              <h3 className="text-midnight_text dark:text-white font-semibold lg:text-30 md:text-24 text-20 mb-6">
                {section.title}
              </h3>
              <div className="mt-6" />
              <p className=" text-18 leading-normal  text-muted dark:text-white dark:text-opacity-70   font-medium relative mb-6">
                {section.description}
              </p>
            </div>
            <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 items-center">
              <div
                className={
                  section.reverse ? "order-1 lg:order-2" : "order-2 lg:order-1"
                }
              >
                <div>
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              </div>
              <div
                className={
                  section.reverse ? "order-1 lg:order-1" : "order-2 lg:order-2"
                }
              >
                <div className="flex justify-center w-full">
                  <ul className="flex flex-col  gap-2">
                    {section.relatedProducts.map((item: RelatedProduct, idx: number) => (
                      <li key={idx} className="text-18 leading-normal font-bold pb-2" >
                        <Link
                          href={`/product/${item.link}`}
                          className="flex flex-row text-primary hover:underline"
                        >
                          <span>{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
    </motion.div>
  );
};

export default ProductInfo;
