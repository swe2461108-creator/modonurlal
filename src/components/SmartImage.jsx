import { useState } from "react";

// Замыг Vite-ийн base URL-тэй (жишээ нь /modonurlal/) автоматаар тааруулна
function resolveSrc(path) {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
        return path;
    }
    const base = import.meta.env.BASE_URL || "/";
    const cleanBase = base.endsWith("/") ? base : `${base}/`;
    const cleanPath = path.startsWith("/") ? path.slice(1) : path;
    return `${cleanBase}${cleanPath}`;
}

// Зураг ачаалахгүй бол placeholder харуулна
export default function SmartImage({ src, alt = "", ...props }) {
    const [failed, setFailed] = useState(false);

    const finalSrc = failed
        ? resolveSrc("/img/placeholder.svg")
        : resolveSrc(src);

    return (
        <img
            {...props}
            src={finalSrc}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
}