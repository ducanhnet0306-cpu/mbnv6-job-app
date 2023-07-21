import { Container } from "@/components/common";
import Slider from "react-slick";

const Banner = ({ items }) => {
  return (
    <Container>
      {/* <Slider {...slideSettings}>
        {items.map(item => (
          <SliderItem key={item.id} {...item} />
        ))}
      </Slider> */}
    </Container>
  );
};

export default Banner;
