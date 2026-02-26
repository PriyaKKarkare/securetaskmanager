import React, { useState } from "react";
import { 
  TextField, 
  Button, 
  Container, 
  Typography,
  Snackbar,
  Alert 
} from "@mui/material";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [open,setOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login",{email,password});
      dispatch(loginSuccess(res.data.token));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login Failed");
      setOpen(true);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>
        Login
      </Typography>

      <form onSubmit={handleLogin}>
        <TextField 
          fullWidth 
          label="Email" 
          margin="normal"
          onChange={(e)=>setEmail(e.target.value)} 
        />

        <TextField 
          fullWidth 
          type="password" 
          label="Password" 
          margin="normal"
          onChange={(e)=>setPassword(e.target.value)} 
        />

        <Button 
          variant="contained" 
          fullWidth 
          type="submit"
        >
          Login
        </Button>
      </form>

      {/* 🔥 Error Popup */}
      <Snackbar 
        open={open} 
        autoHideDuration={3000} 
        onClose={()=>setOpen(false)}
      >
        <Alert severity="error" variant="filled">
          {error}
        </Alert>
      </Snackbar>

    </Container>
  );
}

export default Login;