import Subscribe from '../../assets/subscribe.png'
import { Button } from '../../components/Button'

export const Subscribepage = () => {
  return (
    <>
      <div className='container flex items-center justify-between px-[70px] h-[323px] rounded-[30px] bg-no-repeat bg-cover bg-center' style={{ backgroundImage: `url(${Subscribe})` }}>
        <h2 className='text-white w-[357px] h-[113px] text-[47px] font-extrabold ml-20 -mt-5'>Subscribe to our Newsletter</h2>
        <div className='flex gap-1.5'>
          <input className='bg-white w-[350px] p-[30px] rounded-2xl' type="text" placeholder='Your Email Address' />
          <Button bg='bg-hero-h' padding='px-[64px]' radius="rounded-[16px]" className="px-8 py-3" text={"Subscribe"} />
        </div>
      </div>
    </>
  )
}

export default Subscribepage;