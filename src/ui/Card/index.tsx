import ethereum from "@/assets/ethereum.svg"
import nft1 from "@/assets/nft1.svg"
import nft2 from "@/assets/nft2.svg"
import nft3 from "@/assets/nft3.svg"
import nft4 from "@/assets/nft4.svg"
import s from "./Card.module.scss";
import { useCountdown } from "@/hooks/useCountdown";
import { useMemo } from 'react';

type CardProps = {
    name?: string;
}

export const Card = ({ name }: CardProps) => {
    const { formatted } = useCountdown(8 * 60 * 60 * 1000)
    const images = useMemo(() => [nft1, nft2, nft3, nft4], []);
    const image = useMemo(() => images[Math.floor(Math.random() * images.length)], [images]);

    return (
        <div className={s.card}>
            <img className={s.nftImage} alt="Image" src={image} loading="lazy" width={252} height={252} />

            <div className={s.nftName}>{name ?? 'Sun-Glass'}</div>

            <div className={s.bidWrapper}>
                <div className={s.currentBid}>
                    <div className={s.textBid}>Current bid</div>

                    <div className={s.priceWrapper}>
                        <div className={s.mdiEthereum}>
                            <img className={s.ethereum} alt="Vector" src={ethereum} />
                        </div>

                        <div className={s.priceBid}>1.75</div>
                    </div>
                </div>

                <div className={s.buttonBit}>
                    <div className={s.textButtonBit}>PLACE BID</div>
                </div>
            </div>

            <div className={s.timerCard}>
                <div className={s.timerText}>{formatted}</div>
            </div>
        </div>
    );
};
