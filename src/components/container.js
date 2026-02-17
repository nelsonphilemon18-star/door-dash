import { ArrowRight } from "lucide-react";


export default function Containers(){
    return (
      <div className="flex gap-5 items-center justify-center">
        <div className="items-center flex flex-col gap-3 text-center w-50">
          <img className="" src="/ScootScoot.svg" />
          <h1 className="font-bold">Become a Dasher</h1>
          <p>
            As a delivery driver, make money and work on your schedule. Sign up
            in minutes.
          </p>
          <p className="text-red-500 flex gap-2">
            Start earning <ArrowRight />
          </p>
        </div>
        <div className="items-center flex flex-col gap-3 text-center w-50">
          <img className="" src="/Storefront.svg" />
          <h1 className="font-bold">Become a Merchant</h1>
          <p>
            {" "}
            Attract new customers and grow sales, starting with 0% commissions
            for up to 30 days.
          </p>
          <p className="text-red-500 flex gap-2">
            Start earning <ArrowRight />
          </p>
        </div>
        <div className="items-center flex flex-col gap-3 text-center w-50">
          <img className="w-35" src="/iphone.svg" />
          <h1 className="font-bold">Get the Best DoorDash Experience</h1>
          <p>
            As a delivery driver, make money and work on your schedule. Sign up
            in minutes.
          </p>
          <p className="text-red-500 flex gap-2">
            Start earning <ArrowRight />
          </p>
        </div>
      </div>
    );
} 