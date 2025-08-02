import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './Groceries.css'

const Groceries = () => {
    let qty = 1;
    const [fetchData, setFetchData] = useState([])
    const url = "  http://localhost:3000/groceries-list"

    useEffect(() => {

        axios.get(url)
            .then(res => setFetchData(res.data))
            .catch(error => console.log(error))
    }, [])

    const addItem = async (a, b, c) => {
        let isExisting = false;
        const result = await axios.get("http://localhost:3000/groceries-list");
        if (result.data.length === 0) {
            const order = { category: a, price: b, image: c, qty: qty };
            axios.post("http://localhost:3000/cart-list", order);
        }
        else {
            result.data.map(orderItem => {
                if (a === orderItem.name) {
                    orderItem.qty += 1;
                    const order = {
                        category: a,
                        price: b,
                        qty: orderItem.qty,
                        image: c,
                    };
                    axios.put(`http://localhost:3000/cart-list/${orderItem.id}`, order);
                    isExisting = true;
                }
            });
            if (isExisting == false) {
                const order = {
                    category: a,
                    price: b,
                    qty: qty,
                    image: c,
                };
                axios.post("http://localhost:3000/cart-list", order);
            }
        }
        alert("Item added to cart");
    }

    return (

        <div className="container-fluid ">
            <br />
            <h3 className="text-center text-black " style={{ fontFamily: 'cursive' }}>Choose for your needs!!!</h3>
            <div className="row" style={{ margin: '0px 0px 20px 0px' }}>
                {fetchData.length > 0 && fetchData.map((key, index) => {
                    return (
                        <>
                            <div className="col-md-3 py-2" style={{ textAlign: 'center' }}>
                                <div className="card mt-5 p-3 bookCard"  >
                                    <div className="ImageBlock">
                                        <img src={key.image} alt="name" className='Image' height='250px' width='220px' />
                                    </div>

                                    <div className="ContentBlock" >
                                        <br />
                                        <p>{key.category}</p>
                                        <p>Price: {key.price}</p>
                                        <p>Rating: {key.rating.rate}</p>
                                        <button type="button" class="btn btn-info" onClick={() => addItem(key.category, key.price, key.image)}>Add to cart</button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )
                })}
            </div>
        </div>
    )
}

export default Groceries