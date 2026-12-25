import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const MAGNETIC_STRENGTH = 0.2;

const SPRING_CONFIG = {
    stiffness: 280,
    damping: 12,
    mass: 1.1,
};

function supportsFinePointer() {
    return (
        typeof window !== "undefined" &&
        Boolean(window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches)
    );
}

function NotFoundMagneticNumber({ active = false, children }) {
    const prefersReducedMotion = useReducedMotion();
    const isMagneticActive = active && !prefersReducedMotion;

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springX = useSpring(x, SPRING_CONFIG);
    const springY = useSpring(y, SPRING_CONFIG);

    useEffect(() => {
        if (isMagneticActive) return;

        x.set(0);
        y.set(0);
    }, [isMagneticActive, x, y]);

    const handleMouseMove = (event) => {
        if (!isMagneticActive || !supportsFinePointer()) return;

        const rect = event.currentTarget.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        x.set((mouseX - centerX) * MAGNETIC_STRENGTH);
        y.set((mouseY - centerY) * MAGNETIC_STRENGTH);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.span
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                x: springX,
                y: springY,
                display: "inline-block",
            }}
        >
            {children}
        </motion.span>
    );
}

export default NotFoundMagneticNumber;
