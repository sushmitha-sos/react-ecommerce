import React from 'react'
import './Header.css'
import { NavLink } from 'react-router-dom'
import { useNavigate } from "react-router-dom";

function Header({ counter, setCounter }) {
    console.log(counter)
    const navigate = useNavigate()

    function logoutHandler() {
        navigate('/')
    }

    return (
        <div>

            <h1 className=' heading1'> <i className="fa fa-scribd" aria-hidden="true" style={{ color: 'blue' }}></i>Shopifyie</h1>

            <nav class="navbar navbar-expand-lg bg-body-tertiary" style={{ backgroundColor: '#e3f2fd' }}>
                <div class="container-fluid">

                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item homeNavlink">
                                <NavLink to={'/Home'} class="nav-link active text-dark" aria-current="page">Home</NavLink>
                            </li>

                            <li class="nav-item booksNavlink">
                                <NavLink to={'/books'} class="nav-link active text-dark" aria-current="page">Books</NavLink>
                            </li>

                            <li class="nav-item footwearNavlink">
                                <NavLink to={'/footwear'} class="nav-link active text-dark" aria-current="page">Footwear</NavLink>
                            </li>

                            <li class="nav-item groceriesNavlink">
                                <NavLink to={'/groceries'} class="nav-link active text-dark " aria-current="page">Groceries</NavLink>
                            </li>

                        </ul>

                        <form class="d-flex searchboxPlacement" role="search">

                            <input class="form-control me-2 searchInput" type="search" placeholder="Search" aria-label="Search" />

                            <button class="btn btn-outline-info" type="submit"><i class="fa fa-search" aria-hidden="true"></i></button>

                        </form>

                        <i class="fa fa-user userIcon" aria-hidden="true" ></i>

                        <span class="p1 fa-stack fa-2x has-badge" data-count="4">
                            <NavLink to={'/cart'}><i class="fa fa-shopping-cart cartIcon" aria-hidden="true">
                            </i></NavLink>
                        </span>

                        <button type="button" class="btn logoutBtn" onClick={() => logoutHandler()}>Logout</button>
                    </div>
                </div>
            </nav>


        </div>
    )
}

export default Header
