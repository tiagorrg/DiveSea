import { useEffect, useRef, useState } from "react";

type CountdownResult = {
    timeLeft: number;
    hours: number;
    minutes: number;
    seconds: number;
    formatted: string;
};

export const useCountdown = (durationMs: number): CountdownResult => {
    const [timeLeft, setTimeLeft] = useState<number>(durationMs);
    const targetRef = useRef<number>(Date.now() + durationMs);

    useEffect(() => {
        const tick = () => {
            const diff = targetRef.current - Date.now();
            setTimeLeft(diff > 0 ? diff : 0);
        };

        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    const totalSeconds = Math.floor(timeLeft / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const fmt = (n: number) => String(n).padStart(2, "0");
    const formatted = `${fmt(hours)}h ${fmt(minutes)}m ${fmt(seconds)}s`;

    return { timeLeft, hours, minutes, seconds, formatted };
};
