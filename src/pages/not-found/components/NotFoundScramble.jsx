import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import NotFoundMagneticNumber from "./NotFoundMagneticNumber";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@$?/";
const SCRAMBLE_DURATION = 950;
const TICK_INTERVAL = 45;

function NotFoundScramble({ text = "404", runKey = null, magneticActive = false }) {
    const prefersReducedMotion = useReducedMotion();
    const [display, setDisplay] = useState(text);

    useEffect(() => {
        if (runKey === null || prefersReducedMotion) {
            return undefined;
        }

        const characters = Array.from(text);
        const startedAt = performance.now();
        let frameId = 0;
        let lastTick = 0;

        const animate = (now) => {
            if (now - lastTick >= TICK_INTERVAL) {
                lastTick = now;

                const progress = Math.min((now - startedAt) / SCRAMBLE_DURATION, 1);
                const settledCharacters = Math.floor(progress * characters.length);

                setDisplay(
                    characters
                        .map((character, index) => {
                            if (index < settledCharacters || character === " ") {
                                return character;
                            }

                            const randomIndex = Math.floor(Math.random() * GLYPHS.length);
                            return GLYPHS[randomIndex];
                        })
                        .join(""),
                );
            }

            if (now - startedAt < SCRAMBLE_DURATION) {
                frameId = window.requestAnimationFrame(animate);
            } else {
                setDisplay(text);
            }
        };

        frameId = window.requestAnimationFrame(animate);

        return () => {
            window.cancelAnimationFrame(frameId);
        };
    }, [text, runKey, prefersReducedMotion]);

    const displayedText = runKey === null || prefersReducedMotion ? text : display;

    return (
        <span aria-hidden="true" className="tabular-nums">
            {Array.from(displayedText).map((character, index) => (
                <NotFoundMagneticNumber key={index} active={magneticActive}>
                    {character}
                </NotFoundMagneticNumber>
            ))}
        </span>
    );
}

export default NotFoundScramble;
