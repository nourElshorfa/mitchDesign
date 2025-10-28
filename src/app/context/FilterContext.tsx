"use client"

import { useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";



export let FilterContext = createContext<any>(null)


export default function FilterContextProvider(props : any) {
    
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<any>({});
  const [error, setError] = useState<string | null>(null);
  const [language , setLanguage] = useState("fr")
  const router = useRouter();

  async function getProducts(filters = {}) {
    setLoading(true);
    setError(null) 
    try {
      const baseUrl = "https://task.woosonicpwa.com/api/products";
      const query = new URLSearchParams(filters).toString();
      const url = query ? `${baseUrl}?${query}` : baseUrl;

      const res = await fetch(url, {
        headers: {
          "Accept-Language": language,
        },
      });

      if (!res.ok) {
        throw new Error(`Failed to fetch products: ${res.status}`);
      }

      const result = await res.json();
      if (!result.success && !result.data) {
        throw new Error(result.message || "Invalid API response");
      }

      setProducts(result.data);
      return result.data;
    } catch (err: any) {
      console.error("Error fetching products:", err);
      setError(err.message || "Something went wrong");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }




  async function applyFilter(newFilters: any) {
    const mergedFilters = { ...filters, ...newFilters };
    setFilters(mergedFilters);
    await getProducts(mergedFilters);
    router.push("/products");
  }




  useEffect(() => {
    getProducts();
  }, [language]);

    return <FilterContext.Provider value={ { applyFilter , products , loading , language , setLanguage  }  } >
         {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded my-4 text-center">
          ⚠️ {error}
        </div>
      )}

        {props.children}
    </FilterContext.Provider>
}