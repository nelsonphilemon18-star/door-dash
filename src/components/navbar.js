import Button from "./appbuttons"

export default function Navbar(){
    return (
      <nav className="font-extrabold uppercase flex w-full justify-between fixed top-0 left-0 px-5">
        <div/>
        <span className="flex text-3xl items-center text-red-500 hidden">
          <img src="logo-doordash.svg"className="w-15"/>Doordash
        </span>
        <div className="flex items-center gap-4">
          <Button
            text={"Login"}
            color={"bg-red-500 text-white hover:bg-green-500"}
          />
          <Button
            text={"Sign In"}
            color={"bg-white text-black border-2 hover:bg-green-500 scale-90"}
          />
        </div>
      </nav>
    );
}