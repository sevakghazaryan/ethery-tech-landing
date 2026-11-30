import Link from "next/link";
import { Icon } from "@iconify/react";
import {
  companyLinks,
  supportLink,
  SolutionsItems,
  linkedin,
} from "@/app/api/data";

const Footer = () => {
  /**
   *
   * Footer Component Hooks.
   */

  const phoneCall = "+37494426764";

  const emailTech = "contact@ethery.tech";

  return (
    <footer className="pt-5 bg-midnight_text relative   xl:after:block ">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-2">

        <div className="grid grid-cols-12 sm:mb-16 mb-8 pt-8 gap-4 relative lg:before:block ">
          {/* Solutions */}
          <div className="md:col-span-4 col-span-6 mb-4 md:mb-0">
            <h4 className="text-18 leading-normal text-white dark:text-white mb-3">
              Solutions
            </h4>
            <ul>
              {SolutionsItems.map((item, index) => (
                <li key={index} className="pb-1">
                  <Link
                    href={`/solution/${item.id}`}
                    className="inline-block py-1 text-foottext text-16 hover:text-white"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Company */}

          <div className="md:col-span-3 col-span-6 mb-4 md:mb-0">
            <h4 className="text-18 leading-normal text-white dark:text-white mb-3">Company</h4>
            <ul>
              {companyLinks.map((item, index) => (
                <li key={index} className="pb-1">
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-foottext text-16 hover:text-white"
                  >
                    {item.link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="md:col-span-3 col-span-6 mb-4 md:mb-0">
            <h4 className="text-18 leading-normal text-white dark:text-white mb-3">Support</h4>
            <ul>
              {supportLink.map((item, index) => (
                <li key={index} className="pb-1">
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-foottext text-16 hover:text-white"
                  >
                    {item.link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col  md:justify-between md:flex-row items-center">
          <div className="flex items-center sm:flex-row flex-col justify-between md:py-10 ">
            <p className="text-16 text-foottext sm:mb-0 mb-4">
              © {new Date().getFullYear()} Ethery Tech.{" "}
              <Link
                href={`mailto:${emailTech}`}
                className="inline-flex items-center py-1 text-16 hover:text-white"
              >
                <span>{emailTech}</span>
              </Link>{" "} {" "}
              |{" "}
              <Link href={`tel:${phoneCall}`} className="inline-block py-1 text-16 hover:text-white">
                <span>{phoneCall}</span>
              </Link>
            </p>
          </div>
          <div className="flex gap-4 my-4 lg:mt-0">
            {linkedin && (
              <Link
                href={linkedin}
                className="flex h-11 w-11 items-center justify-center text-foottext hover:text-white"
                aria-label="Ethery Tech on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon icon="fa6-brands:linkedin" width="32" height="32" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
