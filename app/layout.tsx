export const metadata = {
  title: "Cảnh báo sớm toàn trường — Trung tâm GDNN – GDTX Ba Tri",
  description: "Dự báo tốt nghiệp lớp 12 toàn trường sau HK1, cảnh báo nguy cơ, biện pháp và theo dõi HK2.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
