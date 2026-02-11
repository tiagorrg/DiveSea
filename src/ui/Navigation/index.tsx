import arrowLeft from "@/assets/arrowLeft.svg";
import arrowRight from "@/assets/arrowRight.svg";
import frame from "@/assets/frame.svg";
import s from "./Navigation.module.scss";

type NavigationProps = {
    scrollPrev: () => void;
    scrollNext: () => void;
}

export const Navigation = ({ scrollPrev, scrollNext }: NavigationProps) => {
    return (
        <div className={s.wrapper}>
            <div className={s.navigation}>
                <button className={s.button} onClick={() => scrollPrev()}>
                    <img src={arrowLeft} alt="Arrow left" />
                </button>
                <div className={s.frame}></div>
                <button className={s.button} onClick={() => scrollNext()}>
                    <img src={arrowRight} alt="Arrow right" />
                </button>
            </div>
        </div>
    )
}