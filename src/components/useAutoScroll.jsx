import { useRef, useEffect } from 'react';

export function useAutoScroll(value) {
    const containerRef = useRef(null);

    useEffect(() => {
        const containerElem = containerRef.current;
        if (containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight;
        }
        // console.log(chatMessagesRef.current);
    }, [value]);

    return containerRef;
}