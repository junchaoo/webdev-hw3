export default function Footer() 
{
  return (
    <footer className="bg-black/80 text-white py-10 px-[10%] mt-12 border-t-2 border-neutral-700">
      <div className="flex flex-wrap justify-around gap-8 mb-8 text-center">
        
        <div>
          <h3 className="text-grill-red text-2xl mb-4 font-bold">Hours of Operation</h3>
          <p className="my-2 text-lg">Monday - Thursday: 4:00 PM - 10:00 PM</p>
          <p className="my-2 text-lg">Friday - Saturday: 4:00 PM - 11:30 PM</p>
          <p className="my-2 text-lg">Sunday: Closed</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-grill-red text-2xl mb-4 font-bold">Connect With Us</h3>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-lg hover:text-grill-red transition-colors">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-lg hover:text-grill-red transition-colors">Instagram</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-lg hover:text-grill-red transition-colors">Twitter</a>
        </div>

      </div>
    </footer>
  );
}