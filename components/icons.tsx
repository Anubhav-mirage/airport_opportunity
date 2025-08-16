
import React from 'react';

export const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
  </svg>
);

export const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M3 3v18h18V3H3zm8 14H7v-7h4v7zm4 0h-4V7h4v10zm4 0h-4v-4h4v4z" />
  </svg>
);

export const CogIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 5.85c-.09.55-.525.955-1.074 1.056L5.85 7.084c-.918.151-1.568.933-1.568 1.85v3.434c0 .917.65 1.699 1.568 1.85l2.126.176c.55.09.984.506 1.074 1.056l.176 2.126c.151.918.933 1.568 1.85 1.568h3.434c.917 0 1.699-.65 1.85-1.568l.176-2.126c.09-.55.525-.955 1.074-1.056l2.126-.176c.918-.151 1.568-.933 1.568-1.85v-3.434c0-.917-.65-1.699-1.568-1.85l-2.126-.176a1.125 1.125 0 01-1.074-1.056L14.95 5.85c-.151-.918-.933-1.568-1.85-1.568h-3.434zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" clipRule="evenodd" />
    </svg>
);

export const PipelineIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M20.73 3.64c-.44-.44-1.16-.44-1.6 0l-1.41 1.41L15 2.3c-.44-.44-1.16-.44-1.6 0L12 3.73l-1.4-1.43c-.44-.44-1.16-.44-1.6 0L3.64 7.66c-.44.44-.44 1.16 0 1.6l1.41 1.41L2.3 13.4c-.44.44-.44 1.16 0 1.6L3.73 16.4l-1.43 1.4c-.44.44-.44 1.16 0 1.6l5.36 5.36c.44.44 1.16.44 1.6 0l1.41-1.41 2.75 2.75c.44.44 1.16.44 1.6 0l1.43-1.43 1.4 1.43c.44.44 1.16.44 1.6 0l5.36-5.36c.44-.44.44-1.16 0-1.6l-1.41-1.41 2.75-2.75c.44-.44.44-1.16 0-1.6l-1.43-1.43 1.43-1.4c.44-.44.44-1.16 0-1.6zM12 14.25a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5z" />
    </svg>
);

export const CalculatorIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8 19H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V9h2v2zm0-4H6V5h2v2zm4 8H9v-2h3v2zm0-4H9v-2h3v2zm4 4h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm3 8h-2v-2h2v2zm0-4h-2v-2h2v2z"/>
    </svg>
);

export const RefreshIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.181-3.183m-11.664 0l4.992-4.993m-4.993 0l-3.181 3.183a8.25 8.25 0 000 11.664l3.181 3.183" />
    </svg>
);

export const WarningIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.557 13.09c1.155 2-.725 4.5-3.099 4.5H4.944c-2.374 0-4.254-2.5-3.1-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
    </svg>
);
