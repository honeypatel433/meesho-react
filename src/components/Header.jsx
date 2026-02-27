import React from 'react'

const Header = () => {
    return (
        <>
            <div className="container mt-4">
                <div className="row align-items-center">

                    <div className="col-md-2">
                        <img src="/img/meeshoLogo.svg" alt="logo" className="img-fluid" />
                    </div>

                    <div className="col-md-4">
                        {/* <i class="bi bi-search"></i> */}
                        <input type="text" placeholder="Try Saree, Kurti or Search by Product Code" className="search-bar"
                        />
                    </div>

                    <div className="col-md-2 text-center">
                        <span>Become a Supplier</span>
                    </div>

                    <div className="col-md-2 text-center">
                        <span>Investor Relations</span>
                    </div>

                    <div className="col-md-2 d-flex justify-content-end gap-5">
                        <span>Profile</span>
                        <span>Cart</span>
                    </div>

                </div>
            </div>

           
            <hr className="w-100 mt-3" />

            <div className="container">
                <nav>
                    <ul className="d-flex gap-3 mt-4 list-unstyled">
                        <li className='nav'>Populer</li>
                        <li className='nav'>Kurti, Saree & Lehenga</li>
                        <li className='nav'>Women Western</li>
                        <li className='nav'>Lingerie</li>
                        <li className='nav'>Men</li>
                        <li className='nav'>Home & Kitchen</li>
                        <li className='nav'>Beauty & Health</li>
                        <li className='nav'>Jewellery & Accessories</li>
                        <li className='nav'>Bags & Footwear</li>
                    </ul>
                </nav>
            </div>

            <hr className="w-100 m-0" />
        </>
    )
}

export default Header