import Head from "next/head";
import type { AppProps } from "next/app";
import { AuthProvider } from "@/context/AuthContext";
import "@/styles/assets/css/bootstrap.min.css";
import "@/styles/assets/css/common.css";
import "@/styles/assets/css/main.css";
import "@/styles/assets/css/responsive.css"; 

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
     <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="assets/images/logo-copy.svg" />
        <title>Buddy Script</title>
      </Head>
      <Component {...pageProps} />
    </AuthProvider>
  );
}
