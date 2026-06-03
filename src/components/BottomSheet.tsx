import { useEffect, useRef, useState } from 'react';
import './BottomSheet.css';

interface BottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    category: string;
    emoji: string;
    description: string;
}

const BottomSheet = ({ isOpen, onClose, category, emoji, description }: BottomSheetProps) => {
    const [startY, setStartY] = useState(0);
    const sheetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sheetRef.current) return;

        const handleTouchStart = (e: TouchEvent) => {
            setStartY(e.touches[0].clientY);
        };

        const handleTouchEnd = (e: TouchEvent) => {
            if (e.changedTouches[0].clientY - startY > 80) {
                onClose();
            }
        };

        const sheet = sheetRef.current;
        sheet.addEventListener('touchstart', handleTouchStart, { passive: true });
        sheet.addEventListener('touchend', handleTouchEnd, { passive: true });

        return () => {
            sheet.removeEventListener('touchstart', handleTouchStart);
            sheet.removeEventListener('touchend', handleTouchEnd);
        };
    }, [startY, onClose]);

    return (
        <>
            <div
                className={`sheet-overlay ${isOpen ? 'open' : ''}`}
                onClick={onClose}
                role="presentation"
            />
            <div
                ref={sheetRef}
                className={`bottom-sheet ${isOpen ? 'open' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-label="Content detail"
            >
                <div className="sheet-handle-row">
                    <div className="sheet-handle"></div>
                </div>
                <button className="sheet-close" onClick={onClose} aria-label="Close">
                    ✕
                </button>
                <div className="sheet-media" aria-hidden="true">
                    {emoji}
                </div>
                <div className="sheet-cat">{category}</div>
                <p className="sheet-desc">{description}</p>
            </div>
        </>
    );
};

export default BottomSheet;
