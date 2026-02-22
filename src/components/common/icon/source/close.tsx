import type { IconProps } from "../../../../types/icons";

const Close: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 8L7.5 16.5" stroke="black" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 16.5L7.5 8" stroke="black" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export default Close;
