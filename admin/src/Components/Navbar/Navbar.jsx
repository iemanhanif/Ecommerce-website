import './Navbar.css'
// import navlogo from '../../assets/'
// import navprofile from '../../assets/nav-profile.svg'
const Navbar = () => {
  return (
    <div className='navbar'>
        <img src="/admin_logo.png" alt="" className="navlogo" />
        {/* <img src={navprofile} className='nav-profile' alt="" /> */}
    </div>
  )
}

export default Navbar