import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

function Navbar() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { user } = useSelector((state) => state.auth);
	console.log("user,ser", user);


	const handleLogout = () => {
		dispatch(logout());
		navigate("/login");
	};

	return (
		<AppBar position="static">
			<Toolbar>
				<Typography sx={{ flexGrow: 1 }}>SecureTask</Typography>

				{user && (
					<>
						<Typography sx={{ mr: 2 }}>
							{user.role.toUpperCase()}
						</Typography>
						<Button color="inherit" onClick={handleLogout}>
							Logout
						</Button>
					</>
				)}
			</Toolbar>
		</AppBar>
	);
}

export default Navbar;