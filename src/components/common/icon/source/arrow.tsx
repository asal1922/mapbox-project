import type { IconProps } from "../../../../types/icons";

const Arrow: React.FC<IconProps> = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 7L18 12L13 17" stroke="#262626" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 12H5" stroke="#262626" strokeWidth="2" strokeLinecap="round" />
  </svg>

);

export default Arrow;
