import React from "react";
import { useState, useEffect } from "react";
import Api from "axios";
import Button from "../../components/button";
import { useNavigate } from "react-router";
function Products() {
  const [products, setproducts] = useState([]);
  const navigate = useNavigate();
  async function getProducts() {
    try {
      const result = await Api.get("https://dummyjson.com/products");
      setproducts(result.data.products);
    } catch (error) {
      console.log("errore genrate", error);
    }
  }
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="grid grid-cols-4 gap-10  bg-amber-400 py-15 px-10 ">
      {products.map((p) => {
        return (
          <div className="w-full bg-white rounded-4xl pt-5 pb-8 px-4 border-2 border-amber-50 ">
            <div className="mx-auto">
              <div key={p.id}>
                <img src={p.thumbnail} alt={p.title} width="full" />
                <h3 className="text-[19px] mb-1 font-semibold">{p.title}</h3>
                <p className="text-[16px] my-0.5 font-medium ">
                  Price: ${p.price}
                </p>
              </div>
              <div className="flex flex-wrap justify-between mt-3 ">
                <Button
                  className="w-full  "
                  buttonName={"buy now"}
                  buttonwidth={"140px"}
                  onclick={() => navigate("/products/" + p.id)}
                ></Button>
                <Button
                  className="w-full"
                  color={"yellow"}
                  buttonName={"Add to cart"}
                  buttonwidth={"150px"}
                ></Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Products;
