import Link from "next/link";

export const metadata = {
  title: "صفحه پیدا نشد",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <h1>صفحه پیدا نشد</h1>
      <p>
        آدرسی که وارد کردید وجود ندارد. <Link href="/">بازگشت به خانه</Link>
      </p>
    </>
  );
}
