function ProductCard({product}) {
    return(
    <div>
       <h2>{product.name}</h2>
       <p>{product.category}</p>
       <p>{product.price} DH</p>
    </div>
    
    )
    
}
export default ProductCard;