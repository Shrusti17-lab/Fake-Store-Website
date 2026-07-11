import React from 'react';
import { Link } from "react-router-dom";

function HeroSection() {
    return (
        <section style={styles.hero}>
            <div style={styles.overlay}>
                <h1 style={styles.heading}>Welcome to the FakeStore</h1>
                <p style={styles.para}>Shop the Products</p>
                <Link to="/products">Shop now</Link>
            </div>
        </section>
    );
}

const styles = {
    hero: {
        backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSU1IE5VvZu9vvQwqw6Vr9tTRm0iXVR61wmi-rEZIcKA&s=10')",
        width: "100%",
        minHeight: "100vh",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    overlay: {
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        backgroundColor: "rgba(0, 0, 0, 0.35)",
        color: "#fff",
        textAlign: "center",
        padding: "2rem",
    },
    heading: {
        color: "#fff",
        fontSize: "4rem",
        margin: 0,
    },
    para: {
        color: "#fff",
        fontSize: "1.75rem",
        margin: 0,
    },
    button: {
        display: "inline-block",
        background: "#fafa2e",
        color: "#111",
        padding: "0.75rem 1.5rem",
        marginTop: "20px",
        textDecoration: "none",
        borderRadius: "8px",
        fontWeight: 700,
    }
};

export default HeroSection;