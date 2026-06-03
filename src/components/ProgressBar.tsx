import { useEffect, useState } from 'react';
import './ProgressBar.css';

const ProgressBar = () => {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const doc = document.documentElement;
            const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
            setWidth(pct);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return <div id="progress-bar" style={{ width: `${width}%` }} />;
};

export default ProgressBar;
