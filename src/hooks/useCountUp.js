import { useEffect, useState } from "react";

export default function useCountUp(value, duration = 500) {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        let start = 0;
        const startTime = performance.now();

        function animate(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const current = Math.floor(progress * value);

            setDisplay(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
    }, [value]);

    return display;
}