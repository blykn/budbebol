'use client'
import { useTheme } from 'next-themes'
import Greeting from '@/components/home/greeting';
import SelectedWork from '@/components/home/selected-work';
import WorkWith from '@/components/home/work-with';
import Services from '@/components/home/services';
import Contacts from '@/components/home/contacts';

export default function Home() {
  const { theme, setTheme } = useTheme()

  return (
    <main className="flex flex-col flex-1 items-center justify-center font-disket gap-3">
      <Greeting />
      <SelectedWork />
      <WorkWith />
      <Services />
      <Contacts />
      {/* <button onClick={() => setTheme('light')}>Light Mode</button>
      <button onClick={() => setTheme('dark')}>Dark Mode</button> */}
    </main>
  );
}
