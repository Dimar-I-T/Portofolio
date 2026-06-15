'use client';

import { useRef, useEffect, useState, ReactNode } from 'react';

interface NodePosition {
    top: number;
    height: number;
}

export default function TimelineWrapper({ children, className, gap = 0 }: { children: ReactNode, className?: string, gap: number }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [positions, setPositions] = useState<NodePosition[]>([]);
    const childArray = Array.isArray(children) ? children : [children];
    cardRefs.current = cardRefs.current.slice(0, childArray.length);

    const updatePositions = () => {
        if (!containerRef.current) return;
        const containerTop = containerRef.current.getBoundingClientRect().top;
        const newPositions = cardRefs.current.map((card) => {
            if (!card) return { top: 0, height: 0 };
            const rect = card.getBoundingClientRect();
            return {
                top: rect.top - containerTop + 40,
                height: rect.height,
            };
        });
        setPositions(newPositions);
    };

    useEffect(() => {
        updatePositions();
        const observer = new ResizeObserver(updatePositions);
        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [children]);

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    const CX_CARD = isMobile ? 2 : 3;
    const CIRCLE_R = isMobile ? 4 : 6;
    const STROKE_W = isMobile ? 1.5 : 2;

    return (
        <div ref={containerRef} className={`relative flex ${childArray.length > 1 ? 'pr-8 max-md:pr-1' : 'pr-4 max-md:pr-1'} ${className ?? ''}`}>
            <div className={`flex flex-col gap-${gap} w-full`}>
                {childArray.map((child, i) => (
                    <div key={i} ref={(el) => { cardRefs.current[i] = el; }}>
                        {child}
                    </div>
                ))}
            </div>

            {childArray.length > 1 && <div className="absolute top-0 right-[-15px] max-md:right-[-27px] bottom-0 w-6">
                <svg
                    className="absolute inset-0 w-full h-full overflow-visible"
                    style={{ right: 10, left: 'auto' }}
                >
                    {positions.map((pos, i) => {
                        if (i === 0) return null;
                        const prev = positions[i - 1];
                        return (
                            <line
                                key={`line-${i}`}
                                x1={CX_CARD} y1={prev.top}
                                x2={CX_CARD} y2={pos.top}
                                stroke="var(--color-tulisanBiru)"
                                strokeWidth={STROKE_W}
                                strokeOpacity="0.4"
                            />
                        );
                    })}
                    {positions.map((pos, i) => (
                        <circle
                            key={`node-${i}`}
                            style={{ filter: 'drop-shadow(0 0 4px #22d3ee) drop-shadow(0 0 10px #22d3ee)' }}
                            cx={CX_CARD}
                            cy={pos.top}
                            r={CIRCLE_R}
                            fill="#fff"
                            stroke="var(--color-putih)"
                            strokeWidth={STROKE_W}
                        />
                    ))}
                </svg>
            </div>}
        </div>
    );
}