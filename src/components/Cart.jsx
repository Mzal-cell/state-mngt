function Cart({ cart }) {
    return(
        <div>
            <h3>Cart</h3>

            {cart.length === 0 ? (
                <p>No items</p>
            ): (
                cart.map((item, index) => (
                    <div key={index}>
                        <p>{item.name} - Ksh{item.price}</p>
                    </div>
                ))
            )
        }
        </div>
    );
}

export default Cart;