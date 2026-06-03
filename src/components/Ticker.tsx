import { useLanguage } from '../i18n/LanguageContext';
import './Ticker.css';

interface TickerProps {
    type: 'ticker1' | 'ticker2' | 'ticker3';
    reverse?: boolean;
}

const Ticker = ({ type, reverse }: TickerProps) => {
    const { t } = useLanguage();

    const tickerConfig = {
        ticker1: {
            background: 'var(--mint)',
            textColor: 'var(--mint-deep)',
            borderColor: 'rgba(15,110,86,0.15)',
        },
        ticker2: {
            background: 'var(--pink-light)',
            textColor: '#993556',
            borderColor: 'rgba(153,53,86,0.15)',
        },
        ticker3: {
            background: 'var(--purple-light)',
            textColor: 'var(--purple)',
            borderColor: 'rgba(124,58,237,0.2)',
        },
    };

    const config = tickerConfig[type];

    return (
        <div
            className="ticker"
            style={{
                background: config.background,
                borderTopColor: config.borderColor,
                borderBottomColor: config.borderColor,
            }}
            aria-hidden="true"
        >
            <div className={`ticker-inner ${reverse ? 'reverse' : ''}`}>
                <span className="ticker-txt" style={{ color: config.textColor }}>
                    {t.ticker[type].repeat(2)}
                </span>
            </div>
        </div>
    );
};

export default Ticker;
