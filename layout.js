import './globals.css';

export const metadata = {
  title: 'Girlies Grab & Go | Beauty, right when you need it',
  description: 'Premium beauty, haircare and convenience essentials through stylish vending machines in salons and high-footfall spaces.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
