



export default function ProductDescription({description}: any) {



    return<>
       <div className="p-4 container mx-auto">



<p className="font-extrabold text-[#1D1E20]"> Describtion </p>
 <p className="text-[#8F959E] mt-2 line-clamp-1">{description.split(' ').slice(0, 10).join(' ')}</p> <span className="text-[#1D1E20] font-bold">Read more....</span>


        </div>
    
    </>
    
}