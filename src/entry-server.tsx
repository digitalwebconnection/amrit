import { StrictMode } from 'react';
import { renderToReadableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';

export async function render(url: string): Promise<{ html: string; helmet?: HelmetServerState }> {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const stream = await renderToReadableStream(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );

  await stream.allReady;
  const html = await new Response(stream).text();
  return { html, helmet: helmetContext.helmet };
}
