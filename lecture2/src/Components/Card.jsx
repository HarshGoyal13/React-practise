import React from "react";

function Card({image, price,tag}){

  return (
    <div className="w-60 ml-7 flex flex-col rounded-xl bg-white min-h-[19rem] ">
      <div>
        <img
          src={image}
          alt="test"
          className="object-cover object-center rounded-t-xl"
        />
      </div>
      <div className="flex flex-col py-3 px-3 pb-10">
        <div className="flex justify-between ">
          <h1 className="font-bold ">Bored ape nft accidental</h1>
          <h1>Price</h1>
        </div>
        <div className="flex  justify-between">
          <p>#{tag}</p>
          <p>{price}</p>
        </div>
      </div>
    </div>
  )
}



export default Card;

