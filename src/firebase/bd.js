import { getFirestore, collection, getDocs, query, where, doc, getDoc, addDoc, } from "firebase/firestore";
import { app } from "./config.js"

const db = getFirestore(app);

export const conseguirProductos = async (setProductos) => {
    const querySnapshot = await getDocs(collection(db, "productos"));
    const products = []
    querySnapshot.forEach((doc) => {
        products.push({ ...doc.data(), id: doc.id })
    })
    setProductos(products)

}
export const conseguirCategorias = async () => {
    const querySnapshot = await getDocs(collection(db, "categorias"));
    const categorias = []
    querySnapshot.forEach((doc) => {
        categorias.push(doc.data().nombre)
    })
    return categorias

}
export const obtenerProductosPorCategoria = async (categorias, setProductos) => {
    const q = query(collection(db, "productos"), where("categorias", "==", categorias));
    const products = []
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {

        products.push({ ...doc.data(), id: doc.id });
    });
    setProductos(products)
}
export const obtenerUnSoloProducto = async (id, setProducto) => {
    const docRef = doc(db, "productos", id)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {

        setProducto({ ...docSnap.data(), id: docSnap.id })
    } else {
        console.log("No such document!");
    }
}
export const createOrder = async (order) => {
    console.log(order)
    try {
        const docRef = await addDoc(collection(db, "orders"), order);
        console.log("Document written with ID: ", docRef.id);
        return docRef.id
    } catch (e) {
        console.error("Error adding document: ", e);
    return false
    }
}
