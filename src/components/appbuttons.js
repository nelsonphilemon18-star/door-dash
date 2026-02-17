export default function Button({text,color}) {
    return (
      <button className={`${color} px-4 py-2 rounded-full font-bold`}>
        {text}
      </button>
    );
}