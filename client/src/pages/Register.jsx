import React from "react";
import { supabase } from "../supabase";
import {useState} from "react";
import { useNavigate } from "react-router-dom";


const handleGoogleLogin = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
  });

  if (error) {
    console.log(error);
  }
};

const Register = () => {
  const navigate=useNavigate();

   const [formData, setFormData] = useState({
     username: "",
     email: "",
     password: "",
   });

   const [message, setMessage] = useState("");

   const handleChange = (e) => {
     setFormData({
       ...formData,
       [e.target.name]: e.target.value,
     });
   };

   const handleSubmit = async (e) => {
     e.preventDefault();

     console.log("Submitted");

     try {
       const response = await fetch(
         "http://localhost:5000/api/users/register",
         {
           method: "POST",
           headers: {
             "Content-Type": "application/json",
           },
           body: JSON.stringify(formData),
         },
       );

       const data = await response.json();

       console.log(data);

       setMessage(data.message);

       if (response.ok) {
         setFormData({
           username: "",
           email: "",
           password: "",
         });

         navigate("/");
       }
     } catch (error) {
       console.log(error);

       setMessage("Server Error");
     }
   };
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/*USERNAME*/}
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={formData.username}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
          />

          <p style={{ color: "red", marginTop: "-10px", marginBottom: "10px" }}>
            {message}
          </p>

          {/* Button */}
          <button type="submit" style={styles.button}>
            Register
          </button>
          <button
            type="button"
            style={styles.googleButton}
            onClick={handleGoogleLogin}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
              alt="google"
              style={styles.googleIcon}
            />
            Continue with Google
          </button>
        </form>

        {/* Register Link */}
        <p style={styles.text}>
          Already have account{" "}
          <a href="/login" style={styles.link}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundImage:
      "url('https://images.openai.com/static-rsc-4/nNXZurz5lD2qmlOPYdYalgvD_gDEJAYxzrmMtECZoVENO3z0mw0s0b0lDWwqhpqOzNOKn9m1g2F9jKOgRanGuEzeqryP9VDVD84VjYuvWrm1ERsd9KanyELWmlkKRgLaB8golWLsMdX4uGd-rmr9-fTSoIhWqkYRyk91rrbVHGiuHcQfLDdtPlDO0CYSIvDk?purpose=fullsize')",

    backgroundSize: "cover",

    backgroundPosition: "center",

    backgroundSize: "400% 400%",

    animation: "gradientBG 10s ease infinite",
  },

  card: {
    background: "rgba(255,255,255,0.15)",

    backdropFilter: "blur(15px)",

    padding: "40px",

    background: "linear-gradient(-45deg, #F7D6D9, #F5ECE7, #EFB7BE)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.3)",

    borderRadius: "20px",

    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",

    width: "350px",

    textAlign: "center",

    animation: "fadeIn 1s ease",
    width: "420px",
  },

  title: {
    marginBottom: "20px",
    color: "#ec9da3",
    fontSize: "32px",
  },

  img: {
    width: "120px",
    height: "120px",
    borderRadius: "100%",
    marginBottom: "20px",

    animation: "float 3s ease-in-out infinite",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  input: {
    outline: "none",

    fontSize: "16px",

    background: "rgba(255,255,255,0.5)",
    border: "1px solid #ec9da3",
    borderRadius: "12px",
    padding: "15px",
    boxShadow: "0 0 10px #ec9da3",
    color:"#111111",
  },
  googleButton: {
    marginTop: "15px",

    width: "100%",

    padding: "14px",

    borderRadius: "12px",

    border: "1px solid #EFB7BE",

    backgroundColor: "white",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    gap: "10px",

    cursor: "pointer",

    fontSize: "16px",

    fontWeight: "600",

    color: "#444",

    transition: "0.3s",
  },

  googleIcon: {
    width: "22px",
    height: "22px",
  },
  input: {
    outline: "none",

    fontSize: "16px",

    background: "rgba(255,255,255,0.5)",
    border: "1px solid #ec9da3",
    borderRadius: "12px",
    padding: "15px",
    boxShadow: "0 0 10px #ec9da3",
  },

  button: {
    padding: "14px",

    background: "linear-gradient(to right, #ec9da3, #f09ba2)",
    transform: "scale(1.03)",

    color: "white",

    border: "none",

    borderRadius: "10px",

    cursor: "pointer",

    fontSize: "17px",

    fontWeight: "bold",

    transition: "0.3s",
  },

  text: {
    marginTop: "20px",
    color: "#ec9da3",
  },

  link: {
    color: "#ec9da3",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default Register;
