import  React,{ useState } from 'react';
const  BusBooking=()=>{
    const[bookings,setBookings] = useState([])
  const[name,setName]=useState('');
  const[email,setEmail] = useState('');
  const[phone,setPhone]=useState('');
  const[carNumber,setCarNumber]=useState('');
  const[filter,setFilter]=useState('All');

  const handleSubmit=(e)=>{
    e.preventDefault();
    const newBooking={
        id: Date.now(),
        name,
        email,
        phone,
        carNumber,
    };
    setBookings([...bookings,newBooking]);
    setName(''),
    setEmail(''),
    setPhone(''),
    setCarNumber('');
    
  };
  const deleteBooking=(id)=>{
    
      setBookings(bookings.filter(booking => booking.id !== id));
  };
  
  const filteredBookings = bookings?.filter(booking => {
    if(filter === 'All') return true;
    return booking.carNumber === filter;
  });
  return(
    <div className="container">
      <h1>Bus Booking</h1>
      <div className="filter-section">
        <label>Filter:</label>
        <select value={filter} onChange={(e)=> setFilter(e.target.value)}>
            <option value="All">All </option>
          <option value="Bus 1">Bus 1 </option>
          <option value="Bus 2">Bus 2 </option>
          <option value="Bus 3">Bus 3</option>
          </select>
          </div>
      <form onSubmit={handleSubmit} className="booking-form">
        <input type="text" placeholder="Name"value={name}onChange={(e)=>setName(e.target.value)}required/>
        <input type="email" placeholder="Email"value={email}onChange={(e)=>setEmail(e.target.value)}required/>
        <input type="tel" placeholder="Phone"value={phone}onChange={(e)=>setPhone(e.target.value)}required/>
        <input type="text" placeholder="CarNuumber"value={carNumber}onChange={(e)=>setCarNumber(e.target.value)}required/>
       <button type="submit">Book</button>
       </form>
       <div className="booking-list">
        {filteredBookings.map(booking=>(
            <div key={booking.id} className="booking-item">
                <span>{booking.name}</span>
                <span>{booking.email}</span>
                <span>{booking.phone}</span>
                    <span>{booking.carNumber}</span>
          <button onClick={()=> deleteBooking(booking.id)}>Delete</button>
          <button>Edit</button>
            </div>
       ) )}
        
  </div>
  </div>
  )
}

export default BusBooking;;
