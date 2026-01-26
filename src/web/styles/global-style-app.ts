'use client';

import { createGlobalStyle } from 'styled-components';
import { device } from './break-points-app';

interface GlobalStyleProps {
  isBgr?: boolean;
}

const GlobalStyleApp = createGlobalStyle<GlobalStyleProps>`
* {
  border: 0;
  box-sizing: inherit;
  -webkit-font-smoothing: auto;
  font-weight: inherit;
  margin: 0;
  outline: 0;
  padding: 0;
  text-decoration: none;
  text-rendering: optimizeLegibility;
  -webkit-appearance: none;
  -moz-appearance: none;
}

@-webkit-keyframes pulse {
  30% {
    opacity: 0.3;
  }
  100% {
    opacity: 1;
  }
}

@keyframes pulse {
  30% {
    opacity: 0.3;
  }
  100% {
    opacity: 1;
  }
}

@keyframes placeholderMockup {
  0% {
    background-position: 0 0
  }
  100% {
    background-position: 1200px 0
  }
}

:root {
  --lightest: #fff1eb;
  --lighter: #ffc7ad;
  --light: #ff9362;
  --default: #084ab9;
  --dark: #cc4100;
  --darker: #7a2700;
  --darkest: #290d00;
  --rug-lightest: #ecf6fe;
  --rug-lighter: #b2dafa;
  --rug-light: #52abf4;
  --rug-default: #0671ca;
  --rug-dark: #0a5999;
  --rug-darker: #063760;
  --rug-darkest: #021626;
  --cement-lightest: #f5f7f9;
  --cement-lighter: #ecedef;
  --cement-light: #dadcdf;
  --cement-default: #b1b3b5;
  --cement-dark: #717375;
  --cement-darker: #454749;
  --cement-darkest: #212325;
  --state-white: #ffffff;
  --state-negative: #c8152b;
  --state-positive: #078959;
  --state-ehh-wait: #f8b027;
  --state-base: #fbfbfd;
  --solid-pink: #e97293;
  --solid-red: #ed6f67;
  --solid-orange: #f49755;
  --solid-yellow: #f7b64b;
  --solid-green: #56b786;
  --solid-turquoise: #2ecbbe;
  --solid-blue: #62b7ed;
  --solid-purple: #8384e3;
  --gray30: #ecedef;
  --gray60: #808089;
  --gray70: #64646D;
  --green-default: #23A95D;
  --blue70: #0B74E5;
  --blue-lightest: #EDF8FC;
  --bg-disabled: #0000001F;
  --text-disabled: #00000061;
  --text-error: #BF1D28;

  /* Width. */
  --employer-container-width: 1054px;
}


html {
  display: flex;
  min-height: 100%;
  width: 100%;
  box-sizing: border-box;
  font-size: 16px;
  line-height: 1.5;
  color: #16171a;
  padding: 0;
  margin: 0;
  -webkit-font-smoothing: auto;
  -webkit-tap-highlight-color: rgba(0,0,0,0);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial,
    sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
}

body {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overscroll-behavior-y: none;
  -webkit-overflow-scrolling: touch;
  color: #212325;
  font-size: 16px;
  margin: 0;
  font-family: Arial;
  font-weight: 400;
  line-height: 22px;
  ${props => (props.isBgr ? 'background: #f4f4f4;' : '')}
}

h1 {
  font-size: 24px;
  font-weight: 400;
  line-height: 24px;
}

h2 {
  font-size: 20px;
  font-weight: 400;
  line-height: 22px;
}

h3 {
  font-size: 18px;
  font-weight: 400;
  line-height: 22px;
}

h4 {
  font-size: 16px;
  font-weight: 400;
  line-height: 22px;
}

h5 {
  font-size: 16px;
  font-weight: 400;
  line-height: 22px;
}

h6 {
  font-size: 18px;
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 24px;
}

p {
  font-size: 16px;
  font-size: 1rem;
  line-height: 22px;
}

a {
  text-decoration: none;
  color: var(--cement-darkest);
}

a, button, select {
  cursor: pointer;
}

b {
  font-weight: bold;
}

.mb-scroll {
  overflow-x: auto;
  /* firefox*/
  scrollbar-width: thin;
  scrollbar-color: #c1c1c1 white;
}

  .mb-scroll::-webkit-scrollbar {
    width: 0px;
    height: 0px;
  }

  .mb-scroll::-webkit-scrollbar-track {
    background: white;
  }

  .mb-scroll::-webkit-scrollbar-thumb {
    background-color: #c1c1c1;
    border-radius: 20px;
    border: 3px solid #f1f1f1;
  }

.mb-scroll-y {
  overflow-y: auto;
}
.mb-scroll-y::-webkit-scrollbar {
  width: 5px;
}
/* Track */
.mb-scroll-y::-webkit-scrollbar-track {
  background: var(--cement-light);
  border: 2px solid var(--state-white);
}

/* Handle */
.mb-scroll-y::-webkit-scrollbar-thumb {
  border-radius: 10px;
  -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
  background-color: var(--cement-default);
}

/* Handle on hover */
.mb-scroll-y::-webkit-scrollbar-thumb:hover {
  background: #555;
}

.mb-scroll-x-mobile {
  ${device.down.lg`
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: #c1c1c1 white;
  &::-webkit-scrollbar {
    width: 0px;
    height: 0px;
    display: none;
  }
  &::-webkit-scrollbar-track {
    background: white;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #ffffff;
    border: 0;
  }
`}
}

.flex-start {
  display: flex;
  justify-content: flex-start;
}
.flex-center {
  display: flex;
  justify-content: center;
}
.flex-end {
  display: flex;
  justify-content: flex-end;
}
.flex-middle {
  display: flex;
  align-items: center;
}
.hide {
  display: none;
}
.hide-x {
  width: 0px;
  overflow: hidden;
  margin: 0px;
  padding: 0px;
}
.hide-y {
  height: 0px;
  overflow: hidden;
  margin: 0px;
  padding: 0px;
}
.block-spinner {
  position: relative;
}
.block-spinner * {
  visibility: hidden;
}
.block-spinner::after {
  visibility: visible;
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  border: 4px solid transparent;
  border-top-color: var(--default);
  border-radius: 50%;
  animation: block-spinner-rotate 1s ease infinite;
}
@keyframes block-spinner-rotate {
  from {
    transform: rotate(0turn);
  }
  to {
    transform: rotate(1turn);
  }
}
.block-skeleton {
  position: relative;
  overflow: hidden;
}
.block-skeleton * {
  visibility: hidden;
}
.block-skeleton::after {
  visibility: visible;
  content: '';
  position: absolute;
  display: flex;
  width: 100%;
  height: 100%;
  background-color: var(--cement-lighter);
  -webkit-animation: pulse 1.5s ease-in-out 0.5s infinite;
  animation: pulse 1.5s ease-in-out 0.5s infinite;
  position: absolute;
  top: 0px;
  left: 0px;
}
.mobile-only {
  ${device.up.md`
    display: none !important;
  `}
}
.pc-only {
  ${device.down.md`
    display: none !important;
  `}
}
iframe[scrolling="no"] {
  z-index: 2003 !important;
}

.thumb-l {
  border-radius: 2px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.lazyThumb,
.lazyload,
.lazyloading {
  opacity: 0;
}
.lazyloaded {
  opacity: 1;
}

.loading {
  display: flex;
  position: absolute;
  width: 24px;
  height: 24px;
  border: 3px solid #f5f5f5;
  border-radius: 50%;
  border-top: 3px solid #555;
  -webkit-animation: spin 1s linear infinite; /* Safari */
  animation: spin 1s linear infinite;
}

@-webkit-keyframes spin {
  0% { -webkit-transform: rotate(0deg); }
  100% { -webkit-transform: rotate(360deg); }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.mockup {
  position: absolute;
  left: -45%;
  height: 100%;
  width: 45%;
  background-image: linear-gradient(to left, rgba(251,251,251, .05), rgba(251,251,251, .3), rgba(251,251,251, .6), rgba(251,251,251, .3), rgba(251,251,251, .05));
  background-image: -moz-linear-gradient(to left, rgba(251,251,251, .05), rgba(251,251,251, .3), rgba(251,251,251, .6), rgba(251,251,251, .3), rgba(251,251,251, .05));
  background-image: -webkit-linear-gradient(to left, rgba(251,251,251, .05), rgba(251,251,251, .3), rgba(251,251,251, .6), rgba(251,251,251, .3), rgba(251,251,251, .05));
  animation: mockupLoading 1s infinite;
}

@keyframes mockupLoading {
  0%{
    transform: translateX(-45%);
  }
  100%{
    transform: translateX(250%);
  }
}
@keyframes fadeout {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

`;

export default GlobalStyleApp;
