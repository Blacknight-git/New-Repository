import { useState } from 'react'
import button from './components/button';
import Header from './components/Header';
import Footer from './components/Footer';
import './index.css'; 
import Button from './components/button';

export default function App() {
  return (
    <>
        <Header />
    <div className="min-h-screen bg-(--my-color) flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center justify-center flex-grow ">
        <h1 className="text-5xl font-bold text-white mb-4">Welcome to Bravo</h1>
        <p className="text-gray-100">This is a the best banking platform you have ever seen</p>
        <p className="text-gray-100">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, eligendi.</p>
        <Button title="Learn More" />
      </div>
    </div>
    <div className='min h-screen flex flex-col gap-3'>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center justify-center flex-grow gap-3">
      <h1 className='text-5xl font-bold text-(--my-color) mb-4'>What we do</h1>
      <p className='text-xl text-gray-700'>In case you didn't know</p>
      <div className='grid grid-cols-3 gap-3'>
        <div className='bg-(--my-color) flex flex-col gap-2 rounded-lg p-8'>
          <h1 className='text-3xl text-white'>Protect Your Money</h1>
          <p className='text-white'>We offer banking services.</p>
        </div>
        <div className='bg-black flex flex-col gap-2 rounded-lg p-8'>
          <h1 className='text-3xl text-white'>Secure your Safety</h1>
          <p className='text-white'>We offer you good profit on fixed deposits to encourage you save for the rainy day</p>
        </div>
        <div className='bg-cyan-700 flex flex-col gap-2 rounded-lg p-8'>
          <h1 className='text-3xl text-white'>Insure Your properties</h1>
          <p className='text-white'>Brave offers insurance services for home, automobile and motorcycle</p>
        </div>
      </div>
      </div>
    </div>
    <div className='min h-screen flex flex-col gap-3'>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center justify-center flex-grow gap-3">
        <h1 className='text-6xl text-cyan-500 font-bold'>What Our Clients think</h1>
        <div className='flex flex-col gap-3 p-8'>
          <div className='flex flex-col bg-(--my-color) p-5 rounded-xl w-md'>
            <h2 className='text-2xl font-bold text-white'>Mr Henry</h2>
            <p className="text-gray-100">The app helpedme get my finances in order. I figured I wads spending too much on unnecessary products and they helped me find more cost effective methods to help me get my families needs while staying within budget</p>
          </div>
          <div className='flex flex-col bg-(--my-color) p-5 rounded-xl w-md'>
            <h2 className='text-2xl font-bold text-white'>JustXsweet</h2>
            <p className="text-white">A real 5-star app</p>
          </div>
          <div className='flex flex-col bg-(--my-color) p-5 rounded-xl w-md'>
            <h2 className='text-2xl font-bold text-white'>Jacobs Ben</h2>
            <p className="text-white">Sometimes I can't access my bank account through the app and the app keeps crashing</p>
          </div>
        </div>
      </div>
    </div>
    <div className="min h-screen flex justify-center items-center gap-3 max-w-screen bg-gray-100">
      <div className=''>
        <img src="src/image (2).png" alt="App src" className='p-8'/>
      </div>
      <div className='w-auto flex flex-col gap-3 p-8 w-md'>
      <h1 className='text-3xl text-(--my-color)'>How Our app Works</h1>
      <p className=''>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, natus? Ea iste quae voluptas, voluptates ut totam officiis? Placeat in distinctio ad, numquam sapiente veritatis repellat aliquam cumque molestias assumenda!</p>
      <ul className='list-disc grid grid-cols-2 gap-4'>
        <li>
          Smooth
        </li>
        <li>
          Fast
        </li>
        <li>
          Reliable
        </li>
        <li>
          Seemless
        </li>
      </ul>
      </div>
    </div>
    <div className='w-full md:w-auto flex justify-center items-center min h-screen '>
    <div class="rounded-xl bg-linear-to-t from-sky-500 to-indigo-500 p-8 flex justify-between items-center w-5/6">
    <div>
      <h1 className='text-5xl font-bold text-white p-5'>Why Wait?</h1>
      <p className='text-white'>Take control of you finances and life today</p>
    </div>
    <div>
      <h1 className='text-5xl font-bold text-white p-5'>Contact us today!</h1>
      <p className='text-white'>Connect with us via:-</p>
      <ul className='list-disc'>
        <li className='text-gray-100'>
          E-mail: bravobanking@gmail
        </li>
        <li className='text-gray-100'>
          Phone: 2201-012-2231
        </li>
        <li className='text-gray-100'>
          Self-support-center: www.bravobank.com
        </li>
      </ul>
      <div>
        <p className='text-white p-3'>You can get our app on:-</p>
        <ul className='flex flex-col gap-3'>
          <li className='bg-black p-1 text-white w-[120px] flex justify-center item-center'>Google Play</li>
          <li className='bg-black p-1 text-white w-[150px] flex justify-center item-center'>Apple App Store</li>
        </ul>
      </div>
    </div>
    </div>
    </div>

    <Footer />
  </>
  );
}