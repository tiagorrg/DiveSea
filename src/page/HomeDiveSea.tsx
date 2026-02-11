import { Footer } from "@/components/Footer";
import { HeaderMobile, Main } from "../components";
import { Header } from "../components";
import { useIsMobile } from "../hooks/useIsMobile";


export const HomeDiveSea = () => {
    const isMobile = useIsMobile()

    return (
        <>
            {
                isMobile ? <HeaderMobile /> : <Header /> 
            }
            <Main />
            <Footer />
        </>
    );
};