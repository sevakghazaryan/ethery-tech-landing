import Image from "next/image";
import Link from "next/link";

const Logo: React.FC = () => {
  return (
    <Link href="/" aria-label="Ethery Tech home" className="flex min-h-11 items-center">
      <Image
        src="/icon/logo_vector.svg"
        alt=""
        width={50}
        height={18}
        quality={100}
        className="dark:hidden"
      /> 

       <Image
        src="/icon/logo_vector.svg"
        alt=""
        width={50}
        height={18}
        quality={100}
        className="hidden dark:block"
      />
    </Link>
  );
};

export default Logo;
