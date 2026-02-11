import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import cross from "../../assets/cross.svg";
import logo from "../../assets/logo.svg";

import s from "./MobileMenu.module.scss";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const menuItems = ["DISCOVER", "CREATORS", "SELL", "STATS"];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className={s.root}
                >
                    
                    <div className={s.header}>
                        <div className={s.logoContainer}>
                            <img src={logo} alt="logo" className={s.logoIcon} />
                                
                            <span className={s.logoText}>DiveSea</span>
                        </div>

                        <button
                            onClick={onClose}
                            className={s.closeButton}
                            aria-label="Close menu"
                        >
                            <img src={cross} alt="Cross" />
                        </button>
                    </div>

                    <div className={s.divider} />

                    <nav className={s.nav}>
                        <ul className={s.navList}>
                            {menuItems.map((item, index) => (
                                <motion.li
                                    key={item}
                                    className={s.navItem}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: 0.1 + index * 0.1,
                                        ease: [0.4, 0, 0.2, 1],
                                    }}
                                >
                                    <button
                                        onClick={onClose}
                                        className={s.navButton}
                                    >
                                        {item}
                                    </button>
                                </motion.li>
                            ))}
                        </ul>
                    </nav>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
