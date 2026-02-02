import './globals.css';

export const metadata = {
  title: '神奈川県衆議院選挙AI予測 2026',
  description: '2026年2月8日投開票 神奈川県小選挙区20区・南関東比例代表予測',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
