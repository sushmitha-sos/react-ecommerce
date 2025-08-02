import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios';
import './Cart.css'

function Cart() {

    const url = "  http://localhost:3000/cart-list"


    const [getData, setGetData] = useState([])
    const [total, setTotal] = useState()

    useEffect(() => {
        loadItems()
    }, [])


    var totalPrice = 0;

    const loadItems = async () => {
        const result = await axios.get(url)
        console.log("======from cart.js======")
        console.log(result.data)
        console.log("======from cart.js======")
        setGetData(result.data);

        result.data.map((prices) => {
            console.log("====== cart.js======")
            console.log(totalPrice)


            /* totalPrice += prices.qty * Number(prices.price.replace("Rs", ""));*/
            totalPrice = totalPrice + (prices.qty * prices.price)
        })
        setTotal(totalPrice);
    };

    function removeItem(id) {
        const conf = window.confirm("Do you want to delete ?")
        if (conf) {
            axios.delete(url + '/' + id)
                .then(res => {
                }).catch(err => console.log(err))
        }

    }


    return (
        <div>

            <div className="container-flu id ">
                <div className="row" style={{ margin: '0px 0px 20px 0px' }}>
                    {getData.length > 0 && getData.map((key, index) => {
                        return (
                            <>

                                <div className="col-md-12" style={{ textAlign: 'center' }}>
                                    <div className="card bookCard" style={{ margin: '10px 500px 10px 500px' }} >
                                        <br />
                                        <div className="ImageBlock">
                                            <img src={key.image} alt="name" className='Image' height='250px' width='220px' />
                                        </div>
                                        <div className="ContentBlock" >
                                            <br></br>
                                            <h4>{key.title}</h4>
                                            <h4>{key.category}</h4>

                                            <h4>{key.price}</h4>
                                        </div>
                                        <br />
                                        <div>
                                            <b> Qty : </b>
                                            <button style={{ margin: '0px 0px 0px 10px' }}>-</button>
                                            <input type='text' value={key.qty} style={{ width: '30px', textAlign: 'center' }}></input>
                                            <button>+</button>
                                        </div>
                                        <br />
                                        <div>
                                            <button className='btn btn-secondary' onClick={() => { removeItem(key.id) }

                                            }>Remove</button>
                                        </div>
                                        <br />
                                    </div>
                                </div>
                                <hr />

                            </>
                        )
                    })}


                </div>
            </div>

            <div>
                <b>Sub Total : </b>
                <span>{total}</span>
            </div>

        </div>
    );
}

export default Cart
