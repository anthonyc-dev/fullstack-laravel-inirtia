import React from 'react';

export default function ApplicationLogo(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            width={32}
            height={32}
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
        >
            <rect width="32" height="32" rx="8" fill="#6366F1" />
            <path
                d="M10 22c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm12 0c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm-13.01-2l-.94-4H25a1 1 0 00.96-.73l2-8A1 1 0 0027 8H9.42L9.06 6.55A2 2 0 007.12 5H4a1 1 0 100 2h3.12l3.6 14.45A2 2 0 0011.58 21h12.66a1 1 0 100-2H11.58a.99.99 0 01-.98-.78z"
                fill="#fff"
            />
        </svg>
    );
}
