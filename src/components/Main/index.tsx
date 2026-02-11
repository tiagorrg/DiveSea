import React, { useRef, useEffect, useState } from 'react';
import s from "./Main.module.scss";
import { Card } from "../../ui/Card";
import useHorizontalScroll from '@/hooks/useHorizontalScroll';
import { useAnimation } from '@/hooks/useAnimation';
import { Navigation } from '@/ui/Navigation';
import { fetchNfts } from '@/services/nftService';

export const Main = () => {
    const contentRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const appearingRef = useAnimation({from: {
        opacity: 0,
    },
    to: {
        duration: 1,
        opacity: 1
    }})

    const [cards, setCards] = useState<Array<{id: string; name: string}>>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);
        fetchNfts()
            .then(list => setCards(list))
            .catch(e => setError(String(e?.message ?? e)))
            .finally(() => setLoading(false));
    }, []);

    const { scrollNext, scrollPrev, getDisplayed } = useHorizontalScroll(containerRef, contentRef, { infinite: true, duplicates: 2 });
    const displayed = !loading && !error ? getDisplayed(cards) : [];

    return (
        <div className={s.mainWrapper} ref={appearingRef}>
            <h1 className={s.mostPopular}>Weekly - Top NFT</h1>

            <div className={s.scrollWrap}>
                <div ref={containerRef} className={`${s.scrollContainer} hide-scrollbar`}>
                    <div ref={contentRef} className={s.scrollContent}>
                        {loading && Array.from({ length: 100 }).map((_, i) => (
                            <div key={`ph-${i}`} className={s.item}>
                                <Card />
                            </div>
                        ))}

                        {!loading && !error && displayed.map((card, idx) => (
                            <div key={`${card.id}-${idx}`} className={s.item}>
                                <Card name={card.name} />
                            </div>
                        ))}

                        {error && (
                            <div className={s.error}>Failed to load NFTs</div>
                        )}
                    </div>
                </div>
            </div>

            <Navigation {...{scrollPrev, scrollNext}}/>

        </div>
    );
};