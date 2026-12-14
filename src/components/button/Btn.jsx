import React from "react";

const fade =
    "linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)";

const styles = {
    wrapper: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    banner: {
        maxWidth: "150px",
        padding: "22px 16px",
        textAlign: "center",
        fontWeight: 900,
        fontSize: "28px",
        color: "#fff",
        backgroundColor: "var(--a)",
        WebkitMaskImage: fade,
        maskImage: fade,
        textShadow: "0 2px 6px rgba(0,0,0,.3)",
    },
};

export default function ErrorBanner({ message = "حدث خطأ" }) {
    return (
        <div style={styles.wrapper} dir="rtl">
            {/* Cairo font (add once in your index.html or global CSS):
          @import url("https://fonts.googleapis.com/css2?family=Cairo:wght@900&display=swap"); */}
            <div style={styles.banner} role="alert">
                {message}
            </div>
        </div>
    );
}