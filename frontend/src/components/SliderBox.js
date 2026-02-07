import React from 'react';
import './SliderBox.css';
import Carousel from 'react-bootstrap/Carousel'
import slide1 from '../image/slide1.png'
import slide2 from '../image/slide2.png'
import slide3 from '../image/slide3.png'

function SliderBox() {

  return (
    <div className="SliderBox">
        <Carousel>
            <Carousel.Item interval={3000}>
                <img 
                src={slide1}
                alt=''
                />
            </Carousel.Item>
            <Carousel.Item interval={3000}>
                <img 
                src={slide2}
                alt=''
                />
            </Carousel.Item>
            <Carousel.Item interval={3000}>
                <img 
                src={slide3}
                alt=''
                />
            </Carousel.Item>
        </Carousel>
    </div>
  );
}

export default SliderBox;