export default function Hero() 
{
  return (
    <main className="flex flex-col md:flex-row items-center justify-between px-5 md:px-[15%] relative text-white mt-8 md:mt-4">
      
      <div className="flex-1 z-10 text-center md:text-left p-5 md:p-0">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to The Grill
        </h1>
        <p className="text-lg md:text-xl leading-relaxed bg-black/50 md:bg-transparent p-4 md:p-0 rounded-lg">
          The Grill is a fine-dining establishment that centers around all things grilled. 
          We specialize in cooking meats, seafood, and vegetables over live fire, charcoal, 
          or gas, offering a smoky, charred flavor profile in every dish. 
        </p>
      </div>
      
      <div className="flex-1 flex justify-center md:justify-end w-full relative mt-10 md:mt-0">
        <img 
          className="w-full md:absolute md:top-0 md:right-0 md:w-[130%] max-w-[800px] md:max-w-[1000px] h-auto md:-z-10 object-cover"
          src="/herosectionimage.png" 
          alt="The Grill Signature Dish" 
        />
      </div>

    </main>
  );
}