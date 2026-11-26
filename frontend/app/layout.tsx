import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Data Science & Informatics | Portfolio',description:'Applied machine learning, data analysis and systems thinking.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
