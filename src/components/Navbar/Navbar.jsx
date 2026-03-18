import React, { useEffect, useState } from 'react';

const Navbar = () => {

    const [navMenus, setNavMenus] = useState([])

    useEffect(() => {
        fetch('Nav.json').then(res => res.json())
            .then(data => setNavMenus(data))
    }, [])



    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm container z-10">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {
                                navMenus.map(navMenu => <li key={navMenu.name}>{
                                    navMenu.submenu ? (
                                        <>
                                            <details>
                                                <summary>{navMenu.name}</summary>
                                                <ul className="p-2 bg-base-100 w-40 z-1">
                                                    {navMenu.submenu.map(subnav => <li key={subnav.name}><a>{subnav.name}</a></li>)}

                                                </ul>
                                            </details>
                                        </>
                                    ) : (
                                        <ul>
                                            <li key={navMenu.name}><a>{navMenu.name}</a></li>
                                        </ul>
                                    )
                                }</li>)
                            }
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl"><span className='text-red-700'>Bid</span> Point</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {
                            navMenus.map(navMenu => <li key={navMenu.name}>{
                                navMenu.submenu ? (
                                    <>
                                        <details>
                                            <summary>{navMenu.name}</summary>
                                            <ul className="p-2 bg-base-100 w-40 z-1">
                                                {navMenu.submenu.map(subnav => <li key={subnav.name}><a>{subnav.name}</a></li>)}

                                            </ul>
                                        </details>
                                    </>
                                ) : (
                                    <ul>
                                        <li key={navMenu.name}><a>{navMenu.name}</a></li>
                                    </ul>
                                )
                            }</li>)
                        }
                    </ul>
                </div>
                <div className="navbar-end">
                    <div className="avatar">
                        <div className="w-12 rounded-full">
                            <img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;