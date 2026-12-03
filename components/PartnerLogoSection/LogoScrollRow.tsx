import Image from 'next/image'
import style from './logoScroll.module.css'

type LogoScrollRowProp = {
    partners : {logo : string, alt : string, logoWidth: number, logoHeight : number}[]
    label:string
}


export default function LogoScrollRow({partners, label}: LogoScrollRowProp){
    return (
        <div
            className={style.logoSliderRow}
            role='region'
            aria-label={label}
            tabIndex={0}
        >
                {partners.map(({logo, alt, logoWidth, logoHeight}, z) => (
                    <Image
                        key={z}
                        src={"/partners/" + logo + ".webp"}
                        alt={alt}
                        width={logoWidth}
                        height={logoHeight}
                        className={style.partnersLogo}
                    />
                ))}
        </div>
    )
}