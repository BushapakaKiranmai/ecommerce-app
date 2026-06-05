import React, { useState, useEffect } from "react";

import { supabase } from "../supabase";

import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });

    if (error) {
      console.log(error);
    }
  };

  // AFTER GOOGLE LOGIN
  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const userData = {
          username: user.user_metadata.full_name,

          email: user.email,

          photo: user.user_metadata.avatar_url,
        };

        // SEND USER TO BACKEND
        const response = await fetch(
          "http://localhost:5000/api/users/google-login",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify(userData),
          },
        );

        const data = await response.json();

        // SAVE USER
        localStorage.setItem("user", JSON.stringify(data.user));

        // SAVE TOKEN
        localStorage.setItem("token", data.token);

        navigate("/profile");
      }
    };

    getUser();
  }, [navigate]);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // NORMAL LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          identifier: formData.identifier,

          password: formData.password,
        }),
      });

      const data = await response.json();

     if (response.ok) {
       // LOGIN STATUS
       localStorage.setItem("isLoggedIn", "true");

       // SAVE USER
       localStorage.setItem("user", JSON.stringify(data.user));

       // SAVE TOKEN
       localStorage.setItem("token", data.token);

       // CLEAR FORM
       setFormData({
         identifier: "",
         password: "",
       });

       setMessage("");

       // REDIRECT
       navigate("/profile");
     } else {
       setMessage(data.message);
     }
    } catch (error) {
      console.log(error);

      setMessage("Server Error");
    }
  };

  return (
    <>
      <style>
        {`
          @keyframes float {
            0% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-10px);
            }

            100% {
              transform: translateY(0px);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(30px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      <div style={styles.container}>
        <div style={styles.card}>
          <img
            src="https://i.pinimg.com/1200x/73/c8/df/73c8dfeb7fe624109b5a100ffd394d54.jpg"
            alt="shopping"
            style={styles.img}
          />

          <h1 style={styles.title}>Welcome Back</h1>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              name="identifier"
              placeholder="Enter username or email"
              style={styles.input}
              value={formData.identifier}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              style={styles.input}
              value={formData.password}
              onChange={handleChange}
            />

            <p style={{ color: "red" }}>{message}</p>

            <button type="submit" style={styles.button}>
              Login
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

          <p style={styles.text}>
            New User?{" "}
            <a href="/register" style={styles.link}>
              Create an account
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    height: "100vh",

    background: "linear-gradient(to right, #F7D6D9, #F5ECE7)",
  },

  card: {
    padding: "40px",

    borderRadius: "20px",

    background: "linear-gradient(-45deg, #F7D6D9, #F5ECE7, #EFB7BE)",

    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",

    width: "420px",

    textAlign: "center",
  },

  title: {
    marginBottom: "20px",

    color: "#ec9da3",

    fontSize: "32px",
  },

  img: {
    width: "60px",

    height: "60px",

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
    padding: "15px",

    borderRadius: "12px",

    border: "1px solid #ec9da3",

    outline: "none",

    fontSize: "16px",
  },

  button: {
    padding: "14px",

    background: "linear-gradient(to right, #ec9da3, #f09ba2)",

    color: "white",

    border: "none",

    borderRadius: "10px",

    cursor: "pointer",

    fontSize: "17px",

    fontWeight: "bold",
  },

  googleButton: {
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
  },

  googleIcon: {
    width: "22px",

    height: "22px",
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

export default Login;
