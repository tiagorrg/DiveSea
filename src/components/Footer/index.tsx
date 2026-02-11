import logoWhite from "@/assets/logoWhite.svg";
import s from "./Footer.module.scss";

export const Footer = () => {
    return (
        <footer className={s.footerWrapper}>
            <div className={s.footerContainer}>

                <div className={s.footerContent}>

                    <div className={s.logoSection}>
                        <img src={logoWhite} alt="Logo" className={s.logoIcon} />
                        <span className={s.brandText}>DiveSea</span>
                    </div>

                    <nav className={s.navigationMenu}>
                        <a href="#" className={s.navLink}>
                            Privacy Policy
                        </a>
                        <a href="#" className={s.navLink}>
                            Term & Conditions
                        </a>
                        <a href="#" className={s.navLink}>
                            About Us
                        </a>
                        <a href="#" className={s.navLink}>
                            Contact
                        </a>
                    </nav>
                </div>

                <div className={s.dividerLine}></div>

                <div className={s.copyrightText}>© 2023</div>
            </div>
        </footer>
    );
};