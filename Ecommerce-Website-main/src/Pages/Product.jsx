import React from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from "react-router-dom";
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import BredCrums from '../Components/Bredcrums/BredCrums';
import Description from '../Components/Description/Description';
import RelatedProducts from '../Components/RelatedProducts/RelatedProduct';

const Product = () => {
  const {all_product} = React.useContext(ShopContext);
  const {productId} = useParams();
  const product = all_product.find((e) => e.id === parseInt(productId));
  return (
    <div>
      <BredCrums product={product}/>
      <ProductDisplay product={product}/>
      <Description/>
      <RelatedProducts/>
    </div>
  )
}

export default Product
