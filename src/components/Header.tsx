import r1Logo from '../assets/r1.png';

const Header = function () {
  return (
    <div className='flex justify-between'>
      <p className=''>
        <img className='w-20 bg-black' src={r1Logo} />
      </p>
      <ul className="">
        <li>
          <button>Sign out</button>
        </li>
      </ul>
    </div>
  )
}

export default Header;