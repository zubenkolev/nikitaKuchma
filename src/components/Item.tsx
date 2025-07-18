import Link from "next/link";

interface itemTypes {
  title: string;
  img: string | null | undefined;
  link: string;
}

function Item({ link, title, img }: itemTypes) {
  const defaultImage = '/next.svg'; 

  return (
    <Link href={`/item/${link}`}>
      <div className="relative aspect-w-16 aspect-h-9 cursor-pointer shadow-xs overflow-hidden group  h-50 sm:h-55 lg:h-60">

        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
   
        <div className="item-container absolute top-0 left-0 w-full h-full bg-transparent flex justify-center items-center text-white transition-all duration-200 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-10">
          <h2 className="transition-all duration-200 text-2xl font-light">{title}</h2>
        </div>
        
        <img
          src={img || defaultImage}
          alt={title}
          className="object-cover w-full h-full transition-all duration-300"
        />
      </div>
    </Link>
  );
}

export default Item;
