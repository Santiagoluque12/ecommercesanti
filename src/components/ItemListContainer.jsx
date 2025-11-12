import { useEffect, useState } from "react"
import ItemList from "./ItemList"




function ItemListContainer(){
    const [Items, setItems] = useState([])

    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then(res=>res.json())
        .then(res=>setItems(res))
        

    }, [])
    return(
<>

<ItemList items={Items}/>
</>
    )
}
export default ItemListContainer;