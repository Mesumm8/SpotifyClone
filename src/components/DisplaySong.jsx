// import React from 'react'
// import NavBar from './NavBar'
// import { useParams } from 'react-router'
// import { songsData, assets } from '../assets/assets';


// const DisplaySong = () => {
//     const {id} = useParams();
//     const songData = songsData[id];

//   return (
//     <>
//         <NavBar/>
//         <div className='mt-10 flex gap-8 flex-col md:flex-row md:items-end'>
//             <img className='w-48 rounded' src={songData.image} alt="" />
//             <div className='flex flex-col'>
//                 <p>Song Name</p>
//                 <h2 className='text-5xl font-bold mb-4 md:text-7xl'>{songData.name}</h2>
//                 <h4>{songData.desc}</h4>
//                  <p className='mt-1'>
//                  <img className='inline-block w-5' src={assets.spotify_logo} alt="" />
//                 <b>Spotify </b>
//                 • 1,323,154 likes
//                 • <b>50 songs, </b>
//                 about 2 hr 30 min
//                 </p>
//             </div>
//             </div>
//              <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]'>
//             <p><b className='mr-4'>#</b>Title</p>
//             <p>Album</p>
//             <p className='hidden sm:block'>Date Added</p>
//             <img className='m-auto w-4' src={assets.clock_icon} alt="" />
//             </div>
//             <hr />
            
        
//     </>
//   )
// }

// export default DisplaySong  