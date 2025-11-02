import Navbar from '../Navbar';

export default function NavbarExample() {
  return <Navbar onGetStarted={() => console.log('Get started clicked')} />;
}
