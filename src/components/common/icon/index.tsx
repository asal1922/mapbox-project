import React from 'react';
import icons from './source';
import type { IconProps } from '../../../types/icons';
const IconShape: React.FC<IconProps> = ({ name, className,fill,stroke }) => {
    const IconComponent = icons[name];

    if (!IconComponent) {
        return null;
    }

    return <IconComponent className={className} name={name} fill={fill} stroke={stroke}/>;
};

export default IconShape;
