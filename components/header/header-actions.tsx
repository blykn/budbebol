import LangSwitch from "./lang-switch";
import Consultation from "./modal-consultation";
import HeaderBurger from "./header-burger";
import ThemeSwitch from "./theme-switch";

export default function HeaderActions(){
    return(
        <div className="flex gap-2 text-xs">
            <ThemeSwitch />
            <div
                className="
                    hidden md:flex
                    items-center gap-2
                "
            >
                {/* <LangSwitch /> */}
                {/* <Consultation /> */}
            </div>
            <div className="flex md:hidden">
                {/* <HeaderBurger /> */}
            </div>
        </div>
    )
}