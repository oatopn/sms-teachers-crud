import { redirect } from 'next/navigation';

export default function Home() {
  // เมื่อพิมพ์ localhost:3000 จะเด้งเข้า teachers ทันที
  redirect('/teachers');
}
