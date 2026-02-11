import gsap from "gsap";
import { useEffect, useRef } from "react";

type propsUseAnimation = {
    from: Object,
    to: Object
}

export const useAnimation = ({from, to} : propsUseAnimation) => {
    const ref = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (!ref.current) return

        const tl = gsap.timeline()

        tl.fromTo(ref.current, from, to)

        return () => {
            tl.kill()
        }
    }, [])

    return ref
}