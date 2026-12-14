import React from "react";
import "./Footer.css";
import { useNavigate } from "react-router-dom";

/* ---------- Edit these ---------- */
const BRAND = {
    name: "Menassty",
    logo: "/menassty-logo.png", // path to your logo (white/transparent version looks best)
    tagline: "Your Success Is Your Responsibility. You Are Exceptional.",
    email: "menassty@gmail.com",
};

const ROUTES = [
    { label: "Features", href: "/features" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Value", href: "/value" },
];
const WhatsApp = {
    path: "M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.3 14.98l-.3-.18-3.08.89.9-3-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.1 4.1c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.76 2.8 4.34 3.8 2.15.84 2.58.67 3.05.63.47-.04 1.5-.61 1.71-1.2.21-.6.21-1.1.15-1.2-.06-.11-.23-.17-.48-.3-.25-.12-1.5-.74-1.73-.82-.23-.09-.4-.13-.57.12-.17.25-.65.82-.8.99-.15.17-.3.19-.55.06-.25-.12-1.07-.4-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.3.38-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.37-.78-1.87-.2-.48-.41-.42-.57-.43h-.48z",
    href: "https://wa.me/201001902943"
}
const SOCIALS = [
    {
        label: "Facebook",
        href: "https://web.facebook.com/menassty",
        path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z",
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/menassty_digital",
        path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    },
    // {
    //     label: "YouTube",
    //     href: "https://youtube.com/@yourchannel",
    //     path: "M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
    // },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/menassty",
        path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3V9.75zm6.5 0h3.83v1.57h.06c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.78 2.66 4.78 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75z",
    },
    {
        label: "WhatsApp",
        href: WhatsApp.href,
        path: WhatsApp.path
    },
];

export default function Footer() {
    const year = new Date().getFullYear();
    const navigate = useNavigate();
    const onNavigate = (e, path) => {
        e.preventDefault()
        navigate(path);
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }
    return (
        <footer className="ft">
            <div className="ft__inner">
                <div className="ft__brand">
                    <a href="/" onClick={(e) => onNavigate(e, "/")} className="ft__logo" aria-label={`${BRAND.name} home`}>
                        <img src={BRAND.logo} alt={BRAND.name} />
                        <span>{BRAND.name}</span>
                    </a>
                    <p className="ft__tagline">{BRAND.tagline}</p>

                    <ul className="ft__socials" aria-label="Social media">
                        {SOCIALS.map((s) => (
                            <li key={s.label}>
                                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                                        <path d={s.path} fill="currentColor" />
                                    </svg>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* <nav className="ft__col" aria-label="Footer">
                    <h3>Explore</h3>
                    <ul>
                        {ROUTES.map((r) => (
                            <li key={r.href}>
                                <a href={r.href}>{r.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav> */}
                <div className="ft__col">
                    <h3>Pages</h3>
                    {ROUTES.map((r) => (
                        <li key={r.href}>
                            <a href={r.href} onClick={(e) => onNavigate(e, r.href)}>{r.label}</a>
                        </li>
                    ))}
                </div>

                <div className="ft__col">
                    <h3>Get in touch</h3>
                    <a className="ft__mail" href={`mailto:${BRAND.email}`}>
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                            <path
                                d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.6V17h16V7.6l-8 5.4-8-5.4zM5.2 7 12 11.6 18.8 7H5.2z"
                                fill="currentColor"
                            />
                        </svg>
                        {BRAND.email}
                    </a>
                    <div>

                        <a className="ft__mail" href={WhatsApp.href}>
                            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                                <path
                                    d={WhatsApp.path}
                                    fill="currentColor"
                                />
                            </svg>
                            01001902943
                        </a>
                    </div>
                </div>
            </div>

            <div className="ft__bar">
                <p>© {year} {BRAND.name}. All rights reserved.</p>
            </div>
        </footer>
    );
}