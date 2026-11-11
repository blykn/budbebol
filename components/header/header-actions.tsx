import LangSwitch from "./lang-switch";
import Consultation from "./modal-consultation";
import HeaderBurger from "./header-burger";
import ThemeSwitch from "./theme-switch";

export default function HeaderActions(){
    return(
        <div className="flex gap-1 text-xs">
            <ThemeSwitch />
            <LangSwitch />
            <Consultation />
            <HeaderBurger />
        </div>
    )
}