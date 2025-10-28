

export default function ProductHeader({name, price} : any) {
    

    return<>
     <div className="p-4 flex justify-between container mx-auto">

<div>

<h1 className="text-[#8F959E]">{name}</h1>
<h1 className="font-extrabold text-[#1D1E20]">Nike club Fleece</h1>
</div>
<div>
 <h2 className="text-[#8F959E]">Price</h2>
<p className="font-extrabold text-[#1D1E20]"> ${price}</p>
</div>

</div>
    </>
}