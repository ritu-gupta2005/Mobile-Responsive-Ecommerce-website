import React from 'react'
import "./BredCrums.css";
import arrow_icon from "../../assets/arrow_icon.png"
const BredCrums = (props) => {
const {product} = props;
  return (
    <div className='breadcrums'>
Home <img src={arrow_icon} alt="" height="10px"/> SHOP <img src={arrow_icon} alt="" height="10px" />{product.category} <img src={arrow_icon} alt="" height="10px" /> {product.name} 
    </div>
  )
}

export default BredCrums



// import React from "react";
// import "./BredCrums.css";
// import arrow_icon from "../../assets/arrow_icon.png";

// const BredCrums = (props) => {
//   const { product } = props;

//   if (!product) {
//     return null;
//   }

//   return (
//     <div className="breadcrums">
//       <span>Home</span>

//       <img src={arrow_icon} alt="arrow" />

//       <span>SHOP</span>

//       <img src={arrow_icon} alt="arrow" />

//       <span>{product.category}</span>

//       <img src={arrow_icon} alt="arrow" />

//       <span>{product.name}</span>
//     </div>
//   );
// };

// export default BredCrums;