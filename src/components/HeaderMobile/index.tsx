import { useEffect, useState } from "react";
import { MobileMenu } from "../";
import logo from "../../assets/logo.svg";
import s from "./HeaderMobile.module.scss";

export function HeaderMobile() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <header className={s.root}>
                <div className={s.content}>

                    <div className={s.logoContainer}>
                        <img src={logo} alt="logo" className={s.logoIcon} />

                        <span className={s.logoText}>DiveSea</span>
                    </div>

                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className={s.menuButton}
                        aria-label="Open menu"
                    >
                        <span className={s.menuLine} />
                        <span className={s.menuLine} />
                        <span className={s.menuLine} />
                    </button>
                </div>
            </header>

            <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    );
}
