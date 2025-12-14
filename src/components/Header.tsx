import r1Logo from '../assets/r1.png';

const Header = function () {
  return (
    <div className='flex justify-between'>
      <p className=''>
        <img className='w-20 bg-black' src={r1Logo} />
      </p>
    </div>
  )
}

export default Header;