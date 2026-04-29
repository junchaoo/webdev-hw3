export default function Contact() 
{
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 px-5 py-16 md:p-20 text-white">
      
      <div className="w-full max-w-[500px]">
        <img 
          className="w-full h-auto rounded-lg shadow-2xl border border-neutral-700" 
          src="/thegrill_googlemap.jpg" 
          alt="Map to The Grill" 
        />
      </div>

      <div className="w-full max-w-[500px] bg-black/80 p-8 rounded-lg border border-neutral-700 shadow-2xl">
        <h2 className="text-3xl font-bold text-grill-red mb-6 border-b border-neutral-700 pb-2">Get in touch:</h2>
        
        <form className="flex flex-col">
          <label htmlFor="fname" className="mt-4 mb-1 text-lg">First name:</label>
          <input 
            type="text" 
            id="fname" 
            name="fname" 
            className="p-2 bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-grill-red transition-colors"
          />

          <label htmlFor="lname" className="mt-4 mb-1 text-lg">Last name:</label>
          <input 
            type="text" 
            id="lname" 
            name="lname" 
            className="p-2 bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-grill-red transition-colors"
          />

          <label htmlFor="email" className="mt-4 mb-1 text-lg">Email Address:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            className="p-2 bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-grill-red transition-colors"
          />

          <label htmlFor="message" className="mt-4 mb-1 text-lg">Message:</label>
          <textarea 
            id="message" 
            name="message" 
            rows={4}
            className="p-2 bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-grill-red transition-colors resize-none"
          ></textarea>

          <input 
            type="submit" 
            value="Submit" 
            className="mt-8 bg-grill-red hover:bg-grill-red-hover text-white font-bold py-3 px-4 rounded cursor-pointer transition-colors"
          />
        </form> 
      </div>
      
    </div>
  );
}