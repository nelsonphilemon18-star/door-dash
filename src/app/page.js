import Containers from "@/components/container";
import Navbar from "@/components/navbar";
import { ArrowRight , Container, MapPin , User , Smartphone , Play , Globe , ChevronDown , } from "lucide-react";

export default function Home(){
  return (
    <main className="overflow-x-auto">
      <Navbar />
      <header
        className="h-[80vh] w-full bg-center bg-cover"
        style={{ backgroundImage: "url('hero_desktop.png" }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-3">
          <span className="flex gap-2 text-white font-bold uppercase items-center">
            <img className="w-5 h-5 invert" src="/image.png"></img>
            Doordash
          </span>
          <p className="text-white uppercase font-extrabold text-xl">
            $0 Delivery fee on first order
          </p>
          <p className="text-white text-xs font-bold">Other fees apply</p>
          <div className="flex gap-10 bg-white rounded-full p-3 font-bold text-black">
            <span className="flex items-center gap-3">
              <MapPin />
              <input
                placeholder="Enter delivery address"
                className="focus:outline-none"
              />
            </span>
            <ArrowRight className="bg-red-500 text-white p-2 w-8 h-8 rounded-full" />
          </div>
          <div className="bg-white flex rounded-full px-3 py-1 gap-2 text-xs items-center font-bold">
            <span className="flex gap-2 items-center">
              <User className="text-black w-4" />
              <p>Sign in for saved address</p>
            </span>
          </div>
        </div>
      </header>
      <section className="py-20">
        <Containers />
      </section>
      <section className="flex items-center gap-5 justify-center px-20">
        <div className="space-y-3">
          <h1 className="font-bold text-4xl">
            Everything you Crave, Delivered
          </h1>
          <p className="font-bold ">Your favorite local restaurants</p>
          <p>
            Get a slice of pizza or the whole pie delivered, or pick up house lo
            mein from the Chinese takeout spot you've been meaning to try.
          </p>
          <button className="bg-red-500 p-3 w-40 text-white rounded-full">
            Find Restaurant
          </button>
        </div>
        <img src="download_the_app_desktop.png" />
      </section>
      <section className="flex items-center gap-5 justify-center px-20 bg-red-500/10 p-10">
        <img src="image copy.png" />
        <div className="space-y-3">
          <h1 className="font-bold text-4xl">DashPass is delivery for less</h1>
          <p>
            Members get a $0 delivery fee on DashPass orders, 5% back on pickup
            orders, and so much more. Plus, it's free for 30 days.
          </p>
          <button className="bg-red-500 rounded-full w-40 p-3 text-white">
            Get DashPass
          </button>
        </div>
      </section>
      <section
        style={{ backgroundImage: "url('grocery_desktop.png" }}
        className="h-[80vh] w-full bg-center bg-cover flex justify-center items-center"
      >
        <div className="text-white bg-black/30 h-full w-full space-y-3 items-center justify-center flex flex-col text-center">
          <h1 className="font-bold text-4xl">
            Get Grocery and <br />
            Convenience store <br />
            essentials
          </h1>
          <p className="font-bold text-lg">
            Grocery delivery, exactly how you want it.
          </p>
          <p className="font-semibold">
            Shop from home and fill your cart with fresh produce, frozen
            entrees, deli <br />
            delights and more.
          </p>
          <button className="bg-red-500 p-2 w-40 rounded-full">
            Shop Groceries
          </button>
        </div>
      </section>
      <section className="flex items-center gap-5 justify-center px-20 pt-10">
        <div className="space-y-3">
          <h1 className="font-bold text-4xl">
            Convenience stores at your doorstep
          </h1>
          <p className="font-bold ">Your favorite local restaurants</p>
          <p>
            Stock up on snacks, household essentials, candy, or vitamins — all
            delivered in under an hour.
          </p>
          <button className="bg-red-500 p-3 w-40 text-white rounded-full">
            Find Restaurant
          </button>
        </div>
        <img src="image copy 2.png" />
      </section>
      <section className="bg-red-500/10 flex flex-col justify-center items-center p-10 gap-10 text-center">
        <h1 className="text-3xl font-bold">
          Helping you with to-dos and <br />
          gifting
        </h1>
        <div className="gap-5 flex grid-cols-2 grid">
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="image copy 3.png" className="w-120" />
            <h1 className="text-4xl font-bold">
              Beauty essentials from top <br />
              brands
            </h1>
            <p className="text-md scale-90">
              Get all your beauty and self-care needs delivered at home or
              on-the-go
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Shop Beauty
            </button>
          </span>
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="image copy 4.png" className="w-120" />
            <h1 className="text-4xl font-bold">
              Beauty essentials from top <br />
              brands
            </h1>
            <p className="text-md scale-90">
              Get all your beauty and self-care needs delivered at home or
              on-the-go
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Shop Beauty
            </button>
          </span>
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="image copy 5.png" className="w-120" />
            <h1 className="text-4xl font-bold">Restock the minibar</h1>
            <p className="text-md scale-90">
              Hosting a get-together or need or need a special cocktail
              ingredient? Get liquor, beer, mixers, champagne and wine delivered
              fast.*
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Shop Beauty
            </button>
            <p className="text-sm">*Must be 21+. Enjoy responsibly.</p>
          </span>
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="image copy 6.png" className="w-120" />
            <h1 className="text-4xl font-bold">
              What your pets need, <br />
              and want
            </h1>
            <p className="text-md scale-90">
              Finally, something cat people and dog people agree on — pet
              supplies delivery. Shop pet food, chew toys, and even costumes.
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Get pet supplies
            </button>
          </span>
        </div>
      </section>
      <section className="px-20 flex flex-col justify-center items-center space-y-10">
        <h1 className="text-3xl font-bold p-5 gap-10">
          Unlocking opportunity for Dashers and businesses
        </h1>
        <div className="flex gap-5 items-center">
          <span className="space-y-3">
            <h1 className="text-2xl font-bold">Sign up to dash and get paid</h1>
            <p>
              Deliver with the #1 Food and Drink App in the U.S. As a delivery
              driver, you'll make money and work on your schedule. Sign up in
              minutes.
            </p>
            <button className="bg-red-500 p-2 w-40 rounded-full text-white">
              Become a Dasher
            </button>
          </span>
          <img src="image copy 7.png" />
        </div>
      </section>
      <section className="bg-red-500/10 p-15 flex gap-5 justify-center items-center">
        <img src="image copy 8.png" />
        <div className="space-y-3">
          <h1 className="text-3xl font-bold">
            Grow your business with DoorDash
          </h1>
          <p>
            Businesses large and small partner with DoorDash to reach new
            customers, increase order volume, and drive more sales.
          </p>
          <button className="text-white bg-red-500 p-2 w-40 rounded-full">
            Become a Patner
          </button>
        </div>
      </section>
      <section className="flex flex-col justify-center text-center px-15 space-y-5 p-5">
        <h1 className="text-3xl font-bold">Get more from your neighborhood</h1>
        <span className="flex justify-evenly gap-2 p-2">
          <p className="font-bold border-b-2 border-black w-100">Top Cities</p>
          <p className="border-b-2 border-black/10 w-100">Top Cuisines</p>
          <p className="border-b-2 border-black/10 w-100">Top Chains</p>
        </span>
        <span className=" grid grid-cols-4 px-10 space-y-5">
          <p className="hover:underline">Newyork</p>
          <p className="hover:underline">Houston</p>
          <p className="hover:underline">San Francisco</p>
          <p className="hover:underline">Vancouver,BC</p>
          <p className="hover:underline">Los Angeles</p>
          <p className="hover:underline">Brooklyn</p>
          <p className="hover:underline">Seattle</p>
          <p className="hover:underline">Miami</p>
          <p className="hover:underline">Toronto</p>
          <p className="hover:underline">Atlanta</p>
          <p className="hover:underline">San Antonio</p>
          <p className="hover:underline">Chicaco</p>
          <p className="hover:underline">Las Vegas</p>
          <p className="hover:underline">Queens</p>
        </span>
      </section>
      <footer className="bg-black/90 p-3 text-white px-9">
        <div className="px-10 flex flex-col gap-4">
          <p className="font-bold">Popular Categories</p>
          <span className="grid grid-cols-4 gap-3 text-sm">
            <p className="hover:underline">Alcohol Australia</p>
            <p className="hover:underline">Alcohol Delivery Australia</p>
            <p className="hover:underline">Aldi Australia</p>
            <p className="hover:underline">Battle Of The Brands</p>
            <p className="hover:underline">Beauty Stores</p>
            <p className="hover:underline">Beauty Supply</p>
            <p className="hover:underline">Catering Near Me</p>
            <p className="hover:underline">Chips Ahoy Big Cookie</p>
            <p className="hover:underline">Coca Cola</p>
            <p className="hover:underline">Convenience Stores Canada</p>
            <p className="hover:underline">Dashmart Near Me</p>
            <p className="hover:underline">Deck the Doorstep</p>
            <p className="hover:underline">Diageo Holiday</p>
            <p className="hover:underline">DrugStores Canada</p>
            <p className="hover:underline">Flower Delivery</p>
            <p className="hover:underline">Game Day</p>
            <p className="hover:underline">Grocery Delivery Canada</p>
            <p className="hover:underline">Grocery Retail Convenience</p>
            <p className="hover:underline">Haleon well within reach</p>
            <p className="hover:underline">Halloween</p>
            <p className="hover:underline">Holiday Hosting</p>
            <p className="hover:underline">Hsa Bank</p>
            <p className="hover:underline">Local eats deserve pepsi</p>
            <p className="hover:underline">Large group orders</p>
            <p className="hover:underline">Hsa Fsa store</p>
            <p className="hover:underline">Make it date night</p>
            <p className="hover:underline">Medicine Delivery</p>
            <p className="hover:underline">Mothers Day</p>
            <p className="hover:underline">New years eve</p>
            <p className="hover:underline">Pepsi</p>
            <p className="hover:underline">Pet store near me</p>
            <p className="hover:underline">Pickleball</p>
            <p className="hover:underline">Play for a Ultra</p>
            <p className="hover:underline">Procter Gamble</p>
            <p className="hover:underline">Seasonal Holidays</p>
            <p className="hover:underline">Snap Ebt</p>
            <p className="hover:underline">Super Bowl</p>
            <p className="hover:underline">Thanksgiving</p>
            <p className="hover:underline">Valentines Days</p>
            <p className="hover:underline">Winter Holidays</p>
          </span>
        </div>
        <div className="flex gap-20 px-10 py-20 justify-between">
          <div className="flex gap-20 ">
            <span className="space-y-3">
              <h1 className="font-bold">Get to know us</h1>
              <span className="text-sm space-y-2">
                <p className="hover:underline">About Us</p>
                <p className="hover:underline">Career</p>
                <p className="hover:underline">Investors</p>
                <p className="hover:underline">Company Blog</p>
                <p className="hover:underline">Engineering Blog</p>
                <p className="hover:underline">Merchant Blog</p>
                <p className="hover:underline">Gift Cards</p>
                <p className="hover:underline">Promotion</p>
                <p className="hover:underline">Dasher Central</p>
                <p className="hover:underline">Linkedln</p>
                <p className="hover:underline">Glassdoor</p>
                <p className="hover:underline">Accessibility</p>
                <p className="hover:underline">Newsroom</p>
              </span>
            </span>
            <span className="space-y-3">
              <h1 className="font-bold">Let Us Help You</h1>
              <span className="text-sm space-y-2">
                <p className="hover:underline">Account Details</p>
                <p className="hover:underline">Order History</p>
                <p className="hover:underline">Help</p>
              </span>
            </span>
            <span className="space-y-3">
              <h1 className="font-bold">Doing Business</h1>
              <span className="text-sm space-y-2">
                <p className="hover:underline">Become a Dasher</p>
                <p className="hover:underline">DoorDash Merchant</p>
                <p className="hover:underline">Get DoorDash for Deliveries</p>
                <p className="hover:underline">Get DoorDash for Business</p>
              </span>
            </span>
          </div>
          <div className="flex flex-col gap-5">
            <span className="flex bg-black/20 w-45 h-15 flex items-center gap-3 justify-center rounded-lg">
              <Smartphone className="text-white w-10 h-10" />
              <p className=" flex flex-col text-xs font-bold">
                Available on the
                <span className="text-xl font-bold">Apple store</span>
              </p>
            </span>
            <span className="flex bg-black/20 w-45 h-15 flex items-center gap-3 justify-center rounded-lg">
              <Play className="text-white w-10 h-10" />
              <span className=" flex flex-col items-start">
                <p className=" flex flex-col text-xs font-bold scale-60">
                  Android app on
                </p>
                <span className="text-xl font-bold">Google Play</span>
              </span>
            </span>
          </div>
        </div>
        <div className="px-10 text-white flex gap-18 pb-10">
          <span className="flex gap-3 text-sm items-center">
            <img className="invert w-5 h-5" src="image.png" />
            <p className="hover:underline">Terms of use</p>
            <p className="hover:underline">Privacy</p>
            <p className="hover:underline">Delivery Locations</p>
            <p className="hover:underline">
              Do not sell or share my personal information
            </p>
            <p className="hover:underline">© 2026 DoorDash</p>
          </span>
          <span className="flex gap-20">
            <button className=" bg-white rounded-full text-black w-38 flex p-1 gap-3 items-center justify-center">
              <Globe className="text-black/60" />
              <span className="flex gap-3">
                English (...
                <ChevronDown/>
              </span>
            </button>
            <span className="flex gap-3">
              <img src="image copy 10.png" className="w-5 h-5 invert"/>
              <img src="image copy 11.png" className="w-5 h-5 invert"/>
              <img src="image copy 12.png" className="w-5 h-5 invert brightness-80"/>
            </span>
          </span>
        </div>
      </footer>
    </main>
  );
}