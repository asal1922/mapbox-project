import type { IconProps } from "../../../../types/icons";

const Clock: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 0C3.6 0 0 3.6 0 8C0 12.4 3.6 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0ZM11.4286 9.14286H8.57143C7.94286 9.14286 7.42857 8.62857 7.42857 8V4C7.42857 3.71429 7.71429 3.42857 8 3.42857C8.28571 3.42857 8.57143 3.71429 8.57143 4V8H11.4286C11.7143 8 12 8.28572 12 8.57143C12 8.85714 11.7143 9.14286 11.4286 9.14286Z" fill="#1976D2" />
    </svg>
);

export default Clock;