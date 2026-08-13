<template>
  <div>
    <section class="flex flex-col lg:flex-row min-h-screen justify-center items-center gap-16">
      <div class="w-full lg:w-3/5">
        <div class="flex items-center border-2 border-purple-800 rounded-t-xl rounded-bl-xl w-fit px-4 py-2 gap-4 mb-8">
          <span class="text-2xl lg:text-3xl"><span class="animate-wave">👋</span> Why hello there!</span>
        </div>

        <h1 class="text-4xl lg:text-5xl mb-2">
          I'm 
          <strong class="font-extrabold">Austin</strong>
        </h1>

        <h2 class="text-emerald-500 text-2xl lg:text-3xl mb-8">Senior Full Stack Engineer</h2>

        <Playing></Playing>
      </div>

      <div class="relative w-full lg:w-2/5 p-3 lg:p-8">
        <Skull/>
      </div>
    </section>
  </div>
</template>