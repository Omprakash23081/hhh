/* eslint-disable */

import type { IconButtonProps } from '@mui/material/IconButton';

import {useEffect, useState, useCallback } from 'react';
import { jwtDecode } from "jwt-decode";


import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';
import Divider from '@mui/material/Divider';
import MenuList from '@mui/material/MenuList';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';

import { useRouter, usePathname } from 'src/routes/hooks';
import { toast } from 'react-toastify';

import { _myAccount } from 'src/_mock';
import user from '../../assets/user.png';

// ----------------------------------------------------------------------

export type AccountPopoverProps = IconButtonProps & {
  data?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
    info?: React.ReactNode;
  }[];
};

export function AccountPopover({ data = [], sx, ...other }: AccountPopoverProps) {
  const router = useRouter();

  const pathname = usePathname();

  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleClickItem = useCallback(
    (path: string) => {
      handleClosePopover();
      router.push(path);
    },
    [handleClosePopover, router]
  );

   // Handle logout
   const handleLogout = useCallback(async() => {
    // Implement your logout logic here, e.g., clear user data, make API call, etc.
    // For example: authService.logout();

    // Navigate to the sign-in route
    await sessionStorage.removeItem('accessToken');

    toast.success('Logged out successfully', {
      position: 'top-right',
      autoClose: 1500, // Duration in milliseconds
    });
    router.push('/sign-in');
    
    
  }, [router]);

  // Fetch and decode access token
  useEffect(() => {
    const fetchAccessToken = async () => {
      const token = await sessionStorage.getItem('accessToken');
      if (token) {
        
        try {
          const decoded: any = jwtDecode(token);
          setUsername(decoded?.username || null); // Adjust according to your token structure
        } catch (error) {
          console.error('Failed to decode token:', error);
        }
      }
    };
    
    fetchAccessToken();
  }, []);

  return (
    <>
      <IconButton
        onClick={handleOpenPopover}
        sx={{
          p: '2px',
          width: 40,
          height: 40,
          background: (theme) =>
            `conic-gradient(${theme.vars.palette.primary.light}, ${theme.vars.palette.warning.light}, ${theme.vars.palette.primary.light})`,
          ...sx,
        }}
        {...other}
      >
        <Avatar src={user} alt={_myAccount.displayName} sx={{ width: 1, height: 1 }}>
        {username ? username.charAt(0).toUpperCase() : 'U'}
        </Avatar>
      </IconButton>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: { width: 200 },
          },
        }}
      >
        <Box sx={{ p: 2, pb: 1.5 }}>
          {/* <Typography variant="subtitle2" noWrap>
            {_myAccount?.displayName}
          </Typography> */}

          <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
          {username || 'Loading...'}
          </Typography>
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuList
          disablePadding
          sx={{
            p: 1,
            gap: 0.5,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              gap: 2,
              borderRadius: 0.75,
              color: 'text.secondary',
              '&:hover': { color: 'text.primary' },
              [`&.${menuItemClasses.selected}`]: {
                color: 'text.primary',
                bgcolor: 'action.selected',
                fontWeight: 'fontWeightSemiBold',
              },
            },
          }}
        >
          {data.map((option) => (
            <MenuItem
              key={option.label}
              selected={option.href === pathname}
              onClick={() => handleClickItem(option.href)}
            >
              {option.icon}
              {option.label}
            </MenuItem>
          ))}
        </MenuList>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box sx={{ p: 1 }}>
          <Button fullWidth color="error" size="medium" variant="text" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Popover>
    </>
  );
}
