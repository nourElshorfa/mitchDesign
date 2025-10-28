

import ProductDescription from "@/app/components/productsDetails/productDescription"
import ProductHeader from "@/app/components/productsDetails/productHeader"
import ProductImages from "@/app/components/productsDetails/productImages"
import ProductReview from "@/app/components/productsDetails/productReview"
import ProductSizes from "@/app/components/productsDetails/productsize"
import ProductMainImage from "@/app/components/productsDetails/productsMainImage"




export default async function Page({ params }: any) {
    const { id } = await params
   

    async function getProductDetails(){
        let data = await fetch(`https://task.woosonicpwa.com/api/products/${id}`)
        let result = await data.json()
        return result
    
    }

    const product = await getProductDetails()
    

  
    return <>
        
         <ProductMainImage image={product.data.image} />  
         <ProductHeader name={product.data.name} price = {product.data.price} />  
         <ProductImages  />
         <ProductSizes data={product.data} />
         <ProductDescription description={product.data.description} />
         <ProductReview reviews={product.data} />

         
    </>
    
  }