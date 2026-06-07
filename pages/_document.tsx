import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta name="description" content="Doom-O-Meter — tracking real-world doom indicators so you don't have to. Updated every 30 minutes with live data from NASA, USGS, and NOAA." />
          <meta property="og:title" content="Doom-O-Meter" />
          <meta property="og:description" content="How doomed are we today? Real stats, tongue-in-cheek analysis." />
          <meta name="theme-color" content="#08080d" />
          <link rel="icon" href="/doomometer-logo2.ico" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
