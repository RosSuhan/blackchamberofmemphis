'use client'
import { useState } from "react";
import { ShareIcon } from "../icons/ShareIcon";

type ShareComponentProps = {
    shareTitle : string
    shareText : string
    buttonTextColor : string
}

export default function ShareButton({
    shareTitle,
    shareText,
    buttonTextColor,
}: ShareComponentProps){
    const [ shareStatus, setShareStatus] = useState<'idle' | 'copied'>('idle')

    const handleShare = async() => {
        const shareData = {
            title: shareTitle,
            text: shareText,
            url : window.location.href
        }

        if(navigator.share) {
            try {
                await navigator.share(shareData);
            } catch {
                //user cancelled the share sheet - nothing to do
            }
            return;
        }

        try {
            await navigator.clipboard.writeText(shareData.url);
            setShareStatus('copied');
            setTimeout(() => setShareStatus('idle'), 2000);
        } catch {
            //Clipboard blocked - worst case, they can copy the url manually
        }
    }

    return (
        <button 
            type="button"
            onClick={handleShare}
            className="shareButton"
            style={{color: buttonTextColor, width:"20px", height:"20px", border:"none", background:"transparent"}}
        >
            <ShareIcon
                className="globalContactIcon"
            />

            <span>
                {/* {shareStatus === 'copied' ? 'Link Copied' : 'Share'} */}
            </span>
        </button>
    )
}