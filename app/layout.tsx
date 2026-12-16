import { Nav } from "./nav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <p>
          Back gets stuck after <code>history.pushState</code> and{" "}
          <code>router.refresh()</code>:
        </p>
        <ol>
          <li>
            Open <a href="/">the home page</a>
          </li>
          <li>Click &quot;pushState /a&quot;</li>
          <li>
            Click &quot;router.refresh()&quot; once and wait for &quot;A
            page&quot;
          </li>
          <li>Press the browser&apos;s Back button</li>
        </ol>
        <p>
          Expected: &quot;Home page&quot;. Actual: &quot;Loading…&quot; forever.
        </p>
        <hr />
        <Nav />
        <hr />
        {children}
      </body>
    </html>
  );
}
