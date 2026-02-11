import logo from "@/assets/logo.svg";
import s from "./style.module.scss";
import { useAnimation } from "@/hooks/useAnimation";
import { useEffect, useState } from "react";

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerRef = useAnimation({
        from: {
            y: -150,
            duration: 2.5
        },
        to: {
            y: 0,
            duration: 1,
            ease: "elastic.out(1, 1)",
        }
    })

    return (
        <>
            <header ref={headerRef} className={`${s.menu} ${isScrolled ? s.scrolled : ''}` }>
                <img className={s.logo} alt="Logo" src={logo} />
                <nav className={s.navbar}>
                    <a className={s.navbarLink} href="#">DISCOVER</a>
                    <a className={s.navbarLink} href="#">CREATORS</a>
                    <a className={s.navbarLink} href="#">SELL</a>
                    <a className={s.navbarLink} href="#">STATS</a>
                </nav>
            </header>
        </>
    );
};