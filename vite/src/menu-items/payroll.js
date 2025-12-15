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

const payroll = {
    id: 'payroll',
    title: 'Payroll Service',
    type: 'group',
    allowedRoles: ['user','admin'],
    children: [
        {
            id: 'util-typography',
            title: 'Payslips',
            type: 'item',
            url: '/payslips',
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

export default payroll;
