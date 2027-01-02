// import React from "react";
function Card(props){
    // props.userName= props.userName || "Unknown USER"
    // props.price = props.price || 1000
    // props.img = props.img || "https://images.unsplash.com/photo-1798248460764-2a679175dbd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    console.log(props.userName)
    return(
        <div
      className="flex flex-col rounded-xl  p-4"
      style={{
        border: "0.88px solid",
        width : "fit-content" , 
        justifyself : "center" ,
        alignSelf : "center" ,
        backdropFilter: "saturate(180%) blur(14px)",
        background: " #ffffff0d",
      }}
    >
      <div>
        <img
          src={props.img || "https://images.unsplash.com/photo-1798248460764-2a679175dbd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"}
          alt="nft-gif"
          width="350"
          height="350"
          className="rounded-xl justify-self-center align-self-center"
        />
      </div>
      <div className="flex flex-col  rounded-b-xl py-4 ">
        <div className="flex justify-between">
          <h1 className="font-RubikBold ">Bored ape nft accidental</h1>
          <h1 className="font-bold font-RubikBold">Price</h1>
        </div>
        <div className="flex  justify-between font-mono">
          <p>{props.userName || "Unknown USER"}</p>
          <p>{props.price ||1000}</p>
        </div>
      </div>
    </div>
    )
}
export default Card