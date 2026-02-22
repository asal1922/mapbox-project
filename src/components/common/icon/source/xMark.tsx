import type { IconProps } from "../../../../types/icons";

const XMark: React.FC<IconProps> = (props) => (
<svg {...props} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="20" fill="black" fillOpacity="0.5"/>
<path d="M24 15.5L15.5 24" stroke="white" strokeWidth="2" strokeLinecap="round"/>
<path d="M24 24L15.5 15.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
</svg>
);

export default XMark;
