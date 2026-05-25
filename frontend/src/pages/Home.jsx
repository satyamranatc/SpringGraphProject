import React from 'react'

import img from "../assets/file0.png"

export default function Home() {
  return (
    <>
    <div id = "homeContainer">

    <div id="container">
        <div id="firstHalf">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/072/536/111/small/3d-package-box-icon-png.png" alt="" />
        </div>
        <div id="secondHalf">
          <div id="content">
            <h1>
              The <span>Inventa</span> A Complte <span>Invantory</span> Solution
            </h1>
            <h2>
              <span>Inventory</span> Management System
              By Spring Devs
            </h2>
            <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dicta aliquid aliquam obcaecati accusantium nesciunt quaerat repellat voluptate. Ad nostrum, temporibus iusto tenetur quae vel repellat assumenda odio itaque error aperiam.
            </p>
            <div id="btns">
              <button>Get Started</button>
              <button>Learn More</button>
            </div>
          </div>
        </div>
    </div>


   
    </div>


     <section id="serviceSection">

    <div className="service-Card">
      <img src="https://myhfa.org/wp-content/uploads/2022/04/Make-Inventory-Control-Your-competitive-advantage_blog-image.jpg" alt="" />
      <h2>Inventory Management</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.
      </p>
      <button>
        Learn More
        </button>
    </div>
    
    <div className="service-Card">
      <img src="https://cdn.prod.website-files.com/637f7c161a14232e2ea8473d/687e40aebb5aba66812713e4_invebr-compressed.jpg" alt="" />
      <h2>Inventory Management</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.
      </p>
      <button>
        Learn More
        </button>
    </div>
    
    <div className="service-Card">
      <img src="https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/https://images.ctfassets.net/wp1lcwdav1p1/1un6n2t3qDgOFvH9xibK1f/0981ca88e6c56c756b3da76e852bd872/GettyImages-1367106352__1_.jpg?w=1500&h=680&q=60&fit=fill&f=faces&fm=jpg&fl=progressive&auto=format%2Ccompress&dpr=1&w=1000" alt="" />
      <h2>Inventory Management</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.
      </p>
      <button>
        Learn More
        </button>
    </div>
    
    
    </section>
      </>
  )
}
