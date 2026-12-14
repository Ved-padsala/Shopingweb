import CartContext from "../cartContext";

const CartContextProvider = (props) => {
    const state = {
        "name" : "ved",
        "group" : "a1"
    }
    return (
        <CartContext.Provider value={{state}}>
        {props.children}
        </CartContext.Provider>
    )

}
export default CartContextProvider