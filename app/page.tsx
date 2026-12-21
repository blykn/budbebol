import Greeting from '@/components/home/greeting';
import SelectedWork from '@/components/home/selected-work';
import WorkWith from '@/components/home/work-with';
import Services from '@/components/home/services';
import Contacts from '@/components/home/contacts';

export default function Home() {
  const obj = {
    name: 'ivan'
  }
  const map = new Map()
  map.set("name", "ivan");
  console.log('qq', obj, map)
  return (
    <main
      className="
        flex flex-col flex-1 items-center justify-center relative space-y-30
        pt-16
      "
    >
      <Greeting />
      <SelectedWork />
      {/* <WorkWith /> */}
      <Services />
      <Contacts />
    </main>
  );
}
        