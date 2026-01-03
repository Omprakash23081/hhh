import React from "react";
import { Header } from "./header";
import { SliderCarousal } from "../common/features/Slider-Carousel";
import { Contact } from "./contact";
export const Home = (props) => {
  const images = [
    '5ec9fd8feb92eb656fa6351e2d8718261697724032232236_original.jpg',
    'img7478-1724901222638995672960.jpg',
    'kSvH6wQF-Story-4-1-3-1200x900.jpg',
    '1705499002662.jpeg',
    '240_F_863100060_rnG98umVDADoza06ibe4MlF4nAAqkrQr.jpg'
  ]
  return (
    <div>
    <SliderCarousal images={images} />
    {/* <Header data={props.data} /> */}
    <div className="info-section-container">
      <p className="info-section-heading">Company Insights & Core Values</p>
      <div className="info-section-texts">
        <p>Established in 2005, <strong>Hariom Engineering Works</strong> (ISO 9001:2015 certified) has grown into one of the most trusted <strong>manufacturers and suppliers of a wide & superior quality range of Stringing Tools, Erection Tools & OPGW Tools Accessories for Transmission Constructions</strong>.
        Our production process leverages cutting-edge tools and machines to ensure precision manufacturing. Known for their reliability, long functional life, and low maintenance requirements, our products are widely used across the nation in various industries.</p>
        <p>We have a team of highly skilled professionals with extensive industry experience. They maintain constant communication with clients to understand their specific needs and provide tailored solutions. To further enhance quality, we conduct thorough hydraulic power tests at each stage of production. With a well-established distribution network, we guarantee timely product delivery.
        <br />Under the visionary leadership of our mentor, <strong>Mr. RK Singh</strong>, we have successfully built strong relationships with our clients. His strategic vision and business acumen have helped us maintain a well-structured and highly efficient workforce.
        </p>
      </div>
    </div>
    <div className="info-key-points-container">
      <div className="info-key-point-content">
        {/* <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="custom-svg-icon standards-svg-icon">
          <g clip-path="url(#clip0_3_2)">
            <path d="M248 1C253.688 1 259.376 1 265.655 1.37431C274.533 3.067 281.441 7.15355 287.31 12.8884C298.508 23.8302 309.406 35.078 320.589 46.0348C331.825 57.0435 345.48 62.6981 361.173 62.9478C376.327 63.1889 391.488 63.1189 406.644 62.9732C431.797 62.7315 451.195 82.2076 451.02 107.144C450.911 122.634 450.708 138.132 451.084 153.614C451.445 168.515 456.77 181.704 467.125 192.541C475.409 201.209 483.874 209.719 492.569 217.973C501.594 226.541 509.703 235.597 513 248C513 253.688 513 259.376 512.626 265.655C510.933 274.533 506.846 281.441 501.112 287.31C490.17 298.508 478.922 309.406 467.965 320.589C456.956 331.825 451.302 345.48 451.052 361.174C450.811 376.327 450.881 391.489 451.027 406.644C451.268 431.797 431.792 451.195 406.855 451.02C391.366 450.911 375.868 450.708 360.386 451.084C345.485 451.445 332.296 456.77 321.459 467.125C312.791 475.409 304.281 483.874 296.027 492.569C287.459 501.594 278.403 509.703 266 513C260.312 513 254.624 513 248.345 512.626C239.632 510.989 232.794 507.037 227.04 501.452C215.681 490.429 204.694 479.023 193.389 467.944C182.148 456.926 168.472 451.301 152.776 451.052C137.616 450.812 122.448 450.889 107.286 451.025C82.2149 451.25 62.7643 431.787 62.976 406.755C63.1057 391.426 63.0826 376.094 62.9769 360.764C62.8702 345.3 56.8993 332.074 46.4141 321.031C35.8619 309.917 24.6447 299.436 14.042 288.369C10.5097 284.682 7.91267 280.081 5.0118 275.814C3.53313 273.639 2.3285 271.277 1 269C0.999999 261.646 0.999999 254.292 1.35875 246.364C4.75864 236.241 10.4914 228.574 17.6948 221.692C27.8106 212.027 37.8756 202.268 47.3479 191.984C57.0169 181.485 62.7188 168.886 62.9428 154.384C63.1924 138.228 62.9027 122.064 63.0736 105.906C63.1126 102.214 63.7372 98.4439 64.6725 94.8612C69.8393 75.0686 87.2774 62.758 108.121 62.9699C123.279 63.124 138.443 63.1388 153.601 62.9608C168.656 62.784 181.646 57.0667 192.515 46.8682C201.258 38.6648 209.712 30.1325 217.968 21.4366C226.537 12.4099 235.594 4.29825 248 1ZM317.024 96.5322C306.663 91.3058 297.167 84.9178 289 76.559C278.545 65.8575 267.878 55.3624 257.001 44.4779C245.585 55.901 234.783 67.4602 223.132 78.0875C216.129 84.474 208.203 90.1015 199.984 94.845C184.346 103.871 166.969 106.847 149.08 106.979C135.144 107.082 121.207 107 107 107C107 113.483 107.186 119.46 106.963 125.422C106.409 140.255 106.437 155.166 104.814 169.889C102.627 189.717 93.4039 206.765 80.0198 221.296C69.6422 232.563 58.4265 243.058 47.5982 253.911C46.5891 254.922 45.687 256.04 44.5733 257.29C49.0144 261.656 53.2453 265.669 57.312 269.842C66.2231 278.986 75.4814 287.84 83.8204 297.484C99.5908 315.723 106.165 337.638 106.911 361.352C107.386 376.447 107 391.568 107 407C113.591 407 119.729 406.809 125.851 407.038C140.518 407.586 155.271 407.518 169.817 409.195C189.769 411.496 207.01 420.649 221.616 434.268C232.7 444.603 243.128 455.641 253.863 466.352C254.88 467.367 256.001 468.278 257.219 469.366C261.571 464.985 265.616 460.793 269.79 456.734C278.944 447.832 287.805 438.585 297.433 430.225C315.797 414.283 337.909 407.822 361.784 407.086C376.719 406.625 391.679 407 408 407C408 388.713 407.716 370.834 408.081 352.968C408.437 335.569 414.589 319.827 424.158 305.55C428.589 298.941 433.999 292.9 439.511 287.122C449.242 276.921 459.391 267.118 469.51 257.003C457.928 245.424 446.366 234.588 435.702 222.931C429.408 216.052 423.781 208.301 419.186 200.188C410.314 184.521 407.202 167.167 407.024 149.288C406.899 136.791 407 124.292 407 111.794C407 110.217 407 108.639 407 106C388.361 106 370.448 106.069 352.536 105.976C340.183 105.912 328.879 101.577 317.024 96.5322Z" fill="black"/>
            <path d="M211.75 280.25C215.51 284.044 219.02 287.587 222.839 291.443C224.286 290.075 225.603 288.89 226.855 287.639C268.096 246.414 309.363 205.213 350.504 163.887C353.495 160.883 355.223 160.385 358.365 163.715C366.366 172.192 374.696 180.365 383.06 188.49C385.43 190.793 385.356 192.211 383.041 194.521C330.795 246.653 278.604 298.84 226.474 351.088C224.104 353.464 222.713 353.285 220.447 351.01C190.704 321.143 160.881 291.357 131.062 261.565C129.468 259.972 127.804 258.634 130.174 256.283C139.728 246.81 149.206 237.261 158.978 227.474C176.682 245.179 194.091 262.589 211.75 280.25Z" fill="black"/>
          </g>
          <defs>
          <clipPath id="clip0_3_2">
            <rect width="512" height="512" fill="white"/>
          </clipPath>
          </defs>
        </svg> */}
        <p className="info-key-point-heading"> Quality Standards </p>
        <p className="info-key-point-text"> As a quality-driven organization, we are committed to delivering the highest standards in electrical hoists and transmission line equipment. To achieve this, we use only premium raw materials and follow stringent quality control measures at every production stage. All products are rigorously tested at our advanced testing facility before dispatch. </p>
        <p className="info-key-point-ul-title"> We assess our products based on the following key parameters: </p>
        <ul>
          <li>Durability</li>
          <li>Performance</li>
          <li>Tolerance</li>
          <li>Corrosion Resistance</li>
          <li>Load Bearing Capacity</li>
        </ul>
      </div>
      <div className="info-key-point-content">
        <p className="info-key-point-heading"> Research & Development </p>
        <p className="info-key-point-text"> To continuously enhance our product range and optimize our manufacturing processes, we have established a dedicated R&D unit. Our research and development team actively conducts market studies to understand evolving client requirements and identify areas for improvement. Their efforts contribute significantly to our innovation and growth. </p>
        <p className="info-key-point-ul-title"> Key benefits of our R&D division: </p>
        <ul>
          <li>Enhancing product quality</li>
          <li>Introducing new, advanced products</li>
          <li>Optimizing production processes for efficiency and reliability</li>
        </ul>
      </div>
      <div className="info-key-point-content">
        <p className="info-key-point-heading"> Client Satisfaction </p>
        <p className="info-key-point-text"> Customer satisfaction is at the core of our business philosophy. We are committed to providing high-quality, cost-effective solutions tailored to our clients' specific requirements. Our team maintains close communication with clients to ensure their needs are met efficiently.
          <br /><br /> To enhance customer experience, we offer product customization options to suit diverse applications. Additionally, we prioritize affordability, ensuring that our products remain within our clients’ budgets.
          <br /><br /> Through our commitment to excellence, we have built a strong and loyal client base across the country.
        </p>
      </div>
    </div>
    <div className="social-media-container">
      <span className="social-media-text">Social Media:</span>
      <div className="social-media-icons">
        <a href="https://www.facebook.com/rajukumar.singh.3914" target="_blank"><img src="../img/icons/facebook.png" alt="" /></a>
        <a href="https://www.youtube.com/@hariomenggworksofficial" target="_blank"><img src="../img/icons/youtube.png" alt="" /></a>
        <a href="https://x.com/hariomenggwork1" target="_blank"><img src="../img/icons/twitter.png" alt="" /></a>
        <a href="https://www.linkedin.com/in/hariom-engineering-works-74412464" target="_blank"><img src="../img/icons/linkedin.png" alt="" /></a>
        <a href="https://www.instagram.com/hariomenggworks2011" target="_blank"><img src="../img/icons/instagram.png" alt="" /></a>
      </div>
    </div>
    <div className="text-center">
      <img src="../img/make-in-india.png" alt="" />
    </div>
    <Contact/>
  </div>
  );
};
