import '@/css/index.scss'
import type { AppProps } from 'next/app'
import PlausibleProvider from 'next-plausible'

export default function App({ Component, pageProps }: AppProps) {
    return (
        <PlausibleProvider src="https://plausible.morpheus90.com/js/pa-eRZWW3v3RU7snouQtGM8F.js">
            <Component {...pageProps} />
        </PlausibleProvider>
    )
}
