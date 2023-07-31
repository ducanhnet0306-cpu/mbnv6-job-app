import { createGlobalStyle } from "styled-components";
import { Resources } from "../resources";
import { device } from "./break-points";

const SlickStyle = createGlobalStyle`
.slick-slider
{
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  user-select: none;

  -webkit-touch-callout: none;
  -khtml-user-select: none;
  -ms-touch-action: pan-y;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}
.slick-slider:hover .slick-prev,
.slick-slider:hover .slick-next {
  transform: scale(1.1)!important;
  transition: all .2s ease-in-out;
}

.slick-list
{
  width: 100%;
  height: 100%;
  position: relative;
  display: block;
  align-items: center;
  overflow: hidden;
  margin: 0;
  padding: 0;
  ${device.down.lg`
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: #c1c1c1 var(--state-white);
    &::-webkit-scrollbar {
      width: 0px;
      height: 0px;
    }
    &::-webkit-scrollbar-track {
      background: var(--state-white);
    }
    &::-webkit-scrollbar-thumb {
      background-color: var(--state-white);
      border: 0;
    }
  `}
}
.slick-list:focus
{
    outline: none;
}
.slick-list.dragging
{
  cursor: pointer;
}

.slick-slider .slick-track,
.slick-slider .slick-list
{
    -webkit-transform: translate3d(0, 0, 0);
       -moz-transform: translate3d(0, 0, 0);
        -ms-transform: translate3d(0, 0, 0);
         -o-transform: translate3d(0, 0, 0);
            transform: translate3d(0, 0, 0);
}

.slick-track
{
    position: relative;
    top: 0;
    left: 0;
    display: flex;
}
.slick-track:before,
.slick-track:after
{
    display: table;

    content: '';
}
.slick-track:after
{
    clear: both;
}
.slick-loading .slick-track
{
    visibility: hidden;
}

.slick-slide
{
    display: none;
    float: left;
    height: auto;
    min-height: 1px;
}
[dir='rtl'] .slick-slide
{
    float: right;
}
.slick-slide img
{
    display: block;
}
.slick-slide.slick-loading img
{
    display: none;
}
.slick-slide.dragging img
{
    pointer-events: none;
}
.slick-initialized .slick-slide
{
    display: block;
}
.slick-loading .slick-slide
{
    visibility: hidden;
}
.slick-vertical .slick-slide
{
    display: block;

    height: auto;

    border: 1px solid transparent;
}
.slick-arrow.slick-hidden {
    display: none;
}


.slick-loading .slick-list
{
    background: #fff url(${Resources.icon.loader}) center center no-repeat;
}
/* Arrows */
.slick-prev,
.slick-next
{
  flex: none;
  font-size: 0;
  line-height: 0;
  position: absolute;
  display: block;
  width: 40px;
  height: 40px;
  border: 1px solid #ecedef;
  border-radius: 50%;
  padding: 0;
  cursor: pointer;
  color: transparent;
  outline: none;
  background: transparent;
  opacity: .85;
  background: url(${Resources.icon.backgroundIcons}) center no-repeat;
  background-color: var(--state-white);
  box-shadow: 0px 1px 4px 0px #00000033;
  z-index: 1;
}

.slick-prev:hover,
.slick-prev:focus,
.slick-next:hover,
.slick-next:focus
{
  outline: none;
  opacity: 1;
  background-color: #F7F8F9;
}
.slick-prev.slick-disabled,
.slick-next.slick-disabled
{
  opacity: 0;
}

.slick-prev
{
  left: -21px;
  background-position: -368px -233px;
}
.slick-next
{
  right: -21px;
  background-position: -320px -233px;
}

/* Dots */
.slick-dotted.slick-slider
{
  margin-bottom: 30px;
}

.slick-dots
{
  display: flex!important;
  width: 100%;
  height: 20px;
  position: absolute;
  bottom: 5px;
  padding: 0;
  margin: 0;
  list-style: none;
  text-align: center;
  flex: none;
  justify-content: center;
}
.slick-dots li
{
  display: flex;
  margin-right: 10px;
  width: 20px;
  height: 20px;
  cursor: pointer;
  &:last-child {
    margin-right: 0;
  }
}
.slick-dots li button
{
  display: flex;
  width: 20px;
  height: 20px;
  cursor: pointer;
  color: transparent;
  border: 0;
  outline: none;
  background: transparent;
}
.slick-dots li button:hover,
.slick-dots li button:focus
{
  outline: none;
}
.slick-dots li button:hover:before,
.slick-dots li button:focus:before
{
  opacity: 1;
}
.slick-dots li button:before
{
  font-size: 30px;
  line-height: 20px;
  width: 20px;
  height: 20px;
  content: '•';
  text-align: center;
  opacity: .75;
  color: #fff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.slick-dots li.slick-active button:before
{
  opacity: .75;
  color: #000;
}
`;
export default SlickStyle;
