import React, { useState, useEffect } from "react";
import Api from "axios";
import { useNavigate, useParams } from "react-router";
import Button from "../button";
import { Navigate } from "react-router";

function BuyNow() {
  const { id } = useParams();

  const [product, setProduct] = useState({});
  const [quentitys, setquntitys] = useState(1);

  async function getProduct() {
    try {
      const result = await Api.get("https://dummyjson.com/products/" + id);

      setProduct(result.data);
    } catch (error) {
      console.log("Error generated", error);
    }
  }

  useEffect(() => {
    getProduct();
  }, [id]);
const navigate = useNavigate()
  const grendTotal = (quentitys * product.price).toFixed(2);
  
  return (
    <div className="p-10 max-w-310 mx-auto">
      <div className="flex gap-10 ">
        <div className="w-1/2">
          <img src={product.thumbnail} alt={product.title} className="w-full" />
        </div>
        <div className="">
          <div className="w-1/2">
            <h1 className="text-3xl font-bold">{product.title}</h1>

            <p className="mt-4">{product.description}</p>

            <h2 className="text-2xl font-semibold mt-4">
              Price: ${product.price}
            </h2>

            <p className="mt-2">Rating: {product.rating}</p>

            <p className="mt-2">Brand: {product.brand}</p>

            <p className="mt-2">Stock: {product.stock}</p>
            <div className="flex justify-start gap-1 mt-7">
              <button
                className="border border-b-gray-500 bg-gray-500 rounded-xl px-1.5 pb-0.25 text-white"
                onClick={() => {
                  setquntitys(quentitys + 1);
                }}
              >
                +
              </button>
              <p className="text-base font-normal px-5 bg-gray-300 border border-b-gray-500 rounded-2xl">
                {quentitys}
              </p>
              <button
                className="border border-b-gray-500 bg-gray-500 rounded-xl px-1.5 pb-0.25 text-white"
                onClick={() => {
                  if (quentitys > 1) {
                    setquntitys(quentitys - 1);
                  }
                }}
              >
                -
              </button>
            </div>
            <div className="flex gap-1 justify-start my-10">
              <h4 className="text-lg font-normal "> Grand Total : </h4>
              <p className="text-lg font-bold px-5 bg-gray-300 border border-b-gray-500 rounded-2xl">
                ${grendTotal}
              </p>
            </div>
          </div>
          <Button className="mt-7" buttonName={"Payment"} onclick={() => navigate("/payment")
          } ></Button>
        </div>
      </div>
    </div>
  );
}

export default BuyNow;
