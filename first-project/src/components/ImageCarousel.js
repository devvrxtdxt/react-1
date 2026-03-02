import React from "react";
import {
  CCarousel,
  CCarouselItem,
  CImage,
  CCarouselCaption,
} from "@coreui/react";
import Image1 from "../images/gavi.jpg";
import Image2 from "../images/virat.jpg";
import Image3 from "../images/bacar.jpg";

export default function ImageCarousel() {
  return (
    <div>
      <CCarousel controls transition="crossfade">
        <CCarouselItem className="footballnewss">
          <CImage className="footballnews" src={Image1} alt="slide 1" />
          <CCarouselCaption className="">
            <h5>SPAIN GOLD MEDAL</h5>
            <p>After EURO spain national team won Olympic Gold. </p>
          </CCarouselCaption>
        </CCarouselItem>
        <CCarouselItem className="cricketnewss">
          <CImage className="cricketnews" src={Image2} alt="slide 2" />
          <CCarouselCaption className="d-none d-md-block">
            <h5>   INDIA TO PLAY TEST CRICKET</h5>
            <p>    India to play Day/Night Test Match before australia series</p>
          </CCarouselCaption>
        </CCarouselItem>
        <CCarouselItem className="esportnewss">
          <CImage className="esportnews" src={Image3} alt="slide 3" />
          <CCarouselCaption className="d-none d-md-block">
            <h5>ESPORTS WORLD CUP</h5>
            <p>Neymar become brand ambassador of Esports</p>
          </CCarouselCaption>
        </CCarouselItem>
      </CCarousel>
    </div>
  );
}
