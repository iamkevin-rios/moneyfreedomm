import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/hooks/useAuth";

import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PinPost — Preview your social posts across every platform" },
      { name: "description", content: "See exactly how your content renders on Instagram, LinkedIn, X, and Facebook before you publish. One editor, four platforms, zero surprises." },
      { name: "author", content: "PinPost" },
      { property: "og:title", content: "PinPost — Preview your social posts across every platform" },
      { property: "og:description", content: "See exactly how your content renders on Instagram, LinkedIn, X, and Facebook before you publish. One editor, four platforms, zero surprises." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "PinPost — Preview your social posts across every platform" },
      { name: "twitter:description", content: "See exactly how your content renders on Instagram, LinkedIn, X, and Facebook before you publish. One editor, four platforms, zero surprises." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/b9uXYmgdTyWTYhHfslbu4ZrHRZ73/social-images/social-1775640762687-pinpost.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/b9uXYmgdTyWTYhHfslbu4ZrHRZ73/social-images/social-1775640762687-pinpost.webp" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Miranda+Sans:wght@400;500;600;700&display=swap" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
});

const FB_PIXEL_ID = "1379839806566145";

const fbPixelScript = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${FB_PIXEL_ID}');
fbq('track', 'PageView');

// Time-on-page tracking
(function(){
  var start = Date.now();
  var marks = {15:false, 30:false, 60:false, 120:false, 300:false};
  function check(){
    var s = Math.floor((Date.now()-start)/1000);
    Object.keys(marks).forEach(function(k){
      if(!marks[k] && s >= parseInt(k)){
        marks[k] = true;
        if(window.fbq) fbq('trackCustom', 'TimeOnPage', {seconds: parseInt(k)});
      }
    });
  }
  setInterval(check, 5000);
})();`;

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: fbPixelScript }} />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1" />`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}
