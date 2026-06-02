import { useEffect, useState } from "react";

export default function CrystalBallCountdown() {
    const WORLD_CUP_START =
        new Date("2026-06-11T16:00:00-03:00");

    const [timeLeft, setTimeLeft] =
        useState(getTimeLeft());

    function getTimeLeft() {
        const now = new Date();

        const diff =
            WORLD_CUP_START.getTime() -
            now.getTime();

        if (diff <= 0) {
            return null;
        }

        const days = Math.floor(
            diff / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (diff %
                (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (diff %
                (1000 * 60 * 60)) /
            (1000 * 60)
        );

        return {
            days,
            hours,
            minutes,
        };
    }

    useEffect(() => {
        const interval =
            setInterval(() => {
                setTimeLeft(
                    getTimeLeft()
                );
            }, 1000);

        return () =>
            clearInterval(interval);
    }, []);

    return (
        <section
            className="
                max-w-7xl
                mx-auto
                mt-8
                mb-10
            "
        >
            <div
                className="
                    rounded-3xl
                    border
                    border-yellow-400/20
                    bg-yellow-400/10
                    p-6
                    text-center
                "
            >
                <p className="text-yellow-300 text-sm font-semibold">
                    ⏳ Las predicciones cierran en
                </p>

                <h2
                    className="
                        mt-2
                        text-3xl
                        sm:text-5xl
                        font-black
                        text-white
                    "
                >
                    {timeLeft
                        ? `${timeLeft.days} días · ${timeLeft.hours} horas · ${timeLeft.minutes} min`
                        : "Predicciones cerradas"}
                </h2>

                <p className="mt-3 text-zinc-400 text-sm">
                    Después del inicio del Mundial ya no podrán modificarse.
                </p>
            </div>
        </section>
    );
}