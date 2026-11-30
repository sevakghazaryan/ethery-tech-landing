import React, { FC } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import { BreadcrumbLink } from "@/types/breadcrumb";

interface HeroSubProps {
  title: string;
  description: string;
  breadcrumbLinks: BreadcrumbLink[];
  isBrodcurb: boolean;
  // The banner title is the page's main heading by default. Pages that render
  // their own <h1> pass another tag so each page has exactly one <h1>.
  titleTag?: "h1" | "p";
}

const HeroSub: FC<HeroSubProps> = ({ title, breadcrumbLinks, isBrodcurb, titleTag: TitleTag = "h1" }) => {

  /**
   * 
   * Hero Sub Hooks.
   */

  return (
    <section className="text-center bg-cover pt-36 pb-20 relative dark:bg-darkmode overflow-x-hidden">
      <div className="w-full h-full absolute z-0 bg-heroBg rounded-b-[119px] -left-1/4 top-0 dark:bg-search"></div>
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4 relative z-1 flex justify-between">
        <TitleTag className="text-midnight_text text-left text-28 md:text-40 relative font-bold dark:text-white w-[70%] break-words leading-tight">
          {title}
        </TitleTag>
        <div className="hidden xl:block mr-32">
          {isBrodcurb ? (
            <Breadcrumb links={breadcrumbLinks} />
          ) : (
            <>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSub;
