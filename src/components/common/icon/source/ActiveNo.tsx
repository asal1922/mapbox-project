import type { IconProps } from "../../../../types/icons";

const ActiveNo: React.FC<IconProps> = ({ fill = "#D64F55", ...props }) => (
    <svg {...props} viewBox="0 0 13 13" fill={fill} xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="6.19998" cy="6.60117" rx="6" ry="6.00132" fill={fill} />
        <path d="M2.44949 5.85767H9.94949V7.358H2.44949V5.85767Z" fill="white" />
    </svg>
);

export default ActiveNo;
