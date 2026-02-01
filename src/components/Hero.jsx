import React from 'react'

function Hero() {
  return (
    <section className="text-gray-600 body-font">
       <div className="bg-[url(Bg-1.avif)] bg-center bg-no-repeat bg-cover bg-fixed h-[100vh]">
           <img className="lg:w-2/6 md:w-3/6 w-5/6 mb-10 object-cover object-center rounded " />
         <div className="text-center lg:w-2/3 w-full flex flex-col items-center content-center mx-auto pt-15">
           <h1 className="title-font sm:text-5xl text-3xl mb-4 font-medium text-white text-center">Aqsa Qadeer</h1>
           <p className="mb-8  font-sans text-2xl leading-relaxed  text-white">Hi, I’m Aqsa Qadeer, a Biomedical Engineer and aspiring Front-End Developer. With a strong foundation in engineering and design, I specialize in creating structured, responsive, and visually appealing web layouts using HTML, CSS, Tailwind, and React. My background in medical device development has trained me to focus on accuracy, usability, and performance values I carry into every project I build.</p>
             
         </div>
    </div>
    <section class="text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto">

   
    <div class="flex flex-wrap w-full mb-20">
      <div class="lg:w-1/2 w-full mb-6 lg:mb-0">
        <h1 class="sm:text-3xl ml-111 text-2xl font-medium text-center title-font mb-2 text-gray-900">
          PROJECTS
        </h1>
        <div class="h-1 w-30 ml-111 bg-blue-900 text-center rounded"></div>
      </div>
    </div>

    <div class="flex flex-wrap -m-4">

     
      <div class="xl:w-1/4 md:w-1/2 p-4">
        <div class="bg-gray-100 p-6 h-80 rounded-lg">
          <div class="relative group cursor-pointer overflow-hidden rounded-lg">
            <img
              src="blind.webp"
              alt="Arduino Based Blind-Stick"
              class="w-full h-40 object-cover transition-all duration-300
                     group-hover:grayscale group-hover:opacity-40 group-hover:scale-105 h-69"
            />
            <div
              class="absolute inset-0 flex items-center justify-center
                     bg-gray-900 bg-opacity-100 opacity-0
                     group-hover:opacity-85 transition duration-300"
            >
              <h2 class="text-white text-lg font-bold text-center px-4">
                Arduino Based Blind-Stick <br /> (Semester Project)
              </h2>
            </div>
          </div>
        </div>
      </div>

     
      <div class="xl:w-1/4 md:w-1/2 p-4">
        <div class="bg-gray-100 p-6  h-80 rounded-lg">
          <div class="relative group cursor-pointer overflow-hidden rounded-lg">
            <img
              src="brain-stem.jpg"
              alt="BrainStem Response Device"
              class="w-full h-40 object-fit transition-all duration-300
                     group-hover:grayscale group-hover:opacity-40 group-hover:scale-105 h-69"
            />
            <div
              class="absolute inset-0 flex items-center justify-center
                     bg-gray-900 bg-opacity-100 opacity-0
                     group-hover:opacity-85 transition duration-300"
            >
              <h2 class="text-white text-lg font-bold text-center px-4">
                BrainStem Response Device <br />(Semester Project)
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div class="xl:w-1/4 md:w-1/2 p-4">
        <div class="bg-gray-100 p-6 h-80 rounded-lg">
          <div class="relative group cursor-pointer overflow-hidden rounded-lg">
            <img
              src="avb.webp"
              alt="Alnnovent AVB-100 Ventilator"
              class="w-full h-40 object-cover transition-all duration-300
                     group-hover:grayscale group-hover:opacity-40 group-hover:scale-105 h-69"
            />
            <div
              class="absolute inset-0 flex items-center justify-center
                     bg-gray-900 bg-opacity-100 opacity-0
                     group-hover:opacity-85 transition duration-300"
            >
              <h2 class="text-white text-lg font-bold text-center px-4">
                Alnnovent AVB-100 Ventilator <br />(Alsons Group Of Industries)
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div class="xl:w-1/4 md:w-1/2 p-4">
        <div class="bg-gray-100 p-6 h-80 rounded-lg">
          <div class="relative group cursor-pointer overflow-hidden rounded-lg">
            <img
              src="sp.png"
              alt="SP-100 Syringe Pump"
              class="w-full h-40 object-cover transition-all duration-300
                     group-hover:grayscale group-hover:opacity-40 group-hover:scale-105 h-69"
            />
            <div
               class="absolute inset-0 flex items-center justify-center
                     bg-gray-900 bg-opacity-100 opacity-0
                     group-hover:opacity-85 transition duration-300"
            >
              <h2 class="text-white text-lg font-bold text-center px-4">
                SP-100 Syringe Pump <br />Alsons Group of Industries
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div class="xl:w-1/4 md:w-1/2 p-4">
        <div class="bg-gray-100 p-6 h-80 rounded-lg">
          <div class="relative group cursor-pointer overflow-hidden rounded-lg">
            <img
              src="Vscan.png"
              alt="SP-100 Syringe Pump"
              class="w-full h-20 w-80 object-cover transition-all duration-300
                     group-hover:grayscale group-hover:opacity-40 group-hover:scale-105 h-69"
            />
            <div
               class="absolute inset-0 flex items-center justify-center
                     bg-gray-900 bg-opacity-100 opacity-0
                     group-hover:opacity-85 transition duration-300"
            >
              <h2 class="text-white text-lg font-bold text-center px-4">
                GE Vscan Ultrasound CL/SL <br />Alsons Group of Industries
              </h2>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

</section>

  )
}

export default Hero
