import React, { useState } from 'react'
import { Link, NavLink } from "react-router-dom"
import "./Megamenubar.css"

const megaMenuData = [
    {
        id: "all",
        name: "All",
        slug: "all-products",
        hasDropdown: false
    },
    {
        id: "men",
        name: "Men Fashion",
        slug: "men-fashion",
        hasDropdown: true,
        columns: [
            { heading: "Topwear", items: ["T-Shirts", "Casual Shirts", "Formal Shirts", "Jackets", "Sweaters"] },
            { heading: "Bottomwear", items: ["Jeans", "Chinos", "Casual Trousers", "Track Pants", "Shorts"] },
            { heading: "Footwear", items: ["Sports Shoes", "Sneakers", "Formal Shoes", "Loafers", "Sandals"] },
            { heading: "Accessories", items: ["Watches", "Belts", "Wallets", "Sunglasses", "Backpacks"] }
        ]
    },
    {
        id: "women",
        name: "Women Fashion",
        slug: "women-fashion",
        hasDropdown: true,
        columns: [
            { heading: "Ethnic Wear", items: ["Kurtas & Suits", "Sarees", "Lehengas", "Plazzos", "Dupattas"] },
            { heading: "Western Wear", items: ["Tops & Tees", "Dresses", "Jeans & Trousers", "Shrugs", "Co-ord Sets"] },
            { heading: "Footwear", items: ["Flats", "Heels", "Wedges", "Casual Shoes", "Boots"] },
            { heading: "Jewelry & Bags", items: ["Earrings", "Necklaces", "Handbags", "Clutches", "Wallets"] }
        ]
    },
    {
        id: "electronics",
        name: "Electronics",
        slug: "electronics",
        hasDropdown: true,
        columns: [
            { heading: "Mobiles & Gadgets", items: ["Smartphones", "Gaming Phones", "Power Banks", "Mobile Cases"] },
            { heading: "Laptops & Desktops", items: ["Gaming Laptops", "Thin & Light", "Monitors", "Printers"] },
            { heading: "Audio & Smart Wear", items: ["Bluetooth Earphones", "TWS Earbuds", "Smartwatches", "Speakers"] },
            { heading: "Cameras & Storage", items: ["DSLR", "Action Cameras", "Memory Cards", "External HDDs"] }
        ]
    },
    {
        id: "home",
        name: "Home & Kitchen",
        slug: "home-kitchen",
        hasDropdown: true,
        columns: [
            { heading: "Kitchen Appliances", items: ["Mixer Grinders", "Water Purifiers", "Microwaves", "Air Fryers"] },
            { heading: "Furnishing", items: ["Bed Sheets", "Curtains", "Cushion Covers", "Blankets"] },
            { heading: "Home Decor", items: ["Wall Clocks", "Paintings", "Vases", "Scented Candles"] },
            { heading: "Furniture", items: ["Beds", "Sofas", "Dining Tables", "Shoe Racks"] }
        ]
    }
];



const Megamenubar = () => {
    const [Activemenu, setActivemenu] = useState(null)

    const handleToggle = (id) => {
        if (Activemenu === id) {
            setActivemenu(null)
        }
        else {
            setActivemenu(id)
        }
    }
    return (
        <ul className='menu-container'>
            {megaMenuData.map((category) => (
                <li className={`nav-item-root ${Activemenu === category.id ? "mobile-open" : ""}`} onMouseLeave={() => {
                    if (window.innerWidth > 768) {
                        setActivemenu(null)
                    }
                }}>
                    <NavLink
                        to={`/category/${category.slug}`}
                        className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
                        onClick={(e) => {
                            if (category.hasDropdown && window.innerWidth <= 768) {
                                e.preventDefault()
                                handleToggle(category.id)
                            }
                        }}
                    >
                        {category.name}
                    </NavLink>

                    {category.hasDropdown && category.columns && (
                        <div className={`full-width-container ${Activemenu === category.id ? "show-dropdown" : ""}`}>
                            <div className='menu-grid-wrapper'>
                                {category.columns.map((col, colidx) => (
                                    <div key={colidx} className='mega-menu-column'>
                                        <h4 className='column-heading'>{col.heading}</h4>
                                        <div className='column-links-list'>
                                            {col.items.map((item, itemidx) => (
                                                <Link
                                                    key={itemidx}
                                                    to={`/category/${category.slug}/${item.toLocaleLowerCase().replace(/\s+/g, "-")}`}
                                                    className='mega-sub-link'
                                                    onClick={() => setActivemenu(null)}
                                                >
                                                    {item}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </li>
            ))}
        </ul>
    )
}

export default Megamenubar