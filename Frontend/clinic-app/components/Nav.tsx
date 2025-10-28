'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Nav = () => {
  const pathname = usePathname();
    return (
    <nav className='flex flex-wrap items-center justify-between gap-4 text-center my-4 px-6'>
      <div className='flex flex-wrap items-center gap-6'>
        <Link 
        href="/" 
        className="hover:text-orange-300 text-white font-medium text-md px-2 transition duration-300"
        >
          Home
        </Link>
        <Link
          href="/book"
          passHref
          className={`hover:text-orange-300 text-white font-medium text-md px-2 transition duration-300 ${
            pathname === '/book' ? 'underline text-background-dark' : ''
          }`}
        >
          Book
        </Link>
      <Link
        href="/search"
        passHref
        className={`hover:text-orange-300 text-white font-medium text-md px-2 transition duration-300 ${
          pathname === '/search' ? 'underline text-background-dark' : ''
        }`}
      >
        Search
      </Link>
      </div>
      <div className='flex flex-wrap px-8'> 
      <Link
        href="/"
        passHref
        className="bg-orange-400 rounded hover:text-orange-800 text-black font-medium text-md px-4 py-2 whitespace-nowrap transition duration-300"
      >
        Contact us
      </Link>
      </div> 
    </nav>
    )
}

export default Nav;