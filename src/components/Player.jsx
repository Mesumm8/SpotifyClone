import React from 'react'
import { assets } from '../assets/assets'
import { useContext } from 'react'
import { PlayerContext } from '../contexts/PlayerContext'

const Player = () => {

    const {track,seekBar, seekBg,playStatus,play,pause,time,previous,next,seekSong} = useContext(PlayerContext)

  return (
    // Added 'flex' right before 'h-[10%]'
    <div className='h-[10%] bg-black flex justify-between items-center text-white px-4'>
        <div className='hidden lg:flex items-center gap-4'>
            <img className='w-12' src={track.image} alt="" />
            <div>
                <p>{track.name}</p>
                <p>{track.desc.slice(0,12)}</p>
            </div>
        </div>
        <div className='flex flex-col items-center gap-1 m-auto'>
            <div className='flex gap-4'>
                <img className='w-4 cursor-pointer' src={assets.shuffle_icon} alt="" />
                <img onClick={previous} className='w-4 cursor-pointer' src={assets.prev_icon} alt="" />
                {playStatus? <img onClick={pause} className='w-4 cursor-pointer' src={assets.pause_icon} alt="" />: <img onClick={play} className='w-4 cursor-pointer' src={assets.play_icon} alt="" />}
                <img onClick={next} className='w-4 cursor-pointer' src={assets.next_icon} alt="" />
                <img className='w-4 cursor-pointer' src={assets.loop_icon} alt="" />
            </div>
            <div className='flex items-center gap-3 w-full max-w-[500px]'>
            <div className='flex flex-col items-center gap-1 m-auto w-[60vw] max-w-[500px]'>
  {/* Control Icons Row */}
  <div className='flex gap-4'>
    {/* Shuffle, Prev, Play, Next, Loop icons */}
  </div>

  {/* Progress Bar Row */}
  <div className='flex items-center gap-3 w-full'>
    {/* Left Time */}
    <p className='shrink-0 whitespace-nowrap text-xs text-gray-300'>
      {time.currentTime.minute}:{String(time.currentTime.second).padStart(2, '0')}
    </p>

    {/* Progress Bar (flex-1 fills the 60vw / 500px available space) */}
    <div ref={seekBg} onClick={seekSong} className='flex-1 bg-gray-300 h-1 rounded-full cursor-pointer'>
      <hr ref={seekBar} className='h-1 border-none w-0 bg-green-800 rounded-full' />
    </div>

    {/* Right Time */}
    <p className='shrink-0 whitespace-nowrap text-xs text-gray-300'>
      {time.totalTime.minute}:{String(time.totalTime.second ?? time.totalTime.seconds).padStart(2, '0')}
    </p>
  </div>
</div>
</div>
        </div>
        <div className='hidden lg:flex items-center gap-2 opacity-75'>
            <img className='w-4' src={assets.plays_icon} alt="" />
            <img className='w-4' src={assets.mic_icon} alt="" />
            <img className='w-4' src={assets.queue_icon} alt="" />
            <img className='w-4' src={assets.speaker_icon} alt="" />
            <img className='w-4' src={assets.volume_icon} alt="" />
            <div className='w-20 bg-slate-50 h-1 rounded'>
                
            </div>
            <img className='w-4' src={assets.mini_player_icon} alt="" />
            <img className='w-4' src={assets.zoom_icon} alt="" />
        </div>
    </div>
  )
}

export default Player