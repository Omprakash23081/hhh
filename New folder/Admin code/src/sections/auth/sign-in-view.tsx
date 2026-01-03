/* eslint-disable */
import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {commonPostMethodForCrudOperation} from 'src/utils/apiService';
// ----------------------------------------------------------------------

export function SignInView() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = useCallback(async () => {
    try {
      const bodyJSON = {
        username: email.toLowerCase(),
        password: password
      }
      const response = await commonPostMethodForCrudOperation(bodyJSON);
      if (response) {
       await sessionStorage.setItem('accessToken', response.accesstoken);

        toast.success('Logged in successfully', {
          position: 'top-right',
          autoClose: 1600, // Duration in milliseconds
        });
        router.push('/'); 
        // setTimeout(() => {
        //   router.push('/'); // Redirect to home page or dashboard
        // }, 1500);
      }

    } catch (error) {
      console.log("eeeeeeeeeeeerrrr",error);
      
      toast.error('Invalid credentials', {
        position: 'top-right',
        autoClose: 3000, // Duration in milliseconds
      });
    }
  }, [email, password, router]);


  const renderForm = (
    <Box display="flex" flexDirection="column" alignItems="flex-end">
      <TextField
        fullWidth
        name="email"
        label="Email address"
        value={email} // Bind value to state
        onChange={(e) => setEmail(e.target.value)}
        defaultValue=""
        InputLabelProps={{ shrink: true }}
        sx={{ mb: 3 }}
      />

      {/* <Link variant="body2" color="inherit" sx={{ mb: 1.5 }}>
        Forgot password?
      </Link> */}

      <TextField
        fullWidth
        name="password"
        label="Password"
        defaultValue=""
        value={password} // Bind value to state
        onChange={(e) => setPassword(e.target.value)}
        InputLabelProps={{ shrink: true }}
        type={showPassword ? 'text' : 'password'}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
      />

      <LoadingButton
        fullWidth
        size="large"
        type="submit"
        color="inherit"
        variant="contained"
        onClick={handleSignIn}
      >
        Sign in
      </LoadingButton>
    </Box>
  );

  return (
    <>
      <Box gap={1.5} display="flex" flexDirection="column" alignItems="center" sx={{ mb: 5 }}>
        <Typography variant="h5">Sign in</Typography>
        <Typography variant="body2" color="text.secondary">
          Login to your admin console
          {/* <Link variant="subtitle2" sx={{ ml: 0.5 }}>
            Get started
          </Link> */}
        </Typography>
      </Box>

      {renderForm}

      {/* <Divider sx={{ my: 3, '&::before, &::after': { borderTopStyle: 'dashed' } }}>
        <Typography
          variant="overline"
          sx={{ color: 'text.secondary', fontWeight: 'fontWeightMedium' }}
        >
          OR
        </Typography>
      </Divider>

      <Box gap={1} display="flex" justifyContent="center">
        <IconButton color="inherit">
          <Iconify icon="logos:google-icon" />
        </IconButton>
        <IconButton color="inherit">
          <Iconify icon="eva:github-fill" />
        </IconButton>
        <IconButton color="inherit">
          <Iconify icon="ri:twitter-x-fill" />
        </IconButton>
      </Box> */}
    </>
  );
}
