import { device } from '@/styles/break-points';

export const displayMobile = `
  ${device.down.lg`
    display: block;
  `}
`;
export const displayPC = `
  ${device.up.lg`
    display: block;
  `}
`;
