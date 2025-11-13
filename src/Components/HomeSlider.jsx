import React from "react";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import sliderTractor from '../assets/slider-tractor.jpg'
import slider1 from '../assets/slider1.jpg'
import slider2 from '../assets/slider2.jpg'
import slider3 from '../assets/slider3.jpg'

const sliderImages = [
  {
    id: 1,
    src: slider1,
    alt: "sliderOne"
  },
  {
    id: 2,
    src: slider2,
    alt: "sliderTwo"
  },
  {
    id: 3,
    src: slider3,
    alt: "sliderThree"
  }
];

const HomeSlider = () => {
  return (
    <div className="d-flex justify-content-center my-5">
      <div className="slider-container">
        <Carousel
          interval={3500}      // 5 seconds
          controls={true}
          indicators={true}
          slide={true}         // Enable sliding
          fade={false}         // Disable fading (optional)
        >
          {sliderImages.map((slide) => (
            <Carousel.Item key={slide.id}>
              <img
                src={slide.src}
                className="d-block w-100"
                alt={slide.alt}
                style={{ height: "70vh", objectFit: "cover" }}
              />
              {/* <Carousel.Caption className="no-bg-caption">
                <h5>{slide.caption}</h5>
              </Carousel.Caption> */}
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default HomeSlider;