import { useEffect, useState } from "react"
import ItemList from "./ItemList"
import { useParams } from "react-router-dom";



function ItemListContainer(){
    const [Items, setItems] = useState([])
const {categoryName}=useParams()
useEffect(()=>{
if(categoryName){
fetch(`https://fakestoreapi.com/products/categories/${categoryName}`)
    .then(response => response.json())
    .then(data => setItems(data));}
else{
        fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => setItems(data));}
        

    }, [categoryName])
    return(
<>

<ItemList items={Items}/>
</>
    )
}
export default ItemListContainer;
