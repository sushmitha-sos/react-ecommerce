import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './Books.css'

const Books = ({ counter, setCounter }) => {
    let qty = 1;

    const [fetchData, setFetchData] = useState([])
    const url = "  http://localhost:3000/book-list"

    useEffect(() => {

        axios.get(url)
            .then(res => setFetchData(res.data))
            .catch(error => console.log(error))
    }, [])


    const addItem = async (a, b, c) => {
        let isExisting = false;
        const result = await axios.get("http://localhost:3000/book-list");
        if (result.data.length === 0) {
            const order = { title: a, price: b, image: c, qty: qty };
            axios.post("http://localhost:3000/cart-list", order);
            console.log(order)
        }
        else {

            let titleC = result.data
            console.log("one", titleC)
            result.data.map(orderItem => {
                if (a === orderItem.title) {
                    orderItem.qty = orderItem.qty + 1;
                    console.log("============book.js")
                    console.log(orderItem)
                    const order = {
                        title: a,
                        price: b,
                        image: c,
                        qty: qty,
                    };
                    axios.put(`http://localhost:3000/cart-list/${orderItem.title}`, order);
                    isExisting = true;
                }
            });
            if (isExisting == false) {
                const order = {
                    title: a,
                    price: b,
                    image: c,
                    qty: qty,
                };
                axios.post("http://localhost:3000/cart-list", order);
            }
        }
        alert("Item added to cart");
    }

    const increaseCount = () => {
        setCounter(count => count + 1);
    };

    return (
        <>
            <div className="container-flu id ">
                <br />
                <h3 className="text-center text-black " style={{ fontFamily: 'cursive' }}>Explore Your Interest!!!</h3>
                <br />

                <span >{counter}</span>

                <div className="row" style={{ margin: '0px 0px 20px 0px' }}>
                    {fetchData.length > 0 && fetchData.map((key, index) => {
                        return (
                            <>
                                <div className="col-md-3" style={{ textAlign: 'center' }}>
                                    <div className="card mt-5 p-3 bookCard"  >
                                        <div className="ImageBlock">
                                            <img src={key.image} alt="name" className='Image' height='250px' width='220px' />
                                        </div>
                                        <div className="ContentBlock" >
                                            <br />
                                            <h4>{key.title}</h4>
                                            <p>{key.category}</p>
                                            <p>Price: {key.price}</p>
                                            <p>Rating: {key.rating.rate}</p>
                                            <p>Count: {key.rating.count}</p>
                                            <button type="button" class="btn btn-info" onClick={() => {
                                                addItem(key.title, key.price, key.image);
                                                increaseCount();
                                            }
                                            }>Add to cart</button>
                                        </div>
                                    </div>
                                </div >
                            </>
                        )
                    })}
                </div>
            </div >
        </>
    )
}

export default Books