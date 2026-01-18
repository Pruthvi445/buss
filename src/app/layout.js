// import ReduxProvider from "@/ReduxProvider";
import ReduxProvider from "./provider";
import "./globals.css";
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
