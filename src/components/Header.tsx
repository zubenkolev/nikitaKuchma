import Link from 'next/link';
import Image from 'next/image';

function Header() {
  return (
    <div className=" flex justify-center pb-8 sm:pb-16">
      <div className="p-4 grid grid-cols-1 container sm:grid-cols-3">
        
        <div></div>

        <div className="flex flex-col justify-center items-center">
          <Link href="/">
            <h2 className="text-3xl font-light uppercase text-neutral-300">nikita<span className="font-bold">kuchma</span></h2>
          </Link>
          <Link href="/">
            <h1 className="text-xl uppercase text-neutral-500">Concept Design</h1>
          </Link>
        </div>

        <div className="flex justify-center gap-3 items-center sm:justify-end mt-2 sm:mt-0">
          <div className="text-neutral-400 flex items-center gap-2">
              <a href="https://www.artstation.com/nikitakuchma" className='flex justify-center items-center'><Image src="/artstation-brands.svg" className = "h-6 w-6 pointer transition-all duration-300 hover:scale-110" width={24} height={24}  alt="artstation" /> </a>
              <a href="https://www.linkedin.com/in/nikita-kuchma" className='flex justify-center items-center'><Image src="/linkedin-brands.svg" className = "h-6 w-6 pointer transition-all duration-300 hover:scale-110" width={24} height={24}  alt="linkedin" /> </a>
          </div>
          <Link href="/contact">
            <p className="text-lg  group relative w-max">
              <span className = "uppercase text-neutral-400">contact</span>
              <span className="absolute -bottom-1 left-1/2 w-0 transition-all h-0.5 duration-300 bg-neutral-400 group-hover:w-3/6"></span>
              <span className="absolute -bottom-1 right-1/2 w-0 transition-all h-0.5 duration-300 bg-neutral-400 group-hover:w-3/6"></span>
            </p>

          </Link>
        </div>
      </div>
    </div>
  )
}

export default Header
