import Image from 'next/image'
import style from './logoStatic.module.css'

type LogoStaticRowProp = {
    partners : {logo : string, alt : string, logoWidth: number, logoHeight : number}[]
    label:string
}

export default function LogoStaticRow({partners, label}: LogoStaticRowProp){
    return (
        <div
            className={style.logoStaticRow}
            role='region'
            aria-lable={label}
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