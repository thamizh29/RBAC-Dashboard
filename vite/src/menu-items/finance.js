// assets
import { IconTypography, IconPalette, IconShadow, IconWindmill } from '@tabler/icons-react';

// constant
const icons = {
    IconTypography,
    IconPalette,
    IconShadow,
    IconWindmill
};

// ==============================|| UTILITIES MENU ITEMS ||============================== //

const finance = {
    id: 'finance',
    title: 'Finance Service',
    type: 'group',
    allowedRoles: ['user', 'admin'],
    children: [
        {
            id: 'util-typography',
            title: 'Salary Advance',
            type: 'item',
            url: '/salary-advance',
            icon: icons.IconTypography,
            breadcrumbs: false,
            allowedRoles: ['user'],
        },
        {
            id: 'util-color',
            title: 'Templates',
            type: 'item',
            url: '/color',
            icon: icons.IconPalette,
            breadcrumbs: false,
            allowedRoles: ['admin'],
        }
    ]
};

export default finance;
