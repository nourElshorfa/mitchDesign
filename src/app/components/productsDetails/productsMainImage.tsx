
import Image from "next/image"

export default function ProductMainImage({image}: any) {


    return (
         <div className="relative w-full aspect-16/12 sm:aspect-16/5 bg-gray-100 rounded-2xl overflow-hidden">
      <Image
        src={image}
        alt="Product Image"
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 600px"
        priority
      />
    </div>
    )
}