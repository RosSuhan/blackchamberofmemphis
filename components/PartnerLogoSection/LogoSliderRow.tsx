'use client'

import { useState } from 'react'
import Image from 'next/image'
import style from './logoSlider.module.css'

type LogoSliderRowProp = {
    partners: {
        logo: string
        alt: string
        logoWidth: number
        logoHeight: number
    }[]
}

export default function LogoSlider({ partners }: LogoSliderRowProp) {
    const [isPaused, setIsPaused] = useState(false)

    return (
        <div className={style.slider}>

            {/* <button
                type="button"
                className={style.pauseButton}
                onClick={() => setIsPaused(!isPaused)}
                aria-label={isPaused ? 'Play partner logos' : 'Pause partner logos'}
                aria-pressed={isPaused}
            >
                {isPaused ? 'Play' : 'Pause'}
            </button> */}

            <div className={style.sliderViewport}>
                <div
                    className={`${style.sliderTrack} ${isPaused ? style.paused : ''}`}
                >
                    <div className={style.logoSet}>
                        {partners.map(({ logo, alt, logoWidth, logoHeight }) => (
                            <div key={logo} className={style.logoWrapper}>
                                <Image
                                    src={`/partners/${logo}.webp`}
                                    alt={alt}
                                    width={logoWidth}
                                    height={logoHeight}
                                    className={style.partnersLogo}
                                />
                            </div>
                        ))}
                    </div>

                    <div className={style.logoSet} aria-hidden="true">
                        {partners.map(({ logo, alt, logoWidth, logoHeight }) => (
                            <div key={logo} className={style.logoWrapper}>
                                <Image
                                    src={`/partners/${logo}.webp`}
                                    alt={alt}
                                    width={logoWidth}
                                    height={logoHeight}
                                    className={style.partnersLogo}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}